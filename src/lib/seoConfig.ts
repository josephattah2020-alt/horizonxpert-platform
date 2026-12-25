export const SITE_ORIGIN = 'https://horizonxpert-portal.phattah6.workers.dev';
export const SITE_NAME = 'HORIZONXPERT';
export const OG_VERSION = '6.7.0';

export const OG_IMAGES = {
  default: `${SITE_ORIGIN}/og/og-facebook-linkedin-1200x630.jpg?v=${OG_VERSION}`,
  facebookLinkedin: `${SITE_ORIGIN}/og/og-facebook-linkedin-1200x630.jpg?v=${OG_VERSION}`,
  twitterX: `${SITE_ORIGIN}/og/og-twitter-x-1200x600.jpg?v=${OG_VERSION}`,
  whatsappSquare: `${SITE_ORIGIN}/og/og-whatsapp-square-800x800.jpg?v=${OG_VERSION}`,
  pinterestVertical: `${SITE_ORIGIN}/og/og-pinterest-vertical-1000x1500.jpg?v=${OG_VERSION}`,
  founder: `${SITE_ORIGIN}/og/og-founder-1200x630.jpg?v=${OG_VERSION}`,
  about: `${SITE_ORIGIN}/og/og-about-1200x630.jpg?v=${OG_VERSION}`,
  ecosystems: `${SITE_ORIGIN}/og/og-ecosystems-1200x630.jpg?v=${OG_VERSION}`,
  pole01: `${SITE_ORIGIN}/og/og-pole-01-commerce-1200x630.jpg?v=${OG_VERSION}`,
  pole02: `${SITE_ORIGIN}/og/og-pole-02-equipements-1200x630.jpg?v=${OG_VERSION}`,
  pole03: `${SITE_ORIGIN}/og/og-pole-03-agro-1200x630.jpg?v=${OG_VERSION}`,
  pole04: `${SITE_ORIGIN}/og/og-pole-04-conseil-1200x630.jpg?v=${OG_VERSION}`,
  pole05: `${SITE_ORIGIN}/og/og-pole-05-territorial-1200x630.jpg?v=${OG_VERSION}`,
  pole06: `${SITE_ORIGIN}/og/og-pole-06-distribution-1200x630.jpg?v=${OG_VERSION}`,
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
  ogImage?: string;
  noindex?: boolean;
}

const CORE_KEYWORDS_FR =
  'HORIZONXPERT, Lomé, Togo, Afrique de l’Ouest, CEDEAO, UEMOA, commerce international, sourcing fournisseurs, équipements industriels BTP, approvisionnement PME, services multisectoriels, EQUIPMALL, NENYO';

const CORE_KEYWORDS_EN =
  'HORIZONXPERT, Lomé, Togo, West Africa, ECOWAS, WAEMU, international trade, supplier sourcing, industrial construction equipment, SME procurement, multisector services, EQUIPMALL, NENYO';

