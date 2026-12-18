# HORIZONXPERT ADMIN — V2.2A Workspace Shell

**Lot:** V2.2A — Enterprise administration shell  
**Date:** 20 November 2026  
**Status:** source patch prepared; local build and user acceptance still required  
**Database changes:** none  
**Netlify deployment:** none

## 1. Why this lot is necessary

The V2.1 source still rendered `/admin` as a child route of the public `Layout`. Consequently, the private administration inherited the public website navigation, contact strip and marketing footer. The authenticated control centre also used a horizontal row of tabs rather than a persistent administration navigation system.

This lot separates the private administration from the public website and introduces a dedicated enterprise workspace shell inspired by the navigation patterns of WordPress, Jetpack and WooCommerce. It does not copy their products or install WordPress plugins into the React application.

## 2. Changes in this patch

- Move `/admin` outside the public `Layout` route. The public website header, contact strip and public footer no longer wrap the administration screen.
- Add a persistent dark sidebar on desktop and a slide-in navigation drawer on mobile.
- Add grouped navigation for the current operational screens: overview, projects, module registry, ecosystems, administrator directory and audit log. Existing role-based visibility for the directory, audit and projects is preserved.
- Add a menu-only search field. It filters the visible navigation entries; it is not represented as a global search across business data.
- Add a compact top bar with the current section, refresh action, signed-in profile and sign-out action.
- Add clearly marked, non-interactive roadmap entries for Commerce/WooCommerce, Group CRM, Finance & BI, investor relations, crowdfunding preparation, media, Google visibility, AI and integrations. These entries do not open modules or connect external services.
- Replace the oversized promotional-style dashboard hero with a compact workspace heading.
- Preserve the existing dashboard preference feature, current managers, Supabase session, data queries and module activation gates.
- Add French, English, Spanish, Portuguese, Chinese, Hindi, Arabic, Japanese, Russian and Hebrew labels for the new shell controls.

## 3. Files changed

- `src/main.tsx`
- `src/pages/AdminControlCenter.tsx`
- `src/components/AdminV2Dashboard.tsx`
- `src/admin-v2-dashboard.css`
- `src/admin-workspace-shell.css` (new)

## 4. What this patch does not do

- It does not create CRM, ERP, accounting, WooCommerce, marketing, AI or integration workflows. Their navigation entries remain visibly marked as planned.
- It does not install or embed WordPress, Jetpack or WooCommerce. WooCommerce remains a future controlled connector, as stated in the approved architecture.
- It does not complete RBAC V2. The current frontend still reads the legacy single `hx_admin_profiles.role` field and the existing database policies still require a separate audit and migration plan. UI visibility is not a security boundary.
- It does not alter Supabase tables, policies, functions, migrations, Storage buckets or secrets.
- It does not enable crowdfunding collection, investment subscriptions, payment processing or custody.
- It does not deploy to Netlify or change the separate EQUIPMALL production project.

**Versioning note:** the approved `HORIZONXPERT_ADMIN_V2_ARCHITECTURE.md` roadmap defines V2.2 as end-to-end RBAC and scopes. This V2.2A shell is a prerequisite UX sub-lot, not evidence that the V2.2 RBAC acceptance criteria have been met. RBAC V2 remains an open release gate before CRM and other sensitive business modules are activated.

## 5. Local application and acceptance tests

1. Create a fresh source ZIP before applying the patch and keep it unchanged as the rollback point.
2. Extract this patch in `~/HORIZONXPERT_RECOVERED` and run `bash HORIZONXPERT_ADMIN_V2_2A_PATCH/apply-hx-admin-v2-2a.sh`.
3. Run `npm run build` in Termux. Do not continue if TypeScript or Vite reports an error.
4. Run `npm run dev -- --host 0.0.0.0` and open `http://127.0.0.1:5173/admin`.
5. Confirm the public site header, contact strip and public footer are absent from `/admin`, while they remain present on `/` and the public pages.
6. On desktop, confirm the sidebar remains visible while the content area changes. Test every existing operational navigation entry.
7. On mobile, open and close the sidebar, tap each existing entry, and verify that the drawer closes after navigation. Check that no horizontal overflow is introduced.
8. Test the menu search, clear it, and confirm planned entries are disabled and labelled as planned.
9. Re-test sign-in, sign-out, dashboard preferences, refresh, project access, module registry, ecosystem registry and audit visibility with the appropriate test accounts.
10. Confirm that R3 Crowdfunding remains preparatory only and no collection or subscription action is available.

## 6. Rollback

The patch script copies every replaced file into a timestamped directory under `backups/hx-admin-v2-2a-<UTC timestamp>/` before copying the new files. To roll back, restore those backed-up files to their original relative paths. No database rollback is required because this lot contains no SQL migration.

## 7. Validation status

The source ZIP was verified before modification. The changed TS/TSX files must be syntax-checked and the full dependency-backed build must be run in Termux, because this source archive excludes `node_modules`. Live Supabase behaviour and Netlify deployment are not tested by this source-only patch.
