import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root=process.cwd();
const read=relative=>fs.readFileSync(path.join(root,relative),'utf8');
const pkg=JSON.parse(read('package.json'));
const lock=JSON.parse(read('package-lock.json'));
const sql=read('supabase/migrations/202611260001_hx_module_cms_v2416.sql');
const verify=read('supabase/verify_v2416.sql');
const admin=read('src/pages/AdminControlCenter.tsx');
const editor=read('src/components/AdminModuleContentManager.tsx');
const main=read('src/main.tsx');
const pages=read('src/pages/Pages.tsx');
const adminCss=read('src/admin-module-cms.css');
const manifest=JSON.parse(read('docs/module-manifest.json'));
const privacy=read('supabase/migrations/202611260002_hx_public_content_and_private_modules.sql');
const publicCms=read('src/components/AdminPublicContentManager.tsx');
const checks=[
 ['package and lock versions are 2.4.20',pkg.version==='2.4.20'&&lock.version==='2.4.20'&&lock.packages?.['']?.version==='2.4.20'],
 ['existing V2.4.6–V2.4.14 suites are retained',/test-hx-integration-v2-4-6\.mjs/.test(pkg.scripts['test:static'])&&/test-hx-project-territories-v2-4-14\.mjs/.test(pkg.scripts['test:static'])],
 ['module CMS and public experience suites are included in test:static',/test-hx-module-cms-v2-4-16\.mjs/.test(pkg.scripts['test:static'])&&/test-hx-public-experience-v2-4-19\.mjs/.test(pkg.scripts['test:static'])],
 ['original CMS migration preflights permission, audit and storage dependencies',/hx_has_permission\(text,text,text\)/.test(sql)&&/hx_admin_audit_logs/.test(sql)&&/storage\.objects/.test(sql)],
 ['original CMS migration validates the exact nineteen module codes',/Missing required module registry codes/.test(sql)&&manifest.length===19],
 ['all six CMS content tables and revision table are created',/CREATE TABLE IF NOT EXISTS public\.hx_module_pages/.test(sql)&&/CREATE TABLE IF NOT EXISTS public\.hx_module_sections/.test(sql)&&/CREATE TABLE IF NOT EXISTS public\.hx_module_kpis/.test(sql)&&/CREATE TABLE IF NOT EXISTS public\.hx_module_media/.test(sql)&&/CREATE TABLE IF NOT EXISTS public\.hx_module_faqs/.test(sql)&&/CREATE TABLE IF NOT EXISTS public\.hx_module_charts/.test(sql)&&/CREATE TABLE IF NOT EXISTS public\.hx_module_page_revisions/.test(sql)],
 ['original CMS publication did not activate operational modules',/hx_module_pages_public_read[\s\S]*?USING\(is_published=true AND status='published'\)/.test(sql)&&!/SET\s+is_enabled\s*=\s*true/i.test(sql)],
 ['CMS write policies use content.manage and Super Admin fallback',/hx_has_permission\('content\.manage','global',''\)/.test(sql)&&/hx_has_admin_role\(ARRAY\['super_admin'\]::text\[\]\)/.test(sql)],
 ['CMS save RPC creates revision snapshots and saves all content types',/hx_save_module_page/.test(sql)&&/hx_module_page_revisions/.test(sql)&&/jsonb_to_recordset\(COALESCE\(p_sections/.test(sql)&&/jsonb_to_recordset\(COALESCE\(p_kpis/.test(sql)&&/jsonb_to_recordset\(COALESCE\(p_media/.test(sql)&&/jsonb_to_recordset\(COALESCE\(p_faqs/.test(sql)&&/jsonb_to_recordset\(COALESCE\(p_charts/.test(sql)],
 ['nineteen bilingual module seed records remain available internally',manifest.length===19&&/ON CONFLICT\(module_code\) DO NOTHING/.test(sql)],
 ['R3 crowdfunding remains preparation-only with no collection',/aucune collecte/i.test(sql)&&/No collection, subscription or transaction is open/i.test(sql)],
 ['public /modules routes now redirect to the public services catalogue',/path="modules" element=\{<Navigate to="\/solutions" replace\/>\}/.test(main)&&/path="modules\/:code" element=\{<Navigate to="\/solutions" replace\/>\}/.test(main)],
 ['public divisions no longer link to the internal module registry',!/to="\/modules"/.test(pages)&&/to="\/solutions"/.test(pages)],
 ['module content remains behind a permission-gated admin tab',/canManageModuleContent/.test(admin)&&/canReadModuleContent/.test(admin)&&/tab==='module-content'/.test(admin)],
 ['internal CMS preview is private and no longer opens a public route',/setPreviewOpen\(true\)/.test(editor)&&/APERÇU INTERNE · NON PUBLIC/.test(editor)&&!/window\.open\('\/modules/.test(editor)],
 ['module media upload uses private storage references',/storage:\/\/hx-module-media\//.test(editor)&&!/getPublicUrl\(path\)/.test(editor)],
 ['V2.4.19 removes anonymous read policies, table grants and column grants from module CMS',/DROP POLICY IF EXISTS hx_module_pages_public_read/.test(privacy)&&/REVOKE ALL ON TABLE public\.%I FROM anon/.test(privacy)&&/REVOKE SELECT \(id,module_code,module_number/.test(privacy)],
 ['V2.4.19 makes module media private, clears public flags and retains stored objects',/UPDATE storage\.buckets SET public=false/.test(privacy)&&/UPDATE public\.hx_module_media SET is_public=false/.test(privacy)&&!/DELETE FROM storage\.objects/i.test(privacy)],
 ['public CMS is a separate admin workspace, not part of the 19 module registry',/hx_public_content_items/.test(publicCms)&&/content_type/.test(publicCms)&&/public-content/.test(admin)],
 ['admin tabs retain URL history and popstate restoration',/params\.set\('tab',next\)/.test(admin)&&/addEventListener\('popstate',syncFromHistory\)/.test(admin)],
 ['internal CMS layout includes mobile breakpoints',/@media\(max-width:700px\)/.test(adminCss)],
 ['verification SQL reports module pages and content counts',/module_pages/.test(verify)&&/published_pages/.test(verify)&&/sections/.test(verify)&&/kpis/.test(verify)&&/media/.test(verify)&&/faqs/.test(verify)&&/charts/.test(verify)]
];
let passed=0;
for(const [label,ok] of checks){assert.equal(ok,true,label);passed++;console.log(`PASS - ${label}`);}
console.log(`HORIZONXPERT INTERNAL MODULE CMS: ${passed}/${checks.length} passed`);
