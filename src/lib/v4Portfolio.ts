import { supabase } from './supabase';
import { resolveCoreLang, type CoreLang } from './v4I18n';

export type V4ProjectStatus =
  | 'concept'
  | 'study'
  | 'structuring'
  | 'partner_search'
  | 'funding_search'
  | 'ready'
  | 'execution'
  | 'operational'
  | 'suspended';

export interface ProjectStatusMeta {
  code: V4ProjectStatus;
  labelFr: string;
  labelEn: string;
  labelEs: string;
  labelPt: string;
  order: number;
}

export const V4_PROJECT_STATUSES: ProjectStatusMeta[] = [
  { code: 'concept', labelFr: 'Concept / idée', labelEn: 'Concept / Idea', labelEs: 'Concepto / idea', labelPt: 'Conceito / ideia', order: 1 },
  { code: 'study', labelFr: 'En étude', labelEn: 'Under study', labelEs: 'En estudio', labelPt: 'Em estudo', order: 2 },
  { code: 'structuring', labelFr: 'En structuration', labelEn: 'Structuring', labelEs: 'En estructuración', labelPt: 'Em estruturação', order: 3 },
  { code: 'partner_search', labelFr: 'Recherche de partenaires', labelEn: 'Seeking partners', labelEs: 'Búsqueda de socios', labelPt: 'Procura de parceiros', order: 4 },
  { code: 'funding_search', labelFr: 'Recherche de financement', labelEn: 'Seeking funding', labelEs: 'Búsqueda de financiación', labelPt: 'Procura de financiamento', order: 5 },
  { code: 'ready', labelFr: 'Prêt au lancement', labelEn: 'Ready to launch', labelEs: 'Listo para lanzamiento', labelPt: 'Pronto para lançamento', order: 6 },
  { code: 'execution', labelFr: 'En exécution', labelEn: 'In execution', labelEs: 'En ejecución', labelPt: 'Em execução', order: 7 },
  { code: 'operational', labelFr: 'Opérationnel', labelEn: 'Operational', labelEs: 'Operativo', labelPt: 'Operacional', order: 8 },
  { code: 'suspended', labelFr: 'Suspendu / clôturé', labelEn: 'Suspended / Closed', labelEs: 'Suspendido / cerrado', labelPt: 'Suspenso / encerrado', order: 9 },
];

export function getStatusLabel(code: V4ProjectStatus, localeOrFr: string | boolean): string {
  const found = V4_PROJECT_STATUSES.find((s) => s.code === code);
  const lang: CoreLang =
    typeof localeOrFr === 'boolean' ? (localeOrFr ? 'fr' : 'en') : resolveCoreLang(localeOrFr);
  if (!found) {
    return lang === 'fr' ? 'En structuration' : lang === 'es' ? 'En estructuración' : lang === 'pt' ? 'Em estruturação' : 'Structuring';
  }
  if (lang === 'fr') return found.labelFr;
  if (lang === 'es') return found.labelEs;
  if (lang === 'pt') return found.labelPt;
  return found.labelEn;
}

export type V4FinancingInstrument =
  | 'equity'
  | 'project_finance'
  | 'equipment_finance'
  | 'industrial_partnership'
  | 'grant_program';

export interface InvestorInstrumentItem {
  code: V4FinancingInstrument;
  titleFr: string;
  titleEn: string;
  titleEs: string;
  titlePt: string;
  summaryFr: string;
  summaryEn: string;
  summaryEs: string;
  summaryPt: string;
  horizonFr: string;
  horizonEn: string;
  horizonEs: string;
  horizonPt: string;
}

