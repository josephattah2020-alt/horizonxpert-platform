import type { CoreLang } from './v4I18n';

export const ECOSYSTEM_URLS = {
  equipmall: 'https://equipmall-superapp.phattah6.workers.dev/',
} as const;

export type EcosystemDirectoryItem = {
  id: 'horizonxpert' | 'equipmall' | 'nenyo';
  name: string;
  type: Record<CoreLang, string>;
  status: Record<CoreLang, string>;
  description: Record<CoreLang, string>;
  cta: Record<CoreLang, string>;
  href: string;
  external: boolean;
  icon: 'globe' | 'commerce' | 'network';
  tone: 'central' | 'commerce' | 'venture';
};

export const ECOSYSTEM_DIRECTORY: EcosystemDirectoryItem[] = [
  {
    id: 'horizonxpert',
    name: 'HORIZONXPERT',
    type: {
      fr: 'ENTREPRISE CENTRALE · COMMERCE & SERVICES',
      en: 'CENTRAL ENTERPRISE · COMMERCE & SERVICES',
      es: 'EMPRESA CENTRAL · COMERCIO Y SERVICIOS',
      pt: 'EMPRESA CENTRAL · COMÉRCIO E SERVIÇOS',
    },
    status: {
      fr: 'Portail institutionnel',
      en: 'Institutional portal',
      es: 'Portal institucional',
      pt: 'Portal institucional',
    },
    description: {
      fr: 'Entreprise togolaise de commerce et de services multisectoriels enregistrée en 2025. Elle accompagne la structuration de ses pôles d’activité, de ses projets et de plateformes numériques indépendantes.',
      en: 'Togolese multisector commerce and services company registered in 2025. It coordinates its business pillars, structured projects and independent digital platforms.',
      es: 'Empresa togolesa de comercio y servicios multisectoriales registrada en 2025. Coordina sus polos de actividad, proyectos estructurados y plataformas digitales independientes.',
      pt: 'Empresa togolesa de comércio e serviços multissetoriais registada em 2025. Coordena os seus polos de atividade, projetos estruturados e plataformas digitais independentes.',
    },
    cta: {
      fr: 'Découvrir l’entreprise',
      en: 'Discover the company',
      es: 'Descubrir la empresa',
      pt: 'Descobrir a empresa',
    },
    href: '/about',
    external: false,
    icon: 'globe',
    tone: 'central',
  },
  {
    id: 'equipmall',
    name: 'EQUIPMALL',
    type: {
      fr: 'LA PLATEFORME DÉDIÉE AUX ÉQUIPEMENTS & MATÉRIELS',
      en: 'PLATFORM FOR PROFESSIONAL EQUIPMENT & MATERIALS',
      es: 'PLATAFORMA DE EQUIPAMIENTO Y MATERIALES PROFESIONALES',
      pt: 'PLATAFORMA DE EQUIPAMENTOS E MATERIAIS PROFISSIONAIS',
    },
    status: {
      fr: 'Projet numérique en développement',
      en: 'Digital project in development',
      es: 'Proyecto digital en desarrollo',
      pt: 'Projeto digital em desenvolvimento',
    },
    description: {
      fr: 'EQUIPMALL est un projet de marketplace multisectorielle conçu pour faciliter la découverte de produits, la recherche de fournisseurs et la mise en relation autour des équipements, machines, matériaux, outillage et services professionnels. Les catégories, disponibilités et modalités de commande doivent être vérifiées directement sur la plateforme avant toute transaction.',
      en: 'EQUIPMALL is a multisector marketplace project designed to facilitate product discovery, supplier sourcing and connections around professional equipment, machinery, materials and services. Categories, availability and ordering terms must be verified directly on the platform prior to any transaction.',
      es: 'EQUIPMALL es un proyecto de marketplace multisectorial diseñado para facilitar el descubrimiento de productos, la búsqueda de proveedores y la conexión en torno a equipos, maquinaria, materiales y servicios profesionales. Las categorías, disponibilidades y condiciones deben verificarse directamente en la plataforma antes de cualquier transacción.',
      pt: 'A EQUIPMALL é um projeto de marketplace multissetorial concebido para facilitar a descoberta de produtos, pesquisa de fornecedores e ligação em torno de equipamentos, máquinas, materiais e serviços profissionais. Categorias, disponibilidades e condições devem ser verificadas diretamente na plataforma antes de qualquer transação.',
    },
    cta: {
      fr: 'Découvrir EQUIPMALL',
      en: 'Discover EQUIPMALL',
      es: 'Descubrir EQUIPMALL',
      pt: 'Descobrir EQUIPMALL',
    },
    href: ECOSYSTEM_URLS.equipmall,
    external: true,
    icon: 'commerce',
    tone: 'commerce',
  },
  {
    id: 'nenyo',
    name: 'NENYO',
    type: {
      fr: 'UN PROJET D’ÉCOSYSTÈME NUMÉRIQUE DÉDIÉ AUX TERRITOIRES',
      en: 'TERRITORIAL DIGITAL ECOSYSTEM PROJECT',
      es: 'PROYECTO DE ECOSISTEMA DIGITAL TERRITORIAL',
      pt: 'PROJETO DE ECOSSISTEMA DIGITAL TERRITORIAL',
    },
    status: {
      fr: 'Projet en structuration',
      en: 'Project under structuring',
      es: 'Proyecto en estructuración',
      pt: 'Projeto em estruturação',
    },
    description: {
      fr: 'NENYO est un projet distinct visant à organiser des services, des informations et des opportunités à l’échelle territoriale. Son périmètre fonctionnel, son modèle de gouvernance, ses partenariats et ses conditions de déploiement sont en cours de structuration. Il ne constitue pas un service public officiel sans convention ou autorisation correspondante.',
      en: 'NENYO is a distinct project aimed at organizing services, information and opportunities at territorial scale. Its functional scope, governance, partnerships and rollout terms are under structuring. It is not an official public service without a corresponding agreement or authorization.',
      es: 'NENYO es un proyecto independiente orientado a organizar servicios, información y oportunidades a escala territorial. Su alcance funcional, gobernanza, alianzas y condiciones de despliegue están en estructuración. No constituye un servicio público oficial sin convenio o autorización correspondiente.',
      pt: 'O NENYO é um projeto distinto destinado a organizar serviços, informações e oportunidades à escala territorial. O seu âmbito funcional, governação, parcerias e condições de implementação estão em estruturação. Não constitui um serviço público oficial sem acordo ou autorização correspondente.',
    },
    cta: {
      fr: 'Demander une présentation de NENYO',
      en: 'Request a NENYO presentation',
      es: 'Solicitar presentación de NENYO',
      pt: 'Solicitar apresentação do NENYO',
    },
    href: '/contact?topic=Pr%C3%A9sentation%20NENYO',
    external: false,
    icon: 'network',
    tone: 'venture',
  },
];
