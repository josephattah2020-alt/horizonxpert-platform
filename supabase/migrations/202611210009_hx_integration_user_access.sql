begin;

-- HORIZONXPERT ADMIN V2.4.9
-- Per-service, per-administrator access control for the central Integration Hub.
-- Existing integrations keep role-based access unless explicitly switched to individual access.
-- The three priority Google connectors are switched to explicit access; Super Admin retains access.

do $preflight$
begin
  if to_regclass('public.hx_integrations') is null
     or to_regclass('public.hx_integration_events') is null
     or to_regclass('public.hx_integration_checks') is null
     or to_regclass('public.hx_admin_profiles') is null then
    raise exception 'Integration runtime or administrator profiles are missing. Apply and verify V2.4.6 and the administrator foundation first.';
  end if;
  if to_regprocedure('public.hx_has_permission(text,text,text)') is null
     or to_regprocedure('public.hx_has_admin_role(text[])') is null
     or to_regprocedure('public.hx_touch_updated_at()') is null then
    raise exception 'Required HORIZONXPERT RBAC or updated_at functions are missing.';
  end if;
  if to_regclass('public.hx_oauth_states') is null then
    raise exception 'Google OAuth state table is missing. Apply and verify V2.4.7 before V2.4.9.';
  end if;
end;
$preflight$;

alter table public.hx_integrations
  add column if not exists permission_mode text not null default 'role_based';

do $constraints$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.hx_integrations'::regclass
      and conname = 'hx_integrations_permission_mode_check'
  ) then
    alter table public.hx_integrations
      add constraint hx_integrations_permission_mode_check
      check (permission_mode in ('role_based','explicit'));
  end if;
end;
$constraints$;

create table if not exists public.hx_integration_user_permissions (
  id uuid primary key default gen_random_uuid(),
  integration_id uuid not null references public.hx_integrations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  access_level text not null default 'none'
    check (access_level in ('none','read','manage')),
  is_active boolean not null default false,
  expires_at timestamptz,
  granted_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (integration_id,user_id),
  constraint hx_integration_user_permissions_active_check
    check ((access_level = 'none' and is_active = false) or (access_level in ('read','manage') and is_active = true))
);

create index if not exists hx_integration_user_permissions_user_idx
  on public.hx_integration_user_permissions(user_id,is_active,expires_at);
create index if not exists hx_integration_user_permissions_integration_idx
  on public.hx_integration_user_permissions(integration_id,is_active,access_level);

alter table public.hx_integration_user_permissions enable row level security;
revoke all on public.hx_integration_user_permissions from public,anon,authenticated;
grant all on public.hx_integration_user_permissions to service_role;

drop trigger if exists hx_integration_user_permissions_touch_updated_at
  on public.hx_integration_user_permissions;
create trigger hx_integration_user_permissions_touch_updated_at
before update on public.hx_integration_user_permissions
for each row execute function public.hx_touch_updated_at();

-- A creator of a newly-created explicit connector receives manage access to that connector only.
create or replace function public.hx_seed_integration_creator_access()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if new.permission_mode = 'explicit'
     and new.created_by is not null
     and exists (
       select 1 from public.hx_admin_profiles p
       where p.user_id = new.created_by and p.status = 'active'
     ) then
    insert into public.hx_integration_user_permissions(
      integration_id,user_id,access_level,is_active,granted_by,updated_by
    ) values (
      new.id,new.created_by,'manage',true,new.created_by,new.created_by
    ) on conflict (integration_id,user_id) do nothing;
  end if;
  return new;
end;
$function$;

drop trigger if exists hx_integrations_seed_creator_access on public.hx_integrations;
create trigger hx_integrations_seed_creator_access
after insert on public.hx_integrations
for each row execute function public.hx_seed_integration_creator_access();
revoke all on function public.hx_seed_integration_creator_access() from public,anon,authenticated;

-- Explicit access replaces role-based access for a connector. Super Admin is the recovery authority.
create or replace function public.hx_can_access_integration(
  _integration_id uuid,
  _required_level text default 'read'
)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_user_id uuid := (select auth.uid());
  v_mode text;
  v_scope_type text;
  v_scope_id text;
  v_access_level text;
