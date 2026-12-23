export const SITE_ORIGIN = 'https://horizonxpert-portal.phattah6.workers.dev';
export const SITE_NAME = 'HORIZONXPERT';
export const OG_VERSION = '5.2.0';

export const OG_IMAGES = {
  facebookLinkedin: `${SITE_ORIGIN}/og/og-facebook-linkedin-1200x630.jpg?v=${OG_VERSION}`,
  twitterX: `${SITE_ORIGIN}/og/og-twitter-x-1200x600.jpg?v=${OG_VERSION}`,
  whatsappSquare: `${SITE_ORIGIN}/og/og-whatsapp-square-800x800.jpg?v=${OG_VERSION}`,
  pinterestVertical: `${SITE_ORIGIN}/og/og-pinterest-vertical-1000x1500.jpg?v=${OG_VERSION}`,
  fallbackPng: `${SITE_ORIGIN}/og-horizonxpert.png?v=${OG_VERSION}`,
} as const;

export interface RouteSeoEntry {
  path: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  keywordsFr: string;
  keywordsEn: string;
  noindex?: boolean;
}

const CORE_KEYWORDS_FR =
  'HORIZONXPERT, Lomé, Togo, Afrique de l’Ouest, CEDEAO, UEMOA, commerce international, sourcing fournisseurs, équipements industriels BTP, approvisionnement PME, services multisectoriels, EQUIPMALL, NENYO';

const CORE_KEYWORDS_EN =
  'HORIZONXPERT, Lomé, Togo, West Africa, ECOWAS, WAEMU, international trade, supplier sourcing, industrial construction equipment, SME procurement, multisector services, EQUIPMALL, NENYO';

