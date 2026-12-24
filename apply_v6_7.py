#!/usr/bin/env python3
"""All-in-one idempotent installer for HORIZONXPERT V6.7 (Unified Brand Identity + Global SEO + 3 Divisions -> 6 Pillars + Inclusive Contact)."""
import json
import re
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
TARGET = Path.cwd()

COPY_FILES = [
    "index.html",
    "public/_headers",
    "public/sitemap.xml",
    "public/llms.txt",
    "public/horizonxpert-logo.webp",
    "public/horizonxpert-logo.png",
    "public/horizonxpert-logo-dark.webp",
    "src/hx-v67-brand.css",
    "src/lib/Language.tsx",
    "src/lib/seoConfig.ts",
    "src/components/HorizonXpertSplash.tsx",
    "src/pages/FounderStoryPage.tsx",
    "src/pages/PressKitPage.tsx",
    "scripts/prerender-seo-routes.mjs",
]
for rel in COPY_FILES:
    src = HERE / rel
    dst = TARGET / rel
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
    print(f"[v6.7] Installed {rel}")

og_dst = TARGET / "public/og"
og_dst.mkdir(parents=True, exist_ok=True)
for f in (HERE / "public/og").glob("*.jpg"):
    shutil.copy2(f, og_dst / f.name)
    print(f"[v6.7] Installed public/og/{f.name}")

# 1. Patch src/main.tsx
main_p = TARGET / "src/main.tsx"
main_s = main_p.read_text(encoding="utf-8")
if "./hx-v67-brand.css" not in main_s:
    main_s = main_s.replace(
        "import './hx-v63-editorial.css';",
        "import './hx-v63-editorial.css';\nimport './hx-v67-brand.css';"
    )
if "FounderStoryPage" not in main_s:
    main_s = main_s.replace(
        "const FaqGuidePage = lazy(() => import('./pages/FaqGuidePage'));",
        "const FaqGuidePage = lazy(() => import('./pages/FaqGuidePage'));\n"
        "const FounderStoryPage = lazy(() => import('./pages/FounderStoryPage'));\n"
        "const PressKitPage = lazy(() => import('./pages/PressKitPage'));"
    )
if "og:image" not in main_s:
    main_s = main_s.replace(
        "upsertMeta('meta[property=\"og:locale\"]', 'property', 'og:locale', seo.ogLocale);",
        "upsertMeta('meta[property=\"og:locale\"]', 'property', 'og:locale', seo.ogLocale);\n"
        "    upsertMeta('meta[property=\"og:image\"]', 'property', 'og:image', seo.ogImage);\n"
        "    upsertMeta('meta[name=\"twitter:image\"]', 'name', 'twitter:image', seo.ogImage);"
    )
if 'path="founder"' not in main_s:
    main_s = main_s.replace(
        '<Route path="about" element={<ContentPage kind="about" />} />',
        '<Route path="about" element={<ContentPage kind="about" />} />\n'
        '            <Route path="founder" element={<Suspense fallback={<RouteLoading />}><FounderStoryPage /></Suspense>} />\n'
        '            <Route path="our-story" element={<Suspense fallback={<RouteLoading />}><FounderStoryPage /></Suspense>} />\n'
        '            <Route path="press" element={<Suspense fallback={<RouteLoading />}><PressKitPage /></Suspense>} />'
    )
if 'path="crowdfunding/equipmall-lome"' not in main_s:
    main_s = main_s.replace(
        'path="crowdfunding"',
        'path="crowdfunding/equipmall-lome" element={<Suspense fallback={<RouteLoading />}><CrowdfundingPage /></Suspense>} />\n            <Route path="crowdfunding"',
        1,
    )
