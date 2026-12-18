import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const migration = read('supabase/migrations/202611210007_hx_integration_runtime.sql');
const manual = read('supabase/manual/HX_INTEGRATION_RUNTIME_V2_4_6.sql');
const verify = read('supabase/verify_hx_integration_runtime_v2_4_6.sql');
const runtime = read('supabase/functions/hx-integration-runtime/index.ts');
const crypto = read('supabase/functions/_shared/integration-crypto.ts');
const ui = read('src/components/AdminIntegrationHub.tsx');
const css = read('src/admin-integration-hub.css');

const checks = [];
function check(name, fn) {
  fn();
  checks.push(name);
}

check('manual SQL is byte-identical to the migration', () => assert.equal(manual, migration));
check('migration preflights the existing V2.4.4/V2.4.5 tables and RBAC', () => {
  assert.match(migration, /to_regclass\('public\.hx_integrations'\)/);
  assert.match(migration, /to_regclass\('public\.hx_integration_catalog'\)/);
  assert.match(migration, /hx_has_permission\(text,text,text\)/);
});
check('migration is additive and re-runnable', () => {
  assert.match(migration, /add column if not exists scope_type/);
  assert.match(migration, /create table if not exists public\.hx_integration_checks/);
  assert.match(migration, /create table if not exists public\.hx_integration_secrets/);
  assert.doesNotMatch(migration, /drop table\s+/i);
});
check('integration registry and audit events use scope-aware RBAC', () => {
  assert.match(migration, /hx_has_permission\('integrations\.read',scope_type,scope_id\)/);
  assert.match(migration, /hx_has_permission\('integrations\.manage',scope_type,scope_id\)/);
  assert.match(migration, /scope_type text not null default 'global'/);
});
check('credential vault is RLS enabled and unavailable to client roles', () => {
  assert.match(migration, /alter table public\.hx_integration_secrets enable row level security/i);
  assert.match(migration, /revoke all on public\.hx_integration_secrets from public,anon,authenticated/i);
  assert.match(migration, /grant select,insert,update,delete on public\.hx_integration_secrets to service_role/i);
  assert.doesNotMatch(migration, /create policy[^;]*hx_integration_secrets/i);
});
check('connected and credentials_configured statuses are server-only', () => {
  assert.match(migration, /new\.status in \('credentials_configured','connected','error'\)/);
  assert.match(migration, /coalesce\(auth\.role\(\),'\'\) <> 'service_role'/);
});
check('runtime validates the user session and per-service integration permission', () => {
  assert.match(runtime, /auth\.getUser\(\)/);
  assert.match(runtime, /rpc\('hx_can_access_integration'/);
  assert.match(runtime, /INTEGRATION_PERMISSION_REQUIRED/);
});
check('credential encryption uses AES-256-GCM, random IV and integration-bound AAD', () => {
  assert.match(crypto, /rawKey\.length !== 32/);
  assert.match(crypto, /AES-GCM/);
  assert.match(crypto, /getRandomValues\(new Uint8Array\(12\)\)/);
  assert.match(crypto, /additionalData/);
});
check('runtime never returns credentials and logs only safe check metadata', () => {
  assert.match(runtime, /safe_message/);
  assert.match(runtime, /external provider request was made/i);
  assert.doesNotMatch(runtime, /console\.(log|info|debug)\([^\n]*(credentials|body|ciphertext)/i);
  assert.doesNotMatch(runtime, /jsonResponse\([^\n]*credentials\s*[,}]/i);
});
check('frontend invokes the Edge Function and never reads the secret table', () => {
  assert.match(ui, /functions\.invoke\('hx-integration-runtime'/);
  assert.match(ui, /hx_integration_checks/);
  assert.doesNotMatch(ui, /from\('hx_integration_secrets'\)/);
});
check('UI distinguishes encrypted credentials from a verified live connection', () => {
  assert.match(ui, /credentials_configured/);
  assert.match(ui, /statusConfigured/);
  assert.match(ui, /They do not contact providers|ne contactent pas les fournisseurs/);
  assert.match(css, /status-credentials_configured/);
});
check('verification SQL checks RLS, grants and preserved records', () => {
  assert.match(verify, /hx_integration_secrets/);
  assert.match(verify, /role_table_grants/);
  assert.match(verify, /existing_integration_records/);
});

console.log(`HORIZONXPERT V2.4.6 static tests: ${checks.length}/${checks.length} passed`);
for (const name of checks) console.log(`PASS - ${name}`);
