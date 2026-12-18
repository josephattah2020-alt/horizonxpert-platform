-- HORIZONXPERT ADMIN V2.4.11 CANDIDATE — RBAC SCOPE ENFORCEMENT
-- NOT YET A VERSIONED MIGRATION. DO NOT EXECUTE until the P0 live audit is reviewed.
-- The source tree contains a duplicate historical migration prefix (202611200001).
-- This file is a review candidate; after the live ledger is reconciled, move it into
-- supabase/migrations with a unique version and update the migration ledger plan.
--
-- Target: the dedicated HORIZONXPERT Supabase project ONLY. Never EQUIPMALL.
-- Changes are transactional. Preflight checks abort before any change if prerequisites
-- are absent. No secrets or credential values are read.
--
-- Scope mapping for the current project schema:
--   global     -> all projects
--   project    -> hx_projects.id (UUID)
--   country    -> hx_projects.country_code (ISO alpha-2)
--   pole       -> hx_projects.pole_code (e.g. P1)
--   ecosystem  -> hx_projects.ecosystem_slug (lowercase slug)
-- Region/organization/department assignments remain valid in the role catalogue,
-- but are not yet mapped to project records because the current project schema has
-- no corresponding normalized region/organization/department keys.

begin;

do $preflight$
begin
  if to_regclass('public.hx_admin_profiles') is null
     or to_regclass('public.hx_admin_roles') is null
     or to_regclass('public.hx_role_permissions') is null
     or to_regclass('public.hx_permissions') is null
     or to_regclass('public.hx_admin_role_assignments') is null
     or to_regclass('public.hx_admin_audit_logs') is null
     or to_regclass('public.hx_strategic_poles') is null
     or to_regclass('public.hx_projects') is null
     or to_regclass('public.hx_project_milestones') is null
     or to_regclass('public.hx_project_risks') is null
     or to_regclass('public.hx_project_financials') is null
     or to_regclass('public.hx_integrations') is null
     or to_regclass('public.hx_integration_user_permissions') is null then
    raise exception 'P0 preflight failed: one or more required HORIZONXPERT tables are missing.';
  end if;

  if to_regprocedure('public.hx_has_admin_role(text[])') is null
     or to_regprocedure('public.hx_has_permission(text,text,text)') is null then
    raise exception 'P0 preflight failed: required RBAC functions are missing.';
  end if;

  if exists (
    select 1
    from pg_catalog.pg_policies p
    where p.schemaname = 'public'
      and p.tablename in (
        'hx_projects','hx_project_milestones','hx_project_risks','hx_project_financials'
      )
      and p.policyname not in (
        'hx_projects_select','hx_projects_insert','hx_projects_update','hx_projects_delete',
        'hx_project_milestones_select','hx_project_milestones_insert',
        'hx_project_milestones_update','hx_project_milestones_delete',
        'hx_project_risks_select','hx_project_risks_insert',
        'hx_project_risks_update','hx_project_risks_delete',
        'hx_project_financials_select','hx_project_financials_insert',
        'hx_project_financials_update','hx_project_financials_delete'
      )
  ) then
    raise exception 'P0 preflight failed: unreviewed RLS policies exist on project tables; inspect them before proceeding.';
  end if;

  if (
    select count(*)
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'hx_projects'
      and column_name in ('id','country_code','pole_code','ecosystem_slug','created_by','updated_by')
  ) <> 6 then
    raise exception 'P0 preflight failed: project scope columns are incomplete.';
  end if;

  if (
    select count(*)
    from information_schema.columns
    where table_schema = 'public'
      and table_name in ('hx_project_milestones','hx_project_risks','hx_project_financials')
      and column_name in ('project_id','created_by','updated_by')
  ) <> 9 then
    raise exception 'P0 preflight failed: one or more project delivery tables lack required ownership columns.';
  end if;

  if (
    select count(*)
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'hx_strategic_poles'
      and column_name in ('code','is_active')
  ) <> 2 then
    raise exception 'P0 preflight failed: strategic pole registry columns are incomplete.';
  end if;

  if (
    select count(*)
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'hx_admin_audit_logs'
      and column_name in ('actor_user_id','action','entity_type','entity_id','details')
  ) <> 5 then
    raise exception 'P0 preflight failed: administrator audit log columns are incomplete.';
  end if;
