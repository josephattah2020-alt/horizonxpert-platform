import type { LocaleCode } from './hxTranslations';

export type CoreLang = 'fr' | 'en' | 'es' | 'pt';

export function resolveCoreLang(locale: LocaleCode | string): CoreLang {
  if (locale === 'fr' || locale === 'es' || locale === 'pt') return locale;
  return 'en';
}

export function pick4<T>(locale: LocaleCode | string, map: Record<CoreLang, T>): T {
  return map[resolveCoreLang(locale)];
}

export interface V4UiCopy {
  swipeHint: string;
  prev: string;
  next: string;
  pillarPrefix: string;
  stepPrefix: string;
  explorePillar: string;
  accountLink: string;
  adminLink: string;
  servicesLink: string;
  accountFooterLink: string;
  adminFooterLink: string;
  nav: {
    company: string;
    activities: string;
    projects: string;
    ecosystems: string;
    partners: string;
    investors: string;
    news: string;
    contactCta: string;
  };
  dock: {
    home: string;
    activities: string;
    projects: string;
    invest: string;
    account: string;
  };
  utility: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroTrust: string;
  heroSignature: string;
  tracksTitle: string;
  tracks: Array<{ title: string; sub: string; to: string }>;
  whatWeDo: {
    eyebrow: string;
    title: string;
    text: string;
    promiseLabel: string;
    promiseText: string;
  };
  sixPillars: Array<{ code: string; slug: string; title: string; desc: string }>;
  availabilityFormula: string;
  method: {
    eyebrow: string;
    title: string;
    steps: Array<{ num: string; title: string; text: string }>;
    note: string;
  };
  sections: {
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsLead: string;
    pillarsLink: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsLead: string;
    projectsLink: string;
    requestDossier: string;
    ecosystemsEyebrow: string;
    ecosystemsTitle: string;
    ecosystemsLead: string;
    ecosystemsLink: string;
    partnersEyebrow: string;
    partnersTitle: string;
    partnersLead: string;
    partnersNote: string;
    partnersBtn: string;
    investEyebrow: string;
    investTitle: string;
    investLead: string;
    investBtn: string;
    finalTitle: string;
    finalText: string;
    finalBtn: string;
  };
  partnerCategories: Array<{ title: string; text: string }>;
  footerHeadquarters: string;
}