export const V4_INVESTOR_INSTRUMENTS: InvestorInstrumentItem[] = [
  {
    code: 'equity',
    titleFr: 'Investissement en capital',
    titleEn: 'Equity Investment',
    titleEs: 'Inversión de capital',
    titlePt: 'Investimento de capital',
    summaryFr: 'Prise de participation structurée dans HORIZONXPERT ou dans un véhicule projet dédié, adossée à une gouvernance documentée.',
    summaryEn: 'Structured equity participation in HORIZONXPERT or a dedicated project vehicle with documented governance.',
    summaryEs: 'Participación estructurada en el capital de HORIZONXPERT o en un vehículo de proyecto dedicado con gobernanza documentada.',
    summaryPt: 'Participação estruturada no capital da HORIZONXPERT ou num veículo de projeto dedicado com governação documentada.',
    horizonFr: 'Moyen / long terme · NDA requis',
    horizonEn: 'Medium / long term · NDA required',
    horizonEs: 'Mediano / largo plazo · NDA requerido',
    horizonPt: 'Médio / longo prazo · NDA exigido',
  },
  {
    code: 'project_finance',
    titleFr: 'Financement de projet',
    titleEn: 'Project Finance',
    titleEs: 'Financiación de proyectos',
    titlePt: 'Financiamento de projetos',
    summaryFr: 'Financement dédié à un projet identifié du portefeuille (commerce, agro-industrie, plateforme numérique) sur jalons vérifiables.',
    summaryEn: 'Dedicated financing for a specific portfolio project (trade, agro-industry, digital platform) tied to verifiable milestones.',
    summaryEs: 'Financiación dedicada a un proyecto concreto de la cartera (comercio, agroindustria, plataforma digital) sobre hitos verificables.',
    summaryPt: 'Financiamento dedicado a um projeto identificado do portfólio (comércio, agroindústria, plataforma digital) por marcos verificáveis.',
    horizonFr: 'Par jalons · Dossier technique',
    horizonEn: 'Milestone-based · Technical dossier',
    horizonEs: 'Por hitos · Expediente técnico',
    horizonPt: 'Por marcos · Dossiê técnico',
  },
  {
    code: 'equipment_finance',
    titleFr: 'Financement d’équipements',
    titleEn: 'Equipment Financing',
    titleEs: 'Financiación de equipamiento',
    titlePt: 'Financiamento de equipamentos',
    summaryFr: 'Crédit-bail, financement fournisseur ou co-acquisition de machines, équipements solaires, industriels ou logistiques.',
    summaryEn: 'Leasing, vendor credit or co-acquisition of machinery, solar, industrial or logistics equipment.',
    summaryEs: 'Arrendamiento financiero, crédito proveedor o coadquisición de maquinaria, equipos solares, industriales o logísticos.',
    summaryPt: 'Leasing, crédito fornecedor ou coaquisição de máquinas, equipamentos solares, industriais ou logísticos.',
    horizonFr: 'Actifs tangibles · Proforma',
    horizonEn: 'Tangible assets · Proforma',
    horizonEs: 'Activos tangibles · Proforma',
    horizonPt: 'Ativos tangíveis · Proforma',
  },
  {
    code: 'industrial_partnership',
    titleFr: 'Partenariat industriel',
    titleEn: 'Industrial Partnership',
    titleEs: 'Alianza industrial',
    titlePt: 'Parceria industrial',
    summaryFr: 'Apport en capacité technique, lignes d’approvisionnement, représentation commerciale ou co-déploiement régional CEDEAO.',
    summaryEn: 'Technical capacity, supply lines, commercial representation or regional ECOWAS co-deployment.',
    summaryEs: 'Aporte en capacidad técnica, líneas de suministro, representación comercial o despliegue regional conjunto en la CEDEAO.',
    summaryPt: 'Capacidade técnica, linhas de fornecimento, representação comercial ou co-implementação regional na CEDEAO.',
    horizonFr: 'Co-exploitation · Accord cadre',
    horizonEn: 'Co-operation · Framework agreement',
    horizonEs: 'Co-operación · Acuerdo marco',
    horizonPt: 'Cooperação · Acordo-quadro',
  },
  {
    code: 'grant_program',
    titleFr: 'Subvention / programme',
    titleEn: 'Grant / Programme',
    titleEs: 'Subvención / programa',
    titlePt: 'Subvenção / programa',
    summaryFr: 'Programmes d’appui institutionnels, coopération économique, transition verte, digitalisation et développement territorial.',
    summaryEn: 'Institutional support programmes, economic cooperation, green transition, digitalization and territorial development.',
    summaryEs: 'Programas de apoyo institucional, cooperación económica, transición verde, digitalización y desarrollo territorial.',
    summaryPt: 'Programas de apoio institucional, cooperação económica, transição verde, digitalização e desenvolvimento territorial.',
    horizonFr: 'Bailleurs & agences publiques',
    horizonEn: 'Donors & public agencies',
    horizonEs: 'Donantes y agencias públicas',
    horizonPt: 'Doadores e agências públicas',
  },
];

