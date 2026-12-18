# HORIZONXPERT — Phase 3B implementation record

## Scope delivered in source

Phase 3B extends the central project portfolio into a project-delivery workspace. It adds:

1. Project priority, start date, target date, project manager and ISO currency metadata.
2. Milestone progress percentage, start/completion dates, acceptance criteria and responsible person.
3. A project risk register with category, likelihood, impact, mitigation, owner, status and review date.
4. A project financial summary with estimated cost, approved budget, committed funding, disbursed funding, expenditure, currency and funding status.
5. Role-restricted database access and audit events for risks and financial records.
6. A bilingual project workspace in the central administration.
7. Date-order validation for project and milestone schedules, enforced in both the frontend and PostgreSQL.

## Access model

- Project read: Super Admin, General Admin, Project Admin, Finance Admin, Investor Relations and Auditor.
- Project and milestone create/update: Super Admin, General Admin and Project Admin.
- Risk create/update: Super Admin, General Admin and Project Admin.
- Financial record create/update: Super Admin, General Admin and Finance Admin.
- Risk, financial and milestone delete: Super Admin only.
- Frontend role checks only hide or disable controls. PostgreSQL grants and RLS policies enforce the actual access boundary.

The current UI still resolves administrator roles through the legacy `hx_admin_profiles.role` field. The database also contains the newer role-assignment layer, but a complete permission-driven frontend for arbitrary scoped role assignments is a separate governance phase and is not claimed as delivered here.

## Financial integrity

- Currency must be a three-letter ISO-style code.
- Amounts must be zero or positive.
- Disbursements cannot exceed committed funding.
- Expenditure cannot exceed a non-zero approved budget.
- The displayed funding gap and budget balance are indicative calculations, not audited accounts or proof of funding.
- General audit entries record metadata and do not store the actual financial amounts.

## Explicitly not delivered

This phase does not provide accounting ledgers, bank reconciliation, audited statements, grant disbursement, investor subscriptions, crowdfunding collection, payment processing, securities issuance, public project publication, document data rooms or automated investor due diligence. Those require separate specifications and controls.

R3 Crowdfunding remains integrated in the strategy but transaction collection and investment subscription remain disabled pending legal, regulatory, payment-provider and operational approvals.

## Validation status

- The 19 TypeScript/TSX source files were parsed with the installed TypeScript compiler API: zero syntax diagnostics.
- A full `npm run build` could not be completed in this environment because the dependency installation timed out and the local `node_modules` directory was incomplete. The owner must run `npm ci` and `npm run build` in Termux before deployment.
- SQL was reviewed for prerequisites, transaction boundaries, RLS, grants, triggers and verification output. It has not been executed against the live HORIZONXPERT Supabase project in this environment.
- Live database, role-matrix, mobile and deployment tests remain required.