if 'path="en"' not in main_s:
    main_s = main_s.replace(
        '<Route path="account" element={<Workspace />} />',
        '<Route path="en" element={<Home />} />\n'
        '            <Route path="en/about" element={<ContentPage kind="about" />} />\n'
        '            <Route path="en/founder" element={<Suspense fallback={<RouteLoading />}><FounderStoryPage /></Suspense>} />\n'
        '            <Route path="en/press" element={<Suspense fallback={<RouteLoading />}><PressKitPage /></Suspense>} />\n'
        '            <Route path="en/projects" element={<ProjectsPage />} />\n'
        '            <Route path="en/invest" element={<InvestmentPage />} />\n'
        '            <Route path="es" element={<Home />} />\n'
        '            <Route path="pt" element={<Home />} />\n'
        '            <Route path="account" element={<Workspace />} />'
    )
main_p.write_text(main_s, encoding="utf-8")
print("[v6.7] Patched src/main.tsx")

# 2. Patch src/components/Layout.tsx (bump official logo cache-bust to v=6.7.0 + footer links + skip-link)
layout_p = TARGET / "src/components/Layout.tsx"
layout_s = layout_p.read_text(encoding="utf-8")
layout_s = layout_s.replace("/horizonxpert-logo.webp?v=4.0.0", "/horizonxpert-logo.webp?v=6.7.0")
layout_s = layout_s.replace("/horizonxpert-logo-dark.webp?v=4.0.0", "/horizonxpert-logo-dark.webp?v=6.7.0")
if 'to="/founder"' not in layout_s:
    layout_s = layout_s.replace(
        '<Link to="/about">{copy.nav.company}</Link>',
        '<Link to="/about">{copy.nav.company}</Link>\n'
        '            <Link to="/founder">{locale === \'fr\' ? \'Le Fondateur\' : \'Founder Story\'}</Link>\n'
        '            <Link to="/press">{locale === \'fr\' ? \'Kit Média\' : \'Press Kit\'}</Link>'
    )
if 'hx-skip-link' not in layout_s and '<main' in layout_s:
    layout_s = layout_s.replace(
        '<main',
        '<a href="#hx-main-content" className="hx-skip-link">{locale === \'fr\' ? \'Aller au contenu principal\' : \'Skip to main content\'}</a>\n      <main id="hx-main-content"',
        1,
    )
layout_p.write_text(layout_s, encoding="utf-8")
print("[v6.7] Patched src/components/Layout.tsx")

# 3. Patch src/pages/Pages.tsx (Add inclusive communication preference selector to Contact)
pages_p = TARGET / "src/pages/Pages.tsx"
pages_s = pages_p.read_text(encoding="utf-8")
if "commPref" not in pages_s:
    pages_s = pages_s.replace(
        "const [phone, setPhone] = useState('');",
        "const [phone, setPhone] = useState('');\n  const [commPref, setCommPref] = useState('written_email');"
    )
    pages_s = pages_s.replace(
        "phone ? `Téléphone: ${phone}` : '',",
        "phone ? `Téléphone: ${phone}` : '',\n      `Préférence de communication: ${commPref}`,"
    )
    pages_s = pages_s.replace(
        '<label htmlFor="topic">{fr ? \'Objet / Type de demande *\' : \'Subject / Type of request *\'}</label>',
        '<label htmlFor="commPref">{fr ? \'Préférence d’échange (accessibilité & confort)\' : \'Preferred communication channel\'}</label>\n'
        '          <select id="commPref" value={commPref} onChange={(e) => setCommPref(e.target.value)}>\n'
        '            <option value="written_email">{fr ? \'Écrit par e-mail (recommandé)\' : \'Written via email (recommended)\'}</option>\n'
        '            <option value="whatsapp_text">{fr ? \'Écrit sur WhatsApp\' : \'Written via WhatsApp\'}</option>\n'
        '            <option value="phone_call">{fr ? \'Appel téléphonique\' : \'Phone call\'}</option>\n'
        '          </select>\n\n'
        '          <label htmlFor="topic">{fr ? \'Objet / Type de demande *\' : \'Subject / Type of request *\'}</label>'
    )
    pages_p.write_text(pages_s, encoding="utf-8")
    print("[v6.7] Added inclusive communication preference to Contact in src/pages/Pages.tsx")

