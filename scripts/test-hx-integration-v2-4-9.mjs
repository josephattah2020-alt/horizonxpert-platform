import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const checks = [];
function check(name, fn) {
  fn();
  checks.push(name);
}

const migration = read('supabase/migrations/202611210009_hx_integration_user_access.sql');
const manual = read('supabase/manual/HX_INTEGRATION_USER_ACCESS_V2_4_9.sql');
const verify = read('supabase/verify_hx_integration_user_access_v2_4_9.sql');
const oauth = read('supabase/functions/hx-google-oauth/index.ts');
const runtime = read('supabase/functions/hx-integration-runtime/index.ts');
const ui = read('src/components/AdminIntegrationHub.tsx');
const admin = read('src/pages/AdminControlCenter.tsx');
const css = read('src/admin-integration-hub.css');
const docs = read('docs/HORIZONXPERT_ADMIN_V2_4_9_INTEGRATION_ACCESS.md');

check('manual SQL is byte-identical to the migration', () => assert.equal(manual, migration));
check('migration preflights the V2.4.6 runtime, RBAC and V2.4.7 OAuth state table', () => {
  assert.match(migration, /hx_integrations/);
  assert.match(migration, /hx_integration_checks/);
  assert.match(migration, /hx_oauth_states/);
  assert.match(migration, /hx_has_permission\(text,text,text\)/);
});
check('permission mode is additive and preserves role-based access by default', () => {
  assert.match(migration, /add column if not exists permission_mode text not null default 'role_based'/);
  assert.match(migration, /permission_mode in \('role_based','explicit'\)/);
  assert.doesNotMatch(migration, /drop table\s+/i);
});
check('the three priority Google connectors are moved to explicit service access', () => {
  for (const provider of ['google_analytics','google_search_console','google_business_profile']) {
    assert.ok(migration.includes(provider));
  }
  assert.match(migration, /set permission_mode = 'explicit'/);
});
check('per-user permission table is RLS protected and client-inaccessible', () => {
  assert.match(migration, /create table if not exists public\.hx_integration_user_permissions/);
  assert.match(migration, /alter table public\.hx_integration_user_permissions enable row level security/);
  assert.match(migration, /revoke all on public\.hx_integration_user_permissions from public,anon,authenticated/);
  assert.doesNotMatch(migration, /create policy[^;]*hx_integration_user_permissions/i);
});
check('permission levels are limited to none, read and manage with active/expiry checks', () => {
  assert.match(migration, /access_level in \('none','read','manage'\)/);
  assert.match(migration, /expires_at is null or p\.expires_at > now\(\)/);
  assert.match(migration, /p\.status = 'active'/);
});
check('explicit access replaces role-based access while Super Admin retains recovery access', () => {
  assert.match(migration, /if public\.hx_has_admin_role\(array\['super_admin'\]/);
  assert.match(migration, /if v_mode = 'explicit' then/);
  assert.match(migration, /hx_has_permission\('integrations\.manage'/);
});
check('new explicit connector creator receives a connector-only manage grant', () => {
  assert.match(migration, /hx_seed_integration_creator_access/);
  assert.match(migration, /new\.permission_mode = 'explicit'/);
  assert.match(migration, /new\.id,new\.created_by,'manage',true/);
});
check('only Super Admin can list and mutate the per-service access matrix', () => {
  for (const fn of ['hx_list_integration_user_access','hx_set_integration_user_access','hx_set_integration_permission_mode']) {
    const index = migration.indexOf(`function public.${fn}`);
    assert.ok(index >= 0, `${fn} exists`);
    assert.match(migration.slice(index,index+1200), /hx_has_admin_role\(array\['super_admin'\]/);
  }
});
check('RLS applies per-service checks to integrations, events and check history', () => {
  assert.match(migration, /create policy hx_integrations_read[\s\S]*?hx_can_access_integration\(id,'read'\)/);
  assert.match(migration, /create policy hx_integrations_update[\s\S]*?hx_can_access_integration\(id,'manage'\)/);
  assert.match(migration, /create policy hx_integration_events_read[\s\S]*?hx_can_access_integration\(integration_id,'read'\)/);
  assert.match(migration, /create policy hx_integration_checks_read[\s\S]*?hx_can_access_integration\(integration_id,'read'\)/);
});
check('individual grants surface the Integrations menu to authorized administrators', () => {
  assert.match(migration, /create or replace function public\.hx_my_admin_capabilities\(\)/);
  assert.match(migration, /select 'integrations\.read'::text[\s\S]*?hx_integration_user_permissions/);
});
check('verification SQL checks RLS, functions, policies and all three Google services', () => {
  assert.match(verify, /hx_integration_user_permissions/);
  assert.match(verify, /hx_set_integration_user_access/);
  assert.match(verify, /permission_mode='explicit'/);
});
check('Google OAuth start, test and callback revalidate per-service manage authorization', () => {
  assert.equal((oauth.match(/rpc\('hx_can_access_integration'/g)||[]).length, 2);
  assert.match(oauth, /callbackStillAuthorized/);
  assert.match(oauth, /INTEGRATION_PERMISSION_REVOKED/);
  assert.doesNotMatch(oauth, /rpc\('hx_has_permission'/);
});
check('Google OAuth includes all three provider API verification endpoints', () => {
  assert.match(oauth, /analyticsadmin\.googleapis\.com\/v1beta\/accountSummaries/);
  assert.match(oauth, /www\.googleapis\.com\/webmasters\/v3\/sites/);
  assert.match(oauth, /mybusinessaccountmanagement\.googleapis\.com\/v1\/accounts/);
});
check('Google test action refreshes expired access tokens server-side', () => {
  assert.match(oauth, /grant_type:'refresh_token'/);
  assert.match(oauth, /GOOGLE_TOKEN_REFRESH_FAILED/);
  assert.match(oauth, /expires_at/);
  assert.match(oauth, /action==='test'/);
});
check('Google tokens are encrypted before saving and never returned to the browser', () => {
  assert.match(oauth, /encryptJson\(credentials,encryptionKey/);
  assert.match(oauth, /hx_integration_secrets/);
  assert.doesNotMatch(oauth, /jsonResponse\([^\n]*(access_token|refresh_token|client_secret)/i);
});
check('integration runtime also uses per-service authorization', () => {
  assert.match(runtime, /rpc\('hx_can_access_integration'/);
  assert.doesNotMatch(runtime, /rpc\('hx_has_permission'/);
});
check('UI exposes per-service access management and read/manage/none levels', () => {
  assert.match(ui, /hx_list_integration_user_access/);
  assert.match(ui, /hx_set_integration_user_access/);
  assert.match(ui, /hx_set_integration_permission_mode/);
  for (const level of ['none','read','manage']) assert.ok(ui.includes(`value="${level}"`));
  assert.match(ui, /canManageAccess/);
});
check('UI exposes repeat Google connectivity tests for the three direct providers', () => {
  assert.match(ui, /action:'test'/);
  for (const provider of ['google_analytics','google_search_console','google_business_profile']) assert.ok(ui.includes(provider));
  assert.match(ui, /googleTest/);
  assert.match(ui, /canManage&&canManageAccess/);
  assert.match(ui, /google_analytics','google_search_console','google_business_profile/);
});
check('admin control center passes Super Admin access-management capability', () => {
  assert.match(admin, /canManageAccess=\{!!profile && profile\.status === 'active' && hasRole\('super_admin'\)\}/);
});
check('access management styles are responsive', () => {
  assert.match(css, /hx-integration-access-list/);
  assert.match(css, /@media\(max-width:520px\)/);
});
check('deployment documentation includes callback JWT handling and Google prerequisites', () => {
  assert.match(docs, /--no-verify-jwt/);
  assert.match(docs, /Business Profile API access may require Google's separate project approval/);
  assert.match(docs, /HX_INTEGRATION_ENCRYPTION_KEY/);
});

console.log(`HORIZONXPERT V2.4.9 static tests: ${checks.length}/${checks.length} passed`);
for (const name of checks) console.log(`PASS - ${name}`);
