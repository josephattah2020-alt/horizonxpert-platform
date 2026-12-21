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
 * Répertoire factuel des écosystèmes — aligné sur la Section 10 du document d'audit V4.2.0.
 */
export const ECOSYSTEM_DIRECTORY: EcosystemDirectoryItem[] = [
  {
    id: 'horizonxpert',
    name: 'HORIZONXPERT',
    type: { fr: 'ENTREPRISE CENTRALE · COMMERCE & SERVICES', en: 'CENTRAL ENTERPRISE · COMMERCE & SERVICES' },
    status: { fr: 'Portail institutionnel', en: 'Institutional portal' },
    description: {
      fr: 'Entreprise togolaise de commerce et de services multisectoriels enregistrée en 2025. Elle accompagne la structuration de ses pôles d’activité, de ses projets et de plateformes numériques indépendantes.',
      en: 'Togolese multisector commerce and services company registered in 2025. It coordinates its business pillars, structured projects and independent digital platforms.',
    },
    cta: { fr: 'Découvrir l’entreprise', en: 'Discover the company' },
    href: '/about',
    external: false,
    icon: 'globe',
    tone: 'central',
  },
  {
    id: 'equipmall',
    name: 'EQUIPMALL',
    type: { fr: 'LA PLATEFORME DÉDIÉE AUX ÉQUIPEMENTS & MATÉRIELS', en: 'PLATFORM FOR PROFESSIONAL EQUIPMENT & MATERIALS' },
    status: { fr: 'Projet numérique en développement', en: 'Digital project in development' },
    description: {
      fr: 'EQUIPMALL est un projet de marketplace multisectorielle conçu pour faciliter la découverte de produits, la recherche de fournisseurs et la mise en relation autour des équipements, machines, matériaux, outillage et services professionnels. Les catégories, disponibilités et modalités de commande doivent être vérifiées directement sur la plateforme avant toute transaction.',
      en: 'EQUIPMALL is a multisector marketplace project designed to facilitate product discovery, supplier sourcing and connections around professional equipment, machinery, materials and services. Categories, availability and ordering terms must be verified directly on the platform prior to any transaction.',
    },
    cta: { fr: 'Découvrir EQUIPMALL', en: 'Discover EQUIPMALL' },
    href: ECOSYSTEM_URLS.equipmall,
    external: true,
    icon: 'commerce',
    tone: 'commerce',
  },
  {
    id: 'nenyo',
    name: 'NENYO',
    type: { fr: 'UN PROJET D’ÉCOSYSTÈME NUMÉRIQUE DÉDIÉ AUX TERRITOIRES', en: 'TERRITORIAL DIGITAL ECOSYSTEM PROJECT' },
    status: { fr: 'Projet en structuration', en: 'Project under structuring' },
    description: {
      fr: 'NENYO est un projet distinct visant à organiser des services, des informations et des opportunités à l’échelle territoriale. Son périmètre fonctionnel, son modèle de gouvernance, ses partenariats et ses conditions de déploiement sont en cours de structuration. Il ne constitue pas un service public officiel sans convention ou autorisation correspondante.',
      en: 'NENYO is a distinct project aimed at organizing services, information and opportunities at territorial scale. Its functional scope, governance, partnerships and rollout terms are under structuring. It is not an official public service without a corresponding agreement or authorization.',
    },
    cta: { fr: 'Demander une présentation de NENYO', en: 'Request a NENYO presentation' },
    href: '/contact?topic=Pr%C3%A9sentation%20NENYO',
    external: false,
    icon: 'network',
    tone: 'venture',
  },
];