export const ROUTE_SEO_CONFIG: Record<string, RouteSeoEntry> = {
  '/': {
    path: '/',
    titleFr: 'HORIZONXPERT — Entreprise de commerce et de services multisectoriels (Lomé, Togo)',
    titleEn: 'HORIZONXPERT — Multisector Trade, Sourcing, Equipment & Services Enterprise (Lomé, Togo)',
    descriptionFr:
      'HORIZONXPERT (Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo) : entreprise de commerce et de services multisectoriels — approvisionnement d’équipements, sourcing international, agro-industrie, conseil et plateformes EQUIPMALL & NENYO.',
    descriptionEn:
      'HORIZONXPERT (Lomé, Togo): multisector commerce and services enterprise — international sourcing, industrial equipment supply, agro-industry, advisory and digital platforms EQUIPMALL & NENYO.',
    keywordsFr: `${CORE_KEYWORDS_FR}, Avédji Adidogomé Wessomé Lomé, RCCM TG-LFW-01-2025-A10-00914`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Avédji Adidogomé Wessomé Lomé, Togo business`,
    ogImage: OG_IMAGES.default,
  },
  '/about': {
    path: '/about',
    titleFr: 'À propos d’HORIZONXPERT — Mission, Valeurs, Vision & Gouvernance (Lomé, Togo)',
    titleEn: 'About HORIZONXPERT — Mission, Values, Vision & Governance (Lomé, Togo)',
    descriptionFr:
      'Identité officielle d’HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), Mission, Valeurs, Vision, Objectifs, Genèse 2018–2026 et gouvernance.',
    descriptionEn:
      'Official identity of HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), Cap Stratégique framework, 2018–2026 genesis and corporate governance.',
    keywordsFr: `${CORE_KEYWORDS_FR}, Cap Stratégique HORIZONXPERT, ATTAH Sefa Kossi Joseph, RCCM Togo, NIF 1002020014`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Togolese enterprise, ATTAH Sefa Kossi Joseph, corporate governance`,
    ogImage: OG_IMAGES.about,
  },
  '/founder': {
    path: '/founder',
    titleFr: 'ATTAH Sefa Kossi Joseph — Au-delà des barrières | Fondateur d’HORIZONXPERT',
    titleEn: 'ATTAH Sefa Kossi Joseph — Beyond Barriers | Founder of HORIZONXPERT',
    descriptionFr:
      'Découvrez le parcours entrepreneurial d’ATTAH Sefa Kossi Joseph, fondateur d’HORIZONXPERT à Lomé : résilience, précision écrite, terrain Togo–Mali et ambition économique inclusive.',
    descriptionEn:
      'Discover the entrepreneurial journey of ATTAH Sefa Kossi Joseph, Founder of HORIZONXPERT in Lomé: resilience, written clarity, Togo–Mali track record and inclusive economic ambition.',
    keywordsFr: 'ATTAH Sefa Kossi Joseph, fondateur HORIZONXPERT, entrepreneur Togo, Beyond Barriers, entrepreneuriat inclusif Afrique, Lomé',
    keywordsEn: 'ATTAH Sefa Kossi Joseph, HORIZONXPERT founder, Togo entrepreneur, Beyond Barriers, inclusive entrepreneurship Africa',
    ogImage: OG_IMAGES.founder,
  },
  '/our-story': {
    path: '/our-story',
    titleFr: 'Notre histoire — Au-delà des barrières | HORIZONXPERT (Lomé, Togo)',
    titleEn: 'Our Story — Beyond Barriers | HORIZONXPERT (Lomé, Togo)',
    descriptionFr:
      'De 1998 à l’immatriculation d’HORIZONXPERT à Lomé en 2025 : une trajectoire d’autonomie, de rigueur documentaire et de création de valeur en Afrique de l’Ouest.',
    descriptionEn:
      'From 1998 to the official registration of HORIZONXPERT in Lomé in 2025: a journey of autonomy, documentary rigor and value creation in West Africa.',
    keywordsFr: 'histoire HORIZONXPERT, ATTAH Sefa Kossi Joseph, parcours entrepreneur Togo, EQUIPMALL',
    keywordsEn: 'HORIZONXPERT story, ATTAH Sefa Kossi Joseph, Togo entrepreneur journey, EQUIPMALL',
    ogImage: OG_IMAGES.founder,
  },
  '/press': {
    path: '/press',
    titleFr: 'Espace Presse & Kit Média Officiel — HORIZONXPERT (Lomé, Togo)',
    titleEn: 'Press Room & Official Media Kit — HORIZONXPERT (Lomé, Togo)',
    descriptionFr:
      'Kit média officiel HORIZONXPERT : fiche légale RCCM/NIF, biographies courte et longue copiables d’ATTAH Sefa Kossi Joseph, logos et visuels officiels téléchargeables.',
    descriptionEn:
      'Official HORIZONXPERT press kit: verified RCCM/NIF fact sheet, copyable short and long founder biographies, official logos and downloadable visuals.',
    keywordsFr: 'kit média HORIZONXPERT, presse HORIZONXPERT, biographie ATTAH Sefa Kossi Joseph, logo HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT press kit, media resources, ATTAH Sefa Kossi Joseph bio, HORIZONXPERT logo',
    ogImage: OG_IMAGES.about,
  },
  '/divisions': {
    path: '/divisions',
    titleFr: 'Nos 6 Pôles d’Activité — Commerce, Équipements, Agro-industrie, Conseil & Distribution',
    titleEn: 'Our 6 Business Pillars — Trade, Equipment, Agro-Industry, Advisory & Distribution',
    descriptionFr:
      'Explorez les six pôles d’activité d’HORIZONXPERT à Lomé : sourcing international, équipements techniques, agro-industrie, conseil numérique, projets territoriaux et représentation commerciale.',
    descriptionEn:
      'Explore HORIZONXPERT’s six business pillars in Lomé: international sourcing, technical equipment, agro-industry, digital advisory, territorial projects and commercial distribution.',
    keywordsFr: `${CORE_KEYWORDS_FR}, pôles d’activité HORIZONXPERT, négoce B2B Togo, agro-industrie Afrique de l’Ouest`,
    keywordsEn: `${CORE_KEYWORDS_EN}, HORIZONXPERT business pillars, B2B trade Togo, West Africa agro-industry`,
    ogImage: OG_IMAGES.pole01,
  },
  '/divisions/global-trade': {
    path: '/divisions/global-trade',
    titleFr: 'Pôle 01 · Commerce, Sourcing & Approvisionnement — HORIZONXPERT',
    titleEn: 'Pillar 01 · Trade, Sourcing & Procurement — HORIZONXPERT',
    descriptionFr: 'Qualification fournisseurs, comparaison d’offres, sourcing Chine/Turquie/Europe/Émirats et sécurisation des achats B2B depuis Lomé.',
    descriptionEn: 'Supplier qualification, offer benchmarking, international sourcing and B2B procurement structuring from Lomé.',
    keywordsFr: `${CORE_KEYWORDS_FR}, sourcing Chine Togo, approvisionnement B2B Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, China to Togo sourcing, B2B procurement Lomé`,
    ogImage: OG_IMAGES.pole01,
  },
  '/divisions/equipment': {
    path: '/divisions/equipment',
    titleFr: 'Pôle 02 · Équipements, Industrie & Infrastructures — HORIZONXPERT',
    titleEn: 'Pillar 02 · Equipment, Industry & Infrastructure — HORIZONXPERT',
    descriptionFr: 'Identification et fourniture de machines, équipements BTP, matériel solaire, ateliers techniques et pièces de rechange en Afrique de l’Ouest.',
    descriptionEn: 'Supply of industrial machinery, construction equipment, solar systems, workshops and spare parts across West Africa.',
    keywordsFr: `${CORE_KEYWORDS_FR}, machines industrielles Togo, matériel BTP Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, industrial machinery Togo, construction equipment Lomé`,
    ogImage: OG_IMAGES.pole02,
  },
  '/divisions/agriculture': {
    path: '/divisions/agriculture',
    titleFr: 'Pôle 03 · Agro-industrie & Chaînes de Valeur — HORIZONXPERT',
    titleEn: 'Pillar 03 · Agro-Industry & Value Chains — HORIZONXPERT',
    descriptionFr: 'Unités de transformation agroalimentaire, équipements agricoles, conditionnement et structuration de filières productives au Togo et dans la CEDEAO.',
    descriptionEn: 'Agro-processing units, agricultural machinery, packaging and value-chain structuring in Togo and ECOWAS.',
    keywordsFr: `${CORE_KEYWORDS_FR}, transformation agroalimentaire Togo, machines agricoles Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, agro-processing Togo, agricultural equipment Lomé`,
    ogImage: OG_IMAGES.pole03,
  },
  '/divisions/digital': {
    path: '/divisions/digital',
    titleFr: 'Pôle 04 · Conseil, Ingénierie & Solutions Numériques — HORIZONXPERT',
    titleEn: 'Pillar 04 · Advisory, Engineering & Digital Solutions — HORIZONXPERT',
    descriptionFr: 'Structuration de projets, études de marché, cahiers des charges chiffrés et conception de plateformes numériques métiers.',
    descriptionEn: 'Project structuring, market studies, itemized specifications and business digital platform design.',
    keywordsFr: `${CORE_KEYWORDS_FR}, conseil entreprise Lomé, structuration projets Togo`,
    keywordsEn: `${CORE_KEYWORDS_EN}, business advisory Lomé, digital solutions Togo`,
    ogImage: OG_IMAGES.pole04,
  },
  '/divisions/services': {
    path: '/divisions/services',
    titleFr: 'Pôle 05 · Projets Territoriaux & Inclusion Économique — HORIZONXPERT',
    titleEn: 'Pillar 05 · Territorial Projects & Economic Inclusion — HORIZONXPERT',
    descriptionFr: 'Initiatives locales structurantes, inclusion économique, compétences et écosystème numérique territorial NENYO.',
    descriptionEn: 'Local economic structuring initiatives, skills, economic inclusion and the NENYO territorial ecosystem.',
    keywordsFr: `${CORE_KEYWORDS_FR}, développement territorial Togo, NENYO, inclusion économique`,
    keywordsEn: `${CORE_KEYWORDS_EN}, territorial development Togo, NENYO, economic inclusion`,
    ogImage: OG_IMAGES.pole05,
  },
  '/divisions/logistics': {
    path: '/divisions/logistics',
    titleFr: 'Pôle 06 · Représentation Commerciale & Distribution — HORIZONXPERT',
    titleEn: 'Pillar 06 · Commercial Representation & Distribution — HORIZONXPERT',
    descriptionFr: 'Développement de réseaux de distribution, représentation de marques industrielles et agences commerciales sur le corridor Togo–UEMOA.',
    descriptionEn: 'Distribution networks, industrial brand representation and commercial agencies across the Togo–WAEMU corridor.',
    keywordsFr: `${CORE_KEYWORDS_FR}, représentation commerciale Togo, distribution Afrique de l’Ouest`,
    keywordsEn: `${CORE_KEYWORDS_EN}, commercial representation Togo, West Africa distribution`,
    ogImage: OG_IMAGES.pole06,
  },
  '/projects': {
    path: '/projects',
    titleFr: 'Project Hub — Portefeuille Projets HORIZONXPERT (EQUIPMALL, NENYO & Pôles)',
    titleEn: 'Project Hub — HORIZONXPERT Project Portfolio (EQUIPMALL, NENYO & Pillars)',
    descriptionFr:
      'Consultez les projets portés et structurés par HORIZONXPERT selon leur maturité réelle : pilote EQUIPMALL Lomé (88 M FCFA), NENYO et initiatives sectorielles.',
    descriptionEn:
      'Explore projects structured by HORIZONXPERT by real maturity stage: EQUIPMALL Lomé pilot (88M FCFA), NENYO and sector initiatives.',
    keywordsFr: `${CORE_KEYWORDS_FR}, Project Hub HORIZONXPERT, pilote EQUIPMALL Lomé 88M FCFA, Complexe Agro-Industriel des Plateaux, GOSHEN-EPHRAIM`,
    keywordsEn: `${CORE_KEYWORDS_EN}, HORIZONXPERT Project Hub, EQUIPMALL Lomé pilot, Plateaux Agro-Industrial Complex, GOSHEN-EPHRAIM`,
    ogImage: OG_IMAGES.default,
  },
  '/projects/agro-industrie-plateaux': {
    path: '/projects/agro-industrie-plateaux',
    titleFr: 'Complexe Agro-Industriel Intégré des Plateaux — Programme Agro n° 1 | HORIZONXPERT',
    titleEn: 'Plateaux Integrated Agro-Industrial Complex — Agro Program #1 | HORIZONXPERT',
    descriptionFr: 'Programme prioritaire n° 1 (site de Danyi Wetrope, Préfecture de Danyi, Togo) : 32,5 ha projetés, 6 filières plantes médicinales et épices, DSCR cible 1,76× et mobilisation multicanaux.',
    descriptionEn: 'Priority Program #1 (Danyi Wetrope, Danyi Prefecture, Togo): 32.5 ha projected, 6 medicinal & spice lines, 1.76× target DSCR and multichannel fundraising.',
    keywordsFr: 'Complexe Agro-Industriel Intégré des Plateaux, Danyi Wetrope, HORIZONXPERT, financement agro-industrie Togo, plantes médicinales, gingembre, curcuma, hibiscus, OHADA, Data Room',
    keywordsEn: 'Plateaux Integrated Agro-Industrial Complex, Danyi Wetrope, HORIZONXPERT, Togo agribusiness investment, medicinal plants, ginger, turmeric, hibiscus, OHADA, Data Room',
    ogImage: '/og/og-agro-industrie-plateaux-1200x630.jpg',
  },
  '/projects/goshen-ephraim': {
    path: '/projects/goshen-ephraim',
    titleFr: 'GOSHEN-EPHRAIM Agro-Industries — Programme Agro n° 2 | HORIZONXPERT',
    titleEn: 'GOSHEN-EPHRAIM Agro-Industries — Agro Program #2 | HORIZONXPERT',
    descriptionFr: 'Programme souveraineté alimentaire (Plateau de Danyi, Togo) : manioc mécanisé, maraîchage sous serre, transformation amidon/gari, solaire hybride et aquaculture RAS 3 000 t tilapia/an.',
    descriptionEn: 'Food sovereignty program (Danyi Plateau, Togo): mechanized cassava, greenhouse vegetables, starch/gari processing, hybrid solar and 3,000 t/yr RAS tilapia aquaculture.',
    keywordsFr: 'GOSHEN-EPHRAIM, Agro-Industries Togo, manioc mécanisé Danyi, aquaculture RAS tilapia Togo, quota 10 % Togo, dividende foncier 5 %, HORIZONXPERT',
    keywordsEn: 'GOSHEN-EPHRAIM, Togo Agro-Industries, mechanized cassava Danyi, RAS tilapia aquaculture Togo, 10% local quota, 5% land dividend, HORIZONXPERT',
    ogImage: '/og/og-goshen-ephraim-1200x630.jpg',
  },
  '/crowdfunding': {
    path: '/crowdfunding',
    titleFr: 'Funding Hub — Campagne Pilote EQUIPMALL Lomé (88 M FCFA) | HORIZONXPERT',
    titleEn: 'Funding Hub — EQUIPMALL Lomé Pilot Campaign (88M FCFA) | HORIZONXPERT',
    descriptionFr:
      'Découvrez les campagnes ouvertes à la mobilisation de fonds sur le Funding Hub HORIZONXPERT : pilote EQUIPMALL Lomé, paliers, transparence budgétaire et kit de partage.',
    descriptionEn:
      'Discover active fundraising campaigns on the HORIZONXPERT Funding Hub: EQUIPMALL Lomé pilot, contribution tiers and transparent budget.',
    keywordsFr: `${CORE_KEYWORDS_FR}, Funding Hub HORIZONXPERT, crowdfunding EQUIPMALL Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, HORIZONXPERT Funding Hub, EQUIPMALL crowdfunding`,
    ogImage: OG_IMAGES.default,
  },
  '/ecosystems': {
    path: '/ecosystems',
    titleFr: 'Écosystèmes Numériques — EQUIPMALL & NENYO par HORIZONXPERT',
    titleEn: 'Digital Ecosystems — EQUIPMALL & NENYO by HORIZONXPERT',
    descriptionFr:
      'Accédez aux plateformes numériques développées par HORIZONXPERT : EQUIPMALL (équipements professionnels & sourcing) et NENYO (écosystème numérique territorial).',
    descriptionEn:
      'Access proprietary digital platforms developed by HORIZONXPERT: EQUIPMALL (professional equipment & sourcing) and NENYO (territorial digital ecosystem).',
    keywordsFr: `${CORE_KEYWORDS_FR}, marketplace B2B Afrique, plateforme équipements Togo, NENYO`,
    keywordsEn: `${CORE_KEYWORDS_EN}, Africa B2B marketplace, Togo equipment platform, NENYO`,
    ogImage: OG_IMAGES.ecosystems,
  },
  '/equipmall': {
    path: '/equipmall',
    titleFr: 'EQUIPMALL — Le Mall Hybride de l’Équipement en Afrique (Pilote Lomé)',
    titleEn: 'EQUIPMALL — Hybrid Equipment Mall for Africa (Lomé Pilot)',
    descriptionFr:
      'EQUIPMALL connecte fournisseurs vérifiés, entreprises BTP, industries et PME en Afrique de l’Ouest : plateforme numérique et projet de showroom pilote à Lomé.',
    descriptionEn:
      'EQUIPMALL connects verified suppliers, construction firms, industries and SMEs in West Africa: digital platform and Lomé pilot showroom project.',
    keywordsFr: `${CORE_KEYWORDS_FR}, EQUIPMALL Lomé, achat matériel BTP Togo, fournisseurs vérifiés`,
    keywordsEn: `${CORE_KEYWORDS_EN}, EQUIPMALL Lomé, construction equipment Togo, verified suppliers`,
    ogImage: OG_IMAGES.pole02,
  },
  '/solutions': {
    path: '/solutions',
    titleFr: 'Solutions & Services Multisectoriels — Sourcing, Devis, Ingénierie & Conseil',
    titleEn: 'Multisector Solutions & Services — Sourcing, Quotes, Engineering & Advisory',
    descriptionFr:
      'Présentez un besoin commercial ou technique : sourcing international, fourniture d’équipements, agro-industrie, représentation commerciale et conseil.',
    descriptionEn:
      'Submit a commercial or technical inquiry: international sourcing, equipment supply, agro-industry, commercial representation and advisory.',
    keywordsFr: `${CORE_KEYWORDS_FR}, demande de devis Togo, sourcing Chine Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, request quote Togo, international sourcing Lomé`,
    ogImage: OG_IMAGES.pole04,
  },
  '/partners': {
    path: '/partners',
    titleFr: 'Partenaires Techniques, Industriels & Institutionnels — HORIZONXPERT',
    titleEn: 'Technical, Industrial & Institutional Partners — HORIZONXPERT',
    descriptionFr:
      'Collaborez avec HORIZONXPERT en Afrique de l’Ouest : lignes fournisseurs, représentation commerciale, co-déploiement CEDEAO et partenariats institutionnels.',
    descriptionEn:
      'Partner with HORIZONXPERT in West Africa: supplier lines, commercial representation, ECOWAS co-deployment and institutional partnerships.',
    keywordsFr: `${CORE_KEYWORDS_FR}, partenariat industriel Afrique, représentation commerciale Togo`,
    keywordsEn: `${CORE_KEYWORDS_EN}, industrial partnership Africa, commercial representation Togo`,
    ogImage: OG_IMAGES.pole06,
  },
  '/invest': {
    path: '/invest',
    titleFr: 'Espace Investisseurs & Data Room — HORIZONXPERT (Lomé, Togo)',
    titleEn: 'Investors & Controlled Data Room — HORIZONXPERT (Lomé, Togo)',
    descriptionFr:
      'Espace dédié aux investisseurs, banques et partenaires financiers : dossiers chiffrés, pilote EQUIPMALL Lomé (88 M FCFA) et accès Data Room qualifié.',
    descriptionEn:
      'Dedicated portal for investors, banks and financial partners: itemized dossiers, EQUIPMALL Lomé pilot (88M FCFA) and qualified Data Room access.',
    keywordsFr: `${CORE_KEYWORDS_FR}, investir au Togo, Data Room EQUIPMALL, financement projet Afrique de l’Ouest`,
    keywordsEn: `${CORE_KEYWORDS_EN}, invest in Togo, EQUIPMALL Data Room, West Africa project finance`,
    ogImage: OG_IMAGES.default,
  },
  '/news': {
    path: '/news',
    titleFr: 'Actualités & Publications — HORIZONXPERT',
    titleEn: 'News & Publications — HORIZONXPERT',
    descriptionFr: 'Suivez les actualités officielles d’HORIZONXPERT et l’avancement des projets EQUIPMALL et NENYO.',
    descriptionEn: 'Follow official HORIZONXPERT updates and EQUIPMALL & NENYO milestones.',
    keywordsFr: `${CORE_KEYWORDS_FR}, actualités HORIZONXPERT`,
    keywordsEn: `${CORE_KEYWORDS_EN}, HORIZONXPERT news`,
    ogImage: OG_IMAGES.about,
  },
  '/faq': {
    path: '/faq',
    titleFr: 'FAQ — Questions fréquentes sur HORIZONXPERT, EQUIPMALL & NENYO (Togo)',
    titleEn: 'FAQ — Frequently Asked Questions about HORIZONXPERT, EQUIPMALL & NENYO',
    descriptionFr: 'Réponses officielles sur HORIZONXPERT (entreprise de commerce et de services multisectoriels), le pilote EQUIPMALL à Lomé, NENYO et la conformité UEMOA.',
    descriptionEn: 'Official answers about HORIZONXPERT (multisector trade & services enterprise), EQUIPMALL Lomé pilot and NENYO.',
    keywordsFr: 'FAQ HORIZONXPERT, EQUIPMALL Lomé, NENYO Togo, commerce services multisectoriels',
    keywordsEn: 'HORIZONXPERT FAQ, EQUIPMALL Lome, NENYO Togo',
    ogImage: OG_IMAGES.about,
  },
  '/guide': {
    path: '/guide',
    titleFr: 'Guide pratique — Clients, Partenaires, Contributeurs & Investisseurs | HORIZONXPERT',
    titleEn: 'Practical Guide — Clients, Partners & Investors | HORIZONXPERT',
    descriptionFr: 'Guide étape par étape pour commander sur EQUIPMALL, demander un sourcing international ou consulter le dossier pilote EQUIPMALL v3.15.',
    descriptionEn: 'Step-by-step guide to order on EQUIPMALL, request sourcing or review the EQUIPMALL pilot dossier.',
    keywordsFr: 'guide HORIZONXPERT, commander EQUIPMALL, sourcing Togo, Data Room EQUIPMALL',
    keywordsEn: 'HORIZONXPERT guide, EQUIPMALL order, Togo sourcing',
    ogImage: OG_IMAGES.about,
  },
  '/contact': {
    path: '/contact',
    titleFr: 'Contact & Siège Social — HORIZONXPERT Lomé, Togo',
    titleEn: 'Contact & Headquarters — HORIZONXPERT Lomé, Togo',
    descriptionFr:
      'Contactez HORIZONXPERT à Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo. Email : horizonxpert1@gmail.com | Téléphone & WhatsApp : +228 92 36 67 89 / +228 98 67 59 20.',
    descriptionEn:
      'Contact HORIZONXPERT at Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo. Email: horizonxpert1@gmail.com | Phone & WhatsApp: +228 92 36 67 89 / +228 98 67 59 20.',
    keywordsFr: `${CORE_KEYWORDS_FR}, contact HORIZONXPERT, Avédji Adidogomé Lomé`,
    keywordsEn: `${CORE_KEYWORDS_EN}, contact HORIZONXPERT, Lomé Togo office`,
    ogImage: OG_IMAGES.about,
  },
  '/mentions-legales': {
    path: '/mentions-legales',
    titleFr: 'Mentions Légales — HORIZONXPERT (RCCM & NIF Togo)',
    titleEn: 'Legal Notice — HORIZONXPERT (Togo Registry)',
    descriptionFr: 'Mentions légales officielles d’HORIZONXPERT : RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, Lomé, Togo.',
    descriptionEn: 'Official legal notice for HORIZONXPERT: RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, Lomé, Togo.',
    keywordsFr: 'mentions légales HORIZONXPERT, RCCM Togo, NIF 1002020014',
    keywordsEn: 'HORIZONXPERT legal notice, Togo business registry',
    ogImage: OG_IMAGES.about,
  },
  '/confidentialite': {
    path: '/confidentialite',
    titleFr: 'Politique de Confidentialité — HORIZONXPERT',
    titleEn: 'Privacy Policy — HORIZONXPERT',
    descriptionFr: 'Politique de confidentialité et protection des données personnelles d’HORIZONXPERT.',
    descriptionEn: 'HORIZONXPERT privacy policy and personal data protection.',
    keywordsFr: 'confidentialité HORIZONXPERT, protection données Togo',
    keywordsEn: 'HORIZONXPERT privacy policy',
    ogImage: OG_IMAGES.about,
  },
  '/cgu': {
    path: '/cgu',
    titleFr: 'Conditions Générales d’Utilisation (CGU) — HORIZONXPERT',
    titleEn: 'Terms of Use — HORIZONXPERT',
    descriptionFr: 'Conditions Générales d’Utilisation du portail institutionnel HORIZONXPERT.',
    descriptionEn: 'Terms of Use for the HORIZONXPERT institutional portal.',
    keywordsFr: 'CGU HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT terms of use',
    ogImage: OG_IMAGES.about,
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
    titleFr: 'Console d’Administration — HORIZONXPERT',
    titleEn: 'Admin Console — HORIZONXPERT',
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
    descriptionFr: 'Suivi de vos demandes commerciales HORIZONXPERT.',
    descriptionEn: 'Track your HORIZONXPERT commercial requests.',
    keywordsFr: 'demandes HORIZONXPERT',
    keywordsEn: 'HORIZONXPERT requests',
    noindex: true,
  },
  '/search': {
    path: '/search',
    titleFr: 'Recherche — HORIZONXPERT',
    titleEn: 'Search — HORIZONXPERT',
    descriptionFr: 'Recherchez sur le portail HORIZONXPERT.',
    descriptionEn: 'Search the HORIZONXPERT portal.',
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
  ogImage: string;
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
    ogImage: entry.ogImage || OG_IMAGES.default,
  };
}
