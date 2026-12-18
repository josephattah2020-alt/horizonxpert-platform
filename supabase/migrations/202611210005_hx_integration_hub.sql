begin;

-- HORIZONXPERT ADMIN V2.4.4 — Integration Hub foundation.
-- Stores connection metadata only. API keys, OAuth tokens and secrets are never stored here.

do $preflight$
begin
  if to_regclass('public.hx_admin_roles') is null
     or to_regclass('public.hx_permissions') is null
     or to_regclass('public.hx_role_permissions') is null
     or to_regprocedure('public.hx_has_permission(text,text,text)') is null then
    raise exception 'HORIZONXPERT RBAC V2 is missing. Apply and verify the existing RBAC migration before this migration.';
  end if;
  if to_regprocedure('public.hx_touch_updated_at()') is null then
    raise exception 'Required function public.hx_touch_updated_at() is missing.';
  end if;
end;
$preflight$;

insert into public.hx_permissions(code,module,name,description,is_system,is_active)
values
  ('integrations.read','integrations','Consulter les intégrations','Consulter le registre des connecteurs et leurs événements.',true,true),
  ('integrations.manage','integrations','Gérer les intégrations','Créer et administrer les fiches de connexion non secrètes.',true,true)
on conflict (code) do update
set module = excluded.module,
    name = excluded.name,
    description = excluded.description,
    is_system = true,
    is_active = true;

-- Least-privilege role matrix: auditors can read; technical and central admins can manage.
insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id
from public.hx_admin_roles r
join public.hx_permissions p on p.code = 'integrations.read' and p.is_active = true
where r.code in ('super_admin','admin_general','admin_technical','auditor')
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id
from public.hx_admin_roles r
join public.hx_permissions p on p.code = 'integrations.manage' and p.is_active = true
where r.code in ('super_admin','admin_general','admin_technical')
on conflict do nothing;

create table if not exists public.hx_integrations (
  id uuid primary key default gen_random_uuid(),
  provider_code text not null check (provider_code in (
    'woocommerce','google_analytics','google_search_console','meta_ads',
    'whatsapp_business','canva','other_api'
  )),
  display_name text not null check (char_length(btrim(display_name)) between 2 and 100),
  base_url text,
  account_label text check (account_label is null or char_length(account_label) <= 120),
  environment text not null default 'development'
    check (environment in ('development','staging','production')),
  access_mode text not null default 'read_only'
    check (access_mode = 'read_only'),
  status text not null default 'draft'
    check (status in ('draft','awaiting_credentials','connected','error','disabled')),
  last_checked_at timestamptz,
  last_success_at timestamptz,
  last_error_code text check (last_error_code is null or char_length(last_error_code) <= 80),
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hx_integrations_https_url_check check (
    base_url is null or (
      base_url ~ '^https://[^/?#]+(/[^?#]*)?$'
      and position('@' in base_url) = 0
    )
  )
);

create index if not exists hx_integrations_provider_status_idx
  on public.hx_integrations(provider_code,status);
create index if not exists hx_integrations_environment_idx
  on public.hx_integrations(environment);

