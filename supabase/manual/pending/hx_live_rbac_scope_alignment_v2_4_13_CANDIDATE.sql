-- HORIZONXPERT V2.4.13 — LIVE RBAC AND TERRITORIAL SCOPE ALIGNMENT
-- REVIEW CANDIDATE ONLY. DO NOT EXECUTE until the migration ledger is reconciled,
-- a backup is confirmed, and the Super Admin approves the deployment window.
-- Target: the dedicated HORIZONXPERT Supabase project ONLY. Never EQUIPMALL.
-- This candidate is based on the live definitions and schema evidence supplied
-- on 2026-11-24. It does not activate modules or publish projects/funding campaigns.

BEGIN;

DO $preflight$
BEGIN
  IF to_regclass('public.hx_admin_profiles') IS NULL
     OR to_regclass('public.hx_admin_roles') IS NULL
     OR to_regclass('public.hx_role_permissions') IS NULL
     OR to_regclass('public.hx_permissions') IS NULL
     OR to_regclass('public.hx_admin_role_assignments') IS NULL
     OR to_regclass('public.hx_admin_audit_logs') IS NULL
     OR to_regclass('public.hx_continents') IS NULL
     OR to_regclass('public.hx_countries') IS NULL
     OR to_regclass('public.hx_regions') IS NULL
     OR to_regclass('public.hx_strategic_poles') IS NULL
     OR to_regclass('public.hx_projects') IS NULL
     OR to_regclass('public.hx_project_territories') IS NULL THEN
    RAISE EXCEPTION 'V2.4.13 preflight failed: required HORIZONXPERT RBAC or scope tables are missing.';
  END IF;

  IF to_regprocedure('public.hx_has_admin_role(text[])') IS NULL
     OR to_regprocedure('public.hx_has_permission(text,text,text)') IS NULL
     OR to_regprocedure('public.hx_my_admin_capabilities()') IS NULL
     OR to_regprocedure('public.hx_assign_admin_role(uuid,uuid,text,text,timestamp with time zone)') IS NULL
     OR to_regprocedure('public.hx_sync_project_territory_scope()') IS NULL THEN
    RAISE EXCEPTION 'V2.4.13 preflight failed: one or more expected live functions are missing.';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_catalog.pg_constraint c
    WHERE c.conrelid = 'public.hx_admin_role_assignments'::regclass
      AND c.conname = 'hx_role_assignments_scope_check'
  ) THEN
    RAISE EXCEPTION 'V2.4.13 preflight failed: expected role-assignment scope constraint was not found.';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'hx_admin_profiles'
      AND column_name IN ('user_id','role','status')
    GROUP BY table_name
    HAVING count(*) = 3
  ) THEN
    RAISE EXCEPTION 'V2.4.13 preflight failed: administrator profile columns differ from the audited schema.';
  END IF;
END;
$preflight$;

-- 1. Align accepted assignment scopes with the role catalogue and the live
-- project/territory model. Existing rows are preserved.
ALTER TABLE public.hx_admin_role_assignments
  DROP CONSTRAINT IF EXISTS hx_role_assignments_scope_check;

ALTER TABLE public.hx_admin_role_assignments
  ADD CONSTRAINT hx_role_assignments_scope_check
  CHECK (
    scope_type = ANY (
      ARRAY[
        'global'::text,
        'continent'::text,
        'country'::text,
        'region'::text,
        'pole'::text,
        'ecosystem'::text,
        'project'::text,
        'organization'::text,
        'department'::text
      ]
    )
  );

-- 2. Legacy primary profiles grant global permissions only to Super Admin.
-- All delegated roles require an active primary profile AND an active scoped
-- assignment. This matches the existing Control Center assignment workflow.
CREATE OR REPLACE FUNCTION public.hx_has_admin_role(_roles text[])
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.hx_admin_profiles p
    WHERE p.user_id = (SELECT auth.uid())
      AND p.status = 'active'
      AND p.role = 'super_admin'
      AND p.role = ANY(_roles)
  )
  OR EXISTS (
    SELECT 1
    FROM public.hx_admin_role_assignments a
    JOIN public.hx_admin_roles r ON r.id = a.role_id
    JOIN public.hx_admin_profiles ap
      ON ap.user_id = a.user_id
     AND ap.status = 'active'
    WHERE a.user_id = (SELECT auth.uid())
      AND a.status = 'active'
      AND a.scope_type = 'global'
      AND (a.expires_at IS NULL OR a.expires_at > now())
      AND r.is_active = true
      AND r.code = ANY(_roles)
  );
$function$;