begin
  if v_user_id is null or _integration_id is null
     or _required_level is null or _required_level not in ('read','manage') then
    return false;
  end if;

  if public.hx_has_admin_role(array['super_admin']::text[]) then
    return true;
  end if;
  if not exists (select 1 from public.hx_admin_profiles p where p.user_id = v_user_id and p.status = 'active') then
    return false;
  end if;

  select i.permission_mode,i.scope_type,i.scope_id
    into v_mode,v_scope_type,v_scope_id
  from public.hx_integrations i
  where i.id = _integration_id;

  if not found then
    return false;
  end if;

  if v_mode = 'explicit' then
    select p.access_level
      into v_access_level
    from public.hx_integration_user_permissions p
    where p.integration_id = _integration_id
      and p.user_id = v_user_id
      and p.is_active = true
      and (p.expires_at is null or p.expires_at > now());

    if _required_level = 'manage' then
      return coalesce(v_access_level = 'manage',false);
    end if;
    return coalesce(v_access_level in ('read','manage'),false);
  end if;

  if _required_level = 'manage' then
    return public.hx_has_permission('integrations.manage',v_scope_type,v_scope_id);
  end if;
  return public.hx_has_permission('integrations.read',v_scope_type,v_scope_id)
      or public.hx_has_permission('integrations.manage',v_scope_type,v_scope_id);
end;
$function$;

-- Surface the Integrations menu to administrators who have at least one explicit service grant.
create or replace function public.hx_my_admin_capabilities()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$
  with active_roles as (
    select p.role as code, 'global'::text as scope_type, ''::text as scope_id
    from public.hx_admin_profiles p
    where p.user_id = (select auth.uid()) and p.status = 'active'
    union all
    select r.code, a.scope_type, a.scope_id
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    where a.user_id = (select auth.uid()) and a.status = 'active'
      and (a.expires_at is null or a.expires_at > now()) and r.is_active = true
  ),
  effective_permissions as (
    select distinct p.code
    from active_roles ar
    join public.hx_admin_roles r on r.code = ar.code and r.is_active = true
    join public.hx_role_permissions rp on rp.role_id = r.id
    join public.hx_permissions p on p.id = rp.permission_id and p.is_active = true
    where ar.scope_type = 'global'
    union
    select 'integrations.read'::text
    where exists (
      select 1
      from public.hx_integration_user_permissions ip
      join public.hx_integrations i on i.id = ip.integration_id
      join public.hx_admin_profiles ap on ap.user_id = ip.user_id and ap.status = 'active'
      where ip.user_id = (select auth.uid()) and ip.is_active = true
        and (ip.expires_at is null or ip.expires_at > now())
        and i.permission_mode = 'explicit'
    )
  )
  select pg_catalog.jsonb_build_object(
    'is_admin', exists(select 1 from active_roles),
    'roles', coalesce((select pg_catalog.jsonb_agg(distinct code) from active_roles), '[]'::jsonb),
    'permissions', coalesce((select pg_catalog.jsonb_agg(code order by code) from effective_permissions), '[]'::jsonb)
  );
$function$;
revoke all on function public.hx_my_admin_capabilities() from public,anon;
grant execute on function public.hx_my_admin_capabilities() to authenticated;

