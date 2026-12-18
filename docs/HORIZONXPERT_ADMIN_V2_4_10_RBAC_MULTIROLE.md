# HORIZONXPERT ADMIN V2.4.10 — RBAC multi-role administration

## Delivered in this source patch

- Adds a Super Admin-only multi-role assignment panel to the existing administrator directory.
- Reads active role definitions from `hx_admin_roles` and assignments for the selected user from `hx_admin_role_assignments`.
- Uses the existing protected RPCs `hx_assign_admin_role` and `hx_revoke_admin_role`; no direct table writes are used for assignment or revocation.
- Supports global, country, strategic-pole, ecosystem and project scopes.
- Supports optional expiry timestamps.
- Keeps the legacy `hx_set_admin_profile` workflow intact for backward compatibility. The target account must first have an active primary administrator profile; the UI blocks additional assignments until that prerequisite is met.
- Excludes the `super_admin` role from the additional-role selector. The primary Super Admin workflow remains unchanged.
- Shows explicit errors if RBAC V2 tables or RPCs are unavailable.

## Security boundaries

The new panel is rendered only when the Control Center confirms the current administrator has the `super_admin` role. This is a UI restriction only; the database remains authoritative. The RPCs already enforce Super Admin access in PostgreSQL and use `SECURITY DEFINER` with a locked search path. RLS on `hx_admin_role_assignments` remains responsible for row-level visibility.

The UI does not grant permissions directly, does not edit the role-permission matrix, and does not create new roles. These operations remain reserved for a separately tested governance workflow.

## Scope identifier conventions

- `global`: no identifier.
- `country`: ISO 3166-1 alpha-2 code, e.g. `TG`.
- `pole`: approved strategic pole code, e.g. `P2`.
- `ecosystem`: ecosystem slug, e.g. `equipmall`.
- `project`: project UUID or the exact identifier expected by the consuming policy.

A scope assignment only provides effective access where the target RLS policy or permission check actually evaluates the same scope. The current V2.4.9 audit found that some project policies still use the legacy global role check. Do not assume that every scope is enforced across every domain until those policies have been migrated and tested.

## Required live prerequisites

The target HORIZONXPERT Supabase project must already contain:

- `hx_admin_roles`, `hx_role_permissions`, `hx_admin_role_assignments`;
- `hx_assign_admin_role` and `hx_revoke_admin_role`;
- RLS policies and grants from the approved RBAC migration.

Run `supabase/verify_hx_admin_v2_live_audit.sql` and `supabase/verify_hx_rbac_multirole_v2_4_10.sql` first. Both scripts are read-only. Do not apply migrations to EQUIPMALL.

## Validation

`npm run test:static` includes the RBAC UI contract checks. These are source-level regression checks, not live authorization tests. After a clean dependency installation, run:

```bash
npm ci --include=dev --no-audit --no-fund
npm run test:static
npm run build
```

Then test with at least two accounts:

1. Super Admin: create or activate a primary administrator profile for the target account, then assign a non-Super-Admin role at global and scoped level, verify it appears, then revoke it.
2. Ordinary administrator: confirm the role-assignment panel is not rendered and direct RPC calls are rejected by PostgreSQL.
3. Target user: confirm the resulting role and permissions are reflected by `hx_my_admin_capabilities` only within the intended scope.

## Migration timestamp collision — unresolved preflight item

The baseline still contains two migration files with the same version prefix `202611200001`:

- `202611200001_hx_avatar_storage.sql`
- `202611200001_hx_portfolio_modules.sql`

Do not rename either file or run `supabase db push` until the live `supabase_migrations.schema_migrations` record (if present) has been inspected. The read-only audit script includes the discovery query. A duplicate version must be resolved against the actual live history, not guessed from the source archive.

## Additional platform hardening

The Netlify response headers now include HSTS, a restrictive Permissions-Policy (while allowing same-origin geolocation for future country-aware workflows), and X-Permitted-Cross-Domain-Policies. A strict Content-Security-Policy is deliberately deferred until the actual external font, image, Supabase, Turnstile and OAuth origins are inventoried and tested; adding an unverified CSP could break authentication or media loading.

## Release status

This patch adds the missing administration UI for multiple role assignments. It does not complete the full RBAC rollout across all business tables. Domain RLS migration, negative access tests and live Supabase verification remain release gates.
