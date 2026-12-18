# HORIZONXPERT ADMIN V2.4.10 — Validation report

## Source baseline

- Base release: `HORIZONXPERT_ADMIN_V2_4_9_2_AUDITED_SOURCE.zip`
- Original source archive SHA-256: `d2407fc986d8177ec041c8725847af78532e7af253232dcab3a693fe4317bd67`
- ZIP integrity: passed.
- Stack: React 19, TypeScript, Vite 6, React Router 7, Supabase JS 2.

## Changes in V2.4.10

1. Adds a Super Admin-only multi-role assignment panel to the administrator directory.
2. Supports global, country, strategic-pole, ecosystem and project scopes, plus optional expiry.
3. Uses existing database RPCs `hx_assign_admin_role` and `hx_revoke_admin_role`; no database migration is added.
4. Requires an active primary administrator profile before allowing complementary role assignments.
5. Excludes `super_admin` from the complementary-role selector.
6. Adds a read-only RBAC preflight SQL script.
7. Adds HSTS and Permissions-Policy response headers in Netlify configuration.
8. Updates package version metadata to `2.4.10`.

## Checks completed in the preparation environment

- Existing V2.4.6 static suite: 12/12 passed.
- Existing V2.4.7 static suite: 13/13 passed.
- Existing V2.4.9 static suite: 22/22 passed.
- New V2.4.10 RBAC and deployment-header suite: 14/14 passed.
- Total static source assertions: **61/61 passed**.
- TypeScript/TSX syntax transpilation: 23 source files checked, 0 syntax diagnostics.
- Original source ZIP integrity: passed.

## Checks not completed

- `npm ci` did not complete in the preparation environment before the 120-second timeout.
- `npm run build` could not complete because the dependency tree remained incomplete; TypeScript reported missing installed type-definition packages. This is not being represented as a successful production build.
- No live Supabase connection was used.
- No live RLS negative-access tests were performed.
- No Edge Function deployment or live Google OAuth/API test was performed.
- No Netlify deployment was performed.

## Open release gates

1. Run a clean `npm ci --include=dev --no-audit --no-fund`, `npm run test:static` and `npm run build` in Termux or CI with package registry access.
2. Run `supabase/verify_hx_admin_v2_live_audit.sql` and `supabase/verify_hx_rbac_multirole_v2_4_10.sql` in the dedicated HORIZONXPERT Supabase project.
3. Inspect migration history before resolving the duplicate `202611200001` migration prefix. Do not rename either file or run `supabase db push` until the live history is known.
4. Test role assignment and revocation with Super Admin, ordinary administrator and target-user accounts.
5. Continue domain-by-domain RLS migration. Existing scoped assignment records do not automatically make every business table scope-aware.
6. Perform mobile and desktop acceptance tests before Netlify publication.

## Deployment status

**Prepared for local integration testing; not approved for production deployment yet.**
