import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=process.cwd();
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const pkg=JSON.parse(read('package.json'));
const lock=JSON.parse(read('package-lock.json'));
const manager=read('src/components/AdminProjectTerritoriesManager.tsx');
const workspace=read('src/components/AdminProjectWorkspace.tsx');
const projects=read('src/components/AdminProjectsManager.tsx');
const access=read('src/lib/hxProjectAccess.ts');
const css=read('src/project-workspace.css');
const checks=[
  ['package version advances to 2.4.20',pkg.version==='2.4.20'],
  ['package lock root version matches the application release',lock.version==='2.4.20'&&lock.packages?.['']?.version==='2.4.20'],
  ['M09 territory workspace is integrated into the project workspace',/AdminProjectTerritoriesManager/.test(workspace)&&/tab==='territories'/.test(workspace)],
  ['territory tab is hidden unless project or territory read/manage permission exists',/canReadTerritories\|\|canManageTerritories/.test(workspace)],
  ['territory manager receives project-scoped manage capability',/canManage=\{canManageTerritories\}/.test(workspace)],
  ['project access derives territory read permission from projects.view or projects.manage',/canReadTerritories:[\s\S]*?projects\.view[\s\S]*?projects\.manage/.test(access)],
  ['project access derives territory management from projects.manage',/canManageTerritories: hasProjectPermission\(scopes, 'projects\.manage'/.test(access)],
  ['territory rows are always queried for the selected project',/from\('hx_project_territories'\)[\s\S]*?\.eq\('project_id',projectId\)/.test(manager)],
  ['territory query includes the audited schema columns',/select\('id,project_id,scope_type,scope_id,continent_id,country_id,region_id,deployment_status,phase_order,is_primary,notes,created_at,updated_at'\)/.test(manager)],
  ['continent catalogue uses verified id and code columns',/from\('hx_continents'\)\.select\('id,code'\)/.test(manager)],
  ['country catalogue uses verified id and iso2 columns',/from\('hx_countries'\)\.select\('id,iso2'\)/.test(manager)],
  ['region catalogue uses the audited region labels and admin level',/from\('hx_regions'\)\.select\('id,code,name,name_fr,name_en,admin_level'\)/.test(manager)],
  ['territory scope types match the database check constraint',/option value="continent"[\s\S]*?option value="country"[\s\S]*?option value="region"/.test(manager)],
  ['continent inserts populate only continent_id',/continent_id:form\.scope_type==='continent'\?form\.scope_id:null/.test(manager)],
  ['country inserts populate only country_id',/country_id:form\.scope_type==='country'\?form\.scope_id:null/.test(manager)],
  ['region inserts populate only region_id',/region_id:form\.scope_type==='region'\?form\.scope_id:null/.test(manager)],
  ['insert records the authenticated creator',/created_by:user\.id/.test(manager)],
  ['scope_id is left to the database trigger rather than client supplied',!/scope_id:form\.scope_id/.test(manager)],
  ['phase order must be a positive integer',/Number\.isInteger\(phaseOrder\)\|\|phaseOrder<1/.test(manager)],
  ['duplicate project-territory assignments are blocked in the UI',/const duplicate=items\.some/.test(manager)&&/if\(!editingId&&duplicate\)/.test(manager)],
  ['UI prevents selecting a second primary territory',/otherPrimary=items\.some/.test(manager)&&/if\(form\.is_primary&&otherPrimary\)/.test(manager)],
  ['primary selection is disabled when another primary territory exists',/disabled=\{!form\.is_primary&&items\.some/.test(manager)],
  ['updates change deployment metadata without changing the territory identity',/update\(\{[\s\S]*?deployment_status:form\.deployment_status[\s\S]*?phase_order:phaseOrder[\s\S]*?is_primary:form\.is_primary[\s\S]*?notes:form\.notes\.trim\(\)/.test(manager)],
  ['updates are constrained by both row id and project id',/\.eq\('id',editingId\)\.eq\('project_id',projectId\)/.test(manager)],
  ['deletion requires confirmation and remains project-scoped',/window\.confirm\(t\.confirmDelete\)/.test(manager)&&/\.delete\(\)\.eq\('id',item\.id\)\.eq\('project_id',projectId\)/.test(manager)],
  ['read-only users cannot see create, edit or delete controls',/\{canManage&&<button/.test(manager)&&/\{canManage&&<div className="hx-project-detail-actions"/.test(manager)],
  ['territory management has French and English copy',/title:'Couverture territoriale/.test(manager)&&/title:'Territorial coverage/.test(manager)],
  ['territory cards and controls have responsive styles',/\.hx-project-territory-list/.test(css)&&/@media\(max-width:760px\)[\s\S]*?\.hx-project-territory-list\{grid-template-columns:1fr\}/.test(css)],
  ['territory workflow does not enable payment collection or crowdfunding transactions',!/payment|checkout|collect_funds|subscription/i.test(manager)]
];
let passed=0;
for(const [label,ok] of checks){assert.equal(ok,true,label);passed++;console.log(`PASS - ${label}`);}
console.log(`HORIZONXPERT M09 TERRITORIAL DEPLOYMENT V2.4.17: ${passed}/${checks.length} passed`);
