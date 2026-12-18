# HORIZONXPERT ADMIN V2.4.9.2 — TypeScript build correction

## Scope

This release corrects the TypeScript TS18047 error reported at
`src/components/AdminIntegrationHub.tsx:157` in V2.4.9.1.

## Root cause

The Supabase client is exported as `SupabaseClient | null`. The `load` callback
checked that it was non-null, but TypeScript did not preserve the narrowing
inside the nested asynchronous callback passed to `records.map`.

## Correction

The callback now captures the imported client in a local constant:

```ts
const client = supabase;
if (!client) {
  // preserve existing no-connection behavior
  return;
}
```

All Supabase calls inside `load` use `client`, including the per-integration
`hx_can_access_integration` RPC. This keeps the runtime guard and avoids a
non-null assertion or a change to TypeScript strictness.

## Preservation

No SQL migration, database table, RLS policy, OAuth flow, token handling,
provider permission, or environment variable was changed. No Supabase or
Netlify deployment was performed.

## Verification

- Static integration tests: 47/47 passed after the correction.
- Production build: not confirmed in the preparation environment because
  dependency installation timed out and the local `node_modules` directory
  was incomplete. Run `npm ci --include=dev --no-audit --no-fund`, then
  `npm run build` in Termux or another environment with package registry access.

## Expected next result

The specific TS18047 error should be resolved. If the build reports another
error after this correction, record the complete output; do not suppress it by
weakening TypeScript checks.
