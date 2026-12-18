-- HORIZONXPERT V2.4.11 — RBAC SCOPE ENFORCEMENT VERIFICATION
-- READ-ONLY. Run only after the candidate has been reviewed and applied.
-- Does not return user identities, secrets, tokens, project descriptions or financial values.

select current_database() as database_name,
       current_user as database_role,
       now() as checked_at;

select c.relname as table_name,
       c.relrowsecurity as rls_enabled,
       c.relforcerowsecurity as force_rls
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relname in (
    'hx_projects','hx_project_milestones','hx_project_risks','hx_project_financials'
  )
order by c.relname;

select schemaname, tablename, policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in (
    'hx_projects','hx_project_milestones','hx_project_risks','hx_project_financials'
  )
order by tablename, policyname;

select n.nspname as schema_name,
       p.proname as function_name,
       pg_get_function_identity_arguments(p.oid) as arguments,
       p.prosecdef as security_definer,
       p.proconfig as function_settings,
       has_function_privilege('anon',p.oid,'EXECUTE') as anon_execute,
       has_function_privilege('authenticated',p.oid,'EXECUTE') as authenticated_execute,
       has_function_privilege('service_role',p.oid,'EXECUTE') as service_role_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'hx_has_admin_role',
    'hx_has_permission',
    'hx_project_has_permission',
    'hx_can_create_project',
    'hx_my_admin_capabilities',
    'hx_assign_admin_role'
  )
order by p.proname, pg_get_function_identity_arguments(p.oid);

-- Inspect the authorization function definitions for the active-profile guard
-- and the project-scope evaluator. These definitions contain no credential values.
select p.proname as function_name,
       pg_get_functiondef(p.oid) as function_definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in ('hx_has_admin_role','hx_has_permission','hx_project_has_permission','hx_can_create_project')
order by p.proname;

-- Inspect the assignment function definition to confirm the pole scope is accepted.
select pg_get_functiondef(p.oid) as hx_assign_admin_role_definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname = 'hx_assign_admin_role'
  and pg_get_function_identity_arguments(p.oid) = '_target_user_id uuid, _role_id uuid, _scope_type text, _scope_id text, _expires_at timestamp with time zone';

-- The capability RPC should return permission_scopes as a JSON array.
-- This reports only the JSON key types, not the current user's role or permission values.
select jsonb_typeof(public.hx_my_admin_capabilities() -> 'permission_scopes') as permission_scopes_type,
       jsonb_typeof(public.hx_my_admin_capabilities() -> 'permissions') as permissions_type,
       jsonb_typeof(public.hx_my_admin_capabilities() -> 'roles') as roles_type;
