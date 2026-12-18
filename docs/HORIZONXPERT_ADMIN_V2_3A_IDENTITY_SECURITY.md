# HORIZONXPERT ADMIN V2.3A — Identity, Security & Workspace Polish

## Included
- Clickable profile avatar in the admin sidebar and top bar.
- JPG, PNG and WebP uploads, maximum 3 MB.
- Avatar path stored in the signed-in user's Auth metadata (`avatar_path`), not used for roles or permissions.
- Private Supabase Storage bucket `hx-avatars` with authenticated read and per-user write/update/delete policies.
- Cloudflare Turnstile widget reusable by the admin sign-in and public account authentication forms.
- CAPTCHA tokens are passed to Supabase Auth. The secret key is never used in frontend code.
- Security center with TOTP enrollment/status and explicit configuration checks.
- Refined workspace visual styles.

## Required environment variable
Add the public Turnstile Site Key to the local environment file (do not commit it):

```env
VITE_SUPABASE_CAPTCHA_SITE_KEY=your_public_turnstile_site_key
```

The Site Key is public and may be bundled into the frontend. The Turnstile Secret Key is private:
- Enter the Secret Key only in Supabase Dashboard.
- Never add it to a `VITE_` variable.
- Never put it in source code, ZIP files, browser storage or screenshots.

## Supabase CAPTCHA setup
1. Create a Cloudflare Turnstile widget and allow the required hostnames.
2. In Supabase Dashboard, open Authentication → Bot and Abuse Protection.
3. Enable CAPTCHA, choose Cloudflare Turnstile and enter the Secret Key.
4. Set `VITE_SUPABASE_CAPTCHA_SITE_KEY` locally to the matching Site Key.
5. Restart Vite after changing the environment file.
6. For local testing, allow the local host/domain in the Turnstile widget configuration.

The widget is rendered only when the public Site Key exists. CAPTCHA is not considered active until the provider is enabled and the secret is configured in Supabase Auth.

## Avatar storage setup
Run `supabase/migrations/202611200001_hx_avatar_storage.sql` manually in the intended Supabase project. It creates a private bucket and policies limited to authenticated reads and per-user writes. The patch does not execute this SQL.

The app stores only `avatar_path` in the signed-in user's Auth metadata. The metadata value is not an authorization source. Roles and permissions must remain in the protected RBAC tables/functions.

## TOTP / MFA
The Security Center can enroll a TOTP factor and verify the first code. Users can use an authenticator app such as Google Authenticator, Authy, 1Password or another compatible TOTP app.

Important: enrollment alone does not enforce MFA on all sensitive database operations. Before production enforcement, audit and update RLS policies for sensitive tables to require the appropriate assurance level (`aal2`) and test every role/scope. Do not blindly replace existing policies.

## Not included / not claimed
- No automatic changes to Supabase Auth CAPTCHA settings.
- No service-role key in frontend.
- No changes to existing role or permission policies.
- No automatic enforcement of AAL2 across existing tables.
- No deployment to Netlify.
