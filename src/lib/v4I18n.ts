import type { LocaleCode } from './hxTranslations';

export interface V4UiCopy {
  swipeHint: string;
  prev: string;
  next: string;
  pillarPrefix: string;
  nav: {
    group: string;
    activities: string;
    projects: string;
    ecosystems: string;
    investors: string;
    partners: string;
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
  heroPills: [string, string, string];
  heroCtaInvest: string;
  heroCtaProjects: string;
  heroRegion: string;
  tracksTitle: string;
  tracks: Array<{ title: string; sub: string; to: string }>;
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
    investEyebrow: string;
    investTitle: string;
    investBtn: string;
    partnersEyebrow: string;
    partnersTitle: string;
    partnersLead: string;
    partnersNote: string;
    partnersBtn: string;
    visionEyebrow: string;
    visionTitle: string;
    visionLead: string;
    visionLink: string;
  };
  partnerCards: Array<{ title: string; text: string }>;
  footerCtaTitle: string;
  footerHeadquarters: string;
}

const FR: V4UiCopy = {
  swipeHint: 'Glisser horizontalement',
  prev: 'Précédent',
  next: 'Suivant',
  pillarPrefix: 'PÔLE',
  nav: {
    group: 'Le groupe',
    activities: 'Nos activités',
    projects: 'Nos projets',
    ecosystems: 'Nos écosystèmes',
    investors: 'Investisseurs',
    partners: 'Partenaires',
    news: 'Actualités',
    contactCta: 'Entrer en relation',
  },
  dock: {
    home: 'Accueil',
    activities: 'Activités',
    projects: 'Projets',
    invest: 'Investir',
    account: 'Espace',
  },
  utility: 'Lomé, Togo · Entreprise immatriculée (RCCM & NIF) · Rayonnement régional et international',
  heroEyebrow: 'HORIZONXPERT · COMMERCE, SERVICES & PROJETS MULTISECTORIELS',
  heroTitle: 'Relier les marchés. Structurer les opportunités. Accélérer la croissance.',
  heroLead:
    'Entreprise togolaise de commerce et de services multisectoriels, HORIZONXPERT développe des activités commerciales, des solutions d’approvisionnement et des projets entrepreneuriaux à vocation régionale et internationale.',
  heroPills: ['Commerce & distribution', 'Équipements & industrie', 'Agro-industrie'],
  heroCtaInvest: 'Accéder à l’espace investisseurs',
  heroCtaProjects: 'Explorer nos projets',
  heroRegion: 'Rayonnement régional et international',
  tracksTitle: 'TROIS PARCOURS PRIORITAIRES',
  tracks: [
    {
      title: 'Découvrir l’entreprise et ses activités',
      sub: '6 pôles stratégiques, offres et périmètres d’intervention',
      to: '/divisions',
    },
    {
      title: 'Explorer les opportunités de partenariat',
      sub: 'Fournisseurs, industriels, partenaires techniques et institutions',
      to: '/partners',
    },
    {
      title: 'Accéder à l’espace investisseurs',
      sub: '5 instruments de financement et Data Room sous contrôle',
      to: '/invest',
    },
  ],
  sections: {
    pillarsEyebrow: 'NOS SIX PÔLES STRATÉGIQUES',
    pillarsTitle: 'Une architecture multisectorielle cohérente et lisible.',
    pillarsLead:
      'Chaque pôle regroupe nos métiers, nos solutions d’approvisionnement et nos projets en préparation selon une gouvernance progressive.',
    pillarsLink: 'Voir nos offres et services',
    projectsEyebrow: 'PORTEFEUILLE PROJETS',
    projectsTitle: 'Des projets documentés, classés selon leur maturité réelle.',
    projectsLead:
      'Notre référentiel à 9 statuts permet aux investisseurs et partenaires de distinguer clairement les plateformes en déploiement des dossiers à l’étude.',
    projectsLink: 'Voir tout le portefeuille',
    requestDossier: 'Demander le dossier',
    ecosystemsEyebrow: 'NOS ÉCOSYSTÈMES NUMÉRIQUES',
    ecosystemsTitle: 'Des plateformes autonomes portées par une vision commune.',
    ecosystemsLead:
      'EQUIPMALL et NENYO disposent de leurs périmètres propres tout en s’inscrivant dans la stratégie de développement multisectoriel de HORIZONXPERT.',
    ecosystemsLink: 'Explorer nos écosystèmes',
    investEyebrow: 'INVESTISSEURS & FINANCEMENT',
    investTitle: 'Cinq instruments clairs pour participer à notre croissance.',
    investBtn: 'Ouvrir l’espace investisseurs',
    partnersEyebrow: 'PARTENARIATS À MOBILISER',
    partnersTitle: 'Collaborer avec des acteurs techniques, industriels et institutionnels.',
    partnersLead:
      'HORIZONXPERT engage des échanges structurés avec des partenaires capables d’apporter capacité d’approvisionnement, ingénierie, distribution ou cofinancement.',
    partnersNote: 'Cette rubrique présente les catégories de partenariats recherchées et non une liste d’accords déjà signés.',
    partnersBtn: 'Explorer l’espace partenaires',
    visionEyebrow: 'GOUVERNANCE & VISION',
    visionTitle: 'Bâtir une entreprise africaine crédible, structurée et orientée résultats.',
    visionLead:
      'Immatriculée à Lomé en 2025, HORIZONXPERT s’appuie sur une approche progressive, la transparence sur le niveau de maturité de chaque initiative et la mobilisation de partenaires solides.',
    visionLink: 'Découvrir le groupe HORIZONXPERT',
  },
  partnerCards: [
    {
      title: 'Investisseurs & financeurs',
      text: 'Étudier les dossiers documentés, les besoins par projet et les modalités d’intervention.',
    },
    {
      title: 'Partenaires techniques',
      text: 'Contribuer aux études de faisabilité, à l’ingénierie et à l’assistance spécialisée.',
    },
    {
      title: 'Fournisseurs & industriels',
      text: 'Structurer des lignes d’approvisionnement, d’équipements, d’installation et de maintenance.',
    },
    {
      title: 'Institutions & coopération',
      text: 'Identifier les programmes d’appui économique, vert et territorial en Afrique de l’Ouest.',
    },
  ],
  footerCtaTitle: 'Échangeons sur un projet, un approvisionnement ou un partenariat.',
  footerHeadquarters: 'Siège & coordonnées officielles',
};

