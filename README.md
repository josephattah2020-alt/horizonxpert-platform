# HORIZONXPERT

HORIZONXPERT is a multisector commerce and services company building a central digital portal and a portfolio of independent ecosystems. Its operating model covers six strategic business poles, real commercial and professional-service activities, and a progressively activated internal module registry, initially prioritising the independent EQUIPMALL and NENYO ecosystems. R3 Crowdfunding is part of the integrated strategy, but transactional collection and investment subscriptions remain disabled pending documented legal, regulatory, payment-provider and operational approvals.

## Technology

- React 19, TypeScript, Vite 6 and React Router.
- Netlify for static hosting, deployment and the public contact form.
- Supabase Auth and PostgreSQL for the central administration and approved private business modules.
- Supabase Storage may be introduced for private project documents through reviewed bucket and object policies.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
cp .env.example .env.local
# Replace both placeholders with the HORIZONXPERT Supabase project URL
# and its public anon/publishable key. Never use service_role here.
npm run dev
```

Run the source-level static checks and build/type-check:

```sh
npm run test:static
npm run build
```

`test:static` runs the V2.4.6 runtime, V2.4.7 Google OAuth, V2.4.9 per-service access, V2.4.10 RBAC multi-role UI, V2.4.12 public search, V2.4.13 live RBAC alignment, V2.4.14 M09 territorial deployment, the internal V2.4.16 module CMS, the editorial V2.4.17 checks and the V2.4.19 public/private experience checks. These are source-level assertions; they do not replace live Supabase RLS tests, deployed Edge Function checks or real Google OAuth/API tests.

Netlify publishes `dist`. The deployment command is configured in `netlify.toml`.

## Supabase configuration

Use only the dedicated HORIZONXPERT Supabase project. Do not use the separate EQUIPMALL project. The browser receives only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`; the public key is safe only when RLS is correctly configured. Never put a `service_role` or secret key in this repository or in a browser environment variable.

Apply migrations in filename order from `supabase/migrations/`. For an already-running database, first inspect which migrations and objects are present; do not blindly replay old bootstrap SQL. Important: the baseline currently has a duplicate `202611200001` migration prefix (`hx_avatar_storage` and `hx_portfolio_modules`). Inspect `supabase_migrations.schema_migrations` before using Supabase CLI or renaming either file; do not guess which version was applied. Run the matching verification query after each phase. The first Super Admin bootstrap script is separate under `supabase/bootstrap/` and should be run only after the owner account exists in Supabase Auth.

## Implemented foundation

- Central administration authentication and legacy administrator profiles.
- Ecosystem registry and module registry with progressive activation controls.
- Six strategic poles and nineteen registered modules (registry entries; not nineteen operational modules).
- Project portfolio with NENYO and EQUIPMALL as initial priority records.
- Project milestones, delivery progress, risk register and restricted project financial summaries (available after the Phase 3B migration is applied).
- Bilingual public content and ten-locale administration translations.

## Important boundaries

- The administration UI is not a substitute for database RLS. Database policies must be tested independently.
- Public project publishing is not enabled. Setting a record to `public` is not sufficient to expose it.
- R3 Crowdfunding is preparatory only. No money collection, payment processing, investor subscription, securities offer or custody is enabled.
- No financial amount should be invented or presented as committed, approved, secured or disbursed without documentary evidence.
- Some modules remain planned or in development; registry presence does not mean the module is operational.

## Current project documentation

See `docs/PHASE3B_IMPLEMENTATION.md`, `docs/PHASE3B_DEPLOYMENT.md`, `docs/PHASE3C_AUDIT.md` and `docs/HORIZONXPERT_ADMIN_V2_ARCHITECTURE.md` for scope, deployment sequence, security boundaries, audit findings and the V2 target architecture. The first V2 dashboard implementation is documented in `docs/HORIZONXPERT_ADMIN_V2_PHASE0_IMPLEMENTATION.md`.

## V2.4.9 — Central integration access and Google verification

The V2.4.9 implementation extends the Integration Hub with per-service administrator access (`none`, `read`, `manage`), Super Admin access management, and repeat server-side connectivity tests for Google Analytics 4, Google Search Console and Google Business Profile. Existing non-Google connectors retain their role-based access by default. See `docs/HORIZONXPERT_ADMIN_V2_4_9_INTEGRATION_ACCESS.md` for the backup, migration, verification, OAuth configuration and deployment sequence.


## Audit and consolidation V2.4.9.1