CREATE OR REPLACE FUNCTION public.hx_has_permission(
  _permission_code text,
  _scope_type text DEFAULT 'global',
  _scope_id text DEFAULT ''
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.hx_permissions p
    WHERE p.code = _permission_code
      AND p.is_active = true
      AND (
        -- The primary profile is retained as the global Super Admin anchor.
        EXISTS (
          SELECT 1
          FROM public.hx_admin_profiles ap
          JOIN public.hx_admin_roles r
            ON r.code = ap.role
           AND r.code = 'super_admin'
           AND r.is_active = true
          JOIN public.hx_role_permissions rp
            ON rp.role_id = r.id
          WHERE ap.user_id = (SELECT auth.uid())
            AND ap.status = 'active'
            AND rp.permission_id = p.id
        )
        OR EXISTS (
          SELECT 1
          FROM public.hx_admin_role_assignments a
          JOIN public.hx_admin_roles r
            ON r.id = a.role_id
          JOIN public.hx_role_permissions rp
            ON rp.role_id = r.id
          JOIN public.hx_admin_profiles ap
            ON ap.user_id = a.user_id
           AND ap.status = 'active'
          WHERE a.user_id = (SELECT auth.uid())
            AND a.status = 'active'
            AND r.is_active = true
            AND rp.permission_id = p.id
            AND (
              a.scope_type = 'global'
              OR (
                a.scope_type = _scope_type
                AND CASE a.scope_type
                  WHEN 'continent' THEN
                    pg_catalog.upper(pg_catalog.btrim(a.scope_id))
                      = pg_catalog.upper(pg_catalog.btrim(COALESCE(_scope_id, '')))
                  WHEN 'country' THEN
                    pg_catalog.upper(pg_catalog.btrim(a.scope_id))
                      = pg_catalog.upper(pg_catalog.btrim(COALESCE(_scope_id, '')))
                  WHEN 'region' THEN
                    pg_catalog.upper(pg_catalog.btrim(a.scope_id))
                      = pg_catalog.upper(pg_catalog.btrim(COALESCE(_scope_id, '')))
                  WHEN 'pole' THEN
                    pg_catalog.upper(pg_catalog.btrim(a.scope_id))
                      = pg_catalog.upper(pg_catalog.btrim(COALESCE(_scope_id, '')))
                  WHEN 'ecosystem' THEN
                    pg_catalog.lower(pg_catalog.btrim(a.scope_id))
                      = pg_catalog.lower(pg_catalog.btrim(COALESCE(_scope_id, '')))
                  WHEN 'project' THEN
                    pg_catalog.lower(pg_catalog.btrim(a.scope_id))
                      = pg_catalog.lower(pg_catalog.btrim(COALESCE(_scope_id, '')))
                  ELSE
                    a.scope_id = COALESCE(_scope_id, '')
                END
              )
            )
            AND (a.expires_at IS NULL OR a.expires_at > now())
        )
      )
  );
$function$;

-- 3. Return scoped capabilities only for users with an active primary profile.
-- Global legacy permissions are reserved for the Super Admin profile.
CREATE OR REPLACE FUNCTION public.hx_my_admin_capabilities()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
WITH active_roles AS (
  SELECT
    p.role AS code,
    'global'::text AS scope_type,
    ''::text AS scope_id
  FROM public.hx_admin_profiles p
  WHERE p.user_id = (SELECT auth.uid())
    AND p.status = 'active'
    AND p.role = 'super_admin'

  UNION ALL

  SELECT
    r.code,
    a.scope_type,
    COALESCE(a.scope_id, '') AS scope_id
  FROM public.hx_admin_role_assignments a
  JOIN public.hx_admin_roles r
    ON r.id = a.role_id
  JOIN public.hx_admin_profiles ap
    ON ap.user_id = a.user_id
   AND ap.status = 'active'
  WHERE a.user_id = (SELECT auth.uid())
    AND a.status = 'active'
    AND r.is_active = true
    AND (a.expires_at IS NULL OR a.expires_at > now())
),
permission_scopes AS (
  SELECT DISTINCT
    p.code,
    ar.scope_type,
    ar.scope_id
  FROM active_roles ar
  JOIN public.hx_admin_roles r
    ON r.code = ar.code
   AND r.is_active = true
  JOIN public.hx_role_permissions rp
    ON rp.role_id = r.id
  JOIN public.hx_permissions p
    ON p.id = rp.permission_id
   AND p.is_active = true
),
global_permissions AS (
  SELECT DISTINCT code
  FROM permission_scopes
  WHERE scope_type = 'global'
)
SELECT pg_catalog.jsonb_build_object(
  'is_admin', EXISTS (SELECT 1 FROM active_roles),
  'roles', COALESCE(
    (SELECT pg_catalog.jsonb_agg(DISTINCT code) FROM active_roles),
    '[]'::jsonb
  ),
  'permissions', COALESCE(
    (SELECT pg_catalog.jsonb_agg(code ORDER BY code) FROM global_permissions),
    '[]'::jsonb
  ),
  'permission_scopes', COALESCE(
    (
      SELECT pg_catalog.jsonb_agg(
        pg_catalog.jsonb_build_object(
          'code', code,
          'scope_type', scope_type,
          'scope_id', scope_id
        )
        ORDER BY code, scope_type, scope_id
      )
      FROM permission_scopes
    ),
    '[]'::jsonb
  )
);
$function$;