export function localizeInstrument(item: InvestorInstrumentItem, locale: string) {
  const lang = resolveCoreLang(locale);
  return {
    title: lang === 'fr' ? item.titleFr : lang === 'es' ? item.titleEs : lang === 'pt' ? item.titlePt : item.titleEn,
    summary: lang === 'fr' ? item.summaryFr : lang === 'es' ? item.summaryEs : lang === 'pt' ? item.summaryPt : item.summaryEn,
    horizon: lang === 'fr' ? item.horizonFr : lang === 'es' ? item.horizonEs : lang === 'pt' ? item.horizonPt : item.horizonEn,
  };
}

export interface V4ProjectItem {
  slug: string;
  titleFr: string;
  titleEn: string;
  titleEs?: string;
  titlePt?: string;
  pillarFr: string;
  pillarEn: string;
  pillarEs?: string;
  pillarPt?: string;
  pillarSlug: string;
  status: V4ProjectStatus;
  geography: string;
  summaryFr: string;
  summaryEn: string;
  summaryEs?: string;
  summaryPt?: string;
  needFr: string;
  needEn: string;
  needEs?: string;
  needPt?: string;
  externalUrl?: string;
}

export const V4_BASELINE_PROJECTS: V4ProjectItem[] = [
  {
    slug: 'equipmall-marketplace',
    titleFr: 'EQUIPMALL — Plateforme B2B/B2C d’équipements & sourcing',
    titleEn: 'EQUIPMALL — B2B/B2C Equipment & Sourcing Platform',
    titleEs: 'EQUIPMALL — Plataforma B2B/B2C de equipamiento y sourcing',
    titlePt: 'EQUIPMALL — Plataforma B2B/B2C de equipamentos e sourcing',
    pillarFr: 'Commerce & marchés',
    pillarEn: 'Trade & markets',
    pillarEs: 'Comercio y mercados',
    pillarPt: 'Comércio e mercados',
    pillarSlug: 'global-trade',
    status: 'execution',
    geography: 'Togo · Afrique de l’Ouest',
    summaryFr: 'Marketplace numérique dédiée aux équipements professionnels, matériaux, solaire et sourcing international. Plateforme autonome en déploiement progressif.',
    summaryEn: 'Digital marketplace dedicated to professional equipment, materials, solar and international sourcing. Autonomous platform in phased rollout.',
    summaryEs: 'Marketplace digital dedicado a equipos profesionales, materiales, energía solar y sourcing internacional. Plataforma autónoma en despliegue progresivo.',
    summaryPt: 'Marketplace digital dedicado a equipamentos profissionais, materiais, energia solar e sourcing internacional. Plataforma autónoma em implementação progressiva.',
    needFr: 'Partenaires fournisseurs, logistique et financement de croissance',
    needEn: 'Supplier partners, logistics and growth financing',
    needEs: 'Proveedores socios, logística y financiación de crecimiento',
    needPt: 'Fornecedores parceiros, logística e financiamento de crescimento',
    externalUrl: 'https://equipmall-superapp.phattah6.workers.dev/',
  },
  {
    slug: 'nenyo-ecosysteme-territorial',
    titleFr: 'NENYO — Écosystème numérique territorial autonome',
    titleEn: 'NENYO — Autonomous Territorial Digital Ecosystem',
    titleEs: 'NENYO — Ecosistema digital territorial autónomo',
    titlePt: 'NENYO — Ecossistema digital territorial autónomo',
    pillarFr: 'Ingénierie & solutions numériques',
    pillarEn: 'Engineering & digital solutions',
    pillarEs: 'Ingeniería y soluciones digitales',
    pillarPt: 'Engenharia e soluções digitais',
    pillarSlug: 'digital',
    status: 'structuring',
    geography: 'Togo · Déploiement territorial',
    summaryFr: 'Plateforme indépendante de services numériques et de visibilité territoriale. Architecture technique en cours de déploiement avec gouvernance dédiée.',
    summaryEn: 'Independent platform for digital services and territorial visibility. Technical architecture in rollout with dedicated governance.',
    summaryEs: 'Plataforma independiente de servicios digitales y visibilidad territorial. Arquitectura técnica en despliegue con gobernanza dedicada.',
    summaryPt: 'Plataforma independente de serviços digitais e visibilidade territorial. Arquitetura técnica em desenvolvimento com governação dedicada.',
    needFr: 'Partenaires techniques, institutionnels et programmes d’appui',
    needEn: 'Technical and institutional partners and support programmes',
    needEs: 'Socios técnicos, institucionales y programas de apoyo',
    needPt: 'Parceiros técnicos, institucionais e programas de apoio',
    externalUrl: 'https://nenyo-sovereign-os.phattah6.workers.dev/',
  },
  {
    slug: 'sourcing-equipements-industriels',
    titleFr: 'Centrale de sourcing équipements & approvisionnement B2B',
    titleEn: 'B2B Equipment Sourcing & Procurement Hub',
    titleEs: 'Central de sourcing de equipos y aprovisionamiento B2B',
    titlePt: 'Central de sourcing de equipamentos e aprovisionamento B2B',
    pillarFr: 'Industrie & infrastructures',
    pillarEn: 'Industry & infrastructure',
    pillarEs: 'Industria e infraestructuras',
    pillarPt: 'Indústria e infraestruturas',
    pillarSlug: 'equipment',
    status: 'partner_search',
    geography: 'Lomé, Togo · Corridor CEDEAO',
    summaryFr: 'Structuration de chaînes d’approvisionnement sur cahier des charges pour PME, chantiers BTP, ateliers techniques et équipements énergétiques.',
    summaryEn: 'Structuring specification-based supply chains for SMEs, construction sites, technical workshops and energy equipment.',
    summaryEs: 'Estructuración de cadenas de suministro bajo pliego técnico para pymes, obras de construcción, talleres y equipos energéticos.',
    summaryPt: 'Estruturação de cadeias de abastecimento sob caderno de encargos para PMEs, obras, oficinas técnicas e equipamentos energéticos.',
    needFr: 'Fournisseurs industriels, transitaires et lignes de crédit fournisseurs',
    needEn: 'Industrial suppliers, freight forwarders and vendor credit lines',
    needEs: 'Proveedores industriales, transitarios y líneas de crédito proveedor',
    needPt: 'Fornecedores industriais, transitários e linhas de crédito fornecedor',
  },
  {
    slug: 'agro-industrie-plateaux',
    titleFr: 'Complexe Agro-Industriel Intégré des Plateaux',
    titleEn: 'Plateaux Integrated Agro-Industrial Complex',
    titleEs: 'Complejo Agroindustrial Integrado de los Plateaux',
    titlePt: 'Complexo Agroindustrial Integrado dos Plateaux',
    pillarFr: 'Agriculture & économie verte',
    pillarEn: 'Agriculture & green economy',
    pillarEs: 'Agricultura y economía verde',
    pillarPt: 'Agricultura e economia verde',
    pillarSlug: 'agriculture',
    status: 'funding_search',
    geography: 'Danyi Wetrope · Préfecture de Danyi, Togo',
    summaryFr: 'Production (32,5 ha projetés), transformation sur site (séchage solaire, broyage inox, distillation 100 L) et export de 6 familles de plantes médicinales, aromatiques et nutritionnelles.',
    summaryEn: 'Farming (32.5 ha projected), on-site processing (solar drying, stainless milling, 100 L distillation) and export of 6 medicinal, aromatic and nutritional botanical lines.',
    summaryEs: 'Producción (32,5 ha proyectadas), transformación in situ y exportación de 6 familias de plantas medicinales, aromáticas y nutricionales.',
    summaryPt: 'Produção (32,5 ha projetados), transformação no local e exportação de 6 famílias de plantas medicinais, aromáticas e nutricionais.',
    needFr: '250 M FCFA de financement projet (Structures E/F), baux 30 ha, co-investisseurs & LOI export',
    needEn: '250M XOF project finance (Structures E/F), 30 ha leases, co-investors & export LOIs',
    needEs: '250 M FCFA de financiación de proyecto, arrendamientos 30 ha, coinversores y LOI',
    needPt: '250 M FCFA de financiamento de projeto, arrendamentos 30 ha, coinvestidores e LOI',
  },
  {
    slug: 'goshen-ephraim',
    titleFr: 'GOSHEN-EPHRAIM Agro-Industries (Souveraineté alimentaire)',
    titleEn: 'GOSHEN-EPHRAIM Agro-Industries (Food Sovereignty)',
    titleEs: 'GOSHEN-EPHRAIM Agro-Industries (Soberanía alimentaria)',
    titlePt: 'GOSHEN-EPHRAIM Agro-Industries (Soberania alimentar)',
    pillarFr: 'Agriculture & économie verte',
    pillarEn: 'Agriculture & green economy',
    pillarEs: 'Agricultura y economía verde',
    pillarPt: 'Agricultura e economia verde',
    pillarSlug: 'agriculture',
    status: 'funding_search',
    geography: 'Plateau de Danyi · Région des Plateaux, Togo',
    summaryFr: 'Programme agro-industriel phasé (A → B → B+ → C) : manioc mécanisé, maraîchage hors-saison sous serre, transformation amidon/gari, solaire hybride et aquaculture RAS (3 000 t tilapia/an) adossée au quota légal de 10 % local.',
    summaryEn: 'Phased agro-industrial program (A → B → B+ → C): mechanized cassava, off-season greenhouses, starch/gari processing, hybrid solar and 3,000 t/yr RAS tilapia backed by Togo’s 10% local quota.',
    summaryEs: 'Programa agroindustrial por fases: yuca mecanizada, invernaderos, almidón/gari, energía solar híbrida y acuicultura RAS de tilapia (3 000 t/año).',
    summaryPt: 'Programa agroindustrial faseado: mandioca mecanizada, estufas, amido/gari, solar híbrido e aquicultura RAS de tilápia (3 000 t/ano).',
    needFr: 'Co-investisseurs SAS (30–45 %), crédit-bail matériel, garantie MIFA & partenaires fonciers (dividende 5 %)',
    needEn: 'SAS equity co-investors (30–45%), equipment leasing, MIFA guarantee & land partners (5% dividend)',
    needEs: 'Coinversores SAS (30–45 %), leasing agrícola, garantía MIFA y socios de tierras (5 %)',
    needPt: 'Coinvestidores SAS (30–45 %), leasing agrícola, garantia MIFA e parceiros fundiários (5 %)',
  },
  {
    slug: 'distribution-representation-commerciale',
    titleFr: 'Représentation commerciale & distribution multisectorielle',
    titleEn: 'Commercial Representation & Multisector Distribution',
    titleEs: 'Representación comercial y distribución multisectorial',
    titlePt: 'Representação comercial e distribuição multissetorial',
    pillarFr: 'Logistique & distribution',
    pillarEn: 'Logistics & distribution',
    pillarEs: 'Logística y distribución',
    pillarPt: 'Logística e distribuição',
    pillarSlug: 'logistics',
    status: 'partner_search',
    geography: 'Togo · UEMOA / CEDEAO',
    summaryFr: 'Développement de mandats de représentation commerciale pour fabricants internationaux souhaitant structurer leur présence en Afrique de l’Ouest.',
    summaryEn: 'Developing commercial representation mandates for international manufacturers seeking structured West African market entry.',
    summaryEs: 'Desarrollo de mandatos de representación comercial para fabricantes internacionales que buscan estructurar su presencia en África Occidental.',
    summaryPt: 'Desenvolvimento de mandatos de representação comercial para fabricantes internacionais que procuram presença estruturada na África Ocidental.',
    needFr: 'Fabricants partenaires et accords de distribution exclusive ou sélective',
    needEn: 'Partner manufacturers and exclusive or selective distribution agreements',
    needEs: 'Fabricantes socios y acuerdos de distribución exclusiva o selectiva',
    needPt: 'Fabricantes parceiros e acordos de distribuição exclusiva ou seletiva',
  },
  {
    slug: 'structuration-projets-conseil',
    titleFr: 'Ingénierie de projets & mobilisation de partenariats',
    titleEn: 'Project Structuring & Partnership Mobilization',
    titleEs: 'Ingeniería de proyectos y movilización de alianzas',
    titlePt: 'Engenharia de projetos e mobilização de parcerias',
    pillarFr: 'Services professionnels & projets',
    pillarEn: 'Professional services & projects',
    pillarEs: 'Servicios profesionales y proyectos',
    pillarPt: 'Serviços profissionais e projetos',
    pillarSlug: 'services',
    status: 'funding_search',
    geography: 'Lomé, Togo · International',
    summaryFr: 'Montage de dossiers économiques, bancabilité de projets entrepreneuriaux et mise en relation avec des partenaires techniques et financiers.',
    summaryEn: 'Preparation of business dossiers, project bankability and matchmaking with technical and financial partners.',
    summaryEs: 'Elaboración de expedientes económicos, bancabilidad de proyectos y conexión con socios técnicos y financieros.',
    summaryPt: 'Preparação de dossiês económicos, bancabilidade de projetos e ligação com parceiros técnicos e financeiros.',
    needFr: 'Cabinets partenaires, banques de développement et co-investisseurs',
    needEn: 'Partner advisory firms, development banks and co-investors',
    needEs: 'Consultoras socias, bancos de desarrollo y coinversores',
    needPt: 'Consultoras parceiras, bancos de desenvolvimento e coinvestidores',
  },
];

