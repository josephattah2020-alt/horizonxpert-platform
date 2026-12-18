begin;

-- HORIZONXPERT ADMIN V2.4.6
-- Integration runtime foundation: scoped registry, append-only checks and encrypted credential vault.
-- No provider API is called by this migration or by the initial runtime check action.

do $preflight$
begin
  if to_regclass('public.hx_integrations') is null
     or to_regclass('public.hx_integration_events') is null
     or to_regclass('public.hx_integration_catalog') is null then
    raise exception 'HORIZONXPERT Integration Hub V2.4.4/V2.4.5 is missing. Apply migrations 202611210005 and 202611210006 first.';
  end if;
  if to_regprocedure('public.hx_has_permission(text,text,text)') is null then
    raise exception 'Required RBAC function public.hx_has_permission(text,text,text) is missing.';
  end if;
  if to_regprocedure('public.hx_touch_updated_at()') is null then
    raise exception 'Required function public.hx_touch_updated_at() is missing.';
  end if;
end;
$preflight$;

-- Prepare the registry for group, company, ecosystem, project and territorial scopes.
alter table public.hx_integrations
  add column if not exists scope_type text not null default 'global',
  add column if not exists scope_id text not null default '';

alter table public.hx_integrations
  drop constraint if exists hx_integrations_status_check;
alter table public.hx_integrations
  add constraint hx_integrations_status_check
  check (status in ('draft','awaiting_credentials','credentials_configured','connected','error','disabled'));

-- Scope constraints are added idempotently and existing rows remain global.
do $constraints$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.hx_integrations'::regclass
      and conname = 'hx_integrations_scope_check'
  ) then
    alter table public.hx_integrations
      add constraint hx_integrations_scope_check check (
        scope_type in ('global','company','ecosystem','project','department','country','region')
        and ((scope_type = 'global' and scope_id = '')
          or (scope_type <> 'global' and char_length(btrim(scope_id)) between 1 and 120))
      );
  end if;
end;
$constraints$;

create index if not exists hx_integrations_scope_idx
  on public.hx_integrations(scope_type,scope_id,created_at desc);

-- Preserve the scope on audit events, including after a parent record is deleted.
alter table public.hx_integration_events
  add column if not exists scope_type text not null default 'global',
  add column if not exists scope_id text not null default '';

create index if not exists hx_integration_events_scope_idx
  on public.hx_integration_events(scope_type,scope_id,created_at desc);

do $constraints$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.hx_integration_events'::regclass
      and conname = 'hx_integration_events_scope_check'
  ) then
    alter table public.hx_integration_events
      add constraint hx_integration_events_scope_check check (
        scope_type in ('global','company','ecosystem','project','department','country','region')
        and ((scope_type = 'global' and scope_id = '')
          or (scope_type <> 'global' and char_length(btrim(scope_id)) between 1 and 120))
      );
  end if;
end;
$constraints$;

-- Append-only record of configuration checks and future provider connectivity tests.
create table if not exists public.hx_integration_checks (
  id uuid primary key default gen_random_uuid(),
  integration_id uuid references public.hx_integrations(id) on delete set null,
  provider_code text not null,
  scope_type text not null default 'global',
  scope_id text not null default '',
  check_type text not null check (check_type in ('configuration','connectivity','authorization','sync')),
  status text not null check (status in ('succeeded','failed','skipped')),
  safe_message text not null check (char_length(safe_message) between 2 and 240),
  error_code text check (error_code is null or char_length(error_code) <= 80),
  latency_ms integer check (latency_ms is null or latency_ms >= 0),
  actor_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint hx_integration_checks_scope_check check (
    scope_type in ('global','company','ecosystem','project','department','country','region')
    and ((scope_type = 'global' and scope_id = '')
      or (scope_type <> 'global' and char_length(btrim(scope_id)) between 1 and 120))
  )
);

create index if not exists hx_integration_checks_created_idx
  on public.hx_integration_checks(created_at desc);
create index if not exists hx_integration_checks_integration_idx
  on public.hx_integration_checks(integration_id,created_at desc);
create index if not exists hx_integration_checks_scope_idx
  on public.hx_integration_checks(scope_type,scope_id,created_at desc);

-- Encrypted credential envelope. Plaintext is accepted only by the Edge Function,
-- encrypted with AES-256-GCM before it reaches this table.
create table if not exists public.hx_integration_secrets (
  id uuid primary key default gen_random_uuid(),
  integration_id uuid not null references public.hx_integrations(id) on delete cascade,
  secret_key text not null default 'provider_credentials'
    check (secret_key = 'provider_credentials'),
  ciphertext text not null check (char_length(ciphertext) between 24 and 100000),
  iv text not null check (char_length(iv) = 16),
  key_version integer not null default 1 check (key_version >= 1),
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (integration_id,secret_key)
);

create index if not exists hx_integration_secrets_integration_idx
  on public.hx_integration_secrets(integration_id);

drop trigger if exists hx_integration_secrets_touch_updated_at on public.hx_integration_secrets;
create trigger hx_integration_secrets_touch_updated_at
before update on public.hx_integration_secrets
for each row execute function public.hx_touch_updated_at();

-- Keep credential readiness distinct from a live, server-verified provider connection.
create or replace function public.hx_guard_integration_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if tg_op = 'INSERT' then
    if new.status in ('credentials_configured','connected','error')
       and coalesce(auth.role(),'') <> 'service_role' then
      raise exception using
        errcode = '42501',
        message = 'Credential readiness and provider connection status can only be set by a trusted server-side runtime.';
    end if;
    return new;
  end if;

  if tg_op = 'UPDATE'
     and new.status is distinct from old.status
     and new.status in ('credentials_configured','connected','error')
     and coalesce(auth.role(),'') <> 'service_role' then
    raise exception using
      errcode = '42501',
      message = 'Credential readiness and provider connection status can only be set by a trusted server-side runtime.';
  end if;
  return new;
