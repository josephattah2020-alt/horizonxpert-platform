-- HORIZONXPERT V2.4.13 — READ-ONLY POST-MIGRATION VERIFICATION
-- Run only after the reviewed V2.4.13 candidate has been approved and applied.

SELECT
  c.conname,
  pg_catalog.pg_get_constraintdef(c.oid) AS definition
FROM pg_catalog.pg_constraint c
WHERE c.conrelid = 'public.hx_admin_role_assignments'::regclass
  AND c.conname = 'hx_role_assignments_scope_check';

SELECT
  p.proname AS function_name,
  pg_catalog.pg_get_function_identity_arguments(p.oid) AS arguments,
  p.prosecdef AS security_definer,
  has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_execute,
  has_function_privilege('authenticated', p.oid, 'EXECUTE') AS authenticated_execute,
  has_function_privilege('service_role', p.oid, 'EXECUTE') AS service_role_execute
FROM pg_catalog.pg_proc p
JOIN pg_catalog.pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND p.proname IN (
    'hx_has_admin_role',
    'hx_has_permission',
    'hx_my_admin_capabilities',
    'hx_assign_admin_role',
    'hx_revoke_admin_role',
    'hx_sync_project_territory_scope'
  )
ORDER BY p.proname;

SELECT
  a.user_id,
  r.code AS role_code,
  a.scope_type,
  a.scope_id,
  a.status AS assignment_status,
  EXISTS (
    SELECT 1
    FROM public.hx_admin_profiles p
    WHERE p.user_id = a.user_id
      AND p.status = 'active'
  ) AS has_active_primary_profile,
  CASE
    WHEN a.status <> 'active' THEN 'inactive_assignment'
    WHEN a.expires_at IS NOT NULL AND a.expires_at <= now() THEN 'expired_assignment'
    WHEN NOT EXISTS (
      SELECT 1
      FROM public.hx_admin_profiles p
      WHERE p.user_id = a.user_id
        AND p.status = 'active'
    ) THEN 'blocked_until_active_profile_exists'
    ELSE 'eligible_for_scoped_permission_evaluation'
  END AS access_readiness
FROM public.hx_admin_role_assignments a
JOIN public.hx_admin_roles r ON r.id = a.role_id
ORDER BY a.created_at DESC;

SELECT
  module_number,
  code,
  status,
  is_enabled,
  dependencies
FROM public.hx_module_registry
WHERE module_number IN ('M06','M08','M09','M10','M11','M12','M17')
ORDER BY module_number;


SELECT
  schemaname,
  tablename,
  policyname,
  cmd,
  qual
FROM pg_catalog.pg_policies
WHERE schemaname = 'public'
  AND tablename = 'hx_project_territories'
ORDER BY policyname;
