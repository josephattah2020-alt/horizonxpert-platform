# HORIZONXPERT — Phase 3C source audit and implementation notes

## 1. Audit scope

The reviewed archive contains the React/TypeScript application, the Supabase migrations, the administrator and project-management components, the public website content, and the deployment configuration. The archive passed ZIP integrity verification.

The application stack is React 19, TypeScript, Vite 6, React Router 7, Supabase JS 2 and PostgreSQL. The database source contains eight ordered migrations through Phase 3B, plus the first Super Admin bootstrap script.

## 2. Verified implementation baseline

- Six strategic poles (P1–P6) are represented in the public site and the database registry.
- Nineteen modules are registered. Registry count is not the same as operational-module count.
- The initial registry marks M01 Corporate, M03 Ecosystem Hub and M05 Control Center as active/enabled. M09 HorizonXpert Projects is still in development. Other modules remain planned or in development.
- The project portfolio seeds NENYO and EQUIPMALL as priority records. It also seeds one initial milestone for each project.
- The project workspace source implements milestone tracking, a qualitative risk register and a restricted financial summary. Those screens require the Phase 3B database migration.
- The R3 Crowdfunding boundary remains unchanged: campaign preparation and expressions of interest only; no collection, subscription, payment processing or custody is enabled.

## 3. Important database compatibility finding

The project manager frontend selects `hx_projects.currency_code`, `priority`, `start_date`, `target_date` and `project_manager_name`. The project workspace also selects the Phase 3B milestone columns and the `hx_project_risks` and `hx_project_financials` tables.

The source archive contains `supabase/migrations/202611210001_hx_project_delivery_controls.sql`, which creates those columns and tables. A previously shown application error, `column hx_projects.currency_code does not exist`, is consistent with that migration not having been applied to the connected HORIZONXPERT database at the time of the screenshot. The source archive alone does not prove the live database has been migrated.

The Phase 3C project screens now display a specific migration instruction when Supabase reports a missing Phase 3B table or column. The migration must still be run in the dedicated HORIZONXPERT Supabase project.

## 4. Phase 3C changes in this patch

### 4.1 Isolated demonstration examples

The project workspace now has a `Voir les exemples` / `Show examples` control. When enabled, it displays illustrative milestone, risk and financial examples. These examples are client-side fixtures only: they are not inserted into Supabase, do not change project KPIs, and are explicitly labelled fictional. The financial amounts are pedagogical values, not project budgets, commitments, disbursements or evidence of funding.

### 4.2 Module dependency correction

The registered M09 project module previously had a hard dependency on `group_crm`, which is still planned. The core project portfolio already operates independently of the CRM. Phase 3C removes `group_crm` from M09's hard-dependency list while retaining `control_center` as its required dependency. This does not mark M09 active or enable it; the module remains subject to implementation, testing and Super Admin approval. CRM can be integrated later without blocking the core project workspace.

### 4.3 Frontend performance and setup consistency

- The Control Center and account workspace are lazy-loaded to reduce the initial public-site JavaScript payload.
- `.env.example` is included because the README setup procedure references it. It contains placeholders only and no credentials.
- The public metadata now states six strategic poles, not five.
- The public homepage location label is aligned with the contact address in Lomé, Togo.
- The Phase 3B deployment guide now references the actual individual migration files present in the repository.

## 5. Architecture items that remain future work

1. **RBAC V2 end-to-end integration:** PostgreSQL contains role assignments and permission functions, but the current Control Center UI still reads the legacy single `hx_admin_profiles.role` field and uses `hx_set_admin_profile`. The current table policies also continue to authorize through the global `hx_has_admin_role` check rather than consistently evaluating `hx_has_permission`. Therefore scoped/multiple role assignments are not yet an effective end-to-end authorization model and must not be treated as operational until the UI, policies and role-matrix tests are migrated together.
2. **Ecosystem Hub depth:** the current registry manages platform name, slug, description, primary domain and status. Owner, audience, integration catalogue, service health and lifecycle governance still need their own schema and workflows.
3. **CMS:** public content remains source-controlled/static. The CMS & Media Center module is not yet an operational content-management workflow.
4. **Module delivery:** nineteen registry entries are not nineteen completed modules. Each module must pass its own schema, authorization, workflow, audit, responsive UI and acceptance tests before activation.
5. **Production verification:** the live Supabase policies, role matrix, database migrations, mobile behaviour and Netlify deployment must be tested against the actual HORIZONXPERT environment.

## 6. Validation performed in this environment

- ZIP integrity: passed.
- TypeScript/TSX syntax transpilation: 18 source files parsed with zero syntax diagnostics.
- Full dependency installation and production build: not verified here. `npm ci` timed out in this environment and the archive intentionally excludes `node_modules`. Run `npm ci` and `npm run build` in Termux before deployment.
- Live Supabase migration execution and RLS testing: not performed from this environment. The SQL must be executed and its verification result reviewed in the HORIZONXPERT Supabase project.

## 7. Required deployment order

1. Confirm the Supabase dashboard is the dedicated HORIZONXPERT project, not EQUIPMALL.
2. Confirm Phase 1 and Phase 3A are already installed (the prior P6/M19 verification is evidence for Phase 3A, but re-check the live database if uncertain).
3. Run `supabase/HORIZONXPERT_PHASE3C_SUPABASE.sql` in Supabase SQL Editor. It reapplies the idempotent Phase 3B controls and then refines M09 dependencies. Review the final `phase3c_verification` JSON result.
4. Apply the frontend patch in Termux, run `npm ci`, then `npm run build`.
5. Open the local site, test the project workspace and demonstration toggle, then test role restrictions with the relevant administrator accounts.
6. Deploy to Netlify only after the local build and functional checks pass.

Do not copy a service-role key into the browser, `.env.local`, a `VITE_` variable, or the source archive. Do not deploy or activate a module solely because its registry entry exists.