-- 4. Validate assignment targets and scope identifiers. Organization and
-- department scopes remain non-empty identifiers until their registries are
-- confirmed and normalized in a separate migration.
CREATE OR REPLACE FUNCTION public.hx_assign_admin_role(
  _target_user_id uuid,
  _role_id uuid,
  _scope_type text DEFAULT 'global',
  _scope_id text DEFAULT '',
  _expires_at timestamp with time zone DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_code text;
  v_active boolean;
  v_assignment_id uuid;
  v_scope_id text;
  v_scope_type text;
BEGIN
  IF NOT public.hx_has_admin_role(ARRAY['super_admin']::text[]) THEN
    RAISE EXCEPTION 'Super Admin permission required';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM auth.users WHERE id = _target_user_id
  ) THEN
    RAISE EXCEPTION 'Target user not found';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.hx_admin_profiles
    WHERE user_id = _target_user_id
      AND status = 'active'
  ) THEN
    RAISE EXCEPTION 'Target user must have an active administrator profile';
  END IF;

  SELECT code, is_active
  INTO v_code, v_active
  FROM public.hx_admin_roles
  WHERE id = _role_id;

  IF NOT FOUND OR NOT v_active THEN
    RAISE EXCEPTION 'Role not found or inactive';
  END IF;

  IF v_code = 'super_admin' THEN
    RAISE EXCEPTION 'Use hx_set_admin_profile for Super Admin';
  END IF;

  v_scope_type := pg_catalog.lower(pg_catalog.btrim(COALESCE(_scope_type, '')));

  IF v_scope_type NOT IN (
    'global','continent','country','region','pole',
    'ecosystem','project','organization','department'
  ) THEN
    RAISE EXCEPTION 'Invalid assignment scope';
  END IF;

  IF v_code = 'admin_continental' AND v_scope_type <> 'continent' THEN
    RAISE EXCEPTION 'Continental administrators require continent scope';
  END IF;
  IF v_code = 'admin_national' AND v_scope_type <> 'country' THEN
    RAISE EXCEPTION 'National administrators require country scope';
  END IF;
  IF v_code = 'admin_regional' AND v_scope_type <> 'region' THEN
    RAISE EXCEPTION 'Regional administrators require region scope';
  END IF;

  IF v_scope_type = 'global' THEN
    IF COALESCE(_scope_id, '') <> '' THEN
      RAISE EXCEPTION 'Global scope must have empty scope ID';
    END IF;
    v_scope_id := '';
  ELSE
    v_scope_id := pg_catalog.btrim(COALESCE(_scope_id, ''));
    IF v_scope_id = '' THEN
      RAISE EXCEPTION 'Scope ID is required';
    END IF;

    IF v_scope_type IN ('continent','country','region','pole') THEN
      v_scope_id := pg_catalog.upper(v_scope_id);
    ELSIF v_scope_type IN ('ecosystem','project') THEN
      v_scope_id := pg_catalog.lower(v_scope_id);
    END IF;

    IF v_scope_type = 'continent' AND NOT EXISTS (
      SELECT 1 FROM public.hx_continents c
      WHERE pg_catalog.upper(c.code) = v_scope_id
    ) THEN
      RAISE EXCEPTION 'Continent scope not found';
    ELSIF v_scope_type = 'country' AND NOT EXISTS (
      SELECT 1 FROM public.hx_countries c
      WHERE pg_catalog.upper(c.iso2) = v_scope_id
    ) THEN
      RAISE EXCEPTION 'Country scope not found';
    ELSIF v_scope_type = 'region' AND NOT EXISTS (
      SELECT 1 FROM public.hx_regions r
      WHERE pg_catalog.upper(r.code) = v_scope_id
    ) THEN
      RAISE EXCEPTION 'Region scope not found';
    ELSIF v_scope_type = 'pole' AND NOT EXISTS (
      SELECT 1 FROM public.hx_strategic_poles p
      WHERE pg_catalog.upper(p.code) = v_scope_id
        AND p.is_active = true
    ) THEN
      RAISE EXCEPTION 'Strategic pole scope not found or inactive';
    ELSIF v_scope_type = 'project' AND NOT EXISTS (
      SELECT 1 FROM public.hx_projects p
      WHERE pg_catalog.lower(p.id::text) = v_scope_id
    ) THEN
      RAISE EXCEPTION 'Project scope not found';
    END IF;
  END IF;

  IF _expires_at IS NOT NULL AND _expires_at <= now() THEN
    RAISE EXCEPTION 'Expiration must be in the future';
  END IF;

  INSERT INTO public.hx_admin_role_assignments (
    user_id, role_id, scope_type, scope_id, status, assigned_by, expires_at
  )
  VALUES (
    _target_user_id, _role_id, v_scope_type, v_scope_id,
    'active', (SELECT auth.uid()), _expires_at
  )
  ON CONFLICT (user_id, role_id, scope_type, scope_id)
  DO UPDATE SET
    status = 'active',
    assigned_by = EXCLUDED.assigned_by,
    expires_at = EXCLUDED.expires_at,
    updated_at = now()
  RETURNING id INTO v_assignment_id;

  INSERT INTO public.hx_admin_audit_logs (
    actor_user_id, action, entity_type, entity_id, details
  )
  VALUES (
    (SELECT auth.uid()),
    'admin_role.assigned',
    'admin_role_assignment',
    v_assignment_id::text,
    pg_catalog.jsonb_build_object(
      'user_id', _target_user_id,
      'role_code', v_code,
      'scope_type', v_scope_type,
      'scope_id', v_scope_id
    )
  );

  RETURN v_assignment_id;