export function localizeProject(p: V4ProjectItem, locale: string) {
  const lang = resolveCoreLang(locale);
  const base = V4_BASELINE_PROJECTS.find((b) => b.slug === p.slug);
  return {
    title:
      lang === 'fr'
        ? p.titleFr
        : lang === 'es'
          ? p.titleEs || base?.titleEs || p.titleEn
          : lang === 'pt'
            ? p.titlePt || base?.titlePt || p.titleEn
            : p.titleEn,
    pillar:
      lang === 'fr'
        ? p.pillarFr
        : lang === 'es'
          ? p.pillarEs || base?.pillarEs || p.pillarEn
          : lang === 'pt'
            ? p.pillarPt || base?.pillarPt || p.pillarEn
            : p.pillarEn,
    summary:
      lang === 'fr'
        ? p.summaryFr
        : lang === 'es'
          ? p.summaryEs || base?.summaryEs || p.summaryEn
          : lang === 'pt'
            ? p.summaryPt || base?.summaryPt || p.summaryEn
            : p.summaryEn,
    need:
      lang === 'fr'
        ? p.needFr
        : lang === 'es'
          ? p.needEs || base?.needEs || p.needEn
          : lang === 'pt'
            ? p.needPt || base?.needPt || p.needEn
            : p.needEn,
  };
}