const FR: V4UiCopy = {
  swipeHint: 'Glisser horizontalement',
  prev: 'Précédent',
  next: 'Suivant',
  pillarPrefix: 'PÔLE',
  stepPrefix: 'ÉTAPE',
  explorePillar: 'Découvrir ce pôle',
  accountLink: 'Mon espace / Compte',
  adminLink: 'Administration',
  servicesLink: 'Offres & services',
  accountFooterLink: 'Créer un compte / Mon espace',
  adminFooterLink: 'Espace Administration',
  nav: {
    company: 'L’entreprise',
    activities: 'Activités',
    projects: 'Projets',
    ecosystems: 'Écosystèmes',
    partners: 'Partenaires',
    investors: 'Investisseurs',
    news: 'Actualités',
    contactCta: 'Contacter HORIZONXPERT',
  },
  dock: {
    home: 'Accueil',
    activities: 'Activités',
    projects: 'Projets',
    invest: 'Investisseurs',
    account: 'Espace',
  },
  utility: 'Entreprise enregistrée au Togo en 2025 · RCCM et NIF disponibles · Siège à Lomé',
  heroEyebrow: 'ENTREPRISE TOGOLAISE · COMMERCE & SERVICES MULTISECTORIELS',
  heroTitle: 'Des solutions d’approvisionnement et des services pour faire avancer vos projets.',
  heroLead:
    'Basée à Lomé, HORIZONXPERT accompagne les besoins des entreprises, organisations et porteurs de projets en commerce, sourcing, équipements, services professionnels et développement d’initiatives multisectorielles.',
  heroPrimaryCta: 'Présenter mon besoin',
  heroSecondaryCta: 'Découvrir nos activités',
  heroTrust: 'Entreprise enregistrée au Togo en 2025 · RCCM et NIF disponibles · Siège à Lomé',
  heroSignature: 'Des solutions concrètes. Des partenariats durables.',
  tracksTitle: 'ACCÈS DIRECTS',
  tracks: [
    {
      title: 'Présenter un besoin commercial ou technique',
      sub: 'Sourcing, équipements, approvisionnement et études sur cahier des charges',
      to: '/contact',
    },
    {
      title: 'Découvrir nos six pôles d’activité',
      sub: 'Commerce, équipements, agro-industrie, conseil, projets et distribution',
      to: '/divisions',
    },
    {
      title: 'Explorer nos projets & l’espace investisseurs',
      sub: 'Portefeuille par maturité réelle et Data Room sur demande qualifiée',
      to: '/projects',
    },
  ],
  whatWeDo: {
    eyebrow: 'NOTRE CHAMP D’INTERVENTION',
    title: 'Des besoins identifiés aux solutions coordonnées.',
    text: 'Nous aidons nos clients à préciser leurs besoins, rechercher des fournisseurs et des solutions adaptées, comparer les propositions et organiser les échanges avec les intervenants concernés. Selon la nature du dossier, l’intervention peut porter sur le sourcing, la représentation commerciale, la coordination de prestations ou la structuration d’un projet.',
    promiseLabel: 'Notre promesse',
    promiseText:
      'Aider les entreprises et organisations à identifier les ressources, fournisseurs, compétences et partenaires nécessaires à leurs opérations, tout en développant des initiatives économiques adaptées aux marchés africains.',
  },
  sixPillars: [
    {
      code: '01',
      slug: 'global-trade',
      title: 'Commerce, sourcing & approvisionnement',
      desc: 'Recherche et qualification de fournisseurs, consultation, comparaison d’offres et préparation d’opérations d’achat sur les marchés locaux et internationaux.',
    },
    {
      code: '02',
      slug: 'equipment',
      title: 'Équipements, industrie & infrastructures',
      desc: 'Identification d’équipements, machines, outillage, matériaux et solutions techniques adaptés aux besoins des entreprises, ateliers, chantiers et projets.',
    },
    {
      code: '03',
      slug: 'agriculture',
      title: 'Agro-industrie & chaînes de valeur',
      desc: 'Structuration d’opportunités dans la production agricole, l’élevage, la transformation, le conditionnement et la commercialisation des produits.',
    },
    {
      code: '04',
      slug: 'digital',
      title: 'Conseil, ingénierie & solutions numériques',
      desc: 'Analyse des besoins, études, cadrage de projets, accompagnement professionnel et préparation de solutions numériques adaptées.',
    },
    {
      code: '05',
      slug: 'services',
      title: 'Projets territoriaux & développement économique',
      desc: 'Contribution à la structuration d’initiatives locales, à la mobilisation de compétences et à la recherche de partenariats pour des projets à impact économique.',
    },
    {
      code: '06',
      slug: 'logistics',
      title: 'Représentation commerciale & distribution',
      desc: 'Recherche de mandats, développement de débouchés, représentation de marques et coordination de réseaux commerciaux selon les accords conclus.',
    },
  ],
  availabilityFormula: 'Étude et disponibilité sur demande — périmètre, conditions et calendrier confirmés après qualification du besoin.',
  method: {
    eyebrow: 'NOTRE MÉTHODE',
    title: 'Une démarche claire, du besoin à la mise en relation.',
    steps: [
      { num: '01', title: 'Comprendre', text: 'Nous recueillons votre besoin, vos contraintes techniques, votre budget indicatif et votre calendrier.' },
      { num: '02', title: 'Qualifier', text: 'Nous précisons le cahier des charges et les critères de sélection.' },
      { num: '03', title: 'Rechercher', text: 'Nous identifions les fournisseurs, prestataires ou partenaires potentiellement adaptés.' },
      { num: '04', title: 'Comparer', text: 'Nous organisons l’analyse des propositions disponibles et des conditions associées.' },
      { num: '05', title: 'Coordonner', text: 'Lorsque le mandat et les conditions sont validés, nous facilitons les échanges et le suivi des étapes convenues.' },
    ],
    note: 'La disponibilité, les prix, les délais, les garanties et la réalisation de chaque opération sont confirmés par écrit avant engagement.',
  },
  sections: {
    pillarsEyebrow: 'SIX PÔLES D’ACTIVITÉ',
    pillarsTitle: 'Nos activités et domaines d’intervention.',
    pillarsLead:
      'HORIZONXPERT intervient à l’intersection du commerce, de l’approvisionnement et des services multisectoriels. Le niveau d’exécution dépend du type de prestation, des ressources mobilisées et des partenaires nécessaires.',
    pillarsLink: 'Explorer nos activités',
    projectsEyebrow: 'PROJETS ET ÉCOSYSTÈMES',
    projectsTitle: 'Des initiatives distinctes, un cadre de développement commun.',
    projectsLead:
      'En complément de ses activités commerciales et de services, HORIZONXPERT structure des projets dans le numérique, l’approvisionnement et les chaînes de valeur. Les projets ne sont présentés comme opérationnels que lorsque leur fonctionnement est effectivement vérifié.',
    projectsLink: 'Voir le portefeuille projets',
    requestDossier: 'Demander le dossier',
    ecosystemsEyebrow: 'ÉCOSYSTÈMES',
    ecosystemsTitle: 'Des plateformes indépendantes au service de besoins complémentaires.',
    ecosystemsLead:
      'Chaque plateforme possède ou doit posséder son identité, son périmètre fonctionnel, ses règles d’utilisation et sa gouvernance propres.',
    ecosystemsLink: 'Découvrir nos écosystèmes',
    partnersEyebrow: 'PARTENARIATS',
    partnersTitle: 'Nous recherchons des partenaires capables de transformer les projets en réalisations.',
    partnersLead:
      'Nous souhaitons échanger avec des fournisseurs, fabricants, distributeurs, experts techniques, bureaux d’études, institutions d’accompagnement, investisseurs et partenaires financiers.',
    partnersNote: 'Cette page présente des catégories de collaboration recherchées ; elle ne constitue pas une liste de partenaires déjà engagés. Aucun logo de partenaire ne sera publié sans autorisation.',
    partnersBtn: 'Proposer un partenariat',
    investEyebrow: 'INVESTISSEURS',
    investTitle: 'Examiner des projets, comprendre les besoins, construire des modalités adaptées.',
    investLead:
      'HORIZONXPERT prépare des dossiers de projets et des hypothèses de mobilisation de ressources. Les échanges peuvent porter sur le financement d’un projet précis, l’équipement, une coopération industrielle, une participation au capital ou un programme d’appui. Toute modalité reste soumise à l’étude et à un accord formel.',
    investBtn: 'Accéder à l’espace investisseurs',
    finalTitle: 'Quel besoin ou quelle opportunité souhaitez-vous étudier ?',
    finalText:
      'Présentez-nous votre projet, votre besoin d’approvisionnement ou votre proposition de partenariat. Nous reviendrons vers vous pour qualifier la demande et déterminer les prochaines étapes possibles.',
    finalBtn: 'Contacter HORIZONXPERT',
  },
  partnerCategories: [
    { title: 'Fournisseurs et fabricants', text: 'Proposer des gammes, fiches techniques, conditions commerciales, garanties, disponibilités et modalités de représentation.' },
    { title: 'Distributeurs et opérateurs commerciaux', text: 'Développer des canaux de distribution, des relais locaux et des accords de commercialisation clairement délimités.' },
    { title: 'Partenaires techniques', text: 'Apporter des compétences qualifiées en installation, maintenance, ingénierie, logistique, transformation ou assistance spécialisée.' },
    { title: 'Bureaux d’études et experts', text: 'Contribuer aux études de faisabilité, diagnostics, plans d’affaires, études de marché, conformité et ingénierie de projets.' },
    { title: 'Institutions et organismes d’accompagnement', text: 'Échanger sur les programmes d’appui, le renforcement de capacités, l’innovation, l’emploi et le développement économique.' },
    { title: 'Investisseurs et partenaires financiers', text: 'Étudier des besoins documentés et des modalités de financement adaptées à chaque projet, sous réserve des validations applicables.' },
  ],
  footerHeadquarters: 'Siège & repères juridiques',
};

