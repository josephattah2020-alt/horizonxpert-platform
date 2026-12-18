# HORIZONXPERT ADMIN V2.4.7 — Google Direct OAuth

## Scope of this release

This release replaces the URL-only preparation experience for **Google Analytics 4**, **Google Search Console** and **Google Business Profile** with a real OAuth 2.0 Authorization Code + PKCE flow. The Edge Function exchanges the code server-side, stores encrypted tokens in `hx_integration_secrets`, and calls the provider API before marking the integration `connected`.

Google Business Profile uses the same direct OAuth flow, but its API call can only succeed after Google approves the Cloud project and the required Business Profile APIs are enabled. Google Ads and other providers remain in preparation because they have separate developer-token, API-review or account requirements.

## Security model

- OAuth client secret and integration encryption key are Supabase Edge Function secrets only.
- The browser receives only a short-lived Google authorization URL; it never receives client secret, access token or refresh token.
- OAuth `state` is random, hashed before storage, single-use and expires after 10 minutes.
- PKCE uses S256; the verifier is stored in a service-role-only table and cleared after callback.
- `hx_oauth_states` has RLS enabled, no client policy and no `anon`/`authenticated` table grants.
- Google tokens are encrypted with the existing `HX_INTEGRATION_ENCRYPTION_KEY` and integration-bound AES-GCM additional data.
- `connected` is set only after a successful Google API request. OAuth approval alone is not enough.
- No token, secret or raw Google API response is written to logs or returned to the browser.

## Google Cloud setup required

In Google Cloud Console:

1. Select or create the HORIZONXPERT Google Cloud project.
2. Configure the OAuth consent screen and add the administrator's Google account as a test user while the app remains in testing.
3. Create an OAuth Client ID of type **Web application**.
4. Add this exact authorized redirect URI (replace the project ref):

   `https://<PROJECT_REF>.supabase.co/functions/v1/hx-google-oauth`

5. Enable **Google Analytics Admin API** and **Google Search Console API**. For Business Profile, request approval first, then enable the Account Management API and the other required Business Profile APIs.
6. For Business Profile, request API access for the Cloud project. Google requires an active, verified Business Profile managed for at least 60 days, an organization account and a website representing the business. After approval, enable the Account Management API and the other Business Profile APIs needed by the selected features.
7. Copy the OAuth Client ID and Client Secret into Supabase Edge Function secrets, not into React or `.env`.

The requested scopes are:
- `openid email` (identity)
- `analytics.readonly` and `webmasters.readonly` (read-only data)
- `business.manage` (Business Profile management; broader than read-only, even though this release only lists accessible accounts during verification)

The exact scope URIs are:
- `openid email`
- `https://www.googleapis.com/auth/analytics.readonly`
- `https://www.googleapis.com/auth/webmasters.readonly`
- `https://www.googleapis.com/auth/business.manage` (Business Profile; requires API approval)

## Supabase migration

Run `supabase/manual/HX_GOOGLE_OAUTH_V2_4_7.sql` in the **HORIZONXPERT** Supabase project only. It creates the short-lived OAuth state table. It does not modify existing integration secrets or revoke existing permissions.

Expected result:
- `hx_oauth_states` exists;
- RLS is enabled;
- there are no policies for `anon` or `authenticated`;
- only `service_role` has table privileges.

## Edge Function secrets

Set the following in the HORIZONXPERT Supabase project:

- `GOOGLE_OAUTH_CLIENT_ID`
- `GOOGLE_OAUTH_CLIENT_SECRET`
- `GOOGLE_OAUTH_REDIRECT_URI` — the exact callback URI registered in Google Cloud
- `HX_APP_BASE_URL` — the app origin, e.g. `http://127.0.0.1:5173` for local testing or the real HTTPS production origin
- `HX_ALLOWED_ORIGINS` — comma-separated exact browser origins, including local and production origins as needed
- `HX_INTEGRATION_ENCRYPTION_KEY` — reuse the existing key already used by V2.4.6; **do not regenerate it**

Supabase supplies `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions.

Deploy:

```bash
supabase link --project-ref <PROJECT_REF_HORIZONXPERT>
supabase functions deploy hx-google-oauth --no-verify-jwt
```

`--no-verify-jwt` is required because Google's callback is a public GET request. The function manually authenticates and authorizes the `start` action, and validates the one-time state on callback.

## Local application and test

1. Apply this code patch and run `npm run build`.
2. Run the SQL migration above.
3. Configure the Google Cloud OAuth client and Supabase secrets.
4. Deploy `hx-google-oauth`.
5. Open `/admin` → Extensions & intégrations.
6. Click **Connecter avec Google** on Google Analytics 4, Search Console or Business Profile. Business Profile will only validate if the Google project has been approved for the Business Profile APIs.
7. Choose the Google account and approve read-only access.
8. Confirm that the app returns to the Integrations screen and that the status is `Connecté` only when the corresponding Google API call succeeds.

If OAuth succeeds but the provider API returns 403, the credentials remain encrypted and the status stays `credentials_configured`; the UI explains that the API or account permissions need attention. A successful API response with zero properties/sites still confirms a valid connection, but the Google account must be granted access to the relevant property/site before data can be retrieved.

## Brand refinement

The public header/footer and admin navigation now use a compact lockup: 42px globe app icon + readable HORIZONXPERT wordmark + “Solutions Multisectorielles”. The full horizontal logo asset is preserved for documents and larger placements. The app icon and favicon remain separate square variants for small sizes.

## Not included yet

- Analytics report dashboards and Search Console performance tables (next data-sync release).
- Property/site selection and multi-property resource mapping.
- Google Ads API and its developer-token onboarding. Business Profile still requires Google's project approval and API enablement before the direct OAuth test can succeed.
- Meta, WhatsApp, TikTok, payment gateways or ERP connectors.

These require separate provider adapters and approval/configuration. They must not be shown as connected until tested against their real APIs.