end;
$preflight$;

-- A suspended or inactive administrator profile must disable every delegated
-- assignment immediately, even if old assignment rows remain active.
create or replace function public.hx_has_admin_role(_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.hx_admin_profiles p
    where p.user_id = (select auth.uid())
      and p.status = 'active'
      and p.role = any(_roles)
  )
  or exists (
    select 1
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    where a.user_id = (select auth.uid())
      and a.status = 'active'
      and a.scope_type = 'global'
      and (a.expires_at is null or a.expires_at > now())
      and r.is_active = true
      and r.code = any(_roles)
      and exists (
        select 1
        from public.hx_admin_profiles ap
        where ap.user_id = a.user_id
          and ap.status = 'active'
      )
  );
$function$;

create or replace function public.hx_has_permission(
  _permission_code text,
  _scope_type text default 'global',
  _scope_id text default ''
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  with active_roles as (
    select p.role as code, 'global'::text as scope_type, ''::text as scope_id
    from public.hx_admin_profiles p
    where p.user_id = (select auth.uid())
      and p.status = 'active'
    union all
    select r.code, a.scope_type, a.scope_id
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    where a.user_id = (select auth.uid())
      and a.status = 'active'
      and (a.expires_at is null or a.expires_at > now())
      and r.is_active = true
      and exists (
        select 1
        from public.hx_admin_profiles ap
        where ap.user_id = a.user_id
          and ap.status = 'active'
      )
  )
  select exists (
    select 1
    from active_roles ar
    join public.hx_admin_roles r
      on r.code = ar.code
     and r.is_active = true
    join public.hx_role_permissions rp
      on rp.role_id = r.id
    join public.hx_permissions p
      on p.id = rp.permission_id
     and p.is_active = true
    where p.code = _permission_code
      and (
        ar.scope_type = 'global'
        or (
          ar.scope_type = coalesce(_scope_type, '')
          and case ar.scope_type
            when 'country' then
              pg_catalog.upper(pg_catalog.btrim(ar.scope_id))
                = pg_catalog.upper(pg_catalog.btrim(coalesce(_scope_id, '')))
            when 'pole' then
              pg_catalog.upper(pg_catalog.btrim(ar.scope_id))
                = pg_catalog.upper(pg_catalog.btrim(coalesce(_scope_id, '')))
            when 'ecosystem' then
              pg_catalog.lower(pg_catalog.btrim(ar.scope_id))
                = pg_catalog.lower(pg_catalog.btrim(coalesce(_scope_id, '')))
            when 'project' then
              pg_catalog.lower(pg_catalog.btrim(ar.scope_id))
                = pg_catalog.lower(pg_catalog.btrim(coalesce(_scope_id, '')))
            else ar.scope_id = coalesce(_scope_id, '')
          end
        )
      )
  );
$function$;

revoke all on function public.hx_has_admin_role(text[]) from public, anon;
revoke all on function public.hx_has_permission(text,text,text) from public, anon;
grant execute on function public.hx_has_admin_role(text[]) to authenticated, service_role;
grant execute on function public.hx_has_permission(text,text,text) to authenticated, service_role;

-- One authoritative row-level permission evaluator for the project portfolio.
create or replace function public.hx_project_has_permission(
  _project_id uuid,
  _permission_code text
)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_country_code text;
  v_pole_code text;
  v_ecosystem_slug text;
begin
  if (select auth.uid()) is null or _project_id is null then
    return false;
  end if;

  if _permission_code not in (
    'projects.read',
    'projects.manage',
    'projects.delete',
    'projects.milestones.manage',
    'projects.risks.manage',
    'projects.financials.read',
    'projects.financials.manage'
  ) then
    return false;
  end if;

  -- Preserve the existing emergency/governance boundary for the Super Admin.
  if public.hx_has_admin_role(array['super_admin']::text[]) then
    return true;
  end if;

  select p.country_code, p.pole_code, p.ecosystem_slug
  into v_country_code, v_pole_code, v_ecosystem_slug
  from public.hx_projects p
  where p.id = _project_id;

  if not found then
    return false;
  end if;

  return
    public.hx_has_permission(_permission_code, 'project', _project_id::text)
    or (
      nullif(pg_catalog.btrim(v_country_code), '') is not null
      and public.hx_has_permission(
        _permission_code, 'country', pg_catalog.upper(pg_catalog.btrim(v_country_code))
      )
    )
    or (
      nullif(pg_catalog.btrim(v_pole_code), '') is not null
      and public.hx_has_permission(
        _permission_code, 'pole', pg_catalog.upper(pg_catalog.btrim(v_pole_code))
      )
    )
    or (
      nullif(pg_catalog.btrim(v_ecosystem_slug), '') is not null
      and public.hx_has_permission(
        _permission_code, 'ecosystem', pg_catalog.lower(pg_catalog.btrim(v_ecosystem_slug))
      )
    );
end;
$function$;

-- Project-scoped assignments cannot create a new project before it has an ID.
-- Creation is allowed only through global, country, pole or ecosystem scope.
create or replace function public.hx_can_create_project(
  _country_code text,
  _pole_code text,
  _ecosystem_slug text
)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $function$
begin
  if (select auth.uid()) is null then
    return false;
  end if;

  if public.hx_has_admin_role(array['super_admin']::text[]) then
    return true;
  end if;

  return
    public.hx_has_permission('projects.manage', 'global', '')
    or (
      nullif(pg_catalog.btrim(_country_code), '') is not null
      and public.hx_has_permission(
        'projects.manage', 'country', pg_catalog.upper(pg_catalog.btrim(_country_code))
      )
    )
    or (
      nullif(pg_catalog.btrim(_pole_code), '') is not null
      and public.hx_has_permission(
        'projects.manage', 'pole', pg_catalog.upper(pg_catalog.btrim(_pole_code))
      )
    )
    or (
      nullif(pg_catalog.btrim(_ecosystem_slug), '') is not null
      and public.hx_has_permission(
        'projects.manage', 'ecosystem', pg_catalog.lower(pg_catalog.btrim(_ecosystem_slug))
      )
    );
end;
$function$;

-- Expose scoped permission metadata to the frontend without changing the
-- existing global "permissions" array consumed by older UI components.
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
    where p.user_id = (select auth.uid())
      and p.status = 'active'
    union all
    select r.code, a.scope_type, a.scope_id
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    join public.hx_admin_profiles ap
      on ap.user_id = a.user_id
     and ap.status = 'active'
    where a.user_id = (select auth.uid())
      and a.status = 'active'
      and (a.expires_at is null or a.expires_at > now())
      and r.is_active = true
  ),
  permission_scopes as (
    select distinct p.code, ar.scope_type, ar.scope_id
    from active_roles ar
    join public.hx_admin_roles r
      on r.code = ar.code
     and r.is_active = true
    join public.hx_role_permissions rp
      on rp.role_id = r.id
    join public.hx_permissions p
      on p.id = rp.permission_id
     and p.is_active = true
  ),
  effective_permissions as (
    select distinct ps.code
    from permission_scopes ps
    where ps.scope_type = 'global'
    union
    select 'integrations.read'::text
    where exists (
      select 1
      from public.hx_integration_user_permissions ip
      join public.hx_integrations i on i.id = ip.integration_id
      join public.hx_admin_profiles ap
        on ap.user_id = ip.user_id
       and ap.status = 'active'
      where ip.user_id = (select auth.uid())
        and ip.is_active = true
        and (ip.expires_at is null or ip.expires_at > now())
        and i.permission_mode = 'explicit'
    )
  )
  select pg_catalog.jsonb_build_object(
    'is_admin', exists(select 1 from active_roles),
    'roles', coalesce(
      (select pg_catalog.jsonb_agg(distinct code) from active_roles),
      '[]'::jsonb
    ),
    'permissions', coalesce(
      (select pg_catalog.jsonb_agg(code order by code) from effective_permissions),
      '[]'::jsonb
    ),
    'permission_scopes', coalesce(
      (
        select pg_catalog.jsonb_agg(
          pg_catalog.jsonb_build_object(
            'code', ps.code,
            'scope_type', ps.scope_type,
            'scope_id', ps.scope_id
          )
          order by ps.code, ps.scope_type, ps.scope_id
        )
        from permission_scopes ps
      ),
      '[]'::jsonb
    )
  );