const EN: V4UiCopy = {
  swipeHint: 'Swipe horizontally',
  prev: 'Previous',
  next: 'Next',
  pillarPrefix: 'PILLAR',
  stepPrefix: 'STEP',
  explorePillar: 'Explore pillar',
  accountLink: 'My Account',
  adminLink: 'Admin',
  servicesLink: 'Services & solutions',
  accountFooterLink: 'Account / Sign up',
  adminFooterLink: 'Administration',
  nav: {
    company: 'Company',
    activities: 'Activities',
    projects: 'Projects',
    ecosystems: 'Ecosystems',
    partners: 'Partners',
    investors: 'Investors',
    news: 'News',
    contactCta: 'Contact HORIZONXPERT',
  },
  dock: {
    home: 'Home',
    activities: 'Activities',
    projects: 'Projects',
    invest: 'Investors',
    account: 'Account',
  },
  utility: 'Company registered in Togo in 2025 · RCCM & NIF available · Headquartered in Lomé',
  heroEyebrow: 'TOGOLESE ENTERPRISE · MULTISECTOR COMMERCE & SERVICES',
  heroTitle: 'Procurement solutions and professional services to move your projects forward.',
  heroLead:
    'Based in Lomé, HORIZONXPERT supports businesses, organizations and project owners across trade, sourcing, equipment, professional services and multisector initiatives.',
  heroPrimaryCta: 'Submit my requirement',
  heroSecondaryCta: 'Discover our activities',
  heroTrust: 'Company registered in Togo in 2025 · RCCM & NIF available · Headquartered in Lomé',
  heroSignature: 'Practical solutions. Lasting partnerships.',
  tracksTitle: 'DIRECT ACCESS',
  tracks: [
    { title: 'Submit a commercial or technical need', sub: 'Sourcing, equipment, procurement and specification review', to: '/contact' },
    { title: 'Explore our six business pillars', sub: 'Trade, equipment, agro-industry, advisory, projects and distribution', to: '/divisions' },
    { title: 'Explore projects & investor portal', sub: 'Portfolio by real maturity stage and controlled Data Room', to: '/projects' },
  ],
  whatWeDo: {
    eyebrow: 'OUR SCOPE OF INTERVENTION',
    title: 'From identified needs to coordinated solutions.',
    text: 'We help clients clarify requirements, identify suitable suppliers and solutions, compare proposals and organize discussions with relevant stakeholders across sourcing, commercial representation, service coordination or project structuring.',
    promiseLabel: 'Our promise',
    promiseText:
      'Helping businesses and organizations identify the resources, suppliers, expertise and partners needed for their operations while developing economic initiatives suited to African markets.',
  },
  sixPillars: [
    { code: '01', slug: 'global-trade', title: 'Trade, sourcing & procurement', desc: 'Supplier search and qualification, bid comparison and purchasing preparation on local and international markets.' },
    { code: '02', slug: 'equipment', title: 'Equipment, industry & infrastructure', desc: 'Identification of machinery, tools, materials and technical solutions for businesses, workshops and project sites.' },
    { code: '03', slug: 'agriculture', title: 'Agro-industry & value chains', desc: 'Structuring opportunities across agriculture, livestock, processing, packaging and product commercialization.' },
    { code: '04', slug: 'digital', title: 'Advisory, engineering & digital solutions', desc: 'Needs analysis, studies, project scoping, professional support and tailored digital platform preparation.' },
    { code: '05', slug: 'services', title: 'Territorial projects & economic development', desc: 'Supporting local initiative structuring, skills mobilization and partnerships for economic impact projects.' },
    { code: '06', slug: 'logistics', title: 'Commercial representation & distribution', desc: 'Mandate development, market outlets, brand representation and commercial network coordination under agreed terms.' },
  ],
  availabilityFormula: 'Assessment and availability on request — scope, terms and schedule confirmed after requirement qualification.',
  method: {
    eyebrow: 'OUR METHOD',
    title: 'A clear process, from requirement to coordination.',
    steps: [
      { num: '01', title: 'Understand', text: 'We collect your need, technical constraints, indicative budget and timeline.' },
      { num: '02', title: 'Qualify', text: 'We refine specifications and selection criteria.' },
      { num: '03', title: 'Source', text: 'We identify potentially suitable suppliers, providers or partners.' },
      { num: '04', title: 'Compare', text: 'We organize the review of available proposals and associated terms.' },
      { num: '05', title: 'Coordinate', text: 'Once mandate and terms are validated, we facilitate exchanges and follow-up.' },
    ],
    note: 'Availability, pricing, lead times, warranties and execution of each operation are confirmed in writing prior to commitment.',
  },
  sections: {
    pillarsEyebrow: 'SIX BUSINESS PILLARS',
    pillarsTitle: 'Our activities and areas of intervention.',
    pillarsLead: 'HORIZONXPERT operates at the intersection of trade, procurement and multisector services. Execution depends on scope, mobilized resources and required partners.',
    pillarsLink: 'Explore activities',
    projectsEyebrow: 'PROJECTS & ECOSYSTEMS',
    projectsTitle: 'Distinct initiatives, a shared development framework.',
    projectsLead: 'Alongside commercial services, HORIZONXPERT structures projects in digital platforms, procurement and value chains. Projects are labeled operational only when verified.',
    projectsLink: 'View project portfolio',
    requestDossier: 'Request dossier',
    ecosystemsEyebrow: 'ECOSYSTEMS',
    ecosystemsTitle: 'Independent platforms serving complementary needs.',
    ecosystemsLead: 'Each platform maintains its own identity, functional scope, operating rules and governance.',
    ecosystemsLink: 'Explore ecosystems',
    partnersEyebrow: 'PARTNERSHIPS',
    partnersTitle: 'We seek partners capable of turning projects into realities.',
    partnersLead: 'We welcome structured exchanges with suppliers, manufacturers, distributors, technical experts, advisory firms, institutions and financial partners.',
    partnersNote: 'This section presents collaboration categories sought; it is not a list of signed partners. No partner logo is published without authorization.',
    partnersBtn: 'Propose a partnership',
    investEyebrow: 'INVESTORS',
    investTitle: 'Review projects, understand needs, build tailored structures.',
    investLead: 'HORIZONXPERT prepares project dossiers and resource mobilization frameworks across project finance, equipment, industrial cooperation, equity or support programmes, subject to formal study and agreement.',
    investBtn: 'Open investor portal',
    finalTitle: 'Which need or opportunity would you like to explore?',
    finalText: 'Share your project, procurement requirement or partnership proposal. We will follow up to qualify your request and define next steps.',
    finalBtn: 'Contact HORIZONXPERT',
  },
  partnerCategories: [
    { title: 'Suppliers & manufacturers', text: 'Offer product lines, datasheets, commercial terms, warranties and representation options.' },
    { title: 'Distributors & trade operators', text: 'Develop distribution channels, local relays and clearly scoped commercialization agreements.' },
    { title: 'Technical partners', text: 'Bring qualified expertise in installation, maintenance, engineering, logistics or processing.' },
    { title: 'Advisory firms & experts', text: 'Contribute feasibility studies, diagnostics, business plans, market research and compliance.' },
    { title: 'Institutions & support agencies', text: 'Exchange on support programmes, capacity building, innovation and economic development.' },
    { title: 'Investors & financial partners', text: 'Review documented needs and project-adapted financing structures subject to required approvals.' },
  ],
  footerHeadquarters: 'Headquarters & legal details',
};

