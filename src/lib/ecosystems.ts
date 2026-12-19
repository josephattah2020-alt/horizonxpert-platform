export const ECOSYSTEM_URLS = {
  equipmall: 'https://equipmall-superapp.phattah6.workers.dev/',
} as const;

export type EcosystemDirectoryItem = {
  id: 'horizonxpert' | 'equipmall' | 'nenyo';
  name: string;
  type: { fr: string; en: string };
  status: { fr: string; en: string };
  description: { fr: string; en: string };
  cta: { fr: string; en: string };
  href: string;
  external: boolean;
  icon: 'globe' | 'commerce' | 'network';
  tone: 'central' | 'commerce' | 'venture';
};

/**
 * Public directory of verified group-level ecosystems and priority ventures.
 * This is intentionally a small, source-controlled catalogue until the live
 * Supabase public-registry schema and its RLS policies have been audited.
 * Never add a partner, operating metric or live service here without evidence.
 */
export const ECOSYSTEM_DIRECTORY: EcosystemDirectoryItem[] = [
  {
    id: 'horizonxpert',
    name: 'HORIZONXPERT',
    type: { fr: 'ENTREPRISE CENTRALE · COMMERCE & SERVICES', en: 'CENTRAL BUSINESS · COMMERCE & SERVICES' },
    status: { fr: 'Portail institutionnel', en: 'Institutional portal' },
    description: {
      fr: 'Entreprise de commerce et de services multisectoriels enregistrée au Togo en 2025. Le portail central présente ses pôles, ses offres en préparation, ses projets et les plateformes indépendantes de son portefeuille.',
      en: 'A multisectoral commerce and services business registered in Togo in 2025. The central portal presents its business divisions, services under preparation, projects and independent platforms.',
    },
    cta: { fr: 'Explorer le groupe', en: 'Explore the group' },
    href: '/about',
    external: false,
    icon: 'globe',
    tone: 'central',
  },
  {
    id: 'equipmall',
    name: 'EQUIPMALL',
    type: { fr: 'MARKETPLACE MULTISECTORIELLE', en: 'MULTISECTOR MARKETPLACE' },
    status: { fr: 'Écosystème numérique en développement', en: 'Digital ecosystem in development' },
    description: {
      fr: 'Plateforme indépendante destinée à connecter acheteurs, fournisseurs et prestataires autour des équipements, machines, matériaux, sourcing, commerce international et services professionnels. Certaines fonctions restent en développement.',
      en: 'An independent platform designed to connect buyers, suppliers and service providers around equipment, machinery, materials, sourcing, international trade and professional services. Some capabilities remain under development.',
    },
    cta: { fr: 'Accéder à la plateforme', en: 'Open the platform' },
    href: ECOSYSTEM_URLS.equipmall,
    external: true,
    icon: 'commerce',
    tone: 'commerce',
  },
  {
    id: 'nenyo',
    name: 'NENYO',
    type: { fr: 'PROJET · ÉCOSYSTÈME INDÉPENDANT', en: 'PROJECT · INDEPENDENT ECOSYSTEM' },
    status: { fr: 'Dossier en structuration', en: 'Dossier under structuring' },
    description: {
      fr: 'Projet distinct de HORIZONXPERT. Son périmètre, son modèle économique, ses besoins et ses conditions de déploiement sont en cours de structuration. Son identité, son administration et ses finances resteront autonomes.',
      en: 'A project distinct from HORIZONXPERT. Its scope, business model, requirements and deployment conditions are being structured. Its identity, administration and finances will remain independent.',
    },
    cta: { fr: 'Demander le dossier', en: 'Request the project dossier' },
    href: '/contact?topic=NENYO',
    external: false,
    icon: 'network',
    tone: 'venture',
  },
];
