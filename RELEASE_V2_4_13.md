# HORIZONXPERT V2.4.13 — Live RBAC alignment and project territories

## Scope
This source-only patch aligns the recovered V2.4.12 frontend with the live permission codes and territorial data model supplied during the 2026-11-24 Supabase audit.

## Changes
- Project read permission now uses `projects.view`.
- Financial read/manage permissions now use `finance.view` and `finance.manage`.
- Project access evaluation now supports `continent` and `region` via RLS-visible `hx_project_territories` records, while retaining project, country, pole and ecosystem matching.
- The project manager loads territory rows separately and only opens a project workspace when the returned scoped capabilities permit reading it.
- Control Center project navigation recognizes region and continent scopes and finance-only project visibility.
- Multi-role assignment UI now offers continent and region scopes and validates their identifiers.
- Admin role labels include `admin_continental`, `admin_national` and `admin_regional` in all ten supported admin locales.

## Boundaries
- No live Supabase schema, data, secrets, Edge Functions or Netlify deployment were changed.
- The existing live `hx_can_access_project` function and RLS policies remain authoritative.
- A delegated administrator must have an active primary administrator profile before the assignment is considered usable by the current Control Center workflow. The supplied active `admin_regional / DANYI` assignment has no matching primary profile and is therefore an orphaned assignment pending owner review; it was not changed.
- The module registry was not activated. M09 remains `in_development` and disabled until live tests pass.
- Funding and partner records created in the earlier work are not renamed or moved. Their ownership must be reconciled against the official module registry before being exposed as M10 or M17 screens.

## Validation
- `npm run test:static`: 106/106 checks passed across the retained suites and the new V2.4.13 suite.
- TypeScript/TSX syntax parse: 27 source files, 0 syntax errors.
- Dependency installation could not complete because `yallist@3.1.1` is not cached and registry installation timed out. Production build and full type-check remain unverified.
- Live Supabase role/RLS tests and Netlify deployment remain release gates.