const ES: V4UiCopy = {
  swipeHint: 'Deslizar horizontalmente',
  prev: 'Anterior',
  next: 'Siguiente',
  pillarPrefix: 'POLO',
  stepPrefix: 'PASO',
  explorePillar: 'Explorar este polo',
  accountLink: 'Mi espacio / Cuenta',
  adminLink: 'Administración',
  servicesLink: 'Servicios y soluciones',
  accountFooterLink: 'Crear cuenta / Mi espacio',
  adminFooterLink: 'Espacio de Administración',
  nav: {
    company: 'La empresa',
    activities: 'Actividades',
    projects: 'Proyectos',
    ecosystems: 'Ecosistemas',
    partners: 'Socios',
    investors: 'Inversores',
    news: 'Noticias',
    contactCta: 'Contactar con HORIZONXPERT',
  },
  dock: {
    home: 'Inicio',
    activities: 'Actividades',
    projects: 'Proyectos',
    invest: 'Inversores',
    account: 'Cuenta',
  },
  utility: 'Empresa registrada en Togo en 2025 · RCCM y NIF disponibles · Sede en Lomé',
  heroEyebrow: 'EMPRESA TOGOLESA · COMERCIO Y SERVICIOS MULTISECTORIALES',
  heroTitle: 'Soluciones de aprovisionamiento y servicios para impulsar sus proyectos.',
  heroLead:
    'Con sede en Lomé, HORIZONXPERT acompaña las necesidades de empresas, organizaciones y promotores de proyectos en comercio, sourcing, equipamiento, servicios profesionales e iniciativas multisectoriales.',
  heroPrimaryCta: 'Presentar mi necesidad',
  heroSecondaryCta: 'Descubrir nuestras actividades',
  heroTrust: 'Empresa registrada en Togo en 2025 · RCCM y NIF disponibles · Sede en Lomé',
  heroSignature: 'Soluciones concretas. Alianzas duraderas.',
  tracksTitle: 'ACCESOS DIRECTOS',
  tracks: [
    {
      title: 'Presentar una necesidad comercial o técnica',
      sub: 'Sourcing, equipamiento, aprovisionamiento y análisis de pliegos',
      to: '/contact',
    },
    {
      title: 'Descubrir nuestros seis polos de actividad',
      sub: 'Comercio, equipamiento, agroindustria, consultoría, proyectos y distribución',
      to: '/divisions',
    },
    {
      title: 'Explorar proyectos y espacio inversores',
      sub: 'Cartera según madurez real y Data Room con acceso controlado',
      to: '/projects',
    },
  ],
  whatWeDo: {
    eyebrow: 'NUESTRO CAMPO DE INTERVENCIÓN',
    title: 'De las necesidades identificadas a soluciones coordinadas.',
    text: 'Ayudamos a nuestros clientes a definir sus necesidades, identificar proveedores y soluciones adecuadas, comparar propuestas y organizar los intercambios con los actores correspondientes en sourcing, representación comercial, coordinación de servicios o estructuración de proyectos.',
    promiseLabel: 'Nuestra promesa',
    promiseText:
      'Ayudar a empresas y organizaciones a identificar los recursos, proveedores, competencias y socios necesarios para sus operaciones, desarrollando iniciativas económicas adaptadas a los mercados africanos.',
  },
  sixPillars: [
    {
      code: '01',
      slug: 'global-trade',
      title: 'Comercio, sourcing y aprovisionamiento',
      desc: 'Búsqueda y calificación de proveedores, comparación de ofertas y preparación de operaciones de compra en mercados locales e internacionales.',
    },
    {
      code: '02',
      slug: 'equipment',
      title: 'Equipamiento, industria e infraestructuras',
      desc: 'Identificación de maquinaria, herramientas, materiales y soluciones técnicas adaptadas a empresas, talleres, obras y proyectos.',
    },
    {
      code: '03',
      slug: 'agriculture',
      title: 'Agroindustria y cadenas de valor',
      desc: 'Estructuración de oportunidades en producción agrícola, ganadería, transformación, envasado y comercialización de productos.',
    },
    {
      code: '04',
      slug: 'digital',
      title: 'Consultoría, ingeniería y soluciones digitales',
      desc: 'Análisis de necesidades, estudios, definición de alcance, acompañamiento profesional y preparación de soluciones digitales a medida.',
    },
    {
      code: '05',
      slug: 'services',
      title: 'Proyectos territoriales y desarrollo económico',
      desc: 'Apoyo a la estructuración de iniciativas locales, movilización de competencias y búsqueda de alianzas para proyectos de impacto económico.',
    },
    {
      code: '06',
      slug: 'logistics',
      title: 'Representación comercial y distribución',
      desc: 'Desarrollo de mandatos, canales comerciales, representación de marcas y coordinación de redes de distribución según acuerdos firmados.',
    },
  ],
  availabilityFormula: 'Estudio y disponibilidad bajo solicitud — alcance, condiciones y calendario confirmados tras calificar la necesidad.',
  method: {
    eyebrow: 'NUESTRO MÉTODO',
    title: 'Un proceso claro, de la necesidad a la coordinación.',
    steps: [
      { num: '01', title: 'Comprender', text: 'Recogemos su necesidad, restricciones técnicas, presupuesto orientativo y calendario.' },
      { num: '02', title: 'Calificar', text: 'Precisamos las especificaciones técnicas y los criterios de selección.' },
      { num: '03', title: 'Buscar', text: 'Identificamos proveedores, prestadores o socios potencialmente adecuados.' },
      { num: '04', title: 'Comparar', text: 'Organizamos el análisis de las propuestas disponibles y sus condiciones.' },
      { num: '05', title: 'Coordinar', text: 'Una vez validados el mandato y las condiciones, facilitamos los intercambios y el seguimiento.' },
    ],
    note: 'La disponibilidad, precios, plazos, garantías y ejecución de cada operación se confirman por escrito antes de cualquier compromiso.',
  },
  sections: {
    pillarsEyebrow: 'SEIS POLOS DE ACTIVIDAD',
    pillarsTitle: 'Nuestras actividades y áreas de intervención.',
    pillarsLead:
      'HORIZONXPERT opera en la intersección del comercio, el aprovisionamiento y los servicios multisectoriales. El nivel de ejecución depende del alcance, los recursos movilizados y los socios requeridos.',
    pillarsLink: 'Explorar actividades',
    projectsEyebrow: 'PROYECTOS Y ECOSISTEMAS',
    projectsTitle: 'Iniciativas distintas, un marco de desarrollo común.',
    projectsLead:
      'Además de sus actividades comerciales y de servicios, HORIZONXPERT estructura proyectos digitales, de aprovisionamiento y de cadenas de valor. Solo se presentan como operativos los proyectos verificados.',
    projectsLink: 'Ver cartera de proyectos',
    requestDossier: 'Solicitar expediente',
    ecosystemsEyebrow: 'ECOSISTEMAS',
    ecosystemsTitle: 'Plataformas independientes al servicio de necesidades complementarias.',
    ecosystemsLead:
      'Cada plataforma mantiene su propia identidad, alcance funcional, normas de uso y gobernanza.',
    ecosystemsLink: 'Descubrir ecosistemas',
    partnersEyebrow: 'ALIANZAS',
    partnersTitle: 'Buscamos socios capaces de convertir los proyectos en realidades.',
    partnersLead:
      'Deseamos intercambiar con proveedores, fabricantes, distribuidores, expertos técnicos, consultoras, instituciones de apoyo, inversores y socios financieros.',
    partnersNote: 'Esta sección presenta las categorías de colaboración buscadas; no constituye una lista de socios ya comprometidos. Ningún logotipo se publica sin autorización.',
    partnersBtn: 'Proponer una alianza',
    investEyebrow: 'INVERSORES',
    investTitle: 'Analizar proyectos, comprender necesidades y estructurar modalidades adaptadas.',
    investLead:
      'HORIZONXPERT prepara expedientes de proyectos e hipótesis de movilización de recursos en financiación de proyectos, equipamiento, cooperación industrial, capital o programas de apoyo, sujetos a estudio y acuerdo formal.',
    investBtn: 'Acceder al espacio inversores',
    finalTitle: '¿Qué necesidad u oportunidad desea estudiar?',
    finalText:
      'Compártanos su proyecto, necesidad de aprovisionamiento o propuesta de colaboración. Le responderemos para calificar la solicitud y definir los próximos pasos.',
    finalBtn: 'Contactar con HORIZONXPERT',
  },
  partnerCategories: [
    { title: 'Proveedores y fabricantes', text: 'Presentar catálogos, fichas técnicas, condiciones comerciales, garantías y opciones de representación.' },
    { title: 'Distribuidores y operadores comerciales', text: 'Desarrollar canales de distribución, presencia local y acuerdos comerciales claramente delimitados.' },
    { title: 'Socios técnicos', text: 'Aportar experiencia calificada en instalación, mantenimiento, ingeniería, logística o transformación.' },
    { title: 'Consultoras y expertos', text: 'Contribuir en estudios de viabilidad, diagnósticos, planes de negocio, estudios de mercado y cumplimiento.' },
    { title: 'Instituciones y organismos de apoyo', text: 'Intercambiar sobre programas de apoyo, fortalecimiento de capacidades, innovación y desarrollo económico.' },
    { title: 'Inversores y socios financieros', text: 'Estudiar necesidades documentadas y modalidades de financiación adaptadas a cada proyecto, sujetas a validación.' },
  ],
  footerHeadquarters: 'Sede y referencias legales',
};

