# HORIZONXPERT ADMIN V2.4.14 — Release Notes

## Delivered

- Added a bilingual Territories & Deployment tab to the M09 project workspace.
- Added continent, country and region/prefecture territory listing.
- Added project-scoped create, update and remove actions for territorial rollout rows.
- Added rollout status, phase order, primary-territory designation and notes.
- Derived territory read/manage controls from the project's scoped `projects.view` and `projects.manage` capabilities.
- Kept `scope_id` generation in the existing PostgreSQL trigger.
- Added responsive territorial deployment styles.
- Added 29 regression assertions for the new workflow.
- Updated application and lockfile version to 2.4.14.

## Verification

- ZIP/source tree hygiene: checked before packaging.
- `npm run test:static`: 135/135 checks passed across seven suites.
- TypeScript/TSX syntax transpilation: 28 files, zero syntax diagnostics.
- `npm run build`: not passed in this environment because dependency installation timed out and required type-definition packages are unavailable. This is an environment/dependency limitation; a successful production build is still required before deployment.
- Live Supabase writes: none.
- Netlify deployment: none.

## Known limitations

- The live territorial table/trigger/policies were supplied and audited by the owner, but the source migration directory still lacks a clean, versioned creation migration for `hx_project_territories`.
- Client-side duplicate and primary-territory checks are not a substitute for database-level unique constraints under concurrent writes.
- Full live RLS positive/negative tests remain required.
- This release does not activate M09, publish projects, collect money or enable crowdfunding subscriptions.