-- The Super Admin alone controls per-service access assignments and the permission mode.
create or replace function public.hx_list_integration_user_access(_integration_id uuid)
returns table(
  user_id uuid,
  email text,
  full_name text,
  admin_role text,
  admin_status text,
  access_level text,
  is_active boolean,
  expires_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $function$
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if not exists (select 1 from public.hx_integrations i where i.id = _integration_id) then
    raise exception 'Integration not found' using errcode = 'P0002';
  end if;

  return query
  select p.user_id,p.email,p.full_name,p.role,p.status,
         coalesce(a.access_level,'none')::text,
         coalesce(a.is_active,false),a.expires_at
  from public.hx_admin_profiles p
  left join public.hx_integration_user_permissions a
    on a.integration_id = _integration_id and a.user_id = p.user_id
  where p.status = 'active'
  order by p.full_name,p.email;
end;
$function$;

create or replace function public.hx_set_integration_user_access(
  _integration_id uuid,
  _target_user_id uuid,
  _access_level text,
  _expires_at timestamptz default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_actor uuid := (select auth.uid());
  v_scope_type text;
  v_scope_id text;
  v_active boolean;
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if _integration_id is null or _target_user_id is null then
    raise exception 'Integration and target administrator are required' using errcode = '22004';
  end if;
  if _access_level is null or _access_level not in ('none','read','manage') then
    raise exception 'Invalid integration access level' using errcode = '22023';
  end if;
  if _expires_at is not null and _expires_at <= now() then
    raise exception 'Access expiration must be in the future' using errcode = '22023';
  end if;
  if not exists (select 1 from public.hx_admin_profiles p where p.user_id = _target_user_id and p.status = 'active') then
    raise exception 'Target user must have an active administrator profile' using errcode = '23514';
  end if;

  select i.scope_type,i.scope_id into v_scope_type,v_scope_id
  from public.hx_integrations i where i.id = _integration_id;
  if not found then
    raise exception 'Integration not found' using errcode = 'P0002';
  end if;

  v_active := _access_level <> 'none';
  insert into public.hx_integration_user_permissions(
    integration_id,user_id,access_level,is_active,expires_at,granted_by,updated_by
  ) values (
    _integration_id,_target_user_id,_access_level,v_active,_expires_at,v_actor,v_actor
  )
  on conflict (integration_id,user_id) do update set
    access_level = excluded.access_level,
    is_active = excluded.is_active,
    expires_at = excluded.expires_at,
    updated_by = excluded.updated_by;

  insert into public.hx_integration_events(
    integration_id,event_type,summary,details,actor_user_id,scope_type,scope_id
  ) values (
    _integration_id,'updated','Integration user access updated',
    pg_catalog.jsonb_build_object(
      'target_user_id',_target_user_id,
      'access_level',_access_level,
      'expires_at',_expires_at
    ),v_actor,v_scope_type,v_scope_id
  );
  return true;
end;
$function$;

create or replace function public.hx_set_integration_permission_mode(
  _integration_id uuid,
  _permission_mode text
)
returns text
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if _permission_mode is null or _permission_mode not in ('role_based','explicit') then
    raise exception 'Invalid integration permission mode' using errcode = '22023';
  end if;
  update public.hx_integrations
  set permission_mode = _permission_mode,
      updated_by = (select auth.uid())
  where id = _integration_id;
  if not found then
    raise exception 'Integration not found' using errcode = 'P0002';
  end if;
  return _permission_mode;
end;
$function$;

-- Preserve existing access model for other connectors; require individual grants for the three Google services.
update public.hx_integrations
set permission_mode = 'explicit', updated_at = now()
where provider_code in ('google_analytics','google_search_console','google_business_profile')
  and permission_mode <> 'explicit';

-- Apply per-service authorization consistently to records, audit events and safe check history.
drop policy if exists hx_integrations_read on public.hx_integrations;
create policy hx_integrations_read on public.hx_integrations
for select to authenticated
using (public.hx_can_access_integration(id,'read'));

drop policy if exists hx_integrations_update on public.hx_integrations;
create policy hx_integrations_update on public.hx_integrations
for update to authenticated
using (public.hx_can_access_integration(id,'manage'))
with check (
  public.hx_can_access_integration(id,'manage')
  and updated_by = (select auth.uid())
);

drop policy if exists hx_integration_events_read on public.hx_integration_events;
create policy hx_integration_events_read on public.hx_integration_events
for select to authenticated
using (
  (integration_id is not null and public.hx_can_access_integration(integration_id,'read'))
  or (integration_id is null and (
    public.hx_has_permission('integrations.read',scope_type,scope_id)
    or public.hx_has_permission('integrations.manage',scope_type,scope_id)
  ))
);

drop policy if exists hx_integration_checks_read on public.hx_integration_checks;
create policy hx_integration_checks_read on public.hx_integration_checks
for select to authenticated
using (
  (integration_id is not null and public.hx_can_access_integration(integration_id,'read'))
  or (integration_id is null and (
    public.hx_has_permission('integrations.read',scope_type,scope_id)
    or public.hx_has_permission('integrations.manage',scope_type,scope_id)
  ))
);

revoke all on function public.hx_can_access_integration(uuid,text) from public,anon;
revoke all on function public.hx_list_integration_user_access(uuid) from public,anon;
revoke all on function public.hx_set_integration_user_access(uuid,uuid,text,timestamptz) from public,anon;
revoke all on function public.hx_set_integration_permission_mode(uuid,text) from public,anon;
grant execute on function public.hx_can_access_integration(uuid,text) to authenticated,service_role;
grant execute on function public.hx_list_integration_user_access(uuid) to authenticated;
grant execute on function public.hx_set_integration_user_access(uuid,uuid,text,timestamptz) to authenticated;
grant execute on function public.hx_set_integration_permission_mode(uuid,text) to authenticated;

comment on column public.hx_integrations.permission_mode is
  'role_based preserves scoped RBAC; explicit requires a per-administrator grant for this connector. Super Admin retains recovery access.';
comment on table public.hx_integration_user_permissions is
  'Per-integration administrator access assignments. Direct client table access is revoked; only guarded SECURITY DEFINER RPCs may read or change assignments.';
comment on function public.hx_can_access_integration(uuid,text) is
  'Effective per-service access check used by RLS and trusted OAuth actions.';

commit;

-- Verification summary
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public'
  and c.relname in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_user_permissions')
order by c.relname;

select provider_code,permission_mode,count(*) as records
from public.hx_integrations
where provider_code in ('google_analytics','google_search_console','google_business_profile')
group by provider_code,permission_mode
order by provider_code;

select proname as function_name,pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public'
  and proname in ('hx_can_access_integration','hx_list_integration_user_access','hx_set_integration_user_access','hx_set_integration_permission_mode')
order by proname;

select grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name='hx_integration_user_permissions'
  and grantee in ('anon','authenticated','service_role')
order by grantee,privilege_type;
