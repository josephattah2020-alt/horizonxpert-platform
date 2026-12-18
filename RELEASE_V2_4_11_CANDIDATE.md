# HORIZONXPERT V2.4.11 — Candidate release notes

**Status:** Candidate / not deployed  
**Base:** V2.4.10.1  
**Focus:** Scope-aware RBAC for the project portfolio

## Delivered in the candidate source

- Scope-aware permission metadata in the administrator capability RPC contract.
- Per-project UI access calculation for project editing, milestones, risks and financials.
- Country, strategic-pole, ecosystem and project identifier normalization in the role-assignment form.
- Candidate PostgreSQL RLS policies for projects and delivery records.
- Candidate correction for the live `hx_assign_admin_role` function's missing `pole` scope.
- Read-only verification SQL and regression tests.

## Validation

- Static regression checks: 90/90 passed.
- Patch application to a clean V2.4.10.1 copy: passed; backup was created.
- Helper strict type check and five-file TypeScript/TSX syntax transpilation: passed.
- Build: pending clean dependency installation.
- Live Supabase RLS tests: pending.
- Migration ledger reconciliation: pending.
- Netlify deployment: not performed.

## Required next action

Complete the P0 read-only Supabase audit, reconcile the duplicate `202611200001` migration prefix, then review and version the pending SQL before any production execution.
