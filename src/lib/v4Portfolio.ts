import { supabase } from './supabase';

/**
 * Dictionnaire officiel des 9 statuts de projet — Cahier des charges V4.
 * Règle non négociable : aucun projet ne doit être présenté comme opérationnel
 * sans activité réelle vérifiée.
 */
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
  order: number;
}

export const V4_PROJECT_STATUSES: ProjectStatusMeta[] = [
  { code: 'concept', labelFr: 'Concept / idée', labelEn: 'Concept / Idea', order: 1 },
  { code: 'study', labelFr: 'En étude', labelEn: 'Under study', order: 2 },
  { code: 'structuring', labelFr: 'En structuration', labelEn: 'Structuring', order: 3 },
  { code: 'partner_search', labelFr: 'Recherche de partenaires', labelEn: 'Seeking partners', order: 4 },
  { code: 'funding_search', labelFr: 'Recherche de financement', labelEn: 'Seeking funding', order: 5 },
  { code: 'ready', labelFr: 'Prêt au lancement', labelEn: 'Ready to launch', order: 6 },
  { code: 'execution', labelFr: 'En exécution', labelEn: 'In execution', order: 7 },
  { code: 'operational', labelFr: 'Opérationnel', labelEn: 'Operational', order: 8 },
  { code: 'suspended', labelFr: 'Suspendu / clôturé', labelEn: 'Suspended / Closed', order: 9 },
];

export function getStatusLabel(code: V4ProjectStatus, fr: boolean): string {
  const found = V4_PROJECT_STATUSES.find((s) => s.code === code);
  if (!found) return fr ? 'En structuration' : 'Structuring';
  return fr ? found.labelFr : found.labelEn;
}

/**
 * 5 instruments de mobilisation financière distincts — Cahier des charges V4.
 */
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
  summaryFr: string;
  summaryEn: string;
  horizonFr: string;
  horizonEn: string;
}

export const V4_INVESTOR_INSTRUMENTS: InvestorInstrumentItem[] = [
  {
    code: 'equity',
    titleFr: 'Investissement en capital',
    titleEn: 'Equity Investment',
    summaryFr: 'Prise de participation structurée dans HORIZONXPERT ou dans un véhicule projet dédié, adossée à une gouvernance documentée.',
    summaryEn: 'Structured equity participation in HORIZONXPERT or a dedicated project vehicle with documented governance.',
    horizonFr: 'Moyen / long terme · NDA requis',
    horizonEn: 'Medium / long term · NDA required',
  },
  {
    code: 'project_finance',
    titleFr: 'Financement de projet',
    titleEn: 'Project Finance',
    summaryFr: 'Financement dédié à un projet identifié du portefeuille (commerce, agro-industrie, plateforme numérique) sur jalons vérifiables.',
    summaryEn: 'Dedicated financing for a specific portfolio project (trade, agro-industry, digital platform) tied to verifiable milestones.',
    horizonFr: 'Par jalons · Dossier technique',
    horizonEn: 'Milestone-based · Technical dossier',
  },
  {
    code: 'equipment_finance',
    titleFr: 'Financement d’équipements',
    titleEn: 'Equipment Financing',
    summaryFr: 'Crédit-bail, financement fournisseur ou co-acquisition de machines, équipements solaires, industriels ou logistiques.',
    summaryEn: 'Leasing, vendor credit or co-acquisition of machinery, solar, industrial or logistics equipment.',
    horizonFr: 'Actifs tangibles · Proforma',
    horizonEn: 'Tangible assets · Proforma',
  },
  {
    code: 'industrial_partnership',
    titleFr: 'Partenariat industriel',
    titleEn: 'Industrial Partnership',
    summaryFr: 'Apport en capacité technique, lignes d’approvisionnement, représentation commerciale ou co-déploiement régional CEDEAO.',
    summaryEn: 'Technical capacity, supply lines, commercial representation or regional ECOWAS co-deployment.',
    horizonFr: 'Co-exploitation · Accord cadre',
    horizonEn: 'Co-operation · Framework agreement',
  },
  {
    code: 'grant_program',
    titleFr: 'Subvention / programme',
    titleEn: 'Grant / Programme',
    summaryFr: 'Programmes d’appui institutionnels, coopération économique, transition verte, digitalisation et développement territorial.',
    summaryEn: 'Institutional support programmes, economic cooperation, green transition, digitalization and territorial development.',
    horizonFr: 'Bailleurs & agences publiques',
    horizonEn: 'Donors & public agencies',
  },
];

