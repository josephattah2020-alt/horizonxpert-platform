-- HORIZONXPERT ADMIN V2.4.10 — READ-ONLY RBAC MULTI-ROLE PREFLIGHT
-- Run only in the dedicated HORIZONXPERT Supabase project.
-- SELECT-only: this script does not change schema, data, grants or policies.

select current_database() as database_name,
       current_user as database_role,
       now() as checked_at;

-- Required RBAC tables and row-level security state.
select n.nspname as schema_name,
       c.relname as table_name,
       c.relrowsecurity as rls_enabled,
       c.relforcerowsecurity as force_rls
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r','p')
  and c.relname = any(array[
    'hx_admin_roles',
    'hx_permissions',
    'hx_role_permissions',
    'hx_admin_role_assignments'
  ])
order by c.relname;

-- Policies protecting role definitions, permissions and assignments.
select schemaname,
       tablename,
       policyname,
       permissive,
       roles,
       cmd,
       qual,
       with_check
from pg_policies
where schemaname = 'public'
  and tablename = any(array[
    'hx_admin_roles',
    'hx_permissions',
    'hx_role_permissions',
    'hx_admin_role_assignments'
  ])
order by tablename, policyname;

-- RPC existence, SECURITY DEFINER state, search_path and execute grants.
select n.nspname as schema_name,
       p.proname as function_name,
       pg_get_function_identity_arguments(p.oid) as arguments,
       p.prosecdef as security_definer,
       p.proconfig as function_settings,
       has_function_privilege('anon', p.oid, 'EXECUTE') as anon_execute,
       has_function_privilege('authenticated', p.oid, 'EXECUTE') as authenticated_execute,
       has_function_privilege('service_role', p.oid, 'EXECUTE') as service_role_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = any(array[
    'hx_has_permission',
    'hx_my_admin_capabilities',
    'hx_create_admin_role',
    'hx_update_admin_role',
    'hx_set_role_permissions',
    'hx_assign_admin_role',
    'hx_revoke_admin_role'
  ])
order by p.proname, pg_get_function_identity_arguments(p.oid);

-- Direct grants on RBAC tables. Authenticated table privileges are further
-- constrained by RLS; anon should have no direct access.
select table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name = any(array[
    'hx_admin_roles',
    'hx_permissions',
    'hx_role_permissions',
    'hx_admin_role_assignments'
  ])
  and grantee in ('anon','authenticated','service_role')
order by table_name, grantee, privilege_type;

-- Migration history discovery. If the table exists, inspect its rows in a
-- separate query before resolving the duplicate 202611200001 source prefix.
select table_schema, table_name
from information_schema.tables
where table_schema = 'supabase_migrations'
  and table_name = 'schema_migrations';

-- OPTIONAL: run only if the previous query confirms the history table exists.
-- select version, name
-- from supabase_migrations.schema_migrations
-- where version in ('202611170003','202611200001','202611200002')
-- order by version, name;
