import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const helper = read('src/lib/hxProjectAccess.ts');
const projects = read('src/components/AdminProjectsManager.tsx');
const control = read('src/pages/AdminControlCenter.tsx');
const assignment = read('src/components/AdminRoleAssignmentManager.tsx');
const translations = read('src/lib/adminTranslations.ts');
const pkg = JSON.parse(read('package.json'));
const workspace = read('src/components/AdminProjectWorkspace.tsx');
const sqlCandidate = read('supabase/manual/pending/hx_live_rbac_scope_alignment_v2_4_13_CANDIDATE.sql');
const sqlVerify = read('supabase/manual/pending/verify_hx_live_rbac_scope_alignment_v2_4_13_READONLY.sql');

const checks = [
  ['package version is 2.4.20', pkg.version === '2.4.20'],
  ['project view uses live permission code projects.view', /projects\.view/.test(helper) && /hasProjectCapability\('projects\.view'\)/.test(control)],
  ['finance read and manage use live finance.view and finance.manage codes', /finance\.view/.test(helper) && /finance\.manage/.test(helper) && /hasProjectCapability\('finance\.view'\)/.test(control) && /hasProjectCapability\('finance\.manage'\)/.test(control)],
  ['project scope helper recognizes regional and continental territory rows', /territories\?/.test(helper) && /territory\.scope_type !== scope\.scope_type/.test(helper)],
  ['project manager loads RLS-visible territory scope records', /from\('hx_project_territories'\)/.test(projects) && /scope_type,scope_id/.test(projects)],
  ['project manager only opens workspace when project read access is present', /access\.canRead&&<button onClick=\{\(\)=>openProjectWorkspace\(item\)\}/.test(projects)],
  ['Control Center project navigation recognizes continent and region scopes', /\['global','continent','country','region','pole','ecosystem','project'\]/.test(control)],
  ['role assignment UI exposes continent and region scopes', /option value="continent"/.test(assignment) && /option value="region"/.test(assignment)],
  ['role assignment UI validates continent and region identifiers', /invalidContinent/.test(assignment) && /invalidRegion/.test(assignment)],
  ['regional, national and continental roles are represented in AdminRole', /admin_continental/.test(translations) && /admin_national/.test(translations) && /admin_regional/.test(translations)],
  ['all ten locale role dictionaries include the territorial roles', (translations.match(/admin_continental:/g)||[]).length === 10 && (translations.match(/admin_national:/g)||[]).length === 10 && (translations.match(/admin_regional:/g)||[]).length === 10],
  ['finance-only project visibility is supported', /hasProjectPermission\(scopes, 'finance\.view', project\)/.test(helper) && /hasProjectCapability\('projects\.view'\) \|\| hasProjectCapability\('finance\.view'\)/.test(control)],
  ['user, audit and ecosystem navigation use live view permission codes', /hasPermission\('admin\.users\.view'\)/.test(control) && /hasPermission\('admin\.audit\.view'\)/.test(control) && /hasPermission\('ecosystems\.view'\)/.test(control)],
  ['Super Admin retains module registry management when capabilities are verified', /profile\.role==='super_admin' \|\| hasPermission\('modules\.manage'\)/.test(control)],
  ['financial workspace status values do not include unsupported expression_of_interest', !/expression_of_interest/.test(workspace) && /pending_validation/.test(workspace)],
  ['RBAC candidate supports continent, region and pole assignment scopes', /'global','continent','country','region','pole'/.test(sqlCandidate)],
  ['delegated assignments require an active primary administrator profile', /Target user must have an active administrator profile/.test(sqlCandidate) && /JOIN public\.hx_admin_profiles ap[\s\S]*?ap\.status = 'active'/.test(sqlCandidate)],
  ['legacy global profile permissions are restricted to Super Admin', /p\.role = 'super_admin'[\s\S]*?p\.status = 'active'/.test(sqlCandidate) && /r\.code = 'super_admin'/.test(sqlCandidate)],
  ['territory trigger function is hardened and not directly executable by client roles', /SET search_path = ''[\s\S]*?hx_sync_project_territory_scope[\s\S]*?REVOKE ALL ON FUNCTION public\.hx_sync_project_territory_scope\(\) FROM PUBLIC, anon, authenticated, service_role/.test(sqlCandidate)],
  ['territory read policy supports project and finance permissions at matching scopes', /CREATE POLICY hx_project_territories_read[\s\S]*?projects\.view[\s\S]*?projects\.manage[\s\S]*?finance\.view[\s\S]*?finance\.manage/.test(sqlCandidate)],
  ['read-only verification identifies assignments blocked by missing primary profiles', /blocked_until_active_profile_exists/.test(sqlVerify) && !/^\s*(insert|update|delete|alter|drop|create|grant|revoke|truncate)\b/im.test(sqlVerify)],
  ['RBAC migration candidate remains outside versioned migrations pending ledger reconciliation', !/supabase\/migrations\//.test(sqlCandidate) && /REVIEW CANDIDATE ONLY/.test(sqlCandidate)]
];

let passed = 0;
for (const [label, ok] of checks) {
  assert.equal(ok, true, label);
  passed += 1;
  console.log(`PASS - ${label}`);
}
console.log(`HORIZONXPERT LIVE RBAC ALIGNMENT V2.4.13: ${passed}/${checks.length} passed`);
