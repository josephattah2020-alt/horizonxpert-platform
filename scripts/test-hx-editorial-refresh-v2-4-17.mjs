import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const read=p=>fs.readFileSync(path.resolve(p),'utf8');
const pkg=JSON.parse(read('package.json'));
const lock=JSON.parse(read('package-lock.json'));
const sql=read('supabase/manual/HX_V2_4_17_CMS_EDITORIAL_REFRESH.sql');
const admin=read('src/components/AdminModuleContentManager.tsx');
const titles=read('src/lib/moduleTitles.ts');
const privateMigration=read('supabase/migrations/202611260002_hx_public_content_and_private_modules.sql');
const publicManager=read('src/components/AdminPublicContentManager.tsx');

const payloadMatch=sql.match(/FROM jsonb_to_recordset\(\$json\$([\s\S]*?)\$json\$::jsonb\)/);
assert.ok(payloadMatch,'Editorial JSON seed is present in SQL');
const seed=JSON.parse(payloadMatch[1]);
const checks=[
  ['application and lock versions are 2.4.20',pkg.version==='2.4.20'&&lock.version==='2.4.20'&&lock.packages?.['']?.version==='2.4.20'],
  ['19 internal module dossiers are seeded',seed.length===19&&new Set(seed.map(x=>x.module_code)).size===19],
  ['57 module-specific KPI records are supplied',seed.reduce((n,x)=>n+x.kpis.length,0)===57],
  ['38 module-specific FAQs are supplied',seed.reduce((n,x)=>n+x.faqs.length,0)===38],
  ['95 bilingual roadmap steps are supplied',seed.reduce((n,x)=>n+x.steps_fr.length+x.steps_en.length,0)===190],
  ['all module dossiers have French and English editorial content',seed.every(x=>x.translations?.fr?.hero_title&&x.translations?.en?.hero_title&&x.intro_fr&&x.intro_en)],
  ['all module roadmap titles are distinct',new Set(seed.map(x=>x.chart_title_fr)).size===19],
  ['all KPI labels and values are contextual',seed.every(x=>x.kpis.every(k=>k.label_fr&&k.value_fr&&k.note_fr&&k.label_en&&k.value_en&&k.note_en))],
  ['no generic À documenter KPI values remain in the new seed',seed.every(x=>x.kpis.every(k=>k.value_fr!=='À documenter'))],
  ['editorial seed does not modify the module registry',!/UPDATE\s+public\.hx_module_registry/i.test(sql)],
  ['module status and dependency fields are preserved',!/\b(is_enabled|dependencies|operational_status)\s*=/i.test(sql)],
  ['R3 remains preparation-only with no collection or subscription',/Préparation uniquement/.test(sql)&&/Aucune collecte/.test(sql)],
  ['internal module CMS retains private editorial tabs and version history',/Historique/.test(admin)&&/hx_module_page_revisions/.test(admin)],
  ['internal module preview is private and does not navigate to a public module route',/INTERNAL PREVIEW|APERÇU INTERNE/.test(admin)&&!/window\.open\('\/modules/.test(admin)],
  ['module titles remain managed by the institutional title map',/getModulePublicTitle/.test(admin)&&/modulePublicTitles/.test(titles)],
  ['public content CMS is separated from the 19-module CMS',/hx_public_content_items/.test(publicManager)&&/content_type/.test(publicManager)],
  ['V2.4.19 privacy migration removes anonymous access without deleting module content',/REVOKE ALL ON TABLE public\.%I FROM anon/.test(privateMigration)&&!/DROP TABLE.*hx_module/i.test(privateMigration)],
  ['module media bucket is private and existing media objects are retained',/UPDATE storage\.buckets SET public=false/.test(privateMigration)&&!/DELETE FROM storage\.objects/i.test(privateMigration)]
];
let passed=0;
for(const [label,ok] of checks){if(ok)passed++;else console.error(`FAIL - ${label}`);}
console.log(`HORIZONXPERT CMS INTERNAL / EDITORIAL: ${passed}/${checks.length} passed`);
if(passed!==checks.length)process.exit(1);