export interface V4DataRoomDoc {
  slug: string;
  titleFr: string;
  titleEn: string;
  titleEs: string;
  titlePt: string;
  accessLevel: 'public' | 'registered' | 'nda_required';
  categoryFr: string;
  categoryEn: string;
  categoryEs: string;
  categoryPt: string;
  descFr: string;
  descEn: string;
  descEs: string;
  descPt: string;
}

export const V4_DATAROOM_DOCUMENTS: V4DataRoomDoc[] = [
  {
    slug: 'note-institutionnelle-horizonxpert',
    titleFr: 'Note de présentation institutionnelle HORIZONXPERT',
    titleEn: 'HORIZONXPERT Institutional Presentation Brief',
    titleEs: 'Nota de presentación institucional HORIZONXPERT',
    titlePt: 'Nota de apresentação institucional HORIZONXPERT',
    accessLevel: 'registered',
    categoryFr: 'Identité & Gouvernance',
    categoryEn: 'Identity & Governance',
    categoryEs: 'Identidad y Gobernanza',
    categoryPt: 'Identidade e Governação',
    descFr: 'Présentation officielle de l’entreprise (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), vision, 6 pôles stratégiques et feuille de route.',
    descEn: 'Official company profile (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), vision, 6 strategic pillars and roadmap.',
    descEs: 'Presentación oficial de la empresa (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), visión, 6 polos estratégicos y hoja de ruta.',
    descPt: 'Apresentação oficial da empresa (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), visão, 6 polos estratégicos e roteiro.',
  },
  {
    slug: 'dossier-portefeuille-projets',
    titleFr: 'Dossier du portefeuille projets & écosystèmes',
    titleEn: 'Project Portfolio & Ecosystems Dossier',
    titleEs: 'Expediente de cartera de proyectos y ecosistemas',
    titlePt: 'Dossiê do portfólio de projetos e ecossistemas',
    accessLevel: 'registered',
    categoryFr: 'Projets & Écosystèmes',
    categoryEn: 'Projects & Ecosystems',
    categoryEs: 'Proyectos y Ecosistemas',
    categoryPt: 'Projetos e Ecossistemas',
    descFr: 'Périmètre détaillé d’EQUIPMALL, de NENYO et des projets multisectoriels, avec niveau de maturité réel et jalons de déploiement.',
    descEn: 'Detailed scope of EQUIPMALL, NENYO and multisector projects, including real maturity stages and rollout milestones.',
    descEs: 'Alcance detallado de EQUIPMALL, NENYO y proyectos multisectoriales, con madurez real e hitos de despliegue.',
    descPt: 'Âmbito detalhado da EQUIPMALL, NENYO e projetos multissetoriais, com maturidade real e marcos de implementação.',
  },
  {
    slug: 'modele-economique-financier',
    titleFr: 'Architecture financière & hypothèses de mobilisation',
    titleEn: 'Financial Architecture & Capital Mobilization Assumptions',
    titleEs: 'Arquitectura financiera e hipótesis de movilización',
    titlePt: 'Arquitetura financeira e hipóteses de mobilização',
    accessLevel: 'nda_required',
    categoryFr: 'Finance & Structuration',
    categoryEn: 'Finance & Structuring',
    categoryEs: 'Finanzas y Estructuración',
    categoryPt: 'Finanças e Estruturação',
    descFr: 'Besoins documentés par instrument (capital, financement de projet, équipements), gouvernance et calendrier de déploiement. Communiqué sous NDA.',
    descEn: 'Documented requirements by instrument (equity, project finance, equipment), governance and rollout schedule. Shared under NDA.',
    descEs: 'Necesidades documentadas por instrumento (capital, financiación de proyectos, equipos), gobernanza y calendario. Compartido bajo NDA.',
    descPt: 'Necessidades documentadas por instrumento (capital, financiamento de projetos, equipamentos), governação e calendário. Partilhado sob NDA.',
  },
  {
    slug: 'dossier-juridique-conformite',
    titleFr: 'Pièces légales & protocole de confidentialité (NDA)',
    titleEn: 'Legal Documentation & Confidentiality Protocol (NDA)',
    titleEs: 'Documentación legal y protocolo de confidencialidad (NDA)',
    titlePt: 'Documentação legal e protocolo de confidencialidade (NDA)',
    accessLevel: 'nda_required',
    categoryFr: 'Juridique & Conformité',
    categoryEn: 'Legal & Compliance',
    categoryEs: 'Legal y Cumplimiento',
    categoryPt: 'Jurídico e Conformidade',
    descFr: 'Extraits d’immatriculation au Togo, cadre juridique applicable et modèle d’accord de confidentialité pour investisseurs qualifiés.',
    descEn: 'Togo registration extracts, applicable legal framework and standard NDA template for qualified investors.',
    descEs: 'Extractos de registro en Togo, marco legal aplicable y modelo de acuerdo de confidencialidad para inversores calificados.',
    descPt: 'Extratos de registo no Togo, enquadramento legal aplicável e modelo de acordo de confidencialidade para investidores qualificados.',
  },
];

