# HORIZONXPERT — Phase 3B deployment guide

## Important: correct Supabase project

Apply these instructions only to the dedicated HORIZONXPERT Supabase project. Do not use the separate EQUIPMALL production project.

## Before changing Supabase

1. Confirm the Supabase dashboard project name and URL belong to HORIZONXPERT.
2. Take a database backup or confirm point-in-time recovery is available.
3. Confirm that these baseline objects exist: `hx_strategic_poles`, `hx_module_registry`, `hx_projects`, `hx_project_milestones`, `hx_admin_audit_logs`, `hx_has_admin_role(text[])`, `hx_touch_updated_at()` and `hx_audit_portfolio_change()`.
4. Confirm that the Phase 1 portfolio migration is already installed. The earlier project verification returned two project records and two milestone records, but re-check the live database before proceeding.

## Apply the SQL

The source archive contains the ordered migration files individually:

1. Phase 3A registry alignment (`202611200002_hx_phase3a_registry_alignment.sql`). It synchronizes P6/M19 and installs the database-level module dependency guard. It is safe to re-run for the intended schema. Apply it only if the Phase 3A verification has not already succeeded.
2. Phase 3B project delivery controls (`202611210001_hx_project_delivery_controls.sql`). It adds project and milestone metadata, project risks, financial summaries, RLS policies, audit triggers and a verification query. The current frontend selects these columns and tables, so this migration must be applied before the Phase 3B/3C project workspace can load.

Open the relevant `.sql` migration in a text editor, copy its complete contents into Supabase SQL Editor, and run it only in the dedicated HORIZONXPERT project. Confirm the final verification result. If the SQL Editor reports an error, stop and share the complete error; do not run later statements manually until the cause is understood.

The final result should return `phase3b_verification` with:

- project columns including `priority`, `start_date`, `target_date`, `project_manager_name`, `currency_code` and `last_reviewed_at`;
- milestone columns including `progress_percent`, `acceptance_criteria`, `responsible_name`, `start_date` and `completed_at`;
- `risk_table_exists = true`;
- `financial_table_exists = true`;
- both RLS flags set to `true`.

## Apply the frontend

Choose either the patch archive or the complete source archive. The patch is intended to be extracted over the existing project. The complete source archive can also be extracted over the existing project, but preserve local environment settings.

```sh
cd ~/HORIZONXPERT_RECOVERED || exit 1
unzip -o ~/storage/downloads/HORIZONXPERT_PHASE3B_PATCH.zip -d .
npm ci
npm run build
```

If the build fails, stop and share the complete error output. Do not deploy.

Do not overwrite `.env.local`, `.git`, `node_modules`, Netlify credentials or any private key. The archive intentionally excludes local secrets and dependencies.

## Local functional checks

1. Open `/admin` and authenticate with the approved Super Admin account.
2. Open Projects & pitches. Confirm NENYO and EQUIPMALL appear as portfolio records.
3. Open each project and confirm milestones, risks and financial tabs load according to the role.
4. As Project Admin, create/update a milestone and risk; confirm financial fields are read-only.
5. As Finance Admin, confirm financial records can be created/updated but project delivery fields remain read-only.
6. As Auditor, confirm read-only access.
7. As Super Admin, confirm delete controls work.
8. Confirm no public project publishing, R3 collection or payment action appears.
9. Test on a narrow mobile viewport.

## Netlify deployment

Only after local build and functional checks pass, configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the HORIZONXPERT Netlify site's environment variables and deploy. These are public browser settings. Never add `service_role` or secret keys.