const EN: V4UiCopy = {
  swipeHint: 'Swipe horizontally',
  prev: 'Previous',
  next: 'Next',
  pillarPrefix: 'PILLAR',
  nav: {
    group: 'The Group',
    activities: 'Activities',
    projects: 'Projects',
    ecosystems: 'Ecosystems',
    investors: 'Investors',
    partners: 'Partners',
    news: 'News',
    contactCta: 'Get in touch',
  },
  dock: {
    home: 'Home',
    activities: 'Activities',
    projects: 'Projects',
    invest: 'Invest',
    account: 'Account',
  },
  utility: 'Lomé, Togo · Registered company (RCCM & NIF) · Regional & international reach',
  heroEyebrow: 'HORIZONXPERT · MULTISECTOR COMMERCE, SERVICES & PROJECTS',
  heroTitle: 'Connecting markets. Structuring opportunities. Accelerating growth.',
  heroLead:
    'A Togolese multisector commerce and services company, HORIZONXPERT develops trading operations, procurement solutions and entrepreneurial ventures with regional and international reach.',
  heroPills: ['Trade & distribution', 'Equipment & industry', 'Agro-industry'],
  heroCtaInvest: 'Open investor portal',
  heroCtaProjects: 'Explore our projects',
  heroRegion: 'Regional and international reach',
  tracksTitle: 'THREE PRIORITY TRACKS',
  tracks: [
    {
      title: 'Discover the company and its activities',
      sub: '6 strategic pillars, services and operating scope',
      to: '/divisions',
    },
    {
      title: 'Explore partnership opportunities',
      sub: 'Suppliers, industry, technical partners and institutions',
      to: '/partners',
    },
    {
      title: 'Access the investor portal',
      sub: '5 financing instruments and controlled Data Room',
      to: '/invest',
    },
  ],
  sections: {
    pillarsEyebrow: 'OUR SIX STRATEGIC PILLARS',
    pillarsTitle: 'A coherent, structured multisector architecture.',
    pillarsLead: 'Each pillar organizes our commercial capabilities, procurement solutions and projects under phased governance.',
    pillarsLink: 'View services and offerings',
    projectsEyebrow: 'PROJECT PORTFOLIO',
    projectsTitle: 'Documented projects, classified by real maturity stage.',
    projectsLead: 'Our 9-stage framework enables investors and partners to clearly distinguish active rollouts from projects under study.',
    projectsLink: 'View full portfolio',
    requestDossier: 'Request dossier',
    ecosystemsEyebrow: 'OUR DIGITAL ECOSYSTEMS',
    ecosystemsTitle: 'Autonomous platforms guided by a shared vision.',
    ecosystemsLead: 'EQUIPMALL and NENYO maintain autonomous scopes within HORIZONXPERT’s broader multisector development strategy.',
    ecosystemsLink: 'Explore ecosystems',
    investEyebrow: 'INVESTORS & FINANCING',
    investTitle: 'Five clear instruments to participate in our growth.',
    investBtn: 'Open investor portal',
    partnersEyebrow: 'PARTNERSHIPS TO MOBILIZE',
    partnersTitle: 'Collaborating with technical, industrial and institutional actors.',
    partnersLead: 'HORIZONXPERT engages structured discussions with partners bringing procurement capacity, engineering, distribution or co-financing.',
    partnersNote: 'This section presents partnership categories sought, not a list of signed agreements.',
    partnersBtn: 'Explore partner space',
    visionEyebrow: 'GOVERNANCE & VISION',
    visionTitle: 'Building a credible, structured, results-driven African enterprise.',
    visionLead: 'Registered in Lomé in 2025, HORIZONXPERT relies on phased execution, full transparency on project maturity and disciplined partnerships.',
    visionLink: 'Discover the HORIZONXPERT group',
  },
  partnerCards: [
    { title: 'Investors & funders', text: 'Review documented dossiers, project needs and financing structures.' },
    { title: 'Technical partners', text: 'Contribute feasibility studies, engineering and specialist assistance.' },
    { title: 'Suppliers & industry', text: 'Structure supply lines, equipment delivery, installation and maintenance.' },
    { title: 'Institutions & cooperation', text: 'Identify economic, green and territorial support programmes in West Africa.' },
  ],
  footerCtaTitle: 'Let us discuss a project, procurement need or partnership.',
  footerHeadquarters: 'Headquarters & official details',
};

