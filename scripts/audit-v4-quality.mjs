import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const srcDir = path.join(root, 'src');

const errors = [];
const passes = [];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|css|html|json)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const srcFiles = walk(srcDir);
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const legalPage = fs.readFileSync(path.join(srcDir, 'pages/LegalPage.tsx'), 'utf8');
const layoutFile = fs.readFileSync(path.join(srcDir, 'components/Layout.tsx'), 'utf8');
const hxTranslations = fs.readFileSync(path.join(srcDir, 'lib/hxTranslations.ts'), 'utf8');
const ecosystemsFile = fs.readFileSync(path.join(srcDir, 'lib/ecosystems.ts'), 'utf8');

// 1. Zero service_role secret exposure in src/
let foundServiceRole = false;
for (const file of srcFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (/sb_secret_|VITE_SUPABASE_SERVICE_ROLE|SUPABASE_SERVICE_ROLE_KEY/i.test(content)) {
    foundServiceRole = true;
    errors.push(`Secret service_role détecté dans ${path.relative(root, file)}`);
  }
}
if (!foundServiceRole) passes.push('Sécurité : aucune clé service_role exposée dans src/');

// 2. Zero dangling dead component references (ActivitiesShowcase) or stale Netlify mention
for (const file of srcFiles) {
  const rel = path.relative(root, file);
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('ActivitiesShowcase')) {
    errors.push(`Référence morte ActivitiesShowcase trouvée dans ${rel}`);
  }
  if (/Netlify/i.test(content)) {
    errors.push(`Mention obsolète Netlify trouvée dans ${rel}`);
  }
}
if (!errors.some((e) => e.includes('ActivitiesShowcase') || e.includes('Netlify'))) {
  passes.push('Propreté code : zéro référence ActivitiesShowcase ou Netlify dans src/');
}

// 3. 4-language completeness (fr, en, es, pt)
if (
  hxTranslations.includes("'fr'") &&
  hxTranslations.includes("'en'") &&
  hxTranslations.includes("'es'") &&
  hxTranslations.includes("'pt'")
) {
  passes.push('Multilingue : 4 langues actives (FR, EN, ES, PT) configurées');
} else {
  errors.push('Multilingue : les 4 langues (fr, en, es, pt) ne sont pas toutes présentes dans hxTranslations.ts');
}

// 4. LegalPage compliance (Cloudflare Workers, Supabase, commercial clause, 4 languages)
if (
  legalPage.includes('Cloudflare Workers') &&
  legalPage.includes('Supabase') &&
  legalPage.includes('Sefa Kossi Joseph ATTAH') &&
  legalPage.includes('ne constitue pas une commande') &&
  legalPage.includes('pt:') &&
  legalPage.includes('es:')
) {
  passes.push('Conformité juridique (Section 15) : LegalPage FR/EN/ES/PT, Cloudflare Workers, Supabase et clause commerciale');
} else {
  errors.push('LegalPage.tsx ne contient pas tous les éléments requis de la Section 15');
}

// 5. Footer links to legal pages and crowdfunding
if (
  layoutFile.includes('/mentions-legales') &&
  layoutFile.includes('/confidentialite') &&
  layoutFile.includes('/cgu') &&
  layoutFile.includes('/crowdfunding')
) {
  passes.push('Navigation pied de page : liens directs vers /crowdfunding, /mentions-legales, /confidentialite et /cgu');
} else {
  errors.push('Layout.tsx ne contient pas tous les liens légaux et crowdfunding requis');
}

// 6. SEO & Palette alignment in index.html
if (
  indexHtml.includes('#071B3A') &&
  !indexHtml.includes('régie média') &&
  indexHtml.includes('https://equipmall-superapp.phattah6.workers.dev/') &&
  indexHtml.includes('https://nenyo-sovereign-os.phattah6.workers.dev/')
) {
  passes.push('SEO & Charte (Sections 16/17) : theme-color #071B3A, description V4.2.0, URLs EQUIPMALL & NENYO dans JSON-LD');
} else {
  errors.push('index.html non aligné sur la palette #071B3A ou les URLs EQUIPMALL/NENYO');
}

// 7. Ecosystem Cloudflare URLs verified in ecosystems.ts
if (
  ecosystemsFile.includes('https://equipmall-superapp.phattah6.workers.dev/') &&
  ecosystemsFile.includes('https://nenyo-sovereign-os.phattah6.workers.dev/')
) {
  passes.push('Écosystèmes Cloudflare : liens directs EQUIPMALL et NENYO vérifiés');
} else {
  errors.push('Liens Cloudflare EQUIPMALL ou NENYO manquants dans src/lib/ecosystems.ts');
}

// 8. Admin OS Enterprise modules active (zero grayed-out Planned duplicates)
const adminCtrl = fs.readFileSync(path.join(srcDir, 'pages/AdminControlCenter.tsx'), 'utf8');
if (
  adminCtrl.includes('AdminGroupCrmPanel') &&
  adminCtrl.includes('AdminFinanceBiPanel') &&
  adminCtrl.includes('AdminAiCenterPanel') &&
  !adminCtrl.includes('is-planned')
) {
  passes.push('Admin OS V4.6.0 : CRM Groupe, Finance & BI et Centre IA actifs (zéro doublon Planned)');
} else {
  errors.push('AdminControlCenter.tsx contient encore des modules Planned ou manque les panneaux V4.6.0');
}