- `.env.example` is provided for browser-safe local settings only.
- `npm run test:static` executes all three static suites.
- `supabase/verify_hx_admin_v2_live_audit.sql` is a read-only live database inventory; it does not change schema or data.
- No SQL migration, Edge Function deployment or Netlify publication is performed by this audit patch.


## V2.4.10 — RBAC multi-role administration

V2.4.10 adds a Super Admin-only panel to assign and revoke additional roles for an administrator, with global, country, strategic-pole, ecosystem and project scopes and optional expiry. It uses the existing `hx_assign_admin_role` and `hx_revoke_admin_role` RPCs; it does not add a migration or change the role-permission matrix. The legacy primary administrator profile remains available for compatibility.

Run `supabase/verify_hx_rbac_multirole_v2_4_10.sql` for a read-only RBAC preflight. Scoped assignments only have an effect in domains whose RLS policies actually evaluate the requested scope; the project policies still require a domain-by-domain rollout and negative access tests.

Netlify response headers now include HSTS and a restrictive Permissions-Policy. A strict Content-Security-Policy is deferred until the external resource inventory is complete, to avoid breaking OAuth, Supabase or media loading. See `docs/HORIZONXPERT_ADMIN_V2_4_10_RBAC_MULTIROLE.md`.


## V2.4.10.1 — Integration runtime health and Super Admin UI correction

V2.4.10.1 preserves the primary administrator role alongside delegated roles, guards the Super Admin-only integration access manager behind an active profile, and adds an authenticated health probe for `hx-integration-runtime`. The Integration Hub now distinguishes an unavailable Edge Function from an available runtime whose AES-256 encryption key is missing or invalid. No database migration is included and no Supabase secrets are changed by the source patch.

For local Termux testing, configure `HX_ALLOWED_ORIGINS` with the exact origin printed by Vite. The current session used `http://127.0.0.1:5174`; include any other required origin and the exact production HTTPS origin in the same comma-separated secret value. See `README_V2.4.10.1.md`.


## V2.4.13 — live RBAC alignment
The V2.4.13 source patch aligns the project workspace with the live permission codes and territorial records verified during the 2026-11-24 database review. It supports region and continent scope metadata in the project UI and role assignment form. The matching database change remains a manual review candidate under `supabase/manual/pending/`; it must not be executed until the live migration ledger, backup and administrator profile state are reviewed. M09 is not activated by this source patch.


## V2.4.14 — M09 territorial deployment workspace

V2.4.14 adds a bilingual territorial coverage and rollout workspace to each project record. Authorized project readers can inspect continent, country and region/prefecture assignments; authorized project managers can add, update and remove assignments, set rollout status and phase order, and designate a single primary territory through the UI. The application uses the existing `hx_project_territories`, `hx_continents`, `hx_countries` and `hx_regions` objects and relies on Supabase RLS and the existing `hx_sync_project_territory_scope` trigger. It does not create a new table, activate M09, publish a project, or enable payments/crowdfunding.

The target database must already contain the audited territorial tables, trigger and matching RLS policies. A full production build and live role tests remain release gates. See `docs/HORIZONXPERT_M09_TERRITORIAL_DEPLOYMENT_V2_4_14.md`.

## V2.4.16 — Premium module CMS

V2.4.16 adds a bilingual public CMS for the nineteen registered modules, including a public module catalogue, detailed module pages, an admin editor, sections, KPI placeholders, media, charts, FAQs and revision history. Editorial publication is deliberately independent from operational module activation; the migration does not change registry statuses, enablement flags or dependencies. R3 remains preparation and expressions of interest only. See `README_FR.md`, `docs/DEPLOYMENT_ROLLBACK_V2.4.16.md` and `docs/RELEASE_TEST_REPORT_V2.4.16.md` for installation, rollback and validation status.

## V2.4.19 — Public experience and internal separation

V2.4.19 removes the nineteen administrative modules from the public website. `/modules` and `/modules/:code` redirect to `/solutions`, which now presents seven public commercial/service domains with explicit preparation status. The public homepage has a managed spotlight carousel, conditional partner-logo and campaign streams, and a separate public-content CMS. Partner logos and sponsored campaigns appear only after real records are confirmed and published.

The 19-module registry and its CMS remain in the private Control Center. The module CMS preview is internal-only. A new additive Supabase migration creates `hx_public_content_items`, sets up the public media bucket, revokes anonymous access to the module CMS tables, and makes the dedicated module-media bucket private without deleting stored objects or changing module registry statuses, dependencies, RBAC permissions or integrations. See `README_FR.md` and `docs/HORIZONXPERT_PUBLIC_PRIVATE_ARCHITECTURE_V2_4_19.md` for the installation and security sequence.