end;
$function$;

-- Record scoped events and retain the originating administrator for server-side changes.
create or replace function public.hx_record_integration_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_id uuid;
  v_type text;
  v_summary text;
  v_provider text;
  v_status text;
  v_access text;
  v_environment text;
  v_scope_type text;
  v_scope_id text;
  v_actor uuid;
begin
  if tg_op = 'DELETE' then
    v_id := null;
    v_provider := old.provider_code;
    v_status := old.status;
    v_access := old.access_mode;
    v_environment := old.environment;
    v_scope_type := old.scope_type;
    v_scope_id := old.scope_id;
    v_actor := coalesce(auth.uid(),old.updated_by,old.created_by);
    v_type := 'deleted';
    v_summary := 'Integration record deleted';
  elsif tg_op = 'INSERT' then
    v_id := new.id;
    v_provider := new.provider_code;
    v_status := new.status;
    v_access := new.access_mode;
    v_environment := new.environment;
    v_scope_type := new.scope_type;
    v_scope_id := new.scope_id;
    v_actor := coalesce(auth.uid(),new.created_by);
    v_type := 'created';
    v_summary := 'Integration record created';
  else
    v_id := new.id;
    v_provider := new.provider_code;
    v_status := new.status;
    v_access := new.access_mode;
    v_environment := new.environment;
    v_scope_type := new.scope_type;
    v_scope_id := new.scope_id;
    v_actor := coalesce(auth.uid(),new.updated_by,new.created_by);
    if old.status is distinct from new.status then
      v_type := 'status_changed';
      v_summary := 'Integration status changed';
    else
      v_type := 'updated';
      v_summary := 'Integration metadata updated';
    end if;
  end if;

  insert into public.hx_integration_events(
    integration_id,event_type,summary,details,actor_user_id,scope_type,scope_id
  ) values (
    v_id,v_type,v_summary,
    pg_catalog.jsonb_build_object(
      'provider_code',v_provider,
      'status',v_status,
      'access_mode',v_access,
      'environment',v_environment,
      'scope_type',v_scope_type
    ),
    v_actor,v_scope_type,v_scope_id
  );

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$function$;

-- Replace global-only policies with scope-aware RBAC policies.
drop policy if exists hx_integrations_read on public.hx_integrations;
create policy hx_integrations_read on public.hx_integrations
for select to authenticated
using (
  public.hx_has_permission('integrations.read',scope_type,scope_id)
  or public.hx_has_permission('integrations.manage',scope_type,scope_id)
);

drop policy if exists hx_integrations_insert on public.hx_integrations;
create policy hx_integrations_insert on public.hx_integrations
for insert to authenticated
with check (
  public.hx_has_permission('integrations.manage',scope_type,scope_id)
  and created_by = (select auth.uid())
  and updated_by = (select auth.uid())
);

drop policy if exists hx_integrations_update on public.hx_integrations;
create policy hx_integrations_update on public.hx_integrations
for update to authenticated
using (public.hx_has_permission('integrations.manage',scope_type,scope_id))
with check (
  public.hx_has_permission('integrations.manage',scope_type,scope_id)
  and updated_by = (select auth.uid())
);

drop policy if exists hx_integration_events_read on public.hx_integration_events;
create policy hx_integration_events_read on public.hx_integration_events
for select to authenticated
using (
  public.hx_has_permission('integrations.read',scope_type,scope_id)
  or public.hx_has_permission('integrations.manage',scope_type,scope_id)
);

alter table public.hx_integration_checks enable row level security;
revoke all on public.hx_integration_checks from public,anon,authenticated;
grant select on public.hx_integration_checks to authenticated;
grant select,insert on public.hx_integration_checks to service_role;
grant select,update on public.hx_integrations to service_role;
drop policy if exists hx_integration_checks_read on public.hx_integration_checks;
create policy hx_integration_checks_read on public.hx_integration_checks
for select to authenticated
using (
  public.hx_has_permission('integrations.read',scope_type,scope_id)
  or public.hx_has_permission('integrations.manage',scope_type,scope_id)
);

-- No authenticated or anonymous policy exists for the secret vault.
alter table public.hx_integration_secrets enable row level security;
revoke all on public.hx_integration_secrets from public,anon,authenticated;
grant select,insert,update,delete on public.hx_integration_secrets to service_role;

revoke all on function public.hx_guard_integration_status() from public,anon,authenticated;
revoke all on function public.hx_record_integration_event() from public,anon,authenticated;

comment on table public.hx_integration_checks is
  'Append-only integration configuration/connectivity check history. Safe summaries only; no credentials or provider payloads.';
comment on table public.hx_integration_secrets is
  'Service-role-only encrypted credential envelopes. AES-256-GCM ciphertext; plaintext must never be stored or returned.';
comment on column public.hx_integrations.scope_type is
  'RBAC scope for this connection: global, company, ecosystem, project, department, country or region.';
comment on column public.hx_integrations.scope_id is
  'Opaque scope identifier; empty only for global connections.';

commit;

-- Verification: expected RLS, service-only secret access and scope-aware registry.
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public'
  and c.relname in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_secrets')
order by c.relname;

select tablename,policyname,cmd,roles
from pg_policies
where schemaname='public'
  and tablename in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_secrets')
order by tablename,policyname;

select column_name,data_type,column_default,is_nullable
from information_schema.columns
where table_schema='public'
  and table_name='hx_integrations'
  and column_name in ('scope_type','scope_id','status')
order by ordinal_position;

select conname,pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid='public.hx_integrations'::regclass
  and conname='hx_integrations_status_check';