export const ROUTE_SEO_CONFIG: Record<string, RouteSeoEntry> = {
  '/': {
    path: '/',
    titleFr: 'HORIZONXPERT — Commerce, Sourcing, Équipements, Services Multisectoriels & Projets (Togo & Afrique de l’Ouest)',
    titleEn: 'HORIZONXPERT — Trade, Sourcing, Equipment, Multisector Services & Projects (Togo & West Africa)',
    descriptionFr:
      'HORIZONXPERT (Lomé, Togo) : entreprise multisectorielle de commerce, sourcing international, équipements industriels et BTP, production agro-industrielle, location, représentation, conseil et plateformes numériques EQUIPMALL & NENYO en Afrique de l’Ouest.',
    descriptionEn:
      'HORIZONXPERT (Lomé, Togo): multisector company for international trade, supplier sourcing, industrial and construction equipment, agro-industrial production, rental, commercial representation, consulting and digital platforms EQUIPMALL & NENYO in West Africa.',
    keywordsFr: `${CORE_KEYWORDS_FR}, import export Togo, matériel solaire agricole, financement participatif Afrique, structuration projets, Avédji Wessomé Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Togo import export, solar agricultural machinery, Africa crowdfunding, project structuring, Avédji Wessomé Lomé`,
  },
  '/about': {
    path: '/about',
    titleFr: 'À propos de HORIZONXPERT — Entreprise togolaise immatriculée (RCCM & NIF)',
    titleEn: 'About HORIZONXPERT — Registered Togolese Multisector Company',
    descriptionFr:
      'Découvrez l’identité officielle de HORIZONXPERT, entreprise togolaise fondée à Lomé (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), sa gouvernance, ses 6 piliers stratégiques et sa vision panafricaine.',
    descriptionEn:
      'Discover HORIZONXPERT, a registered Togolese company in Lomé (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), its governance, 6 strategic pillars and West African roadmap.',
    keywordsFr: `${CORE_KEYWORDS_FR}, entreprise togolaise, Sefa Kossi Joseph ATTAH, RCCM Togo, NIF Togo, gouvernance entreprise Afrique`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Togolese company, Sefa Kossi Joseph ATTAH, Togo business registry, West Africa corporate governance`,
  },
  '/divisions': {
    path: '/divisions',
    titleFr: 'Nos Divisions & Pôles d’Activités — Commerce, Équipements, Agro-industrie & Digital',
    titleEn: 'Our Divisions & Business Pillars — Trade, Equipment, Agro-Industry & Digital',
    descriptionFr:
      'Explorez les pôles opérationnels de HORIZONXPERT : négoce et approvisionnement B2B, équipements techniques et solaires, agro-industrie, ingénierie, logistique et transformation digitale.',
    descriptionEn:
      'Explore HORIZONXPERT operational divisions: B2B trade and procurement, technical and solar equipment, agro-industry, engineering, logistics and digital transformation.',
    keywordsFr: `${CORE_KEYWORDS_FR}, divisions industrielles, négoce B2B Togo, agro-industrie Afrique de l’Ouest, équipements solaires, logistique portuaire Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, industrial divisions, B2B trade Togo, West Africa agro-industry, solar equipment, Lomé port logistics`,
  },
  '/projects': {
    path: '/projects',
    titleFr: 'Portefeuille Projets — Équipements, Agro-industrie, EQUIPMALL & NENYO',
    titleEn: 'Project Portfolio — Equipment, Agro-Industry, EQUIPMALL & NENYO',
    descriptionFr:
      'Consultez les projets structurants portés et accompagnés par HORIZONXPERT : niveaux de maturité réels, budgets, besoins en financement, vidéos de présentation et fiches techniques publiques.',
    descriptionEn:
      'Browse flagship projects developed and supported by HORIZONXPERT: real maturity stages, budgets, funding needs, pitch videos and public project briefs.',
    keywordsFr: `${CORE_KEYWORDS_FR}, portefeuille projets Afrique, projets bancables Togo, maturation de projets, étude de faisabilité, infrastructure Afrique de l’Ouest`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Africa project portfolio, bankable projects Togo, project development, feasibility study, West Africa infrastructure`,
  },
  '/crowdfunding': {
    path: '/crowdfunding',
    titleFr: 'Financement Participatif & Campagnes Live — Mobilisation de Projets en Afrique',
    titleEn: 'Live Crowdfunding & Project Mobilization Campaigns — Africa',
    descriptionFr:
      'Soutenez des projets concrets en Afrique de l’Ouest via le Funding Hub HORIZONXPERT : campagnes transparentes, vidéos pitch, 6 compteurs comptables vérifiés, suivi des jalons et studio IA de structuration.',
    descriptionEn:
      'Support vetted West African projects through the HORIZONXPERT Funding Hub: transparent campaigns, pitch videos, 6 verified accounting counters, milestone tracking and AI pitch studio.',
    keywordsFr: `${CORE_KEYWORDS_FR}, crowdfunding Afrique, financement participatif Togo, levée de fonds projets Afrique de l’Ouest, Mobile Money, soutien PME africaines, pitch vidéo projet`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Africa crowdfunding, Togo fundraising, West Africa project funding, Mobile Money contributions, African SME support, video pitch`,
  },
  '/ecosystems': {
    path: '/ecosystems',
    titleFr: 'Écosystèmes Numériques — EQUIPMALL & NENYO par HORIZONXPERT',
    titleEn: 'Digital Ecosystems — EQUIPMALL & NENYO by HORIZONXPERT',
    descriptionFr:
      'Accédez aux plateformes technologiques développées par HORIZONXPERT : EQUIPMALL (marketplace B2B équipements, matériaux & logistique) et NENYO (système d’exploitation territorial souverain).',
    descriptionEn:
      'Access proprietary digital platforms built by HORIZONXPERT: EQUIPMALL (B2B equipment, materials & logistics marketplace) and NENYO (sovereign territorial operating system).',
    keywordsFr: `${CORE_KEYWORDS_FR}, marketplace B2B Afrique, plateforme équipements Togo, gouvernance territoriale numérique, GovTech Afrique, SaaS Afrique de l’Ouest`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Africa B2B marketplace, Togo equipment platform, digital territorial governance, Africa GovTech, West Africa SaaS`,
  },
  '/equipmall': {
    path: '/equipmall',
    titleFr: 'EQUIPMALL — Marketplace B2B Équipements, Matériaux & Logistique Afrique',
    titleEn: 'EQUIPMALL — B2B Equipment, Materials & Logistics Marketplace for Africa',
    descriptionFr:
      'EQUIPMALL connecte fournisseurs vérifiés, importateurs, entreprises BTP, industries et PME en Afrique de l’Ouest avec devis rapides, logistique et suivi de commandes.',
    descriptionEn:
      'EQUIPMALL connects verified suppliers, importers, construction companies, industries and SMEs across West Africa with instant quotes, logistics and order tracking.',
    keywordsFr: `${CORE_KEYWORDS_FR}, achat matériel BTP Lomé, fournisseurs vérifiés Afrique, marketplace industrielle Togo, pièces détachées, livraison CEDEAO`,
    keywordsEn: `${CORE_KEYWORDS_EN}, buy construction equipment Lomé, verified African suppliers, Togo industrial marketplace, spare parts, ECOWAS delivery`,
  },
  '/solutions': {
    path: '/solutions',
    titleFr: 'Solutions & Services Multisectoriels — Sourcing, Devis, Ingénierie & Conseil',
    titleEn: 'Multisector Solutions & Services — Sourcing, Quotes, Engineering & Advisory',
    descriptionFr:
      'Commandez un devis ou un accompagnement sur mesure : sourcing international Chine/Europe/Turquie, fourniture d’équipements, maintenance technique, agro-business, appels d’offres et conseil.',
    descriptionEn:
      'Request a tailored quote or advisory package: international sourcing (China/Europe/Turkey), equipment supply, technical maintenance, agribusiness, tenders and consulting.',
    keywordsFr: `${CORE_KEYWORDS_FR}, demande de devis Togo, sourcing Chine Togo, fourniture équipements PME, maintenance industrielle, réponse appels d’offres Afrique`,
    keywordsEn: `${CORE_KEYWORDS_EN}, request quote Togo, China to Africa sourcing, SME equipment supply, industrial maintenance, Africa tender advisory`,
  },
  '/partners': {
    path: '/partners',
    titleFr: 'Partenaires Techniques, Industriels, ONG & Institutions — HORIZONXPERT',
    titleEn: 'Technical, Industrial, NGO & Institutional Partners — HORIZONXPERT',
    descriptionFr:
      'Rejoignez le réseau de partenaires HORIZONXPERT en Afrique de l’Ouest : co-déploiement CEDEAO, lignes fournisseurs, représentation commerciale, ONG, fondations et programmes institutionnels.',
    descriptionEn:
      'Join the HORIZONXPERT partner network in West Africa: ECOWAS co-deployment, supplier lines, commercial representation, NGOs, foundations and institutional programs.',
    keywordsFr: `${CORE_KEYWORDS_FR}, partenariat industriel Afrique, représentation commerciale Togo, ONG développement Afrique de l’Ouest, co-déploiement CEDEAO`,
    keywordsEn: `${CORE_KEYWORDS_EN}, industrial partnership Africa, commercial representation Togo, West Africa NGO partner, ECOWAS co-deployment`,
  },
  '/invest': {
    path: '/invest',
    titleFr: 'Investisseurs & Data Room Sécurisée — Capital, Project Finance & Équipements',
    titleEn: 'Investors & Controlled Data Room — Equity, Project Finance & Equipment',
    descriptionFr:
      'Espace dédié aux investisseurs, fonds, banques et bailleurs : 5 modalités de structuration (capital, financement de projet, leasing équipements, partenariat industriel, subventions) et Data Room sous NDA.',
    descriptionEn:
      'Dedicated portal for investors, funds, banks and donors: 5 structuring options (equity, project finance, equipment leasing, industrial partnership, grants) and NDA-controlled Data Room.',
    keywordsFr: `${CORE_KEYWORDS_FR}, investir au Togo, investissement Afrique de l’Ouest, Data Room NDA, project finance Afrique, capital investissement PME, leasing équipements`,
    keywordsEn: `${CORE_KEYWORDS_EN}, invest in Togo, West Africa investment, NDA Data Room, Africa project finance, SME private equity, equipment leasing`,
  },
  '/news': {
    path: '/news',
    titleFr: 'Actualités, Publications & Communiqués — HORIZONXPERT',
    titleEn: 'News, Publications & Official Announcements — HORIZONXPERT',
    descriptionFr:
      'Suivez les actualités officielles de HORIZONXPERT, l’avancement des projets EQUIPMALL et NENYO, les lancements de campagnes et les analyses économiques en Afrique de l’Ouest.',
    descriptionEn:
      'Follow official HORIZONXPERT news, EQUIPMALL and NENYO project milestones, campaign launches and West African economic insights.',
    keywordsFr: `${CORE_KEYWORDS_FR}, actualités économiques Togo, communiqués HORIZONXPERT, innovation Afrique de l’Ouest, entrepreneuriat Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Togo business news, HORIZONXPERT press releases, West Africa innovation, Lomé entrepreneurship`,
  },
  '/faq': {
    path: '/faq',
    titleFr: 'FAQ — Questions fréquentes sur HORIZONXPERT, EQUIPMALL & NENYO (Togo)',
    titleEn: 'FAQ — Frequently Asked Questions about HORIZONXPERT, EQUIPMALL & NENYO',
    descriptionFr: 'Réponses officielles sur HORIZONXPERT (entreprise de commerce et de services multisectoriels), le pilote EQUIPMALL à Lomé, NENYO et la conformité UEMOA.',
    descriptionEn: 'Official answers about HORIZONXPERT (multisector trade & services company), EQUIPMALL Lomé pilot and NENYO.',
    keywordsFr: 'FAQ HORIZONXPERT, EQUIPMALL Lomé, NENYO Togo, commerce services multisectoriels',
    keywordsEn: 'HORIZONXPERT FAQ, EQUIPMALL Lome, NENYO Togo',
  },
  '/guide': {
    path: '/guide',
    titleFr: 'Guide pratique — Clients, Partenaires, Contributeurs & Investisseurs | HORIZONXPERT',
    titleEn: 'Practical Guide — Clients, Partners & Investors | HORIZONXPERT',
    descriptionFr: 'Guide étape par étape pour commander sur EQUIPMALL, demander un sourcing international ou consulter le dossier pilote EQUIPMALL v3.15.',
    descriptionEn: 'Step-by-step guide to order on EQUIPMALL, request sourcing or review the EQUIPMALL pilot dossier.',
    keywordsFr: 'guide HORIZONXPERT, commander EQUIPMALL, sourcing Togo, Data Room EQUIPMALL',
    keywordsEn: 'HORIZONXPERT guide, EQUIPMALL order, Togo sourcing',
  },
  '/contact': {
    path: '/contact',
    titleFr: 'Contact & Siège Social — HORIZONXPERT Lomé, Togo',
    titleEn: 'Contact & Headquarters — HORIZONXPERT Lomé, Togo',
    descriptionFr:
      'Contactez HORIZONXPERT à Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo. Email : horizonxpert1@gmail.com | Téléphone & WhatsApp : +228 92 36 67 89 / +228 98 67 59 20.',
    descriptionEn:
      'Contact HORIZONXPERT at Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo. Email: horizonxpert1@gmail.com | Phone & WhatsApp: +228 92 36 67 89 / +228 98 67 59 20.',
    keywordsFr: `${CORE_KEYWORDS_FR}, contact HORIZONXPERT, adresse Lomé Togo, WhatsApp +228 92 36 67 89, devis entreprise Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, contact HORIZONXPERT, Lomé Togo office, WhatsApp +228 92 36 67 89, business inquiry Lomé`,
  },
  '/mentions-legales': {
    path: '/mentions-legales',
    titleFr: 'Mentions Légales — HORIZONXPERT (RCCM & NIF Togo)',
    titleEn: 'Legal Notice — HORIZONXPERT (Togo Registry)',
    descriptionFr:
      'Mentions légales officielles de HORIZONXPERT : éditeur Sefa Kossi Joseph ATTAH, immatriculation RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, hébergement Cloudflare Workers et Supabase.',
    descriptionEn:
      'Official legal notice for HORIZONXPERT: publisher Sefa Kossi Joseph ATTAH, RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, Cloudflare Workers and Supabase hosting.',
    keywordsFr: 'mentions légales HORIZONXPERT, RCCM Togo, NIF 1002020014, conformité juridique Lomé',
    keywordsEn: 'HORIZONXPERT legal notice, Togo business registry, compliance Lomé',
  },
  '/confidentialite': {
    path: '/confidentialite',
    titleFr: 'Politique de Confidentialité & Protection des Données — HORIZONXPERT',
    titleEn: 'Privacy Policy & Data Protection — HORIZONXPERT',
    descriptionFr:
      'Politique de confidentialité de HORIZONXPERT : collecte, sécurisation, durées de conservation et exercice de vos droits sur vos données personnelles.',
    descriptionEn:
      'HORIZONXPERT privacy policy: data collection, security, retention periods and how to exercise your personal data rights.',
    keywordsFr: 'confidentialité HORIZONXPERT, protection données personnelles Togo, RGPD Afrique',
    keywordsEn: 'HORIZONXPERT privacy policy, personal data protection Togo',
  },
  '/cgu': {
    path: '/cgu',
    titleFr: 'Conditions Générales d’Utilisation (CGU) — HORIZONXPERT',
    titleEn: 'Terms of Use — HORIZONXPERT',
    descriptionFr:
      'Conditions Générales d’Utilisation du portail institutionnel, du Funding Hub et de l’espace investisseurs HORIZONXPERT.',
    descriptionEn:
      'Terms of Use for the HORIZONXPERT institutional portal, Funding Hub and investor workspace.',
    keywordsFr: 'CGU HORIZONXPERT, conditions utilisation portail Togo, clause commerciale',
    keywordsEn: 'HORIZONXPERT terms of use, portal conditions Togo',
  },
  '/account': {
    path: '/account',
    titleFr: 'Mon Espace Membre — HORIZONXPERT',
    titleEn: 'Member Workspace — HORIZONXPERT',
    descriptionFr: 'Espace personnel sécurisé HORIZONXPERT.',
    descriptionEn: 'HORIZONXPERT secure member workspace.',
    keywordsFr: 'compte HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT account',
    noindex: true,
  },
  '/admin': {
    path: '/admin',
    titleFr: 'Console d’Administration Enterprise OS — HORIZONXPERT',
    titleEn: 'Enterprise OS Admin Console — HORIZONXPERT',
    descriptionFr: 'Administration interne HORIZONXPERT.',
    descriptionEn: 'HORIZONXPERT internal administration.',
    keywordsFr: 'admin HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT admin',
    noindex: true,
  },
  '/requests': {
    path: '/requests',
    titleFr: 'Suivi de Demandes — HORIZONXPERT',
    titleEn: 'Requests Tracker — HORIZONXPERT',
    descriptionFr: 'Suivi de vos demandes commerciales et projets HORIZONXPERT.',
    descriptionEn: 'Track your HORIZONXPERT commercial and project requests.',
    keywordsFr: 'demandes HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT requests',
    noindex: true,
  },
  '/search': {
    path: '/search',
    titleFr: 'Recherche — HORIZONXPERT',
    titleEn: 'Search — HORIZONXPERT',
    descriptionFr: 'Recherchez parmi les projets, solutions, divisions et actualités HORIZONXPERT.',
    descriptionEn: 'Search HORIZONXPERT projects, solutions, divisions and news.',
    keywordsFr: 'recherche HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT search',
    noindex: true,
  },
};

export function resolveRouteSeo(pathname: string, locale: string): {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  robots: string;
  ogLocale: string;
} {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  let entry = ROUTE_SEO_CONFIG[normalized];

  if (!entry) {
    if (normalized.startsWith('/divisions/')) {
      entry = ROUTE_SEO_CONFIG['/divisions'];
    } else if (normalized.startsWith('/content/')) {
      entry = ROUTE_SEO_CONFIG['/news'];
    } else {
      entry = ROUTE_SEO_CONFIG['/'];
    }
  }

  const isFr = locale === 'fr';
  const ogLocaleMap: Record<string, string> = {
    fr: 'fr_FR',
    en: 'en_US',
    es: 'es_ES',
    pt: 'pt_PT',
  };

  return {
    title: isFr ? entry.titleFr : entry.titleEn,
    description: isFr ? entry.descriptionFr : entry.descriptionEn,
    keywords: isFr ? entry.keywordsFr : entry.keywordsEn,
    canonicalUrl: `${SITE_ORIGIN}${normalized === '/' ? '/' : normalized}`,
    robots: entry.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogLocale: ogLocaleMap[locale] || 'fr_FR',
  };
}