export interface V4ProjectItem {
  slug: string;
  titleFr: string;
  titleEn: string;
  pillarFr: string;
  pillarEn: string;
  pillarSlug: string;
  status: V4ProjectStatus;
  geography: string;
  summaryFr: string;
  summaryEn: string;
  needFr: string;
  needEn: string;
  externalUrl?: string;
}

/**
 * Portefeuille factuel V4 (données de référence vérifiées, sans chiffres ni statuts inventés).
 */
export const V4_BASELINE_PROJECTS: V4ProjectItem[] = [
  {
    slug: 'equipmall-marketplace',
    titleFr: 'EQUIPMALL — Plateforme B2B/B2C d’équipements & sourcing',
    titleEn: 'EQUIPMALL — B2B/B2C Equipment & Sourcing Platform',
    pillarFr: 'Commerce & marchés',
    pillarEn: 'Trade & markets',
    pillarSlug: 'global-trade',
    status: 'execution',
    geography: 'Togo · Afrique de l’Ouest',
    summaryFr: 'Marketplace numérique dédiée aux équipements professionnels, matériaux, solaire et sourcing international. Plateforme autonome en déploiement progressif.',
    summaryEn: 'Digital marketplace dedicated to professional equipment, materials, solar and international sourcing. Autonomous platform in phased rollout.',
    needFr: 'Partenaires fournisseurs, logistique et financement de croissance',
    needEn: 'Supplier partners, logistics and growth financing',
    externalUrl: 'https://equipmall-superapp.phattah6.workers.dev/',
  },
  {
    slug: 'nenyo-ecosysteme-territorial',
    titleFr: 'NENYO — Écosystème numérique territorial autonome',
    titleEn: 'NENYO — Autonomous Territorial Digital Ecosystem',
    pillarFr: 'Ingénierie & solutions numériques',
    pillarEn: 'Engineering & digital solutions',
    pillarSlug: 'digital',
    status: 'structuring',
    geography: 'Togo · Déploiement territorial',
    summaryFr: 'Plateforme indépendante de services numériques et de visibilité territoriale. Architecture technique en cours de déploiement avec gouvernance dédiée.',
    summaryEn: 'Independent platform for digital services and territorial visibility. Technical architecture in rollout with dedicated governance.',
    needFr: 'Partenaires techniques, institutionnels et programmes d’appui',
    needEn: 'Technical and institutional partners and support programmes',
  },
  {
    slug: 'sourcing-equipements-industriels',
    titleFr: 'Centrale de sourcing équipements & approvisionnement B2B',
    titleEn: 'B2B Equipment Sourcing & Procurement Hub',
    pillarFr: 'Industrie & infrastructures',
    pillarEn: 'Industry & infrastructure',
    pillarSlug: 'equipment',
    status: 'partner_search',
    geography: 'Lomé, Togo · Corridor CEDEAO',
    summaryFr: 'Structuration de chaînes d’approvisionnement sur cahier des charges pour PME, chantiers BTP, ateliers techniques et équipements énergétiques.',
    summaryEn: 'Structuring specification-based supply chains for SMEs, construction sites, technical workshops and energy equipment.',
    needFr: 'Fournisseurs industriels, transitaires et lignes de crédit fournisseurs',
    needEn: 'Industrial suppliers, freight forwarders and vendor credit lines',
  },
  {
    slug: 'chaine-valeur-agro-industrie',
    titleFr: 'Structuration agro-industrielle & économie verte',
    titleEn: 'Agro-Industrial & Green Economy Structuring',
    pillarFr: 'Agriculture & économie verte',
    pillarEn: 'Agriculture & green economy',
    pillarSlug: 'agriculture',
    status: 'study',
    geography: 'Togo · Régions agricoles',
    summaryFr: 'Étude d’opportunités pour l’équipement agricole, la transformation locale, le conditionnement et la distribution vers les marchés urbains et régionaux.',
    summaryEn: 'Opportunity study for agricultural equipment, local processing, packaging and distribution to urban and regional markets.',
    needFr: 'Études techniques, partenaires agronomiques et programmes verts',
    needEn: 'Technical studies, agronomic partners and green programmes',
  },
  {
    slug: 'distribution-representation-commerciale',
    titleFr: 'Représentation commerciale & distribution multisectorielle',
    titleEn: 'Commercial Representation & Multisector Distribution',
    pillarFr: 'Logistique & distribution',
    pillarEn: 'Logistics & distribution',
    pillarSlug: 'logistics',
    status: 'partner_search',
    geography: 'Togo · UEMOA / CEDEAO',
    summaryFr: 'Développement de mandats de représentation commerciale pour fabricants internationaux souhaitant structurer leur présence en Afrique de l’Ouest.',
    summaryEn: 'Developing commercial representation mandates for international manufacturers seeking structured West African market entry.',
    needFr: 'Fabricants partenaires et accords de distribution exclusive ou sélective',
    needEn: 'Partner manufacturers and exclusive or selective distribution agreements',
  },
  {
    slug: 'structuration-projets-conseil',
    titleFr: 'Ingénierie de projets & mobilisation de partenariats',
    titleEn: 'Project Structuring & Partnership Mobilization',
    pillarFr: 'Services professionnels & projets',
    pillarEn: 'Professional services & projects',
    pillarSlug: 'services',
    status: 'funding_search',
    geography: 'Lomé, Togo · International',
    summaryFr: 'Montage de dossiers économiques, bancabilité de projets entrepreneuriaux et mise en relation avec des partenaires techniques et financiers.',
    summaryEn: 'Preparation of business dossiers, project bankability and matchmaking with technical and financial partners.',
    needFr: 'Cabinets partenaires, banques de développement et co-investisseurs',
    needEn: 'Partner advisory firms, development banks and co-investors',
  },
];