# 4. Patch src/components/PillarsV63Views.tsx (Group 6 pillars under 3 official corporate divisions)
pil_p = TARGET / "src/components/PillarsV63Views.tsx"
pil_s = pil_p.read_text(encoding="utf-8")
if "hx67-division-group" not in pil_s and '<div className="hx63-pillar-grid">' in pil_s:
    old_grid_open = """      <section className="section">
        <div className="container">
          <div className="hx63-pillar-grid">
            {PILLARS_V63.map((pillar) => {"""
    new_grouped = """      <section className="section">
        <div className="container">
          {[
            {
              kickerFr: 'DIVISION 01 · COMMERCE & APPROVISIONNEMENT',
              kickerEn: 'DIVISION 01 · TRADE & PROCUREMENT',
              titleFr: 'Négoce, sourcing international et équipements techniques',
              titleEn: 'Trading, international sourcing and technical equipment',
              descFr: 'Qualification fournisseurs, comparaison d’offres et fourniture de machines, matériaux et matériels professionnels.',
              descEn: 'Supplier qualification, offer benchmarking and supply of industrial machinery, materials and equipment.',
              slugs: ['global-trade', 'equipment'],
            },
            {
              kickerFr: 'DIVISION 02 · PRODUCTION & TRANSFORMATION',
              kickerEn: 'DIVISION 02 · PRODUCTION & PROCESSING',
              titleFr: 'Agro-industrie et valorisation des chaînes de valeur',
              titleEn: 'Agro-industry and value-chain processing',
              descFr: 'Équipements agricoles, unités de transformation agroalimentaire et structuration de filières productives.',
              descEn: 'Agricultural equipment, food-processing units and productive value-chain structuring.',
              slugs: ['agriculture'],
            },
            {
              kickerFr: 'DIVISION 03 · SERVICES & SOLUTIONS PROFESSIONNELLES',
              kickerEn: 'DIVISION 03 · PROFESSIONAL SERVICES & SOLUTIONS',
              titleFr: 'Conseil, numérique, initiatives territoriales et représentation commerciale',
              titleEn: 'Advisory, digital solutions, territorial initiatives and commercial representation',
              descFr: 'Ingénierie de projets, plateformes numériques, inclusion économique et réseaux de distribution B2B.',
              descEn: 'Project structuring, digital platforms, economic inclusion and B2B distribution networks.',
              slugs: ['digital', 'services', 'logistics'],
            },
          ].map((group) => (
            <div key={group.kickerFr} className="hx67-division-group">
              <div className="hx67-division-header">
                <div>
                  <span className="hx67-division-kicker">{fr ? group.kickerFr : group.kickerEn}</span>
                  <h2>{fr ? group.titleFr : group.titleEn}</h2>
                  <p>{fr ? group.descFr : group.descEn}</p>
                </div>
              </div>
              <div className="hx63-pillar-grid">
                {PILLARS_V63.filter((p) => group.slugs.includes(p.slug)).map((pillar) => {"""
    if old_grid_open in pil_s:
        pil_s = pil_s.replace(old_grid_open, new_grouped, 1)
        # Close the extra .map wrapper right after the closing of hx63-pillar-grid
        pil_s = pil_s.replace(
            "              );\n            })}\n          </div>\n        </div>\n      </section>",
            "              );\n            })}\n              </div>\n            </div>\n          ))}\n        </div>\n      </section>",
            1,
        )
        pil_p.write_text(pil_s, encoding="utf-8")
        print("[v6.7] Grouped 6 pillars under 3 official divisions in src/components/PillarsV63Views.tsx")

# 5. Patch package.json build script & sw.js
pkg_p = TARGET / "package.json"
pkg = json.loads(pkg_p.read_text(encoding="utf-8"))
pkg["scripts"]["build"] = "tsc -b && vite build && node scripts/prerender-seo-routes.mjs"
pkg_p.write_text(json.dumps(pkg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

sw_p = TARGET / "public/sw.js"
if sw_p.exists():
    sw_p.write_text(re.sub(r"hx-portal-v[0-9.]+", "hx-portal-v6.7", sw_p.read_text(encoding="utf-8")), encoding="utf-8")

print("[v6.7] ALL PATCHES APPLIED SUCCESSFULLY.")