create table if not exists public.hx_integration_events (
  id uuid primary key default gen_random_uuid(),
  integration_id uuid references public.hx_integrations(id) on delete set null,
  event_type text not null check (event_type in ('created','updated','status_changed','deleted')),
  summary text not null check (char_length(summary) between 2 and 240),
  details jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object'),
  actor_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists hx_integration_events_created_idx
  on public.hx_integration_events(created_at desc);
create index if not exists hx_integration_events_integration_idx
  on public.hx_integration_events(integration_id,created_at desc);

create or replace function public.hx_guard_integration_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if (
    (tg_op = 'INSERT' and new.status in ('connected','error'))
    or (tg_op = 'UPDATE' and new.status is distinct from old.status and new.status in ('connected','error'))
  ) and coalesce(auth.role(),'') <> 'service_role' then
    raise exception using
      errcode = '42501',
      message = 'Connection status can only be set by a trusted server-side connector.';
  end if;
  return new;
end;
$function$;

create or replace function public.hx_set_integration_actor()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if coalesce(auth.role(),'') = 'authenticated' then
    if tg_op = 'INSERT' then
      new.created_by := auth.uid();
    else
      new.created_by := old.created_by;
    end if;
    new.updated_by := auth.uid();
  end if;
  return new;
end;
$function$;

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
begin
  if tg_op = 'DELETE' then
    v_id := null;
    v_provider := old.provider_code;
    v_status := old.status;
    v_access := old.access_mode;
    v_environment := old.environment;
    v_type := 'deleted';
    v_summary := 'Integration record deleted';
  elsif tg_op = 'INSERT' then
    v_id := new.id;
    v_provider := new.provider_code;
    v_status := new.status;
    v_access := new.access_mode;
    v_environment := new.environment;
    v_type := 'created';
    v_summary := 'Integration record created';
  else
    v_id := new.id;
    v_provider := new.provider_code;
    v_status := new.status;
    v_access := new.access_mode;
    v_environment := new.environment;
    if old.status is distinct from new.status then
      v_type := 'status_changed';
      v_summary := 'Integration status changed';
    else
      v_type := 'updated';
      v_summary := 'Integration metadata updated';
    end if;
  end if;

  insert into public.hx_integration_events(
    integration_id,event_type,summary,details,actor_user_id
  ) values (
    v_id,v_type,v_summary,
    pg_catalog.jsonb_build_object(
      'provider_code',v_provider,
      'status',v_status,
      'access_mode',v_access,
      'environment',v_environment
    ),
    auth.uid()
  );

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$function$;

drop trigger if exists hx_integrations_touch_updated_at on public.hx_integrations;
create trigger hx_integrations_touch_updated_at
before update on public.hx_integrations
for each row execute function public.hx_touch_updated_at();

drop trigger if exists hx_integrations_guard_status on public.hx_integrations;
create trigger hx_integrations_guard_status
before insert or update on public.hx_integrations
for each row execute function public.hx_guard_integration_status();

drop trigger if exists hx_integrations_set_actor on public.hx_integrations;
create trigger hx_integrations_set_actor
before insert or update on public.hx_integrations
for each row execute function public.hx_set_integration_actor();

drop trigger if exists hx_integrations_record_event on public.hx_integrations;
create trigger hx_integrations_record_event
after insert or update or delete on public.hx_integrations
for each row execute function public.hx_record_integration_event();

alter table public.hx_integrations enable row level security;
alter table public.hx_integration_events enable row level security;

revoke all on public.hx_integrations,public.hx_integration_events from anon,authenticated;
grant select,insert,update on public.hx_integrations to authenticated;
grant select on public.hx_integration_events to authenticated;

-- Read access is separate from connection-management rights.
drop policy if exists hx_integrations_read on public.hx_integrations;
create policy hx_integrations_read on public.hx_integrations
for select to authenticated
using (
  public.hx_has_permission('integrations.read','global','')
  or public.hx_has_permission('integrations.manage','global','')
);

drop policy if exists hx_integrations_insert on public.hx_integrations;
create policy hx_integrations_insert on public.hx_integrations
for insert to authenticated
with check (
  public.hx_has_permission('integrations.manage','global','')
  and created_by = (select auth.uid())
  and updated_by = (select auth.uid())
);

drop policy if exists hx_integrations_update on public.hx_integrations;
create policy hx_integrations_update on public.hx_integrations
for update to authenticated
using (public.hx_has_permission('integrations.manage','global',''))
with check (
  public.hx_has_permission('integrations.manage','global','')
  and updated_by = (select auth.uid())
);

drop policy if exists hx_integration_events_read on public.hx_integration_events;
create policy hx_integration_events_read on public.hx_integration_events
for select to authenticated
using (
  public.hx_has_permission('integrations.read','global','')
  or public.hx_has_permission('integrations.manage','global','')
);

revoke all on function public.hx_guard_integration_status() from public,anon,authenticated;
revoke all on function public.hx_set_integration_actor() from public,anon,authenticated;
revoke all on function public.hx_record_integration_event() from public,anon,authenticated;

comment on table public.hx_integrations is
  'HORIZONXPERT Integration Hub registry. Metadata only; never store API keys, OAuth tokens or secrets.';
comment on table public.hx_integration_events is
  'Append-only audit trail for Integration Hub registry changes. Event details intentionally exclude credentials and endpoint URLs.';

commit;

-- Verification: expected two tables, RLS enabled, read/manage permissions and four policies.
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c
join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public'
  and c.relname in ('hx_integrations','hx_integration_events')
order by c.relname;

select code,module,is_active
from public.hx_permissions
where code in ('integrations.read','integrations.manage')
order by code;

select policyname,tablename,cmd,roles
from pg_policies
where schemaname='public'
  and tablename in ('hx_integrations','hx_integration_events')
order by tablename,policyname;
