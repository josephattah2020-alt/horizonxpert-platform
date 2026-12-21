import type { CoreLang } from './v4I18n';

export const ECOSYSTEM_URLS = {
  equipmall: 'https://equipmall-superapp.phattah6.workers.dev/',
  nenyo: 'https://nenyo-sovereign-os.phattah6.workers.dev/',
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
      fr: 'En ligne · Cloudflare',
      en: 'Live · Cloudflare',
      es: 'En línea · Cloudflare',
      pt: 'Online · Cloudflare',
    },
    description: {
      fr: 'EQUIPMALL est une marketplace multisectorielle conçue pour faciliter la découverte de produits, la recherche de fournisseurs et la mise en relation autour des équipements, machines, matériaux, outillage et services professionnels.',
      en: 'EQUIPMALL is a multisector marketplace designed to facilitate product discovery, supplier sourcing and connections around professional equipment, machinery, materials and services.',
      es: 'EQUIPMALL es un marketplace multisectorial diseñado para facilitar el descubrimiento de productos, la búsqueda de proveedores y la conexión en torno a equipos, maquinaria, materiales y servicios profesionales.',
      pt: 'A EQUIPMALL é um marketplace multissetorial concebido para facilitar a descoberta de produtos, pesquisa de fornecedores e ligação em torno de equipamentos, máquinas, materiais e serviços profissionais.',
    },
    cta: {
      fr: 'Ouvrir EQUIPMALL',
      en: 'Open EQUIPMALL',
      es: 'Abrir EQUIPMALL',
      pt: 'Abrir EQUIPMALL',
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
      fr: 'ÉCOSYSTÈME NUMÉRIQUE DÉDIÉ AUX TERRITOIRES',
      en: 'TERRITORIAL DIGITAL ECOSYSTEM PLATFORM',
      es: 'ECOSISTEMA DIGITAL TERRITORIAL',
      pt: 'ECOSSISTEMA DIGITAL TERRITORIAL',
    },
    status: {
      fr: 'En ligne · Cloudflare',
      en: 'Live · Cloudflare',
      es: 'En línea · Cloudflare',
      pt: 'Online · Cloudflare',
    },
    description: {
      fr: 'NENYO est un écosystème numérique autonome visant à organiser des services, des informations, des marchés locaux et des opportunités à l’échelle territoriale. Il ne constitue pas un service public officiel sans convention correspondante.',
      en: 'NENYO is an autonomous digital ecosystem organizing services, information, local marketplaces and opportunities at territorial scale. It is not an official public service without a corresponding agreement.',
      es: 'NENYO es un ecosistema digital autónomo orientado a organizar servicios, información, mercados locales y oportunidades a escala territorial. No constituye un servicio público oficial sin convenio correspondiente.',
      pt: 'O NENYO é um ecossistema digital autónomo que organiza serviços, informações, mercados locais e oportunidades à escala territorial. Não constitui um serviço público oficial sem acordo correspondente.',
    },
    cta: {
      fr: 'Ouvrir NENYO',
      en: 'Open NENYO',
      es: 'Abrir NENYO',
      pt: 'Abrir NENYO',
    },
    href: ECOSYSTEM_URLS.nenyo,
    external: true,
    icon: 'network',
    tone: 'venture',
  },
];