export function localizeDoc(doc: V4DataRoomDoc, locale: string) {
  const lang = resolveCoreLang(locale);
  return {
    title: lang === 'fr' ? doc.titleFr : lang === 'es' ? doc.titleEs : lang === 'pt' ? doc.titlePt : doc.titleEn,
    category: lang === 'fr' ? doc.categoryFr : lang === 'es' ? doc.categoryEs : lang === 'pt' ? doc.categoryPt : doc.categoryEn,
    desc: lang === 'fr' ? doc.descFr : lang === 'es' ? doc.descEs : lang === 'pt' ? doc.descPt : doc.descEn,
  };
}

export async function fetchV4Projects(): Promise<V4ProjectItem[]> {
  if (!supabase) return V4_BASELINE_PROJECTS;
  try {
    const { data, error } = await supabase
      .from('hx_v4_projects')
      .select('slug,title_fr,title_en,pillar_fr,pillar_en,pillar_slug,status,geography,summary_fr,summary_en,need_fr,need_en,external_url')
      .eq('is_public', true)
      .order('display_order', { ascending: true });
    if (error || !data || data.length === 0) return V4_BASELINE_PROJECTS;
    return data.map((row) => ({
      slug: String(row.slug),
      titleFr: String(row.title_fr),
      titleEn: String(row.title_en || row.title_fr),
      pillarFr: String(row.pillar_fr),
      pillarEn: String(row.pillar_en || row.pillar_fr),
      pillarSlug: String(row.pillar_slug || 'global-trade'),
      status: (row.status as V4ProjectStatus) || 'structuring',
      geography: String(row.geography || 'Togo'),
      summaryFr: String(row.summary_fr || ''),
      summaryEn: String(row.summary_en || row.summary_fr || ''),
      needFr: String(row.need_fr || ''),
      needEn: String(row.need_en || row.need_fr || ''),
      externalUrl: row.external_url ? String(row.external_url) : undefined,
    }));
  } catch {
    return V4_BASELINE_PROJECTS;
  }
}

