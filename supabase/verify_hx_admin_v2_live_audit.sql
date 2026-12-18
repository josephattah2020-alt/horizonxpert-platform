-- HORIZONXPERT ADMIN V2.4.10 — READ-ONLY LIVE DATABASE AUDIT (baseline audit script)
-- Run only in the dedicated HORIZONXPERT Supabase project.
-- This script contains SELECT statements only; it does not mutate data or schema.

select current_database() as database_name, current_user as database_role, now() as checked_at;

-- Core tables, existence and RLS status.
select n.nspname as schema_name, c.relname as table_name,
       c.relrowsecurity as rls_enabled, c.relforcerowsecurity as force_rls
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r','p')
  and c.relname = any(array[
    'hx_admin_profiles','hx_admin_roles','hx_permissions','hx_role_permissions',
    'hx_admin_role_assignments','hx_user_profiles','hx_strategic_poles',
    'hx_module_registry','hx_projects','hx_project_milestones',
    'hx_project_risks','hx_project_financials','hx_user_dashboard_preferences',
    'hx_integrations','hx_integration_catalog','hx_integration_events',
    'hx_integration_checks','hx_integration_secrets','hx_oauth_states',
    'hx_integration_user_permissions'
  ])
order by c.relname;

-- Approved strategic poles and registered modules.
select code, name, is_active, display_order
from public.hx_strategic_poles
order by display_order, code;

select module_number, code, name, pole_code, status, is_enabled, is_public
from public.hx_module_registry
order by module_number;

select status, count(*) as module_count
from public.hx_module_registry
group by status
order by status;

-- Key V2.4.9 integration records and their permission modes.
select provider_code, status, permission_mode, environment, access_mode,
       last_checked_at, last_success_at, last_error_code
from public.hx_integrations
where provider_code in ('google_analytics','google_search_console','google_business_profile')
order by provider_code;

-- Integration-related RLS policies.
select schemaname, tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in (
    'hx_integrations','hx_integration_events','hx_integration_checks',
    'hx_integration_secrets','hx_oauth_states','hx_integration_user_permissions'
  )
order by tablename, policyname;

-- Direct table privileges for client roles on sensitive integration tables.
select table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('hx_integration_secrets','hx_oauth_states','hx_integration_user_permissions')
  and grantee in ('anon','authenticated','service_role')
order by table_name, grantee, privilege_type;

-- Required functions and their execute grants.
select n.nspname as schema_name, p.proname as function_name,
       pg_get_function_identity_arguments(p.oid) as arguments,
       p.prosecdef as security_definer,
       has_function_privilege('anon', p.oid, 'EXECUTE') as anon_execute,
       has_function_privilege('authenticated', p.oid, 'EXECUTE') as authenticated_execute,
       has_function_privilege('service_role', p.oid, 'EXECUTE') as service_role_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname in ('public','vault')
  and p.proname = any(array[
    'hx_my_admin_capabilities','hx_has_admin_role','hx_has_permission',
    'hx_can_access_integration','hx_list_integration_user_access',
    'hx_set_integration_user_access','hx_set_integration_permission_mode',
    'create_secret','update_secret'
  ])
order by n.nspname, p.proname;

-- Check whether Supabase migration history is available.
-- If this returns supabase_migrations.schema_migrations, run the optional query below separately.
select table_schema, table_name
from information_schema.tables
where table_schema = 'supabase_migrations'
  and table_name = 'schema_migrations';

-- OPTIONAL, only if the previous query confirms the table exists:
-- select version, name from supabase_migrations.schema_migrations order by version;