END;
$function$;

-- 5. The territory synchronizer is a trigger function, not a client RPC.
-- Harden its search_path and remove direct execution from client roles.
CREATE OR REPLACE FUNCTION public.hx_sync_project_territory_scope()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  IF NEW.scope_type = 'continent' THEN
    SELECT c.code INTO NEW.scope_id
    FROM public.hx_continents c
    WHERE c.id = NEW.continent_id;
  ELSIF NEW.scope_type = 'country' THEN
    SELECT c.iso2 INTO NEW.scope_id
    FROM public.hx_countries c
    WHERE c.id = NEW.country_id;
  ELSIF NEW.scope_type = 'region' THEN
    SELECT r.code INTO NEW.scope_id
    FROM public.hx_regions r
    WHERE r.id = NEW.region_id;
  ELSE
    RAISE EXCEPTION 'Invalid territorial scope';
  END IF;

  IF NEW.scope_id IS NULL OR pg_catalog.btrim(NEW.scope_id) = '' THEN
    RAISE EXCEPTION 'Territory not found';
  END IF;

  RETURN NEW;
END;
$function$;

-- 6. Project territory metadata must be readable by users who can read or
-- manage the project/finance domain. This is required for the frontend to
-- evaluate region and continent permissions without widening project access.
DROP POLICY IF EXISTS hx_project_territories_read
ON public.hx_project_territories;

CREATE POLICY hx_project_territories_read
ON public.hx_project_territories
FOR SELECT
TO authenticated
USING (
  public.hx_has_permission('projects.view', 'project', project_id::text)
  OR public.hx_has_permission('projects.manage', 'project', project_id::text)
  OR public.hx_has_permission('finance.view', 'project', project_id::text)
  OR public.hx_has_permission('finance.manage', 'project', project_id::text)
  OR public.hx_has_permission('projects.view', scope_type, scope_id)
  OR public.hx_has_permission('projects.manage', scope_type, scope_id)
  OR public.hx_has_permission('finance.view', scope_type, scope_id)
  OR public.hx_has_permission('finance.manage', scope_type, scope_id)
);

-- 7. Least-privilege function grants.
REVOKE ALL ON FUNCTION public.hx_has_admin_role(text[]) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hx_has_permission(text,text,text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hx_my_admin_capabilities() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hx_assign_admin_role(uuid,uuid,text,text,timestamp with time zone) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hx_revoke_admin_role(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.hx_sync_project_territory_scope() FROM PUBLIC, anon, authenticated, service_role;

GRANT EXECUTE ON FUNCTION public.hx_has_admin_role(text[]) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.hx_has_permission(text,text,text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.hx_my_admin_capabilities() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.hx_assign_admin_role(uuid,uuid,text,text,timestamp with time zone) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.hx_revoke_admin_role(uuid) TO authenticated, service_role;

COMMIT;