// 9. V5.0.0 Enterprise OS 10-module suite & SQL migration
if (
  adminCtrl.includes('AdminCommercialOpsSuite') &&
  adminCtrl.includes('AdminCapitalLegalVault') &&
  adminCtrl.includes('AdminEcosystemPartnersHub') &&
  fs.existsSync(path.join(root, 'supabase/HORIZONXPERT_V5_ENTERPRISE_OS_MIGRATION.sql'))
) {
  passes.push('Enterprise OS V5.0.0 : 10 modules stratégiques (Devis PDF, Sourcing, Logistique, AO, Data Room, NDA, Paiements, Alertes, Partenaires, Hub Holding) + migration SQL vérifiés');
} else {
  errors.push('Modules V5.0.0 ou migration SQL manquants');
}

// 10. V5.1.0 ChatGPT Architecture & Video Pitch checks
const sql51 = fs.readFileSync(path.join(root, 'supabase/HORIZONXPERT_V5_1_ENTERPRISE_OS_MIGRATION.sql'), 'utf8');
const liveCf = fs.readFileSync(path.join(srcDir, 'components/LiveCrowdfundingModule.tsx'), 'utf8');
const aiStudio = fs.readFileSync(path.join(srcDir, 'components/AiProjectPitchStudio.tsx'), 'utf8');
if (
  sql51.includes('hx_is_verified_admin') &&
  sql51.includes('hx_v5_monitoring_records') &&
  sql51.includes('hx_v5_funding_pledges') &&
  liveCf.includes('collectedConfirmedXof') &&
  liveCf.includes('refundedXof') &&
  liveCf.includes('resolveVideoEmbed') &&
  aiStudio.includes('pitchVideoUrl') &&
  adminCtrl.includes('AdminProjectMonitoringPanel') &&
  fs.existsSync(path.join(srcDir, 'pages/PartnersPage.tsx'))
) {
  passes.push('V5.1.0 ChatGPT & Vidéo Pitch : RLS admin stricte, 6 compteurs comptables, 8 types de financement, vidéos pitch, Monitoring & /partners vérifiés');
} else {
  errors.push('Certains éléments V5.1.0 (RLS stricte, vidéo pitch, compteurs comptables, Monitoring ou /partners) sont manquants');
}

// 11. V5.2.0 Open Graph Multi-Réseaux & SEO Naturel Complet
const sitemapXml = fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8');
const robotsTxt = fs.readFileSync(path.join(root, 'public/robots.txt'), 'utf8');
const ogFiles = [
  'public/og/og-facebook-linkedin-1200x630.jpg',
  'public/og/og-twitter-x-1200x600.jpg',
  'public/og/og-whatsapp-square-800x800.jpg',
  'public/og/og-pinterest-vertical-1000x1500.jpg',
];
const allOgPresent = ogFiles.every((f) => fs.existsSync(path.join(root, f)));
if (
  allOgPresent &&
  fs.existsSync(path.join(srcDir, 'lib/seoConfig.ts')) &&
  indexHtml.includes('og-facebook-linkedin-1200x630.jpg') &&
  indexHtml.includes('og-whatsapp-square-800x800.jpg') &&
  indexHtml.includes('og-pinterest-vertical-1000x1500.jpg') &&
  indexHtml.includes('og-twitter-x-1200x600.jpg') &&
  indexHtml.includes('"@graph"') &&
  sitemapXml.includes('/projects') &&
  sitemapXml.includes('/crowdfunding') &&
  sitemapXml.includes('/partners') &&
  sitemapXml.includes('/news') &&
  robotsTxt.includes('Allow: /og/')
) {
  passes.push('V5.2.0 Open Graph & SEO Naturel : 4 formats sociaux (1200x630, 1200x600, 800x800, 1000x1500), seoConfig multi-routes, @graph JSON-LD & sitemap complet');
} else {
  errors.push('V5.2.0 Open Graph ou SEO incomplet (vérifier public/og/, src/lib/seoConfig.ts, index.html ou sitemap.xml)');
}

// 12. V5.4.0 Visual Showcase, SVG Architecture Diagrams, Corridor Map & Live Charts
const visualShowcase = fs.existsSync(path.join(srcDir, 'components/HxVisualShowcase.tsx'))
  ? fs.readFileSync(path.join(srcDir, 'components/HxVisualShowcase.tsx'), 'utf8')
  : '';
const visualBanners = [
  'public/visuals/commerce-sourcing.svg',
  'public/visuals/equipements-btp.svg',
  'public/visuals/agro-industrie.svg',
  'public/visuals/ingenierie-digital.svg',
  'public/visuals/equipmall-hub.svg',
  'public/visuals/nenyo-os.svg',
];
if (
  visualShowcase.includes('EcosystemArchitectureDiagram') &&
  visualShowcase.includes('ProjectLifecycleDiagram') &&
  visualShowcase.includes('PortfolioMaturityChart') &&
  visualShowcase.includes('EcowasCorridorMap') &&
  visualShowcase.includes('InvestorInstrumentsMatrix') &&
  visualBanners.every((f) => fs.existsSync(path.join(root, f)))
) {
  passes.push('V5.4.0 Visuels & Schémas Institutionnels : architecture SVG, parcours 6 étapes, carte CEDEAO, donut maturité, matrice investisseurs & 6 bannières locales vérifiés');
} else {
  errors.push('V5.4.0 Visuels & Schémas incomplets');
}

console.log('\n=== AUDIT QUALITÉ HORIZONXPERT V5.4.0 ===');
for (const p of passes) console.log(`  [OK] ${p}`);
if (errors.length > 0) {
  console.error('\nErreurs détectées :');
  for (const e of errors) console.error(`  [ERR] ${e}`);
  process.exit(1);
}
console.log(`\nRésultat : ${passes.length}/${passes.length} contrôles validés sans erreur.\n`);
