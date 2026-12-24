import fs from 'node:fs';
import path from 'node:path';

const ORIGIN = 'https://horizonxpert-portal.phattah6.workers.dev';
const OG_V = '6.5.0';
const DIST = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[prerender-seo] dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

const ROUTES = [
  {
    route: '/about',
    title: 'À propos d’HORIZONXPERT — MIVAVO, Gouvernance & Genèse 2018–2026 (Lomé, Togo)',
    description: 'Identité officielle d’HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), Mission, Valeurs, Vision, Objectifs (MIVAVO), Genèse 2018–2026 et gouvernance.',
    ogImage: `${ORIGIN}/og/og-about-1200x630.jpg?v=${OG_V}`,
    schemaType: 'AboutPage',
    h1: 'À propos d’HORIZONXPERT — Entreprise individuelle de commerce et de services multisectoriels',
    body: 'Immatriculée au Togo en 2025 (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014), basée à Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, HORIZONXPERT s’organise autour de trois domaines : commerce et approvisionnement, production et transformation, services et solutions professionnelles.',
  },
  {
    route: '/founder',
    title: 'ATTAH Sefa Kossi Joseph — Au-delà des barrières | Fondateur d’HORIZONXPERT',
    description: 'Découvrez le parcours entrepreneurial d’ATTAH Sefa Kossi Joseph, fondateur d’HORIZONXPERT à Lomé : résilience, précision écrite, terrain Togo–Mali et ambition économique inclusive.',
    ogImage: `${ORIGIN}/og/og-founder-1200x630.jpg?v=${OG_V}`,
    schemaType: 'ProfilePage',
    h1: 'ATTAH Sefa Kossi Joseph — Au-delà des barrières, construire sa voie',
    body: 'Fondateur et Directeur Général d’HORIZONXPERT à Lomé (Togo), ATTAH Sefa Kossi Joseph est actif depuis 2018 dans le sourcing d’équipements, le commerce et les plateformes numériques (EQUIPMALL, NENYO) entre le Togo, le Mali et les marchés internationaux. Confronté à une déficience auditive bilatérale depuis 1998, il a bâti un leadership fondé sur la précision écrite, la rigueur documentaire et la création de valeur.',
  },
  {
    route: '/our-story',
    title: 'Notre histoire — Au-delà des barrières | HORIZONXPERT (Lomé, Togo)',
    description: 'De 1998 à l’immatriculation d’HORIZONXPERT à Lomé en 2025 : une trajectoire d’autonomie, de rigueur documentaire et de création de valeur en Afrique de l’Ouest.',
    ogImage: `${ORIGIN}/og/og-founder-1200x630.jpg?v=${OG_V}`,
    schemaType: 'ProfilePage',
    h1: 'Au-delà des barrières — L’histoire entrepreneuriale derrière HORIZONXPERT',
    body: 'Une trajectoire d’autonomie, de persévérance et d’ambition entrepreneuriale née au Togo, conduite par ATTAH Sefa Kossi Joseph.',
  },
  {
    route: '/press',
    title: 'Espace Presse & Kit Média Officiel — HORIZONXPERT (Lomé, Togo)',
    description: 'Kit média officiel HORIZONXPERT : fiche légale RCCM/NIF, biographies courte et longue copiables d’ATTAH Sefa Kossi Joseph, logos et visuels officiels téléchargeables.',
    ogImage: `${ORIGIN}/og/og-about-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Espace Presse & Kit Média Officiel — HORIZONXPERT',
    body: 'Fiche légale vérifiable (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014), biographies officielles du fondateur ATTAH Sefa Kossi Joseph, logos et visuels téléchargeables.',
  },
  {
    route: '/divisions',
    title: 'Nos 6 Pôles d’Activité — Commerce, Équipements, Agro-industrie, Conseil & Distribution | HORIZONXPERT',
    description: 'Explorez les six pôles d’activité d’HORIZONXPERT à Lomé : sourcing international, équipements techniques, agro-industrie, conseil numérique, projets territoriaux et représentation commerciale.',
    ogImage: `${ORIGIN}/og/og-pole-01-commerce-1200x630.jpg?v=${OG_V}`,
    schemaType: 'CollectionPage',
    h1: 'Les 6 Pôles d’Activité d’HORIZONXPERT',
    body: 'Commerce & sourcing, Équipements & industrie, Agro-industrie & chaînes de valeur, Conseil & solutions numériques, Projets territoriaux & inclusion, Représentation commerciale & distribution.',
  },
  {
    route: '/divisions/global-trade',
    title: 'Pôle 01 · Commerce, Sourcing & Approvisionnement — HORIZONXPERT',
    description: 'Qualification fournisseurs, comparaison d’offres, sourcing Chine/Turquie/Europe/Émirats et sécurisation des achats B2B depuis Lomé.',
    ogImage: `${ORIGIN}/og/og-pole-01-commerce-1200x630.jpg?v=${OG_V}`,
    schemaType: 'Service',
    h1: 'Pôle 01 · Commerce, Sourcing & Approvisionnement',
    body: 'Recherche et qualification de fournisseurs, consultation, comparaison d’offres et préparation d’opérations d’achat sur les marchés locaux et internationaux.',
  },
  {
    route: '/divisions/equipment',
    title: 'Pôle 02 · Équipements, Industrie & Infrastructures — HORIZONXPERT',
    description: 'Identification et fourniture de machines, équipements BTP, matériel solaire, ateliers techniques et pièces de rechange en Afrique de l’Ouest.',
    ogImage: `${ORIGIN}/og/og-pole-02-equipements-1200x630.jpg?v=${OG_V}`,
    schemaType: 'Service',
    h1: 'Pôle 02 · Équipements, Industrie & Infrastructures',
    body: 'Machines, équipements techniques, outillage, matériaux et solutions d’énergie adaptés aux besoins des PME, chantiers et ateliers.',
  },
  {
    route: '/divisions/agriculture',
    title: 'Pôle 03 · Agro-industrie & Chaînes de Valeur — HORIZONXPERT',
    description: 'Unités de transformation agroalimentaire, équipements agricoles, conditionnement et structuration de filières productives au Togo et dans la CEDEAO.',
    ogImage: `${ORIGIN}/og/og-pole-03-agro-1200x630.jpg?v=${OG_V}`,
    schemaType: 'Service',
    h1: 'Pôle 03 · Agro-industrie & Chaînes de Valeur',
    body: 'Équipements de production et de transformation agroalimentaire, conditionnement et valorisation durable des chaînes de valeur ouest-africaines.',
  },
  {
    route: '/divisions/digital',
    title: 'Pôle 04 · Conseil, Ingénierie & Solutions Numériques — HORIZONXPERT',
    description: 'Structuration de projets, études de marché, cahiers des charges chiffrés et conception de plateformes numériques métiers.',
    ogImage: `${ORIGIN}/og/og-pole-04-conseil-1200x630.jpg?v=${OG_V}`,
    schemaType: 'Service',
    h1: 'Pôle 04 · Conseil, Ingénierie & Solutions Numériques',
    body: 'Études de faisabilité, structuration documentaire, cahiers des charges chiffrés et déploiement d’outils numériques métiers.',
  },
  {
    route: '/divisions/services',
    title: 'Pôle 05 · Projets Territoriaux & Inclusion Économique — HORIZONXPERT',
    description: 'Initiatives locales structurantes, inclusion économique, compétences et écosystème numérique territorial NENYO.',
    ogImage: `${ORIGIN}/og/og-pole-05-territorial-1200x630.jpg?v=${OG_V}`,
    schemaType: 'Service',
    h1: 'Pôle 05 · Projets Territoriaux & Inclusion Économique',
    body: 'Structuration d’initiatives locales, inclusion économique et déploiement progressif de l’écosystème territorial NENYO.',
  },
  {
    route: '/divisions/logistics',
    title: 'Pôle 06 · Représentation Commerciale & Distribution — HORIZONXPERT',
    description: 'Développement de réseaux de distribution, représentation de marques industrielles et agences commerciales sur le corridor Togo–UEMOA.',
    ogImage: `${ORIGIN}/og/og-pole-06-distribution-1200x630.jpg?v=${OG_V}`,
    schemaType: 'Service',
    h1: 'Pôle 06 · Représentation Commerciale & Distribution',
    body: 'Réseaux de distribution, représentation de marques et agences commerciales sur le corridor Togo–Afrique de l’Ouest.',
  },
  {
    route: '/projects',
    title: 'Project Hub — Portefeuille Projets HORIZONXPERT (EQUIPMALL, NENYO & Pôles)',
    description: 'Consultez les projets portés et structurés par HORIZONXPERT selon leur maturité réelle : pilote EQUIPMALL Lomé (88 M FCFA), NENYO et initiatives sectorielles.',
    ogImage: `${ORIGIN}/og/og-facebook-linkedin-1200x630.jpg?v=${OG_V}`,
    schemaType: 'CollectionPage',
    h1: 'Project Hub HORIZONXPERT — Portefeuille par maturité réelle',
    body: 'Suivi transparent des projets en étude, structuration, pilote et exécution : EQUIPMALL (Pilote Lomé 88 M FCFA) et NENYO.',
  },
  {
    route: '/crowdfunding',
    title: 'Funding Hub — Campagne Pilote EQUIPMALL Lomé (88 M FCFA) | HORIZONXPERT',
    description: 'Découvrez les campagnes ouvertes à la mobilisation de fonds sur le Funding Hub HORIZONXPERT : pilote EQUIPMALL Lomé, paliers et transparence budgétaire.',
    ogImage: `${ORIGIN}/og/og-facebook-linkedin-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Funding Hub HORIZONXPERT — Campagne EQUIPMALL Pilote Lomé (88 M FCFA)',
    body: 'Campagne de mobilisation de fonds pour le pilote EQUIPMALL à Lomé (objectif 88 000 000 FCFA, showroom hybride 128 m²).',
  },
  {
    route: '/invest',
    title: 'Espace Investisseurs & Data Room — HORIZONXPERT (Lomé, Togo)',
    description: 'Espace dédié aux investisseurs, banques et partenaires financiers : dossiers chiffrés, pilote EQUIPMALL Lomé (88 M FCFA) et accès Data Room qualifié.',
    ogImage: `${ORIGIN}/og/og-facebook-linkedin-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Espace Investisseurs & Data Room — HORIZONXPERT',
    body: 'Dossiers structurés, plan d’affaires EQUIPMALL v3.15, modalités de partenariat technique et financier sous NDA.',
  },
  {
    route: '/ecosystems',
    title: 'Écosystèmes Numériques — EQUIPMALL & NENYO par HORIZONXPERT',
    description: 'Accédez aux plateformes numériques développées par HORIZONXPERT : EQUIPMALL (équipements professionnels & sourcing) et NENYO (écosystème numérique territorial).',
    ogImage: `${ORIGIN}/og/og-ecosystems-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Écosystèmes Numériques — EQUIPMALL & NENYO',
    body: 'Plateformes autonomes en déploiement progressif : EQUIPMALL (marketplace équipements B2B/B2C) et NENYO (plateforme numérique territoriale).',
  },
  {
    route: '/equipmall',
    title: 'EQUIPMALL — Le Mall Hybride de l’Équipement en Afrique (Pilote Lomé)',
    description: 'EQUIPMALL connecte fournisseurs vérifiés, entreprises BTP, industries et PME en Afrique de l’Ouest : plateforme numérique et projet de showroom pilote à Lomé.',
    ogImage: `${ORIGIN}/og/og-pole-02-equipements-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'EQUIPMALL — Plateforme B2B/B2C d’équipements & sourcing',
    body: 'Marketplace numérique et projet de showroom hybride pilote à Lomé dédiés aux équipements professionnels, matériaux et sourcing international.',
  },
  {
    route: '/solutions',
    title: 'Solutions & Services Multisectoriels — Sourcing, Devis, Ingénierie & Conseil | HORIZONXPERT',
    description: 'Présentez un besoin commercial ou technique : sourcing international, fourniture d’équipements, agro-industrie, représentation commerciale et conseil.',
    ogImage: `${ORIGIN}/og/og-pole-04-conseil-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Solutions & Services Multisectoriels HORIZONXPERT',
    body: 'Qualification de besoins commerciaux et techniques, demandes de devis, sourcing international et accompagnement PME.',
  },
  {
    route: '/partners',
    title: 'Partenaires Techniques, Industriels & Institutionnels — HORIZONXPERT',
    description: 'Collaborez avec HORIZONXPERT en Afrique de l’Ouest : lignes fournisseurs, représentation commerciale, co-déploiement CEDEAO et partenariats institutionnels.',
    ogImage: `${ORIGIN}/og/og-pole-06-distribution-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Partenaires Techniques, Industriels & Institutionnels',
    body: 'Représentation commerciale, accords fournisseurs et co-déploiement de projets en Afrique de l’Ouest.',
  },
  {
    route: '/faq',
    title: 'FAQ — Questions fréquentes sur HORIZONXPERT, EQUIPMALL & NENYO (Togo)',
    description: 'Réponses officielles sur HORIZONXPERT (entreprise de commerce et de services multisectoriels), le pilote EQUIPMALL à Lomé, NENYO et la conformité UEMOA.',
    ogImage: `${ORIGIN}/og/og-about-1200x630.jpg?v=${OG_V}`,
    schemaType: 'FAQPage',
    h1: 'Questions fréquentes — HORIZONXPERT, EQUIPMALL & NENYO',
    body: 'Informations vérifiées sur le statut légal d’HORIZONXPERT, ses 6 pôles d’activité, la différence entre Project Hub et Funding Hub, et les modalités de contact.',
  },
  {
    route: '/guide',
    title: 'Guide pratique — Clients, Partenaires, Contributeurs & Investisseurs | HORIZONXPERT',
    description: 'Guide étape par étape pour commander sur EQUIPMALL, demander un sourcing international ou consulter le dossier pilote EQUIPMALL v3.15.',
    ogImage: `${ORIGIN}/og/og-about-1200x630.jpg?v=${OG_V}`,
    schemaType: 'WebPage',
    h1: 'Guide pratique HORIZONXPERT',
    body: 'Parcours pas à pas pour clients B2B, partenaires fournisseurs et investisseurs intéressés par HORIZONXPERT et EQUIPMALL.',
  },
  {
    route: '/contact',
    title: 'Contact & Siège Social — HORIZONXPERT Lomé, Togo',
    description: 'Contactez HORIZONXPERT à Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo. Email : horizonxpert1@gmail.com | Téléphone & WhatsApp : +228 92 36 67 89.',
    ogImage: `${ORIGIN}/og/og-about-1200x630.jpg?v=${OG_V}`,
    schemaType: 'ContactPage',
    h1: 'Contact & Siège Social — HORIZONXPERT Lomé, Togo',
    body: 'Adresse : Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo. Email : horizonxpert1@gmail.com. Téléphones / WhatsApp : +228 92 36 67 89 et +228 98 67 59 20.',
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildRouteJsonLd(item) {
  const url = `${ORIGIN}${item.route}`;
  const graph = [
    {
      '@type': item.schemaType === 'Service' ? 'WebPage' : item.schemaType,
      '@id': `${url}#webpage`,
      url,
      name: item.title,
      description: item.description,
      inLanguage: 'fr',
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: item.h1, item: url },
      ],
    },
  ];

  if (item.schemaType === 'Service') {
    graph.push({
      '@type': 'Service',
      name: item.h1,
      description: item.description,
      provider: { '@id': `${ORIGIN}/#organization` },
      areaServed: ['TG', 'BJ', 'CI', 'GH', 'BF', 'ML', 'SN', 'NE'],
    });
  }

  if (item.route === '/founder' || item.route === '/our-story') {
    graph.push({
      '@type': 'Person',
      '@id': `${ORIGIN}/#founder`,
      name: 'ATTAH Sefa Kossi Joseph',
      jobTitle: 'Fondateur & Directeur Général',
      url: `${ORIGIN}/founder`,
      image: `${ORIGIN}/portrait-fondateur-horizonxpert.webp`,
      worksFor: { '@id': `${ORIGIN}/#organization` },
      nationality: 'TG',
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

let count = 0;
for (const item of ROUTES) {
  const url = `${ORIGIN}${item.route}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(item.title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(item.description)}"/>`);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}"/>`);
  html = html.replace(/<link rel="alternate" hreflang="fr" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="fr" href="${url}"/>`);
  html = html.replace(/<link rel="alternate" hreflang="en" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="en" href="${url}?lang=en"/>`);
  html = html.replace(/<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/, `<link rel="alternate" hreflang="x-default" href="${url}"/>`);

  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}"/>`);
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(item.title)}"/>`);
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(item.description)}"/>`);
  html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${item.ogImage}"/>`);
  html = html.replace(/<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/, `<meta property="og:image:secure_url" content="${item.ogImage}"/>`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${escapeAttr(item.h1)}"/>`);

  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttr(item.title)}"/>`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeAttr(item.description)}"/>`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${item.ogImage}"/>`);

  const routeSchemaTag = `<script type="application/ld+json" id="hx-route-jsonld">\n${buildRouteJsonLd(item)}\n  </script>\n</head>`;
  html = html.replace('</head>', routeSchemaTag);

  const noscriptBlock = `<!-- HX_NOSCRIPT_START -->
  <noscript>
    <main style="max-width:860px;margin:2rem auto;padding:1.5rem;font-family:sans-serif;line-height:1.6;color:#0b1f3a;">
      <h1>${escapeAttr(item.h1)}</h1>
      <p>${escapeAttr(item.body)}</p>
      <p>HORIZONXPERT · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014 · Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo · horizonxpert1@gmail.com</p>
      <nav>
        <a href="/">Accueil</a> | <a href="/about">À propos</a> | <a href="/founder">Le Fondateur</a> | <a href="/press">Kit Média</a> | <a href="/divisions">Pôles</a> | <a href="/projects">Projets</a> | <a href="/invest">Investisseurs</a> | <a href="/contact">Contact</a>
      </nav>
    </main>
  </noscript>
  <!-- HX_NOSCRIPT_END -->`;
  html = html.replace(/<!-- HX_NOSCRIPT_START -->[\s\S]*?<!-- HX_NOSCRIPT_END -->/, noscriptBlock);

  const targetDir = path.join(DIST, item.route.replace(/^\//, ''));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  count += 1;
}

console.log(`[prerender-seo] Generated ${count} static SEO/OG route HTML files in dist/`);
