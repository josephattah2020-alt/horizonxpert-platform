import type { LocaleCode } from './hxTranslations';

export interface V4UiCopy {
  swipeHint: string;
  prev: string;
  next: string;
  pillarPrefix: string;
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
  ...EN,
  swipeHint: 'Deslizar horizontalmente',
  prev: 'Anterior',
  next: 'Siguiente',
  pillarPrefix: 'POLO',
  nav: {
    company: 'La empresa',
    activities: 'Actividades',
    projects: 'Proyectos',
    ecosystems: 'Ecosistemas',
    partners: 'Socios',
    investors: 'Inversores',
    news: 'Noticias',
    contactCta: 'Contactar',
  },
  dock: {
    home: 'Inicio',
    activities: 'Actividades',
    projects: 'Proyectos',
    invest: 'Inversores',
    account: 'Cuenta',
  },
  heroTitle: 'Soluciones de aprovisionamiento y servicios para impulsar sus proyectos.',
  heroPrimaryCta: 'Presentar mi necesidad',
  heroSecondaryCta: 'Descubrir nuestras actividades',
};

const PT: V4UiCopy = {
  ...EN,
  swipeHint: 'Deslizar horizontalmente',
  prev: 'Anterior',
  next: 'Seguinte',
  pillarPrefix: 'POLO',
  nav: {
    company: 'A empresa',
    activities: 'Atividades',
    projects: 'Projetos',
    ecosystems: 'Ecossistemas',
    partners: 'Parceiros',
    investors: 'Investidores',
    news: 'Notícias',
    contactCta: 'Contactar',
  },
  dock: {
    home: 'Início',
    activities: 'Atividades',
    projects: 'Projetos',
    invest: 'Investidores',
    account: 'Conta',
  },
  heroTitle: 'Soluções de aprovisionamento e serviços para impulsionar os seus projetos.',
};

export function getV4Copy(locale: LocaleCode | string): V4UiCopy {
  if (locale === 'fr') return FR;
  if (locale === 'es') return ES;
  if (locale === 'pt') return PT;
  return EN;
}
