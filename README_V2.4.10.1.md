# HORIZONXPERT ADMIN V2.4.10.1 — Super Admin UI and runtime detection fix

## What this patch corrects

1. Keeps the active primary administrator role in the effective-role set even when the capabilities RPC returns delegated roles. This restores Super Admin-only UI controls such as **Gérer les accès** without weakening database authorization.
2. Adds an authenticated `health` action to `hx-integration-runtime`. It checks that the Edge Function is deployed and reachable, the current session is valid, the user has an active administrator profile, and the AES-256 encryption key is configured with the expected 32-byte length. It never returns the key.
3. Changes the Integration Hub to probe the Edge Function instead of assuming that a readable `hx_integration_checks` table proves the function is deployed. The configuration-check button stays disabled until the function health probe succeeds.
4. Displays a separate warning when the runtime is reachable but `HX_INTEGRATION_ENCRYPTION_KEY` is absent or invalid.
5. Adds static regression checks.

## Patch installation in Termux

Extract the ZIP, then apply it to the V2.4.10 clean project:

```bash
mkdir -p ~/hx-v2-4-10-1-patch
unzip -o ~/storage/downloads/HORIZONXPERT_ADMIN_V2_4_10_1_PATCH.zip -d ~/hx-v2-4-10-1-patch

bash ~/hx-v2-4-10-1-patch/apply-hx-admin-v2-4-10-1.sh \
  "$HOME/HX_V2_4_10_CLEAN/HORIZONXPERT_AUDIT_V2_4_9_2"
```

The script makes a timestamped backup under `.hx-backups/` before replacing files. It does not run SQL, deploy functions, or change Supabase secrets.

Then run:

```bash
cd ~/HX_V2_4_10_CLEAN/HORIZONXPERT_AUDIT_V2_4_9_2
npm ci --include=dev --no-audit --no-fund
npm run test:static
npm run build
```

Expected static result: **66/66 checks passed**. A successful build must also be confirmed locally after dependencies are installed.

## Deploy the Integration Runtime Edge Function

If the Integration Hub reports that its server runtime is unavailable, the causes include an undeployed function, an unreachable function, or a browser origin that is not in the configured CORS allowlist. This is separate from the Cloudflare Turnstile CAPTCHA used on the login page.

Use the Supabase CLI linked to the **HORIZONXPERT** project:

```bash
supabase --version
supabase link --project-ref <PROJECT_REF_HORIZONXPERT>
supabase functions deploy hx-integration-runtime
```

Set the exact allowed origins in Supabase Edge Function secrets. For the current Termux session shown in the project screenshots, Vite is served at `http://127.0.0.1:5174`. Configure that exact origin (and `http://localhost:5174` only if you also open the site through that hostname):

```bash
supabase secrets set HX_ALLOWED_ORIGINS=http://127.0.0.1:5174,http://localhost:5174
```

`supabase secrets set` replaces the value of this secret. If other origins are already in use, include every required origin in the same comma-separated value, including the exact production HTTPS origin. Do not use a wildcard. If Vite later reports a different port, update the allowlist to match the browser address exactly.

The runtime health response separates function availability from encryption readiness: `ready` confirms that the authenticated runtime responds, while `encryption_ready` confirms that the encryption key decodes to 32 bytes. A reachable runtime with a missing/invalid key is not ready to store credentials. The runtime also requires `HX_INTEGRATION_ENCRYPTION_KEY` to encrypt credentials. First inspect the secret names:

```bash
supabase secrets list
```

If `HX_INTEGRATION_ENCRYPTION_KEY` already exists, preserve and reuse it. **Do not regenerate or overwrite an existing key.** If it does not exist and no encrypted integration credentials have ever been stored, generate a 32-byte Base64 key locally and set it as a Supabase secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
supabase secrets set HX_INTEGRATION_ENCRYPTION_KEY=<BASE64_KEY>
```

Never paste the key, the service-role key, or the Google OAuth client secret into ChatGPT, source code, `VITE_*` variables, or screenshots.

After deployment, restart the local Vite server if necessary and reload `/admin` → **Extensions & intégrations**. The runtime health check should confirm the function is reachable. The “Vérifier la configuration” action should only be enabled after that check passes.

## Important scope

This patch does not connect Google accounts. `hx-google-oauth` is a separate Edge Function and requires Google Cloud OAuth client configuration, redirect URI, and the additional server-side secrets documented in `docs/HORIZONXPERT_ADMIN_V2_4_7_GOOGLE_DIRECT_OAUTH.md`. Do not press “Connecter avec Google” until that separate setup is complete.

No database migration is included in this patch. The V2.4.9 integration permission migration has already been applied and verified in the user's Supabase results.
