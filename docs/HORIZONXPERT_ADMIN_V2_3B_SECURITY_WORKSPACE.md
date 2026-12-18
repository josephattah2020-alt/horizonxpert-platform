# HORIZONXPERT ADMIN V2.3B — Security Workspace & Access

## Scope

This is an additive patch for the uploaded HORIZONXPERT ADMIN V2.3A source tree.

### Frontend
- Makes the Security & Protection workspace directly visible to Super Administrators.
- Grants the Technical Administrator a read entry when the new `admin.security.read` permission migration is applied.
- Adds Security & Protection to the role-based dashboard modules and Quick Access.
- Shows an explicit notice when the public Turnstile Site Key is absent. The widget itself appears only when the key exists.
- Extends the Security Center with TOTP factor removal after a fresh TOTP challenge and verification.
- Adds a safe "sign out other sessions" action. It keeps the current session active.
- Displays the currently signed-in account and explains that this client view does not expose a full device/IP session inventory.
- Returns the actual Storage upload error in the profile-avatar feedback.

### Supabase SQL
- Makes the existing private `hx-avatars` bucket migration idempotent and ensures the bucket remains private with the intended file limits and MIME types.
- Adds `admin.security.read` for `super_admin` and `admin_technical`.
- Includes a read-only verification query.

## Important security boundaries

- The CAPTCHA widget is not active merely because its component exists. Add the public Site Key to `.env.local`, configure the matching Secret Key in Supabase Auth, and enable CAPTCHA under Authentication → Bot and Abuse Protection.
- Only the public Site Key belongs in `VITE_SUPABASE_CAPTCHA_SITE_KEY`. Never put the Secret Key in a Vite variable, frontend code, ZIP or browser storage.
- Supabase Auth validates the CAPTCHA token when CAPTCHA is enabled in the project settings.
- TOTP enrollment does not automatically enforce MFA across the application. Existing RLS policies are not changed in this patch. AAL2 enforcement requires a separate policy audit and migration plan.
- The "sign out other sessions" action uses Supabase Auth's `others` scope; it does not provide a detailed list of devices.
- The avatar bucket is private. Read/write policies restrict each authenticated user to their own folder.
- No service-role key is introduced.
- No migration is run automatically.
- No Netlify deployment is started.

## Installation in Termux

Download the ZIP into `~/storage/downloads`, then run:

```bash
cd ~/HORIZONXPERT_RECOVERED || exit 1
unzip -o ~/storage/downloads/HORIZONXPERT_ADMIN_V2_3B_SECURITY_WORKSPACE_PATCH.zip -d .
bash HORIZONXPERT_ADMIN_V2_3B_PATCH/apply-hx-admin-v2-3b.sh
bash HORIZONXPERT_ADMIN_V2_3B_PATCH/verify-hx-admin-v2-3b.sh
npm run build
```

## Supabase migration sequence

After the build succeeds and after confirming the correct Supabase project:
1. Review and run `supabase/migrations/202611200001_hx_avatar_storage.sql`.
2. Review and run `supabase/migrations/202611210004_hx_security_permissions.sql`.
3. Run `supabase/verify_hx_admin_v2_3b.sql` and inspect the returned bucket, policies and permission-role rows.

These SQL files are additive and narrowly scoped. Do not run them against another Supabase project.

## Turnstile setup

1. Create a Cloudflare Turnstile widget and configure the hostnames used for local testing and production.
2. Copy the Site Key and Secret Key.
3. Add only the public key to the existing `.env.local` file:

```env
VITE_SUPABASE_CAPTCHA_SITE_KEY=YOUR_PUBLIC_SITE_KEY
```

Do not replace other environment variables. Restart the Vite dev server after saving.
4. In Supabase Dashboard → Authentication → Bot and Abuse Protection, enable CAPTCHA, select Cloudflare Turnstile and enter the Secret Key.
5. Reopen the admin sign-in or public account sign-in form. The widget should now render. The Security Center will still label the secret/activation as requiring verification because the browser cannot read the private project setting.

## Acceptance checks

- Super Administrator sees Security & Protection in the sidebar, dashboard module cards and Quick Access.
- Technical Administrator sees it only after the new permission migration.
- When no Site Key exists, login and account forms show a clear "not configured" notice instead of silently hiding the feature.
- When the Site Key is configured, Turnstile renders and its token is passed to Supabase Auth.
- TOTP can be enrolled, verified, listed and removed after a fresh TOTP challenge.
- Other sessions can be revoked without signing out the current session.
- Avatar bucket remains private and policies are limited to the authenticated user's own folder.
