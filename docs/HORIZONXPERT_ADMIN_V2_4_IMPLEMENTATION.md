# HORIZONXPERT ADMIN V2.4 — Avatar storage & executive dashboard

## Scope

- Reworks the overview into a responsive executive control-room layout.
- Preserves role-specific module catalogues, role-specific workspaces and per-user dashboard preferences.
- Adds a seven-day activity chart and a recent-operations feed using only audit rows already returned to users with `admin.audit.read` access.
- Adds the signed-in administrator photo to the dashboard identity panel.
- Makes missing avatar bucket errors actionable.
- Provides a manual, idempotent Supabase SQL setup for the private `hx-avatars` bucket and per-user storage policies.

## Important data boundaries

- Registry counts and audit events are sourced from Supabase queries already present in the application.
- The activity chart counts only the latest audit rows returned to the current authorized session; it is not a full historical analytics report.
- Role-specific sample work items remain descriptive planning content. They are not presented as live transactions.
- The avatar bucket stays private. Each authenticated user can read/write only objects inside their own UUID folder.
- No service-role key, CAPTCHA secret, database password or other private credential is added to frontend code.
- No Supabase migration or Netlify deployment is run by the patch.

## Avatar storage setup

The screenshot error `Bucket not found` means the client cannot find `hx-avatars` in the Supabase Storage project it is connected to. The SQL file being present in the source tree does not create the bucket in the hosted project.

1. Confirm the Supabase project URL shown in the project's settings is the HORIZONXPERT project used by this app.
2. Open Supabase → SQL Editor.
3. Open and run `supabase/manual/HX_AVATAR_STORAGE_SETUP.sql`.
4. Confirm the query returns one bucket named `hx-avatars`, with `public = false`, and four `hx_avatars_*` policies.
5. Restart the Vite server, sign in again if necessary, then upload a JPG, PNG or WebP image of at most 3 MB.
6. Confirm the image appears in the sidebar, top bar and dashboard. Do not make the bucket public to work around a policy error.

If the bucket exists but upload still fails, inspect the exact Storage API error and the policies before changing permissions. Do not grant broad access to `storage.objects`.

## Turnstile

This patch does not change CAPTCHA configuration. The public Site Key remains in `VITE_SUPABASE_CAPTCHA_SITE_KEY`; the Secret Key remains only in Supabase Auth → Bot and Abuse Protection. A key being present in `.env.local` does not prove that Supabase is validating CAPTCHA tokens. Test the sign-in flow after confirming the provider setting.

## Build and deployment

```bash
npm run build
```

Review the build output before deployment. The patch does not execute SQL or deploy to Netlify.
