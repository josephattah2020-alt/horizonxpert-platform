# HORIZONXPERT ADMIN V2.4.9 — Central Integration Access & Google Verification

## Release objective

V2.4.9 extends the existing V2.4.8.1 Integration Hub. It does not replace the registry, encrypted credential vault, audit events, integration runtime or the Google OAuth Authorization Code + PKCE flow.

This release adds:

- Per-connector access mode: `role_based` or `explicit`.
- Per-administrator access level for each connector: `none`, `read` or `manage`.
- Super Admin-only management of the per-service access matrix.
- Automatic `manage` access for the active administrator who creates a new explicit connector; this grant applies only to that connector.
- RLS enforcement for the integration registry, event history and technical check history.
- Google OAuth authorization and repeat connectivity tests for Google Analytics 4, Google Search Console and Google Business Profile.
- Server-side refresh of expired Google access tokens; tokens remain encrypted with the existing AES-256-GCM envelope.

Existing non-Google connectors remain `role_based` so their current access model is preserved. Existing Google Analytics 4, Search Console and Business Profile records are switched to `explicit`; Super Admin retains access, and the Super Admin can grant `read` or `manage` to other active administrators.

## Access model

| Mode | Effective access |
|---|---|
| `role_based` | Existing scoped `integrations.read` / `integrations.manage` RBAC permissions remain in force. |
| `explicit` | The active administrator needs an unexpired row in `hx_integration_user_permissions`. `read` permits viewing the connector and its safe history; `manage` permits configuration, credential operations and Google connect/test actions. |
| Super Admin | Retains recovery and administration access to every connector. |

Only the Super Admin can list the administrator matrix, change a connector's permission mode, or grant/revoke another administrator's service access. The active creator of a newly inserted explicit connector receives `manage` access to that connector automatically.

The credential table `hx_integration_secrets` remains inaccessible to `anon` and `authenticated`. OAuth tokens, refresh tokens, client secrets and encryption keys are never returned to the browser.

## Backup and code application

1. Start from `HORIZONXPERT_ADMIN_V2_4_8_1_CURRENT_SOURCE.zip`.
2. Extract it to `HORIZONXPERT_RECOVERED`.
3. Extract the V2.4.9 patch separately.
4. Run `apply-hx-admin-v2-4-9.sh` with the project directory as its argument. The script creates a timestamped backup of every file it replaces under `backups/` before copying the patch.
5. Run the static tests and production build before applying SQL or deploying Edge Functions.

The patch script does not execute SQL, change Supabase secrets, deploy Edge Functions or publish Netlify.

## Supabase migration

Use the **HORIZONXPERT** Supabase project only. Do not use the separate EQUIPMALL project.

Preconditions:

- V2.4.6 integration runtime objects exist.
- V2.4.7 `hx_oauth_states` exists, has RLS enabled and is inaccessible to client roles.
- Existing RBAC functions `hx_has_admin_role`, `hx_has_permission` and `hx_touch_updated_at` exist.

Apply this file in the Supabase SQL Editor:

`supabase/manual/HX_INTEGRATION_USER_ACCESS_V2_4_9.sql`

It is byte-identical to:

`supabase/migrations/202611210009_hx_integration_user_access.sql`

Then run:

`supabase/verify_hx_integration_user_access_v2_4_9.sql`

Expected checks:

- `hx_integration_user_permissions` exists with RLS enabled.
- No direct table grants are available to `anon` or `authenticated`.
- Four guarded RPCs exist: `hx_can_access_integration`, `hx_list_integration_user_access`, `hx_set_integration_user_access`, `hx_set_integration_permission_mode`.
- Every existing Google Analytics 4, Search Console or Business Profile record has `permission_mode = 'explicit'`. If a provider record does not yet exist, the Super Admin can create it from that provider's dedicated **Connecter avec Google** action.
- The existing integration records, secrets and OAuth states are preserved.

## Google Cloud OAuth configuration

Use a Google Cloud project controlled by HORIZONXPERT.

1. Configure the OAuth consent screen and, while the application is in testing, add the administrator Google account as a test user.
2. Create an OAuth Client ID of type **Web application**.
3. Add this exact authorized redirect URI, replacing the project reference:

   `https://<PROJECT_REF_HORIZONXPERT>.supabase.co/functions/v1/hx-google-oauth`

4. Enable the provider APIs required for the services being tested:
   - Google Analytics Admin API for the Analytics account summaries check.
   - Search Console API for the verified sites check.
   - Business Profile Account Management API for the account list check. Business Profile API access may require Google's separate project approval; OAuth consent alone does not grant API eligibility.