const PT: V4UiCopy = {
  swipeHint: 'Deslizar horizontalmente',
  prev: 'Anterior',
  next: 'Seguinte',
  pillarPrefix: 'POLO',
  stepPrefix: 'ETAPA',
  explorePillar: 'Explorar este polo',
  accountLink: 'Meu espaço / Conta',
  adminLink: 'Administração',
  servicesLink: 'Serviços e soluções',
  accountFooterLink: 'Criar conta / Meu espaço',
  adminFooterLink: 'Espaço de Administração',
  nav: {
    company: 'A empresa',
    activities: 'Atividades',
    projects: 'Projetos',
    ecosystems: 'Ecossistemas',
    partners: 'Parceiros',
    investors: 'Investidores',
    news: 'Notícias',
    contactCta: 'Contactar a HORIZONXPERT',
  },
  dock: {
    home: 'Início',
    activities: 'Atividades',
    projects: 'Projetos',
    invest: 'Investidores',
    account: 'Conta',
  },
  utility: 'Empresa registada no Togo em 2025 · RCCM e NIF disponíveis · Sede em Lomé',
  heroEyebrow: 'EMPRESA TOGOLESA · COMÉRCIO E SERVIÇOS MULTISSETORIAIS',
  heroTitle: 'Soluções de aprovisionamento e serviços para impulsionar os seus projetos.',
  heroLead:
    'Com sede em Lomé, a HORIZONXPERT apoia empresas, organizações e promotores de projetos em comércio, sourcing, equipamentos, serviços profissionais e iniciativas multissetoriais.',
  heroPrimaryCta: 'Apresentar a minha necessidade',
  heroSecondaryCta: 'Descobrir as nossas atividades',
  heroTrust: 'Empresa registada no Togo em 2025 · RCCM e NIF disponíveis · Sede em Lomé',
  heroSignature: 'Soluções concretas. Parcerias duradouras.',
  tracksTitle: 'ACESSOS DIRETOS',
  tracks: [
    {
      title: 'Apresentar uma necessidade comercial ou técnica',
      sub: 'Sourcing, equipamentos, aprovisionamento e análise de especificações',
      to: '/contact',
    },
    {
      title: 'Descobrir os nossos seis polos de atividade',
      sub: 'Comércio, equipamentos, agroindústria, consultoria, projetos e distribuição',
      to: '/divisions',
    },
    {
      title: 'Explorar projetos e espaço investidores',
      sub: 'Portfólio por maturidade real e Data Room de acesso controlado',
      to: '/projects',
    },
  ],
  whatWeDo: {
    eyebrow: 'O NOSSO CAMPO DE INTERVENÇÃO',
    title: 'Das necessidades identificadas às soluções coordenadas.',
    text: 'Ajudamos os nossos clientes a definir necessidades, identificar fornecedores e soluções adequadas, comparar propostas e organizar interações com os intervenientes relevantes em sourcing, representação comercial, coordenação de serviços ou estruturação de projetos.',
    promiseLabel: 'A nossa promessa',
    promiseText:
      'Ajudar empresas e organizações a identificar os recursos, fornecedores, competências e parceiros necessários às suas operações, desenvolvendo iniciativas económicas adaptadas aos mercados africanos.',
  },
  sixPillars: [
    {
      code: '01',
      slug: 'global-trade',
      title: 'Comércio, sourcing e aprovisionamento',
      desc: 'Pesquisa e qualificação de fornecedores, comparação de propostas e preparação de compras nos mercados locais e internacionais.',
    },
    {
      code: '02',
      slug: 'equipment',
      title: 'Equipamentos, indústria e infraestruturas',
      desc: 'Identificação de máquinas, ferramentas, materiais e soluções técnicas para empresas, oficinas, obras e projetos.',
    },
    {
      code: '03',
      slug: 'agriculture',
      title: 'Agroindústria e cadeias de valor',
      desc: 'Estruturação de oportunidades na produção agrícola, pecuária, transformação, embalagem e comercialização.',
    },
    {
      code: '04',
      slug: 'digital',
      title: 'Consultoria, engenharia e soluções digitais',
      desc: 'Análise de necessidades, estudos, enquadramento de projetos, apoio profissional e preparação de soluções digitais.',
    },
    {
      code: '05',
      slug: 'services',
      title: 'Projetos territoriais e desenvolvimento económico',
      desc: 'Apoio à estruturação de iniciativas locais, mobilização de competências e parcerias para projetos de impacto económico.',
    },
    {
      code: '06',
      slug: 'logistics',
      title: 'Representação comercial e distribuição',
      desc: 'Desenvolvimento de mandatos, canais comerciais, representação de marcas e coordenação de redes de distribuição.',
    },
  ],
  availabilityFormula: 'Estudo e disponibilidade sob consulta — âmbito, condições e calendário confirmados após qualificação.',
  method: {
    eyebrow: 'O NOSSO MÉTODO',
    title: 'Um processo claro, da necessidade à coordenação.',
    steps: [
      { num: '01', title: 'Compreender', text: 'Recolhemos a sua necessidade, restrições técnicas, orçamento indicativo e calendário.' },
      { num: '02', title: 'Qualificar', text: 'Definimos as especificações e os critérios de seleção.' },
      { num: '03', title: 'Pesquisar', text: 'Identificamos fornecedores, prestadores ou parceiros adequados.' },
      { num: '04', title: 'Comparar', text: 'Organizamos a análise das propostas disponíveis e respetivas condições.' },
      { num: '05', title: 'Coordenar', text: 'Após validação do mandato e condições, facilitamos os contactos e o acompanhamento.' },
    ],
    note: 'A disponibilidade, preços, prazos, garantias e execução de cada operação são confirmados por escrito antes do compromisso.',
  },
  sections: {
    pillarsEyebrow: 'SEIS POLOS DE ATIVIDADE',
    pillarsTitle: 'As nossas atividades e áreas de intervenção.',
    pillarsLead:
      'A HORIZONXPERT atua na interseção entre comércio, aprovisionamento e serviços multissetoriais. A execução depende do âmbito, dos recursos mobilizados e dos parceiros necessários.',
    pillarsLink: 'Explorar atividades',
    projectsEyebrow: 'PROJETOS E ECOSSISTEMAS',
    projectsTitle: 'Iniciativas distintas, um quadro de desenvolvimento comum.',
    projectsLead:
      'Além das atividades comerciais e de serviços, a HORIZONXPERT estrutura projetos digitais, de aprovisionamento e cadeias de valor. Apenas projetos verificados são apresentados como operacionais.',
    projectsLink: 'Ver portfólio de projetos',
    requestDossier: 'Solicitar dossiê',
    ecosystemsEyebrow: 'ECOSSISTEMAS',
    ecosystemsTitle: 'Plataformas independentes ao serviço de necessidades complementares.',
    ecosystemsLead:
      'Cada plataforma mantém a sua própria identidade, âmbito funcional, regras de utilização e governação.',
    ecosystemsLink: 'Descobrir ecossistemas',
    partnersEyebrow: 'PARCERIAS',
    partnersTitle: 'Procuramos parceiros capazes de transformar projetos em realizações.',
    partnersLead:
      'Desejamos dialogar com fornecedores, fabricantes, distribuidores, especialistas técnicos, consultoras, instituições de apoio, investidores e parceiros financeiros.',
    partnersNote: 'Esta secção apresenta categorias de colaboração procuradas; não constitui uma lista de parceiros já contratados. Nenhum logótipo é publicado sem autorização.',
    partnersBtn: 'Propor uma parceria',
    investEyebrow: 'INVESTIDORES',
    investTitle: 'Analisar projetos, compreender necessidades e construir modalidades adaptadas.',
    investLead:
      'A HORIZONXPERT prepara dossiês de projetos e hipóteses de mobilização de recursos em financiamento de projetos, equipamentos, cooperação industrial, capital ou programas de apoio, sujeitos a estudo e acordo formal.',
    investBtn: 'Aceder ao espaço investidores',
    finalTitle: 'Que necessidade ou oportunidade deseja estudar?',
    finalText:
      'Partilhe o seu projeto, necessidade de aprovisionamento ou proposta de parceria. Entraremos em contacto para qualificar o pedido e definir os próximos passos.',
    finalBtn: 'Contactar a HORIZONXPERT',
  },
  partnerCategories: [
    { title: 'Fornecedores e fabricantes', text: 'Apresentar catálogos, fichas técnicas, condições comerciais, garantias e opções de representação.' },
    { title: 'Distribuidores e operadores comerciais', text: 'Desenvolver canais de distribuição, representação local e acordos comerciais bem definidos.' },
    { title: 'Parceiros técnicos', text: 'Aportar competências qualificadas em instalação, manutenção, engenharia, logística ou transformação.' },
    { title: 'Consultoras e especialistas', text: 'Contribuir para estudos de viabilidade, diagnósticos, planos de negócio, estudos de mercado e conformidade.' },
    { title: 'Instituições e organismos de apoio', text: 'Dialogar sobre programas de apoio, capacitação, inovação e desenvolvimento económico.' },
    { title: 'Investidores e parceiros financeiros', text: 'Analisar necessidades documentadas e modalidades de financiamento adaptadas a cada projeto, sujeitas a validação.' },
  ],
  footerHeadquarters: 'Sede e referências legais',
};

export function getV4Copy(locale: LocaleCode | string): V4UiCopy {
  return pick4(locale, { fr: FR, en: EN, es: ES, pt: PT });
}