$function$;

-- Reconcile the live RPC with the scope selector already present in the UI.
-- The existing live definition supplied for review omitted 'pole' from its
-- allow-list. Keep the existing supported scope types and add pole.
create or replace function public.hx_assign_admin_role(
  _target_user_id uuid,
  _role_id uuid,
  _scope_type text default 'global',
  _scope_id text default '',
  _expires_at timestamp with time zone default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_code text;
  v_active boolean;
  v_assignment_id uuid;
  v_scope_id text;
  v_scope_type text;
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super Admin permission required' using errcode = '42501';
  end if;

  if not exists (
    select 1 from auth.users where id = _target_user_id
  ) then
    raise exception 'Target user not found' using errcode = 'P0002';
  end if;

  if not exists (
    select 1 from public.hx_admin_profiles p
    where p.user_id = _target_user_id
      and p.status = 'active'
  ) then
    raise exception 'Target user must have an active administrator profile' using errcode = '23514';
  end if;

  select coalesce(
    nullif(pg_catalog.lower(pg_catalog.btrim(_scope_type)), ''),
    'global'
  )
  into v_scope_type;

  if v_scope_type not in (
    'global','ecosystem','country','pole','region','project','organization','department'
  ) then
    raise exception 'Invalid assignment scope' using errcode = '22023';
  end if;

  if v_scope_type = 'global' then
    if coalesce(_scope_id, '') <> '' then
      raise exception 'Global scope must have an empty scope ID' using errcode = '22023';
    end if;
    v_scope_id := '';
  else
    v_scope_id := pg_catalog.btrim(coalesce(_scope_id, ''));
    if v_scope_id = '' then
      raise exception 'Scope ID is required' using errcode = '22023';
    end if;

    if v_scope_type = 'country' then
      v_scope_id := pg_catalog.upper(v_scope_id);
      if v_scope_id !~ '^[A-Z]{2}$' then
        raise exception 'Country scope must use an ISO alpha-2 code' using errcode = '22023';
      end if;
    elsif v_scope_type = 'pole' then
      v_scope_id := pg_catalog.upper(v_scope_id);
      if not exists (
        select 1 from public.hx_strategic_poles p
        where p.code = v_scope_id and p.is_active = true
      ) then
        raise exception 'Active strategic pole not found' using errcode = 'P0002';
      end if;
    elsif v_scope_type = 'ecosystem' then
      v_scope_id := pg_catalog.lower(v_scope_id);
      if v_scope_id !~ '^[a-z0-9]+([\-][a-z0-9]+)*$' then
        raise exception 'Ecosystem scope must be a lowercase slug' using errcode = '22023';
      end if;
    elsif v_scope_type = 'project' then
      begin
        v_scope_id := (v_scope_id::uuid)::text;
      exception when invalid_text_representation then
        raise exception 'Project scope must be a valid UUID' using errcode = '22023';
      end;
      if not exists (
        select 1 from public.hx_projects p where p.id = v_scope_id::uuid
      ) then
        raise exception 'Project scope target not found' using errcode = 'P0002';
      end if;
    end if;
  end if;

  select code, is_active
  into v_code, v_active
  from public.hx_admin_roles
  where id = _role_id;

  if not found or not v_active then
    raise exception 'Role not found or inactive' using errcode = 'P0002';
  end if;

  if v_code = 'super_admin' then
    raise exception 'Use the protected primary Super Admin workflow' using errcode = '22023';
  end if;

  if _expires_at is not null and _expires_at <= now() then
    raise exception 'Expiration must be in the future' using errcode = '22023';
  end if;

  insert into public.hx_admin_role_assignments (
    user_id, role_id, scope_type, scope_id, status, assigned_by, expires_at
  )
  values (
    _target_user_id, _role_id, v_scope_type, v_scope_id, 'active',
    (select auth.uid()), _expires_at
  )
  on conflict (user_id, role_id, scope_type, scope_id)
  do update set
    status = 'active',
    assigned_by = excluded.assigned_by,
    expires_at = excluded.expires_at,
    updated_at = now()
  returning id into v_assignment_id;

  -- The audit trigger is preferred. Add a fallback only when that trigger is absent.
  if not exists (
    select 1
    from pg_catalog.pg_trigger t
    join pg_catalog.pg_proc p on p.oid = t.tgfoid
    where t.tgrelid = 'public.hx_admin_role_assignments'::regclass
      and not t.tgisinternal
      and p.proname = 'hx_audit_admin_role_assignment_change'
  ) then
    insert into public.hx_admin_audit_logs (
      actor_user_id, action, entity_type, entity_id, details
    )
    values (
      (select auth.uid()),
      'admin_role.assigned',
      'admin_role_assignment',
      v_assignment_id::text,
      pg_catalog.jsonb_build_object(
        'user_id', _target_user_id,
        'role_code', v_code,
        'scope_type', v_scope_type,
        'scope_id', v_scope_id,
        'expires_at', _expires_at
      )
    );
  end if;

  return v_assignment_id;
end;
$function$;

-- Least-privilege execution grants for the helpers and capability RPC.
revoke all on function public.hx_project_has_permission(uuid,text) from public, anon;
revoke all on function public.hx_can_create_project(text,text,text) from public, anon;
revoke all on function public.hx_my_admin_capabilities() from public, anon;
revoke all on function public.hx_assign_admin_role(uuid,uuid,text,text,timestamptz) from public, anon;
grant execute on function public.hx_project_has_permission(uuid,text) to authenticated, service_role;
grant execute on function public.hx_can_create_project(text,text,text) to authenticated, service_role;
grant execute on function public.hx_my_admin_capabilities() to authenticated, service_role;
grant execute on function public.hx_assign_admin_role(uuid,uuid,text,text,timestamptz) to authenticated, service_role;

-- RLS is enabled but not forced, preserving the existing service_role operational model.
alter table public.hx_projects enable row level security;
alter table public.hx_project_milestones enable row level security;
alter table public.hx_project_risks enable row level security;
alter table public.hx_project_financials enable row level security;

-- Projects.
drop policy if exists hx_projects_select on public.hx_projects;
create policy hx_projects_select on public.hx_projects
for select to authenticated
using (public.hx_project_has_permission(id, 'projects.read'));

drop policy if exists hx_projects_insert on public.hx_projects;
create policy hx_projects_insert on public.hx_projects
for insert to authenticated
with check (
  public.hx_can_create_project(country_code, pole_code, ecosystem_slug)
  and (created_by is null or created_by = (select auth.uid()))
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_projects_update on public.hx_projects;
create policy hx_projects_update on public.hx_projects
for update to authenticated
using (public.hx_project_has_permission(id, 'projects.manage'))
with check (
  public.hx_project_has_permission(id, 'projects.manage')
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_projects_delete on public.hx_projects;
create policy hx_projects_delete on public.hx_projects
for delete to authenticated
using (public.hx_project_has_permission(id, 'projects.delete'));

-- Milestones.
drop policy if exists hx_project_milestones_select on public.hx_project_milestones;
create policy hx_project_milestones_select on public.hx_project_milestones
for select to authenticated
using (public.hx_project_has_permission(project_id, 'projects.read'));

drop policy if exists hx_project_milestones_insert on public.hx_project_milestones;
create policy hx_project_milestones_insert on public.hx_project_milestones
for insert to authenticated
with check (
  public.hx_project_has_permission(project_id, 'projects.milestones.manage')
  and (created_by is null or created_by = (select auth.uid()))
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_project_milestones_update on public.hx_project_milestones;
create policy hx_project_milestones_update on public.hx_project_milestones
for update to authenticated
using (public.hx_project_has_permission(project_id, 'projects.milestones.manage'))
with check (
  public.hx_project_has_permission(project_id, 'projects.milestones.manage')
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_project_milestones_delete on public.hx_project_milestones;
create policy hx_project_milestones_delete on public.hx_project_milestones
for delete to authenticated
using (public.hx_project_has_permission(project_id, 'projects.delete'));

-- Risks.
drop policy if exists hx_project_risks_select on public.hx_project_risks;
create policy hx_project_risks_select on public.hx_project_risks
for select to authenticated
using (public.hx_project_has_permission(project_id, 'projects.read'));

drop policy if exists hx_project_risks_insert on public.hx_project_risks;
create policy hx_project_risks_insert on public.hx_project_risks
for insert to authenticated
with check (
  public.hx_project_has_permission(project_id, 'projects.risks.manage')
  and (created_by is null or created_by = (select auth.uid()))
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_project_risks_update on public.hx_project_risks;
create policy hx_project_risks_update on public.hx_project_risks
for update to authenticated
using (public.hx_project_has_permission(project_id, 'projects.risks.manage'))
with check (
  public.hx_project_has_permission(project_id, 'projects.risks.manage')
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_project_risks_delete on public.hx_project_risks;
create policy hx_project_risks_delete on public.hx_project_risks
for delete to authenticated
using (public.hx_project_has_permission(project_id, 'projects.delete'));

-- Project financials are independently protected from ordinary project readers.
drop policy if exists hx_project_financials_select on public.hx_project_financials;
create policy hx_project_financials_select on public.hx_project_financials
for select to authenticated
using (public.hx_project_has_permission(project_id, 'projects.financials.read'));

drop policy if exists hx_project_financials_insert on public.hx_project_financials;
create policy hx_project_financials_insert on public.hx_project_financials
for insert to authenticated
with check (
  public.hx_project_has_permission(project_id, 'projects.financials.manage')
  and (created_by is null or created_by = (select auth.uid()))
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_project_financials_update on public.hx_project_financials;
create policy hx_project_financials_update on public.hx_project_financials
for update to authenticated
using (public.hx_project_has_permission(project_id, 'projects.financials.manage'))
with check (
  public.hx_project_has_permission(project_id, 'projects.financials.manage')
  and (updated_by is null or updated_by = (select auth.uid()))
);

drop policy if exists hx_project_financials_delete on public.hx_project_financials;
create policy hx_project_financials_delete on public.hx_project_financials
for delete to authenticated
using (public.hx_project_has_permission(project_id, 'projects.delete'));

comment on function public.hx_project_has_permission(uuid,text) is
  'Evaluates project permissions through global, project, country, strategic-pole and ecosystem assignments.';
comment on function public.hx_can_create_project(text,text,text) is
  'Allows project creation through global, country, strategic-pole or ecosystem projects.manage permissions.';
comment on function public.hx_my_admin_capabilities() is
  'Returns global permissions plus explicit permission_scopes metadata for scope-aware frontend navigation.';

commit;