const ES: V4UiCopy = {
  swipeHint: 'Deslizar horizontalmente',
  prev: 'Anterior',
  next: 'Siguiente',
  pillarPrefix: 'POLO',
  nav: {
    group: 'El grupo',
    activities: 'Actividades',
    projects: 'Proyectos',
    ecosystems: 'Ecosistemas',
    investors: 'Inversores',
    partners: 'Socios',
    news: 'Noticias',
    contactCta: 'Contactar',
  },
  dock: {
    home: 'Inicio',
    activities: 'Actividades',
    projects: 'Proyectos',
    invest: 'Invertir',
    account: 'Cuenta',
  },
  utility: 'Lomé, Togo · Empresa registrada (RCCM y NIF) · Alcance regional e internacional',
  heroEyebrow: 'HORIZONXPERT · COMERCIO, SERVICIOS Y PROYECTOS MULTISECTORIALES',
  heroTitle: 'Conectar mercados. Estructurar oportunidades. Acelerar el crecimiento.',
  heroLead:
    'Empresa togolesa de comercio y servicios multisectoriales, HORIZONXPERT desarrolla actividades comerciales, soluciones de aprovisionamiento y proyectos empresariales con alcance regional e internacional.',
  heroPills: ['Comercio y distribución', 'Equipos e industria', 'Agroindustria'],
  heroCtaInvest: 'Acceder al espacio de inversores',
  heroCtaProjects: 'Explorar nuestros proyectos',
  heroRegion: 'Alcance regional e internacional',
  tracksTitle: 'TRES RUTAS PRIORITARIAS',
  tracks: [
    {
      title: 'Descubrir la empresa y sus actividades',
      sub: '6 polos estratégicos, ofertas y alcance operativo',
      to: '/divisions',
    },
    {
      title: 'Explorar oportunidades de asociación',
      sub: 'Proveedores, socios industriales, técnicos e instituciones',
      to: '/partners',
    },
    {
      title: 'Acceder al espacio de inversores',
      sub: '5 instrumentos de financiación y Data Room controlada',
      to: '/invest',
    },
  ],
  sections: {
    pillarsEyebrow: 'NUESTROS SEIS POLOS ESTRATÉGICOS',
    pillarsTitle: 'Una arquitectura multisectorial coherente y clara.',
    pillarsLead: 'Cada polo agrupa nuestras actividades comerciales, soluciones de aprovisionamiento y proyectos en preparación.',
    pillarsLink: 'Ver ofertas y servicios',
    projectsEyebrow: 'CARTERA DE PROYECTOS',
    projectsTitle: 'Proyectos documentados, clasificados por madurez real.',
    projectsLead: 'Nuestro marco de 9 estados permite distinguir con claridad las plataformas en despliegue de los expedientes en estudio.',
    projectsLink: 'Ver toda la cartera',
    requestDossier: 'Solicitar expediente',
    ecosystemsEyebrow: 'NUESTROS ECOSISTEMAS DIGITALES',
    ecosystemsTitle: 'Plataformas autónomas guiadas por una visión común.',
    ecosystemsLead: 'EQUIPMALL y NENYO mantienen su alcance propio dentro de la estrategia multisectorial de HORIZONXPERT.',
    ecosystemsLink: 'Explorar ecosistemas',
    investEyebrow: 'INVERSORES Y FINANCIACIÓN',
    investTitle: 'Cinco instrumentos claros para participar en nuestro crecimiento.',
    investBtn: 'Abrir espacio de inversores',
    partnersEyebrow: 'ALIANZAS POR MOVILIZAR',
    partnersTitle: 'Colaborar con actores técnicos, industriales e institucionales.',
    partnersLead: 'HORIZONXPERT busca intercambios estructurados con socios que aporten suministro, ingeniería, distribución o cofinanciación.',
    partnersNote: 'Esta sección presenta categorías de alianzas buscadas, no acuerdos ya firmados.',
    partnersBtn: 'Explorar espacio de socios',
    visionEyebrow: 'GOBERNANZA Y VISIÓN',
    visionTitle: 'Construir una empresa africana creíble, estructurada y orientada a resultados.',
    visionLead: 'Registrada en Lomé en 2025, HORIZONXPERT se apoya en un despliegue progresivo y total transparencia.',
    visionLink: 'Descubrir el grupo HORIZONXPERT',
  },
  partnerCards: [
    { title: 'Inversores y financiadores', text: 'Evaluar expedientes documentados, necesidades y esquemas de financiación.' },
    { title: 'Socios técnicos', text: 'Aportar estudios de viabilidad, ingeniería y asistencia especializada.' },
    { title: 'Proveedores e industria', text: 'Estructurar suministro de equipos, instalación y mantenimiento.' },
    { title: 'Instituciones y cooperación', text: 'Identificar programas de apoyo económico, verde y territorial.' },
  ],
  footerCtaTitle: 'Hablemos sobre un proyecto, suministro o alianza estratégica.',
  footerHeadquarters: 'Sede y datos oficiales',
};

const PT: V4UiCopy = {
  ...EN,
  swipeHint: 'Deslizar horizontalmente',
  prev: 'Anterior',
  next: 'Seguinte',
  pillarPrefix: 'POLO',
  nav: {
    group: 'O grupo',
    activities: 'Atividades',
    projects: 'Projetos',
    ecosystems: 'Ecossistemas',
    investors: 'Investidores',
    partners: 'Parceiros',
    news: 'Notícias',
    contactCta: 'Contactar',
  },
  dock: {
    home: 'Início',
    activities: 'Atividades',
    projects: 'Projetos',
    invest: 'Investir',
    account: 'Conta',
  },
  heroTitle: 'Ligar mercados. Estruturar oportunidades. Acelerar o crescimento.',
};

export function getV4Copy(locale: LocaleCode | string): V4UiCopy {
  if (locale === 'fr') return FR;
  if (locale === 'es') return ES;
  if (locale === 'pt') return PT;
  return EN;
}