export interface V4DataRoomDoc {
  slug: string;
  titleFr: string;
  titleEn: string;
  accessLevel: 'public' | 'registered' | 'nda_required';
  categoryFr: string;
  categoryEn: string;
  descFr: string;
  descEn: string;
}

export const V4_DATAROOM_DOCUMENTS: V4DataRoomDoc[] = [
  {
    slug: 'note-institutionnelle-horizonxpert',
    titleFr: 'Note de présentation institutionnelle HORIZONXPERT',
    titleEn: 'HORIZONXPERT Institutional Presentation Brief',
    accessLevel: 'registered',
    categoryFr: 'Identité & Gouvernance',
    categoryEn: 'Identity & Governance',
    descFr: 'Présentation officielle de l’entreprise (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), vision, 6 pôles stratégiques et feuille de route.',
    descEn: 'Official company profile (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), vision, 6 strategic pillars and roadmap.',
  },
  {
    slug: 'dossier-portefeuille-projets',
    titleFr: 'Dossier du portefeuille projets & écosystèmes',
    titleEn: 'Project Portfolio & Ecosystems Dossier',
    accessLevel: 'registered',
    categoryFr: 'Projets & Écosystèmes',
    categoryEn: 'Projects & Ecosystems',
    descFr: 'Périmètre détaillé d’EQUIPMALL, de NENYO et des projets multisectoriels, avec niveau de maturité réel et jalons de déploiement.',
    descEn: 'Detailed scope of EQUIPMALL, NENYO and multisector projects, including real maturity stages and rollout milestones.',
  },
  {
    slug: 'modele-economique-financier',
    titleFr: 'Architecture financière & hypothèses de mobilisation',
    titleEn: 'Financial Architecture & Capital Mobilization Assumptions',
    accessLevel: 'nda_required',
    categoryFr: 'Finance & Structuration',
    categoryEn: 'Finance & Structuring',
    descFr: 'Besoins documentés par instrument (capital, financement de projet, équipements), gouvernance et calendrier de déploiement. Communiqué sous NDA.',
    descEn: 'Documented requirements by instrument (equity, project finance, equipment), governance and rollout schedule. Shared under NDA.',
  },
  {
    slug: 'dossier-juridique-conformite',
    titleFr: 'Pièces légales & protocole de confidentialité (NDA)',
    titleEn: 'Legal Documentation & Confidentiality Protocol (NDA)',
    accessLevel: 'nda_required',
    categoryFr: 'Juridique & Conformité',
    categoryEn: 'Legal & Compliance',
    descFr: 'Extraits d’immatriculation au Togo, cadre juridique applicable et modèle d’accord de confidentialité pour investisseurs qualifiés.',
    descEn: 'Togo registration extracts, applicable legal framework and standard NDA template for qualified investors.',
  },
];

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
