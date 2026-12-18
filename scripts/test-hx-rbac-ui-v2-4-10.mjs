import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const component = read('src/components/AdminRoleAssignmentManager.tsx');
const userManager = read('src/components/AdminUserManager.tsx');
const controlCenter = read('src/pages/AdminControlCenter.tsx');
const integrationHub = read('src/components/AdminIntegrationHub.tsx');
const integrationRuntime = read('supabase/functions/hx-integration-runtime/index.ts');
const migration = read('supabase/migrations/202611170003_hx_rbac_permissions.sql');
const netlify = read('netlify.toml');
const liveCheck = read('supabase/verify_hx_rbac_multirole_v2_4_10.sql');

const checks = [
  ['role catalogue is limited to active non-Super-Admin roles', /from\('hx_admin_roles'\)[\s\S]*?\.eq\('is_active', true\)[\s\S]*?\.neq\('code', 'super_admin'\)/.test(component)],
  ['assignments are queried for the selected user only', /from\('hx_admin_role_assignments'\)[\s\S]*?\.eq\('user_id', userId\)[\s\S]*?\.eq\('status', 'active'\)/.test(component)],
  ['assignment RPC passes user, role, scope and expiry', /rpc\('hx_assign_admin_role',[\s\S]*?_target_user_id:[\s\S]*?_role_id:[\s\S]*?_scope_type:[\s\S]*?_scope_id:[\s\S]*?_expires_at:/.test(component)],
  ['revocation uses the protected RPC', /rpc\('hx_revoke_admin_role',[\s\S]*?_assignment_id: assignmentId/.test(component)],
  ['non-global scopes require an identifier', /scopeType !== 'global' && !normalizedScopeId/.test(component)],
  ['multi-role UI is mounted only when explicitly authorized', /canManageRoles && targetUserId/.test(userManager)],
  ['additional roles require an active primary administrator profile', /!client \|\| !userId \|\| !hasAdminProfile/.test(component) && /hasAdminProfile=\{users\.some/.test(userManager)],
  ['Control Center grants role management only to Super Admin', /canManageRoles=\{hasRole\('super_admin'\)\}/.test(controlCenter)],
  ['database assignment RPC is SECURITY DEFINER and Super Admin guarded', /function public\.hx_assign_admin_role[\s\S]*?security definer[\s\S]*?hx_has_admin_role\(array\['super_admin'\]/.test(migration)],
  ['database revocation RPC is SECURITY DEFINER and Super Admin guarded', /function public\.hx_revoke_admin_role[\s\S]*?security definer[\s\S]*?hx_has_admin_role\(array\['super_admin'\]/.test(migration)],
  ['Super Admin role permissions cannot be overwritten', /v_code = 'super_admin'[\s\S]*?permission set is immutable/.test(migration)],
  ['Netlify enables HSTS on production responses', /Strict-Transport-Security = \"max-age=31536000\"/.test(netlify)],
  ['Netlify permissions policy keeps geolocation same-origin only', /geolocation=\(self\)/.test(netlify)],
  ['RBAC live verification script is read-only', !/^\s*(insert|update|delete|alter|drop|create|grant|revoke)\b/im.test(liveCheck)],
  ['primary administrator role is retained alongside delegated roles', /const effectiveRoles = Array\.from\(new Set\(\[[\s\S]*?profile \? \[profile\.role\] : \[\][\s\S]*?capabilities\?\.roles \?\? \[\]/.test(controlCenter)],
  ['integration access manager is shown only for an active Super Admin', /canManageAccess=\{!!profile && profile\.status === 'active' && hasRole\('super_admin'\)\}/.test(controlCenter)],
  ['runtime availability is checked through the authenticated Edge Function health action', /functions\.invoke\('hx-integration-runtime',\{body:\{action:'health'\}\}\)/.test(integrationHub)],
  ['runtime warning is shown when the Edge Function is unavailable', /!runtimeAvailable&&<p className="hx-integration-runtime-warning"/.test(integrationHub)],
  ['runtime health action requires an administrator capability and checks AES-256 key readiness', /if \(action === 'health'\)[\s\S]*?hx_my_admin_capabilities[\s\S]*?ADMIN_PROFILE_REQUIRED[\s\S]*?atob\(encodedKey\)\.length === 32/.test(integrationRuntime)]
];

let passed = 0;
for (const [label, ok] of checks) {
  assert.equal(ok, true, label);
  passed += 1;
  console.log(`PASS - ${label}`);
}
console.log(`HORIZONXPERT RBAC V2.4.10 static checks: ${passed}/${checks.length} passed`);