5. Ensure the Google account selected during consent already has access to the relevant GA4 property, verified Search Console site and/or Business Profile account.

The three verification calls follow the official Google API methods: [Analytics accountSummaries.list](https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1beta/accountSummaries/list), [Search Console sites.list](https://developers.google.com/webmaster-tools/v1/sites/list) and [Business Profile accounts.list](https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list).

The code uses these read-oriented scopes for GA4 and Search Console:

- `https://www.googleapis.com/auth/analytics.readonly`
- `https://www.googleapis.com/auth/webmasters.readonly`

Business Profile requires:

- `https://www.googleapis.com/auth/business.manage`

That Business Profile scope is broader than read-only even though the current verification request only lists accessible accounts. The interface must not imply that Business Profile is fully enabled until Google has approved the Cloud project and the API test succeeds.

## Supabase Edge Function secrets

Set the following in Supabase → Edge Functions → Secrets for the HORIZONXPERT project:

- `GOOGLE_OAUTH_CLIENT_ID`
- `GOOGLE_OAUTH_CLIENT_SECRET`
- `GOOGLE_OAUTH_REDIRECT_URI` — exact URI registered in Google Cloud.
- `HX_APP_BASE_URL` — public app origin, without a path. For local testing, use `http://127.0.0.1:5173`; for production, use the real HTTPS origin.
- `HX_ALLOWED_ORIGINS` — comma-separated exact browser origins, for example `http://127.0.0.1:5173,https://<your-netlify-domain>`.
- `HX_INTEGRATION_ENCRYPTION_KEY` — reuse the existing V2.4.6 key. It must decode from Base64 to exactly 32 bytes. **Do not regenerate it**, because existing encrypted credentials depend on it.

Supabase supplies `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions. Never place the service-role key or Google client secret in React, `.env` files shipped to the browser, screenshots or chat messages.

## Edge Function deployment

Link the Supabase CLI to the HORIZONXPERT project, then deploy both functions:

```bash
supabase link --project-ref <PROJECT_REF_HORIZONXPERT>
supabase functions deploy hx-google-oauth --no-verify-jwt
supabase functions deploy hx-integration-runtime
```

`--no-verify-jwt` is required for `hx-google-oauth` because Google calls the callback URL as a public GET request. This does **not** make the start or test actions public: both POST actions manually validate the Supabase bearer session, and `hx_can_access_integration` enforces the per-service `manage` permission. The callback validates a hashed, single-use, expiring OAuth state before exchanging the authorization code.

## Test sequence

### A. Static checks and frontend build

```bash
npm run test:integrations
npm run build
```

### B. Database verification

Run the V2.4.9 verification SQL and confirm the expected objects, RLS, RPCs and three explicit Google records. Do not continue if the preflight or verification output indicates missing objects.

### C. Assign access

1. Sign in as Super Admin.
2. Open **Extensions & intégrations**.
3. In the connection registry, select **Gérer les accès** for each Google service.
4. Keep `Accès individuel` enabled.
5. Grant `manage` only to the administrator(s) authorized to connect or test that service. Grant `read` to users who only need visibility. Leave other users at `none`.

### D. Test each Google service independently

1. Start with Google Analytics 4. Choose the Google account with access to the HORIZONXPERT GA4 property and approve consent.
2. Repeat separately for Google Search Console with a verified site accessible to that account.
3. Repeat separately for Google Business Profile only after the Cloud project has been approved and the Account Management API is enabled.
4. On return to HORIZONXPERT, the status becomes `connected` only after the provider API answers successfully. A successful response with zero visible resources confirms API access but does not prove that a particular site/property has been shared.
5. Use **Tester la connexion** to repeat the server-side test later. The test refreshes an expired access token server-side when a refresh token is available.

Interpretation:

- `connected`: OAuth credentials and the provider API call were verified.
- `credentials_configured`: credentials are encrypted, but the provider API has not confirmed access (for example, API disabled or account lacks access).
- `error`: token refresh, credential decryption, or another server-side test step failed.

Google may require consent-screen verification, test-user configuration, API enablement or Business Profile API approval. A code patch cannot grant those provider-side approvals.

## Scope boundaries

V2.4.9 verifies the OAuth/API connection for the three priority Google services. It does not yet build GA4 reporting dashboards, Search Console performance charts, Business Profile review management, multi-property synchronization, scheduled imports or Google Ads integration. Those are separate implementation phases and must be tested against the real provider APIs before being labelled operational.
