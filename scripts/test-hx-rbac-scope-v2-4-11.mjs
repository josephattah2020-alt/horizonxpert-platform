import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');

const helper = read('src/lib/hxProjectAccess.ts');
const controlCenter = read('src/pages/AdminControlCenter.tsx');
const projectManager = read('src/components/AdminProjectsManager.tsx');
const projectWorkspace = read('src/components/AdminProjectWorkspace.tsx');
const assignmentUi = read('src/components/AdminRoleAssignmentManager.tsx');
const candidate = read('supabase/manual/pending/hx_rbac_scope_enforcement_v2_4_11_CANDIDATE.sql');
const verify = read('supabase/manual/pending/verify_hx_rbac_scope_v2_4_11_READONLY.sql');
const baseMigration = read('supabase/migrations/202611170003_hx_rbac_permissions.sql');

const checks = [
  ['the existing role-assignment source migration includes pole scope', /'global','country','pole','ecosystem','project'/.test(baseMigration)],
  ['the live-drift candidate accepts pole without removing prior scope types', /'global','ecosystem','country','pole','region','project','organization','department'/.test(candidate)],
  ['suspended administrator profiles lose delegated role and permission effectiveness', /hx_has_admin_role[\s\S]*?ap\.status = 'active'[\s\S]*?hx_has_permission[\s\S]*?ap\.status = 'active'[\s\S]*?hx_my_admin_capabilities[\s\S]*?ap\.status = 'active'/.test(candidate)],
  ['role assignment RPC requires an active target administrator profile', /Target user must have an active administrator profile/.test(candidate)],
  ['project authorization is checked through the permission RPC for project scope', /hx_has_permission\(_permission_code, 'project', _project_id::text\)/.test(candidate)],
  ['permission matching normalizes legacy country, pole, ecosystem and project scope identifiers', /when 'country' then[\s\S]*?when 'pole' then[\s\S]*?when 'ecosystem' then[\s\S]*?when 'project' then/.test(candidate)],
  ['project authorization maps country, pole and ecosystem scopes', /'country'[\s\S]*?'pole'[\s\S]*?'ecosystem'/.test(helper) && /'country'[\s\S]*?'pole'[\s\S]*?'ecosystem'/.test(candidate)],
  ['new project creation is limited to global, country, pole or ecosystem scopes', /hx_can_create_project[\s\S]*?projects\.manage[\s\S]*?country[\s\S]*?pole[\s\S]*?ecosystem/.test(candidate)],
  ['project-scoped roles cannot create a new project without an existing project ID', /project-scoped administrator may manage that project, but cannot create a new one/.test(helper)],
  ['project and child-table policies use the scope-aware permission evaluator', /create policy hx_projects_select[\s\S]*?hx_project_has_permission\(id, 'projects\.read'\)[\s\S]*?create policy hx_project_milestones_select[\s\S]*?hx_project_has_permission\(project_id, 'projects\.read'\)/.test(candidate)],
  ['financial records require their separate financial-read permission', /create policy hx_project_financials_select[\s\S]*?hx_project_has_permission\(project_id, 'projects\.financials\.read'\)/.test(candidate)],
  ['financial writes require the separate financial-manage permission', /create policy hx_project_financials_insert[\s\S]*?projects\.financials\.manage[\s\S]*?create policy hx_project_financials_update[\s\S]*?projects\.financials\.manage/.test(candidate)],
  ['capability RPC returns permission_scopes while preserving global permissions', /'permission_scopes'/.test(candidate) && /'permissions'/.test(candidate)],
  ['Control Center parses scoped permission metadata', /permissionScopeList[\s\S]*?permission_scopes/.test(controlCenter)],
  ['Control Center uses scoped permissions when deciding navigation visibility', /capabilities\.permissionScopes\.some\(scope=>scope\.code===permission\)/.test(controlCenter)],
  ['project navigation ignores unmapped region, organization and department scopes', /hasProjectCapability[\s\S]*?\['global','country','pole','ecosystem','project'\]/.test(controlCenter)],
  ['project scope helper matches project, country, pole and ecosystem identifiers', /scope_type === 'project'[\s\S]*?scope_type === 'country'[\s\S]*?scope_type === 'pole'[\s\S]*?scope_type === 'ecosystem'/.test(helper)],
  ['project manager computes per-project access and gates edit actions', /getProjectAccess\(permissionScopes,item\)/.test(projectManager) && /access\.canManage&&<button onClick/.test(projectManager)],
  ['project creation is checked against the submitted project scope', /canCreateProjectInScope\(permissionScopes,\{country_code:form\.country_code,pole_code:form\.pole_code,ecosystem_slug:form\.ecosystem_slug\}\)/.test(projectManager)],
  ['project-scoped administrators can edit but do not receive a create-project button', /canCreateAnyProject[\s\S]*?\['global','country','pole','ecosystem'\]/.test(projectManager) && /canCreateAnyProject&&<button className="hx-project-add"/.test(projectManager)],
  ['milestone and risk write controls use separate permissions', /canManageMilestones/.test(projectWorkspace) && /canManageRisks/.test(projectWorkspace) && !/canManageProjects/.test(projectWorkspace)],
  ['role assignment UI normalizes and validates country, pole, ecosystem and project identifiers', /invalidCountry/.test(assignmentUi) && /invalidPole/.test(assignmentUi) && /invalidEcosystem/.test(assignmentUi) && /invalidProject/.test(assignmentUi)],
  ['French and English role-assignment dictionaries both define all scope validation messages', (() => { const english = assignmentUi.match(/\ben:\s*\{([\s\S]*?)\n\s*\}\s*\n\};/); return Boolean(english) && ['invalidCountry','invalidPole','invalidEcosystem','invalidProject'].every(key => new RegExp(`\\b${key}\\s*:`).test(english[1])); })()],
  ['verification SQL is read-only', !/^\s*(insert|update|delete|alter|drop|create|grant|revoke|truncate)\b/im.test(verify)],
  ['candidate SQL is kept outside supabase/migrations until ledger reconciliation', fs.existsSync(path.join(root,'supabase/manual/pending/hx_rbac_scope_enforcement_v2_4_11_CANDIDATE.sql'))]
];

let passed = 0;
for (const [label, ok] of checks) {
  assert.equal(ok, true, label);
  passed += 1;
  console.log(`PASS - ${label}`);
}
console.log(`HORIZONXPERT RBAC SCOPE V2.4.11 static checks: ${passed}/${checks.length} passed`);
