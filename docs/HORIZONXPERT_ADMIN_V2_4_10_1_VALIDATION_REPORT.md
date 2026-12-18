# HORIZONXPERT ADMIN V2.4.10.1 — Validation report

## Source and patch

- Full source baseline: `HORIZONXPERT_ADMIN_V2_4_10_AUDITED_SOURCE.zip` (available in the working files).
- User-provided patch: `HORIZONXPERT_ADMIN_V2_4_10_1_PATCH.zip`.
- Patch archive integrity: passed; 9 entries inspected.
- Patch application: successful on an isolated copy of the V2.4.10 source.
- Automatic backup created in the isolated work copy before files were replaced.
- No SQL migration, Supabase secret, live database or hosted deployment was changed.

## Changes applied

1. Preserve the primary administrator profile role alongside delegated roles in `effectiveRoles`.
2. Require an active Super Admin profile before exposing per-service access management.
3. Add authenticated `health` action to `hx-integration-runtime`.
4. Probe the Edge Function rather than treating SELECT access to `hx_integration_checks` as proof of deployment.
5. Report runtime availability and AES-256 key readiness separately.
6. Add static regression checks and update package version to `2.4.10.1`.

## Checks completed

- ZIP integrity for the uploaded patch: passed.
- Patch application against the V2.4.10 baseline: passed.
- V2.4.6 static checks: 12/12 passed.
- V2.4.7 static checks: 13/13 passed.
- V2.4.9 static checks: 22/22 passed.
- V2.4.10 RBAC/UI static checks: 19/19 passed.
- Total static checks: **66/66 passed**.
- TypeScript syntax transpilation: 26 applicable `.ts`/`.tsx` files checked; 0 syntax diagnostics. The declaration file `src/vite-env.d.ts` was excluded from transpilation because declaration files are not transpilation inputs.
- Source scan for secret-like assignments: no potential values detected. Only `.env.example` is retained, and it contains placeholders/public frontend variable names only.

## Checks not completed

- `npm ci` could not complete in the preparation environment because the npm registry was unreachable/timed out; therefore `npm run build` was not verified here. Run both in Termux or CI with registry access.
- No live Supabase RLS negative-access tests were run.
- No Edge Function deployment or live health probe was performed.
- No encryption secret was created, replaced or rotated.
- No Google OAuth/API connection was attempted.
- No Netlify deployment was performed.

## Important deployment note for the current Termux session

The screenshots show Vite at `http://127.0.0.1:5174`, not port `5173`. `HX_ALLOWED_ORIGINS` must contain the exact origin used in the browser. If `localhost:5174` is also used, include it too. Updating this secret replaces its complete value; preserve any other required origins, including the production HTTPS origin. Never use a wildcard.

The Integration Hub runtime health probe is separate from Cloudflare Turnstile on the login form. A Turnstile site-key error is not fixed by deploying `hx-integration-runtime`.

## Release status

**Integrated and static-tested; awaiting a clean dependency install/build, live Edge Function deployment and runtime health check. Not approved for production deployment yet.**
