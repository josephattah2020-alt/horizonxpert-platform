# HORIZONXPERT ADMIN V2.4.11 — RBAC scope enforcement candidate

## Purpose

This candidate closes a gap between the multi-role assignment interface, the capability RPC and the project portfolio's PostgreSQL RLS policies. It is a source patch for review, not a production release.

## Source findings

- The V2.4.10.1 UI exposes `global`, `country`, `pole`, `ecosystem` and `project` assignments.
- The current source migration `202611170003_hx_rbac_permissions.sql` already includes `pole` in its accepted scope types.
- The live `hx_assign_admin_role` definition supplied during the database review omitted `pole`. This is live database/source drift, not a defect in the current source migration.
- The project, milestone, risk and project-financial RLS policies in the source still authorize using legacy role-name checks. They do not consistently evaluate the new scoped role assignments.
- The latest source `hx_my_admin_capabilities()` returns global permissions but omits scoped permission metadata. The Control Center therefore cannot reliably decide whether a scoped administrator should see a workspace or which controls should be enabled for a particular project.
- The supplied live `hx_has_admin_role` and `hx_has_permission` definitions allow active delegated assignments to remain effective without rechecking that the administrator's primary profile is still active. Suspending a profile should disable all delegated access immediately.

## Changes in this candidate

### Frontend

- Adds `src/lib/hxProjectAccess.ts` to evaluate project access from permission scope metadata.
- The Control Center parses `permission_scopes` while retaining the existing `roles` and global `permissions` fields.
- Project edit, milestone, risk and finance controls are evaluated per project rather than using one global boolean for every project.
- Project creation is allowed in the UI only when the submitted country, strategic pole or ecosystem matches an applicable `projects.manage` scope. A project-scoped assignment can edit its existing project but cannot create an unrelated new project.
- The role assignment form normalizes and validates country, pole, ecosystem and project identifiers before calling the RPC.
- PostgreSQL RLS remains the authoritative enforcement layer. Frontend checks are for correct navigation and user experience, not a security boundary.

### SQL candidate

The SQL file is deliberately placed under `supabase/manual/pending/`, not `supabase/migrations/`.

It proposes:
- a project permission evaluator for global, project, country, pole and ecosystem scopes;
- a project-creation evaluator for global, country, pole and ecosystem scopes;
- a backwards-compatible `hx_my_admin_capabilities()` response with a new `permission_scopes` JSON array;
- an active-profile guard in `hx_has_admin_role`, `hx_has_permission`, `hx_my_admin_capabilities` and `hx_assign_admin_role`, so suspended users cannot retain access through old delegated assignments;
- a correction to the live role-assignment RPC to accept `pole`, while preserving the other live scope types and the Super Admin guard;
- scoped RLS policies for projects, milestones, risks and project financials;
- separate financial read/manage permissions.

The current project schema has no normalized region, organization or department key. Those assignment types remain valid in the role catalogue, but are not mapped to project records by this candidate. A separate data-model decision is required before applying those scopes to project access.

## Required gates before SQL execution

1. Run `HORIZONXPERT_P0_LIVE_DISCOVERY_READONLY.sql` and `HORIZONXPERT_P0_SAFE_DATA_SUMMARY_READONLY.sql` against the dedicated HORIZONXPERT Supabase project.
2. Inspect the live migration ledger. The source contains two files with version prefix `202611200001`:
   - `202611200001_hx_avatar_storage.sql`
   - `202611200001_hx_portfolio_modules.sql`
3. Compare the live `hx_assign_admin_role` function, its triggers and grants with this candidate. The candidate detects the existing audit trigger to avoid adding a second explicit audit event when that trigger is present.
4. Confirm all preflight table and column checks pass.
5. Move the reviewed SQL into `supabase/migrations/` only after selecting a unique version and reconciling the live migration ledger.
6. Back up the database and agree on a rollback plan before applying any schema change.
7. Test with at least:
   - Super Admin;
   - global administrator;
   - country-scoped administrator;
   - pole-scoped administrator;
   - ecosystem-scoped administrator;
   - project-scoped administrator;
   - auditor or read-only finance user.
8. Verify both allowed and denied cases. In particular, test that a TG-scoped user cannot read or update a CM project, a P1-scoped user cannot read or update a P2 project, and a project-scoped user cannot create a new project.

## Validation performed on this source candidate

- Existing V2.4.6 / V2.4.7 / V2.4.9 / V2.4.10 static tests: 66/66 passed.
- New V2.4.11 scope regression tests: 24/24 passed.
- Combined static suite: 90/90 passed.
- TypeScript build is not confirmed in this environment because `node_modules` is absent. The global TypeScript compiler reports missing project dependencies (`react`, `react-dom`, `lucide-react`, `vite`, and their type declarations), so those errors do not establish a source-code regression.
- No live Supabase database, secrets, Edge Functions or Netlify deployment were modified.

## Crowdfunding and payments boundary

This candidate does not activate crowdfunding, payment collection, custody, subscriptions or financial transactions. The existing R3 preparation / expressions-of-interest boundary remains unchanged.

## Release decision

V2.4.11 is a review candidate only. Do not deploy it or execute the pending SQL until the P0 live audit and migration-ledger reconciliation are complete.
