# HORIZONXPERT V2.4.14 — M09 Territorial Coverage & Deployment

## Objective

Complete a missing project-management workflow by allowing authorized administrators to manage the geographic footprint and phased rollout of an existing project from the project workspace.

## Delivered in the source

- New bilingual `AdminProjectTerritoriesManager` workspace panel.
- Read-only listing of continent, country and region/prefecture territory assignments.
- Geographic catalog reads from `hx_continents`, `hx_countries` and `hx_regions` using the audited column names.
- Add, update and remove actions against `hx_project_territories`.
- Deployment status values match the database check constraint: `pilot`, `planned`, `active`, `completed`, `paused`.
- Positive integer phase order validation.
- Client-side duplicate assignment prevention.
- Client-side single-primary-territory guard.
- Project-scoped update and delete filters.
- UI visibility and management controls derived from project-specific `projects.view` and `projects.manage` capabilities.
- No direct assignment of `scope_id` from the browser. The existing `hx_sync_project_territory_scope` trigger derives it from the selected foreign key.

## Database contract

The source expects the following objects to exist in the dedicated HORIZONXPERT database:

- `hx_project_territories` with `project_id`, `scope_type`, `scope_id`, `continent_id`, `country_id`, `region_id`, `deployment_status`, `phase_order`, `is_primary`, `notes`, `created_by`, timestamps.
- `hx_continents(id, code)`.
- `hx_countries(id, iso2)`.
- `hx_regions(id, code, name, name_fr, name_en, admin_level)`.
- `hx_sync_project_territory_scope()` trigger function and `hx_project_territories_sync_scope` BEFORE INSERT OR UPDATE trigger.
- RLS policies that allow `projects.view`/`projects.manage` only at the matching project or territorial scope.

The current live database audit supplied by the owner confirms these objects and policies. The source migration history does not yet contain a clean, versioned creation migration for the territorial registry. This release therefore does not claim that a fresh database can reproduce the territorial schema from the versioned migration directory alone.

## Security model

- Frontend checks are usability controls only; PostgreSQL RLS remains authoritative.
- All data requests use the authenticated Supabase client.
- No service-role key is used in browser code.
- All row mutations include `project_id` filters.
- The database trigger, not the browser, computes normalized `scope_id`.
- The UI prevents duplicate territory rows and multiple primary flags in ordinary use. A database-level unique partial index is a separate hardening task and must be introduced only after checking existing primary-row data.

## Acceptance criteria

1. Super Admin can open the Territories & Deployment tab for a project.
2. The tab lists existing continent, country and region/prefecture rows in phase order.
3. Super Admin can add one row of each supported scope type using catalog IDs.
4. The trigger fills the normalized `scope_id` correctly.
5. Super Admin can update deployment status, phase order, primary designation and notes.
6. Super Admin can remove a row after confirmation.
7. A user without `projects.view` or `projects.manage` for the project cannot see the territory tab.
8. A user without `projects.manage` can inspect the tab but cannot mutate rows.
9. RLS rejects unauthorized inserts, updates and deletes even if a browser control is manipulated.
10. The workflow is usable at mobile widths.

## Release limitations

- No live database mutation has been performed by this source patch.
- No project is automatically published publicly.
- No funding campaign, payment, crowdfunding subscription or money collection is enabled.
- No database-level single-primary uniqueness constraint is introduced in this release.
- Full `npm run build`, live role/RLS tests and deployment must pass before production release.
