# HORIZONXPERT — Engineering Delivery Plan (V2.4.14)

## 1. Delivery objective

Move from repeated infrastructure audits to short, demonstrable, full-stack product increments. Each increment must include the user workflow, data contract, authorization, validation, responsive UI, tests and release notes.

## 2. Source baseline

- Baseline: `HORIZONXPERT_ADMIN_V2_4_13_SOURCE.zip`.
- Current candidate: V2.4.14.
- Frontend stack: React 19, TypeScript, Vite 6, React Router 7, Supabase JS 2.
- Backend: Supabase Auth, PostgreSQL, RLS, audited RPCs and Edge Functions.
- Hosting target: Netlify.
- HORIZONXPERT is isolated from the separate EQUIPMALL infrastructure.

## 3. Engineering rules

1. One canonical source archive/repository per release; no parallel edits to stale ZIPs.
2. Version the application and lockfile together.
3. Do not infer live database state from source migrations or module-registry status.
4. Never apply a migration to the live project until the migration ledger, prerequisites and backup are reconciled.
5. Frontend authorization improves usability; PostgreSQL RLS is the final security boundary.
6. Never expose service-role keys or provider secrets in browser code.
7. Keep projects private until a reviewed publication workflow is delivered.
8. Keep funding preparation separate from payment collection, custody or investment subscriptions.
9. Do not mark a module active merely because its tables or menu entry exist.
10. Every release must include a change log, test report, known limitations and rollback instructions.

## 4. Definition of Done for a module increment

A feature is complete only when:

- The intended user journey works end to end.
- The frontend uses the approved database contract.
- RLS and role/scope restrictions are tested with both allowed and denied users.
- Form validation and database constraints agree.
- Loading, empty, error, success and read-only states are implemented.
- French and English copy is present for the delivered workflow.
- Mobile layout is checked at narrow widths.
- Static tests and TypeScript/build checks pass.
- A release note and operator instructions are included.

## 5. Delivery sequence

### Increment A — M09 Project Management

- Project portfolio and project workspace.
- Territorial coverage and rollout phases.
- Milestones and delivery progress.
- Risk register.
- Restricted financial summary.
- Audit trail and scoped authorization.

V2.4.14 adds the territorial coverage/deployment UI. Remaining M09 work includes project document management, evidence attachments, richer dashboard indicators, complete RBAC integration and live negative-access testing.

### Increment B — Institutional project portfolio

- Public-facing project cards and project detail pages.
- Controlled publication workflow and approval states.
- Evidence-based project summaries.
- Public contact/partner interest forms.
- No public exposure of internal budgets or private records by default.

### Increment C — M10 HorizonXpert Invest and M17 Funding & Impact

- Investor/partner relationship records.
- Project funding requirements and documented assumptions.
- Campaign preparation and expressions of interest.
- Contribution/commitment/receipt records with auditable status.
- Legal and payment-provider review before any transaction collection.

### Increment D — M06/M08 foundations, then M11/M12

- Group CRM and identity/organization workflows.
- Partner and expert network.
- Procurement and sourcing.
- Operations, assets and maintenance.

## 6. Release gates

| Gate | Evidence required |
|---|---|
| Source integrity | ZIP integrity and clean source tree |
| Static regression | `npm run test:static` passes |
| TypeScript | `npm run build` completes successfully |
| Database compatibility | Read-only schema and migration-ledger review |
| Security | RLS positive and negative tests by role and scope |
| UX | Super Admin and delegated-role browser tests; desktop and mobile |
| Preview | Netlify preview deployment reviewed |
| Production | Approved production deploy, smoke test and rollback path |

## 7. Current V2.4.14 evidence and limitations

- Source ZIP integrity: passed.
- Static test suites: 134 checks passed.
- TypeScript/TSX syntax transpilation: 28 source files, zero syntax diagnostics.
- Full `npm run build`: not yet passed because dependency installation could not complete in the current environment; missing React and related type definitions prevent `tsc -b` from starting.
- Live Supabase writes: none performed by this source patch.
- Netlify deployment: none performed by this source patch.
- The live database has `hx_project_territories` and its scope trigger/policies, but the source migration directory does not yet contain a clean, versioned creation migration for this table. This must be reconciled before claiming a reproducible fresh-database installation.
- The existing migration history has a duplicate `202611200001` prefix. Do not run `supabase db push` or rename historical migrations until the live migration ledger is reconciled.

## 8. Immediate operator action

On the owner's Termux environment, extract the V2.4.14 source, run `npm ci`, then `npm run build`. This is a single build gate, not another general audit. If it passes, open the local site and exercise M09 using the Super Admin account against the dedicated HORIZONXPERT Supabase project. Do not activate M09 or deploy to production until those acceptance tests pass.
