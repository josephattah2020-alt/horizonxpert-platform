# HORIZONXPERT V2.4.12 — Recovered working source

## Source lineage
- Base archive: HORIZONXPERT_ADMIN_V2_4_11_CANDIDATE_SOURCE.zip
- Applied source-only correction: HORIZONXPERT_ADMIN_V2_4_11_BUILD_FIX_1.zip
- Applied source-only feature patch: HORIZONXPERT_ADMIN_V2_4_12_PUBLIC_SEARCH_PATCH.zip
- Resulting package version: 2.4.12

## Validation performed in recovery workspace
- ZIP integrity of base and both patches: passed.
- V2.4.11 Build Fix 1 patch application: passed.
- V2.4.12 public-search patch application: passed.
- `npm run test:static`: passed, all six suites (109/109 checks).
- `npm ci --include=dev --no-audit --no-fund`: timed out in the recovery environment.
- `npm run build`: not verified; TypeScript could not find dependency type packages after the interrupted installation. This is an incomplete dependency-install state, not a confirmed source-code build failure.

## Deployment status
NOT approved for production deployment. No Supabase SQL, secrets, Edge Functions, or Netlify deployment were changed during source recovery.

## Important database integration note
The M10 Project Portfolio, M11 Funding Management, and M12 Partners & Investors tables created separately in the live HorizonXpert Supabase project during the current work are not yet integrated into this frontend source or its ordered migration history. Integrate them only after reconciling the live schema and migration ledger.

The source audit also identified a duplicate migration prefix `202611200001`. Do not run `supabase db push` until the live migration ledger is reconciled.


## V2.4.13 — live RBAC alignment and M09 project workspace
- Frontend permission codes are aligned with the live audited database: `projects.view`, `finance.view`, `finance.manage`, `admin.users.view`, `admin.audit.view`, and `ecosystems.view`.
- Project access now incorporates RLS-visible `hx_project_territories` rows, including regional and continental scopes, while retaining country, pole, ecosystem and project scopes.
- Role assignment UI exposes continent and region scopes and includes localized labels for `admin_continental`, `admin_national` and `admin_regional`.
- Project financial status options no longer include `expression_of_interest`, which is absent from the live `hx_project_financials` check constraint supplied in the audit.
- Added a live-schema RBAC candidate and read-only verification script under `supabase/manual/pending/`. They are not applied. The candidate requires active primary administrator profiles for delegated assignments and limits legacy global profile permissions to Super Admin.
- The active `admin_regional / region / DANYI` assignment in the supplied audit has no active primary profile. It remains unchanged and is identified as blocked until an active primary profile is created.
- Module registry rows remain unchanged: M09 is `in_development` and disabled; M10, M11, M12 and M17 remain planned and disabled.
- `npm run test:static`: passed 106/106 checks across V2.4.6, V2.4.7, V2.4.9, V2.4.10, V2.4.12 and V2.4.13 suites.
- TypeScript/TSX syntax parse: 27 source files, 0 syntax errors.
- `npm ci --prefer-offline` timed out and `npm ci --offline` could not retrieve the uncached `yallist@3.1.1` package. The production build and full type-check therefore remain unverified.
- No live Supabase schema, records, secrets, Edge Functions or Netlify deployment were changed.