export async function submitInvestorOrDataRoomRequest(payload: {
  fullName: string;
  organization: string;
  email: string;
  phone?: string;
  country?: string;
  instrument: V4FinancingInstrument;
  requestedDocs: string[];
  projectSlug?: string;
  message: string;
}): Promise<{ ok: boolean; persisted: boolean }> {
  if (!supabase) return { ok: false, persisted: false };
  try {
    const { error } = await supabase.from('hx_v4_dataroom_requests').insert({
      full_name: payload.fullName.trim(),
      organization: payload.organization.trim(),
      email: payload.email.trim(),
      phone: payload.phone?.trim() || null,
      country: payload.country?.trim() || null,
      financing_instrument: payload.instrument,
      requested_documents: payload.requestedDocs,
      project_slug: payload.projectSlug || null,
      message: payload.message.trim(),
      status: 'pending',
    });
    if (error) return { ok: false, persisted: false };
    return { ok: true, persisted: true };
  } catch {
    return { ok: false, persisted: false };
  }
}

export async function submitContactMessage(payload: {
  fullName: string;
  email: string;
  topic: string;
  message: string;
}): Promise<{ ok: boolean; persisted: boolean }> {
  if (!supabase) return { ok: false, persisted: false };
  try {
    const { error } = await supabase.from('hx_v4_contact_messages').insert({
      full_name: payload.fullName.trim(),
      email: payload.email.trim(),
      topic: payload.topic.trim(),
      message: payload.message.trim(),
      status: 'new',
    });
    if (error) return { ok: false, persisted: false };
    return { ok: true, persisted: true };
  } catch {
    return { ok: false, persisted: false };
  }
}
