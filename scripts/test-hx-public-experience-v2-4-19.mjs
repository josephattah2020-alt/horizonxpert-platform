import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const read=relative=>fs.readFileSync(path.join(process.cwd(),relative),'utf8');
const pkg=JSON.parse(read('package.json'));
const lock=JSON.parse(read('package-lock.json'));
const main=read('src/main.tsx');
const home=read('src/pages/Home.tsx');
const divisions=read('src/pages/Pages.tsx');
const hub=read('src/pages/EcosystemHubPage.tsx');
const layout=read('src/components/Layout.tsx');
const search=read('src/lib/publicSearch.ts');
const content=read('src/lib/publicContent.ts');
const services=read('src/components/PublicServices.tsx');
const spotlight=read('src/components/PublicSpotlightCarousel.tsx');
const streams=read('src/components/PublicContentStreams.tsx');
const admin=read('src/pages/AdminControlCenter.tsx');
const publicAdmin=read('src/components/AdminPublicContentManager.tsx');
const moduleAdmin=read('src/components/AdminModuleContentManager.tsx');
const migration=read('supabase/migrations/202611260002_hx_public_content_and_private_modules.sql');
const env=read('.env.example');
const ecosystems=read('src/lib/ecosystems.ts');

const checks=[
  ['application and lock versions are 2.4.20',pkg.version==='2.4.20'&&lock.version==='2.4.20'&&lock.packages?.['']?.version==='2.4.20'],
  ['public module routes are replaced by a redirect to services',/path="modules" element=\{<Navigate to="\/solutions" replace\/>\}/.test(main)&&/path="modules\/:code" element=\{<Navigate to="\/solutions" replace\/>\}/.test(main)&&!/PublicModuleCatalogPage|PublicModuleContentPage/.test(main)],
  ['public navigation and footer lead to services rather than internal modules',/url:'\/solutions'/.test(layout)&&/to="\/solutions"/.test(layout)&&!/to="\/modules"/.test(layout)],
  ['homepage presents public spotlights, ecosystems, divisions and service offerings',/PublicSpotlightCarousel/.test(home)&&/EcosystemCards compact/.test(home)&&/DivisionCards/.test(home)&&/PublicServicesPreview/.test(home)&&!/to="\/modules"/.test(home)],
  ['public catalogue contains seven service areas with preparation status',/PUBLIC_SERVICE_FALLBACKS/.test(content)&&/commerce-sourcing/.test(content)&&/equipment-machinery-materials/.test(content)&&/installation-maintenance/.test(content)&&/agriculture-value-chains/.test(content)&&/engineering-digital-solutions/.test(content)&&/commercial-representation-distribution/.test(content)&&/project-studies-structuring/.test(content)&&/status_label_fr/.test(content)],
  ['public service pages explain enquiry qualification and do not promise live availability',/Describe the requirement|Exprimer le besoin/.test(services)&&/not guaranteed without written confirmation/.test(services)&&/sans confirmation écrite/.test(services)],
  ['homepage spotlight uses published content without resurrecting archived fallback records',/getPublicContent\('banner'\)/.test(spotlight)&&!/PUBLIC_BANNER_FALLBACKS/.test(spotlight)],
  ['partner logos, sponsored campaigns and announcements appear only from published CMS records',/getPublicContent\('partner'\)/.test(streams)&&/getPublicContent\('campaign'\)/.test(streams)&&/getPublicContent\('announcement'\)/.test(streams)&&/PublicAnnouncements/.test(home)&&/if\(!items.length\)return null/.test(streams)&&/hx-partner-scroll/.test(read('src/public-services.css'))],
  ['public search indexes services and no longer indexes internal modules',/services-directory/.test(search)&&!/modules-directory/.test(search)&&!/href:'\/modules'/.test(search)],
  ['public ecosystem directory contains only the three established entities',/id: 'horizonxpert'/.test(ecosystems)&&/id: 'equipmall'/.test(ecosystems)&&/id: 'nenyo'/.test(ecosystems)&&!/future-venture/.test(ecosystems)],
  ['ecosystem hub no longer exposes the 19 administrative modules',/architectureTitle/.test(hub)&&!/to="\/modules"/.test(hub)&&!/modulesTitle/.test(hub)&&/03/.test(hub)],
  ['the 19-module CMS remains an internal admin tab',/id:'module-content'/.test(admin)&&/AdminModuleContentManager/.test(admin)&&/Dossiers des modules/.test(admin)],
  ['internal module CMS preview no longer opens a public module page',/setPreviewOpen\(true\)/.test(moduleAdmin)&&/APERÇU INTERNE · NON PUBLIC/.test(moduleAdmin)&&!/window\.open\('\/modules/.test(moduleAdmin)],
  ['public content manager is a separate authenticated admin tab',/id:'public-content'/.test(admin)&&/AdminPublicContentManager/.test(admin)&&/hx_public_content_items/.test(publicAdmin)],
  ['public data fetch selects only columns granted to anonymous visitors',/select\('id,content_type,slug,title,excerpt,body,image_url,image_alt,target_url,target_label,status,is_featured,sort_order,translations,metadata,published_at,created_at,updated_at'\)/.test(content)],
  ['public content manager supports draft, publish, archive and image uploads',/value="draft"/.test(publicAdmin)&&/value="published"/.test(publicAdmin)&&/value="archived"/.test(publicAdmin)&&/async function archive/.test(publicAdmin)&&/hx-public-media/.test(publicAdmin)&&/getPublicUrl\(path\)/.test(publicAdmin)],
  ['V2.4.19 migration creates a separate public content table with RLS',/CREATE TABLE IF NOT EXISTS public\.hx_public_content_items/.test(migration)&&/ENABLE ROW LEVEL SECURITY/.test(migration)&&/hx_public_content_public_read/.test(migration)&&/hx_public_content_update/.test(migration)],
  ['V2.4.19 migration removes anonymous access to internal module CMS',/DROP POLICY IF EXISTS hx_module_pages_public_read/.test(migration)&&/REVOKE ALL ON TABLE public\.%I FROM anon/.test(migration)&&/UPDATE storage\.buckets SET public=false WHERE id='hx-module-media'/.test(migration)&&/INSERT INTO storage\.buckets\(id,name,public,file_size_limit,allowed_mime_types\)/.test(migration)&&/hx-public-media/.test(migration)],
  ['module media uploads are stored as private storage references',/storage:\/\/hx-module-media\//.test(moduleAdmin)&&!/getPublicUrl\(path\)/.test(moduleAdmin)],
  ['Supabase URL and publishable key are preconfigured without service role secrets',/VITE_SUPABASE_URL=https:\/\/wcwpvfizxzrbsydmqhhc\.supabase\.co/.test(env)&&/VITE_SUPABASE_ANON_KEY=sb_publishable_/.test(env)&&!/SERVICE_ROLE_KEY=/.test(env)],
  ['migration preserves module registry and operational status fields',!/UPDATE\s+public\.hx_module_registry/i.test(migration)&&!/UPDATE\s+public\.hx_module_pages\s+SET\s+(is_enabled|operational_status|dependencies)/i.test(migration)],
  ['new public experience regression test is included in test:static',/test-hx-public-experience-v2-4-19\.mjs/.test(pkg.scripts['test:static'])]
];
let passed=0;
for(const [label,ok] of checks){assert.equal(ok,true,label);passed++;console.log(`PASS - ${label}`);}
console.log(`HORIZONXPERT V2.4.19 PUBLIC EXPERIENCE: ${passed}/${checks.length} passed`);
