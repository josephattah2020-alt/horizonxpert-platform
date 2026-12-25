import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from './supabase';
import type { PublicContentItem } from './publicContent';

export interface CmsPageBlockDef {
  slug: string;
  pageKey: string;
  pageRoute: string;
  sectionLabelFr: string;
  sectionLabelEn: string;
  defaultFr: {
    title: string;
    excerpt: string;
    body: string;
    target_label?: string;
  };
  defaultEn: {
    title: string;
    excerpt: string;
    body: string;
    target_label?: string;
  };
  defaultTargetUrl?: string;
  defaultImageUrl?: string;
}

export const CMS_PAGE_BLOCKS: CmsPageBlockDef[] = [
  {
    slug: 'cms-global-announcement',
    pageKey: 'global',
    pageRoute: '/',
    sectionLabelFr: 'Bandeau d’annonce global (haut du site)',
    sectionLabelEn: 'Global top announcement banner',
    defaultFr: {
      title: '',
      excerpt: '',
      body: '',
      target_label: 'En savoir plus',
    },
    defaultEn: {
      title: '',
      excerpt: '',
      body: '',
      target_label: 'Learn more',
    },
    defaultTargetUrl: '/projects',
  },
  {
    slug: 'cms-home-hero',
    pageKey: 'home',
    pageRoute: '/',
    sectionLabelFr: 'Accueil — Titre principal (Hero) & Accroche',
    sectionLabelEn: 'Home — Hero Headline & Value Proposition',
    defaultFr: {
      title: 'Entreprise multisectorielle & Architecte d’écosystèmes numériques en Afrique de l’Ouest.',
      excerpt: 'HORIZONXPERT structure le commerce, le sourcing international, l’agro-industrie et les plateformes numériques à fort impact (EQUIPMALL, NENYO, Agro-Industrie Plateaux).',
      body: 'Immatriculée à Lomé (Togo) et présente à Bamako (Mali), HORIZONXPERT relie exécution terrain, ingénierie de projets bancables et infrastructures numériques souveraines.',
      target_label: 'Explorer nos projets',
    },
    defaultEn: {
      title: 'Multisector Enterprise & Digital Ecosystem Architect in West Africa.',
      excerpt: 'HORIZONXPERT structures trade, international sourcing, agribusiness, and high-impact digital platforms (EQUIPMALL, NENYO, Plateaux Agro-Industry).',
      body: 'Registered in Lomé (Togo) with operations in Bamako (Mali), HORIZONXPERT connects field execution, bankable venture structuring, and sovereign digital infrastructure.',
      target_label: 'Explore our projects',
    },
    defaultTargetUrl: '/projects',
  },
  {
    slug: 'cms-about-main',
    pageKey: 'about',
    pageRoute: '/about',
    sectionLabelFr: 'À Propos — Identité, Genèse & Gouvernance',
    sectionLabelEn: 'About — Identity, Genesis & Governance',
    defaultFr: {
      title: 'À propos d’HORIZONXPERT',
      excerpt: 'Entreprise individuelle immatriculée au Togo (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014 · CNSS 198922), structurée autour de 6 pôles d’activité et d’écosystèmes numériques autonomes.',
      body: 'Basée à Adidogomé Wessomé (Carrefour 4e Zone, Lomé), HORIZONXPERT développe des activités commerciales, des chaînes de valeur agro-industrielles et des plateformes numériques conçues pour les réalités africaines.',
      target_label: 'Découvrir le fondateur',
    },
    defaultEn: {
      title: 'About HORIZONXPERT',
      excerpt: 'Registered sole proprietorship in Togo (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014 · CNSS 198922), structured across 6 operating divisions and independent digital ecosystems.',
      body: 'Headquartered in Adidogomé Wessomé (Lomé, Togo), HORIZONXPERT builds commercial operations, agro-industrial value chains, and digital platforms tailored to West African markets.',
      target_label: 'Meet the founder',
    },
    defaultTargetUrl: '/founder',
  },
  {
    slug: 'cms-founder-bio',
    pageKey: 'founder',
    pageRoute: '/founder',
    sectionLabelFr: 'Le Fondateur — Parcours, Formations (FASEG / VELI) & Vision',
    sectionLabelEn: 'Founder — Track Record, Education (FASEG / VELI) & Vision',
    defaultFr: {
      title: 'Sefa Kossi Joseph ATTAH — Fondateur & Architecte d’Écosystèmes',
      excerpt: 'Alumni FASEG — Université de Lomé (Économie Internationale, 2010–2013) · Alumni Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, 2013–2016) · Alumni Tony Elumelu Foundation (TEF-PNUD) & GAIN AFREXIMBANK.',
      body: 'Plus de 10 ans d’exécution terrain entre le Togo, le Bénin et le Mali (distribution TOMAFRESH, fournitures industrielles SEFA GLOBAL SERVICES, agriculture dans la Préfecture de Danyi) au service d’entreprises structurées et d’infrastructures numériques.',
      target_label: 'Contacter le fondateur',
    },
    defaultEn: {
      title: 'Sefa Kossi Joseph ATTAH — Founder & Ecosystem Architect',
      excerpt: 'FASEG Alumni — University of Lomé (International Economics, 2010–2013) · Van Duyse Entrepreneurial Leadership Institute Alumni (VELI, Cotonou, 2013–2016) · Tony Elumelu Foundation (TEF-UNDP) & GAIN AFREXIMBANK Alumni.',
      body: 'Over 10 years of field execution across Togo, Benin, and Mali (TOMAFRESH distribution, SEFA GLOBAL SERVICES industrial supply, farming in Danyi Prefecture) building structured enterprises and digital ecosystems.',
      target_label: 'Contact the founder',
    },
    defaultTargetUrl: '/contact',
  },
  {
    slug: 'cms-projects-intro',
    pageKey: 'projects',
    pageRoute: '/projects',
    sectionLabelFr: 'Projets — En-tête du Portefeuille & Maturité',
    sectionLabelEn: 'Projects — Portfolio Header & Maturity',
    defaultFr: {
      title: 'Portefeuille de Projets & Écosystèmes HORIZONXPERT',
      excerpt: 'Chaque programme est présenté selon son niveau réel de maturité : plateformes déployées (EQUIPMALL, NENYO) et programmes agro-industriels bancables en structuration de financement.',
      body: 'Découvrez les fiches complètes, budgets vérifiés et opportunités de partenariat ou d’investissement.',
      target_label: 'Accéder à l’Espace Investisseurs',
    },
    defaultEn: {
      title: 'HORIZONXPERT Project Portfolio & Ecosystems',
      excerpt: 'Each initiative is presented transparently by actual maturity stage: live digital platforms (EQUIPMALL, NENYO) and bankable agro-industrial programs in financing structuring.',
      body: 'Review full project sheets, verified budgets, and partnership or investment opportunities.',
      target_label: 'Open Investor Room',
    },
    defaultTargetUrl: '/invest',
  },
  {
    slug: 'cms-agro-plateaux',
    pageKey: 'agro-plateaux',
    pageRoute: '/projects/agro-industrie-plateaux',
    sectionLabelFr: 'Projet Agro n° 1 — Complexe Agro-Industriel des Plateaux (32,5 ha)',
    sectionLabelEn: 'Agro Program #1 — Plateaux Agro-Industrial Complex (32.5 ha)',
    defaultFr: {
      title: 'Complexe Agro-Industriel Intégré des Plateaux — Plantes Médicinales & Épices',
      excerpt: '32,5 ha à Danyi Wétropé (Région des Plateaux, Togo) · Coût total 312,5 M FCFA (250 M dette structurée / 62,5 M fonds propres à mobiliser) · Unité de transformation HACCP.',
      body: 'Production mécanisée et transformation à valeur ajoutée de gingembre, curcuma, hibiscus, aloe vera et plantes aromatiques pour les marchés régionaux et export.',
      target_label: 'Demander la Data Room Agro',
    },
    defaultEn: {
      title: 'Plateaux Integrated Agro-Industrial Complex — Medicinal Plants & Spices',
      excerpt: '32.5 ha in Danyi Wétropé (Plateaux Region, Togo) · Total cost 312.5M FCFA (250M structured debt / 62.5M equity to mobilize) · HACCP processing unit.',
      body: 'Mechanized production and value-added processing of ginger, turmeric, hibiscus, aloe vera, and aromatic herbs for regional and export markets.',
      target_label: 'Request Agro Data Room',
    },
    defaultTargetUrl: '/invest',
  },
  {
    slug: 'cms-goshen-ephraim',
    pageKey: 'goshen-ephraim',
    pageRoute: '/projects/goshen-ephraim',
    sectionLabelFr: 'Projet Agro n° 2 — GOSHEN-EPHRAIM Agro-Industries',
    sectionLabelEn: 'Agro Program #2 — GOSHEN-EPHRAIM Agro-Industries',
    defaultFr: {
      title: 'GOSHEN-EPHRAIM Agro-Industries — Manioc, Serres & Aquaculture RAS',
      excerpt: 'Plateau de Danyi · Phasage conditionnel A → B → B+ → C · Dividende foncier 5 % · Aquaculture RAS adossée au quota légal togolais de 10 % local.',
      body: 'Programme agro-industriel intégré combinant manioc mécanisé, maraîchage sous serre, transformation amidon/gari, énergie solaire hybride et pisciculture intensive.',
      target_label: 'Discuter d’un partenariat',
    },
    defaultEn: {
      title: 'GOSHEN-EPHRAIM Agro-Industries — Cassava, Greenhouses & RAS Aquaculture',
      excerpt: 'Danyi Plateau · Conditional phasing A → B → B+ → C · 5% land dividend · RAS aquaculture backed by Togo’s 10% local fish quota.',
      body: 'Integrated agro-industrial program combining mechanized cassava, greenhouse horticulture, starch/gari processing, hybrid solar power, and intensive aquaculture.',
      target_label: 'Discuss a partnership',
    },
    defaultTargetUrl: '/contact',
  },
  {
    slug: 'cms-invest-intro',
    pageKey: 'invest',
    pageRoute: '/invest',
    sectionLabelFr: 'Espace Investisseurs — En-tête & Data Room',
    sectionLabelEn: 'Investor Room — Header & Data Room',
    defaultFr: {
      title: 'Espace Investisseurs, Banques & Partenaires Financiers',
      excerpt: 'Accédez aux plans d’affaires vérifiés, structures de dette et de fonds propres, et modalités de participation en toute transparence.',
      body: 'HORIZONXPERT distingue strictement les financements en capital (SAS dédiées), les lignes de crédit/crédit-bail, les précommandes commerciales et les subventions d’impact.',
      target_label: 'Solliciter un accès Data Room',
    },
    defaultEn: {
      title: 'Investors, Banks & Financial Partners Hub',
      excerpt: 'Access verified business plans, debt and equity structures, and transparent participation terms.',
      body: 'HORIZONXPERT strictly separates equity participation (dedicated SPVs/SAS), credit/leasing lines, commercial pre-orders, and impact grants.',
      target_label: 'Request Data Room Access',
    },
    defaultTargetUrl: '/contact?topic=Investissement',
  },
  {
    slug: 'cms-crowdfunding-intro',
    pageKey: 'crowdfunding',
    pageRoute: '/crowdfunding',
    sectionLabelFr: 'Crowdfunding — Pilote EQUIPMALL (88 M FCFA)',
    sectionLabelEn: 'Crowdfunding — EQUIPMALL Pilot (88M FCFA)',
    defaultFr: {
      title: 'Campagne Pilote EQUIPMALL Lomé — 88 M FCFA',
      excerpt: 'Showroom hybride R+1 de 128 m² à Avédji Wessomé (Lomé) · Ouverture visée Mois 7 · 20 à 60 emplois directs projetés.',
      body: 'Participez au déploiement du premier hub physique EQUIPMALL reliant marketplace B2B/B2C, sourcing vérifié et paiement sécurisé.',
      target_label: 'Voir les paliers',
    },
    defaultEn: {
      title: 'EQUIPMALL Lomé Pilot Campaign — 88M FCFA',
      excerpt: '128 m² two-story hybrid showroom in Avédji Wessomé (Lomé) · Target opening Month 7 · 20 to 60 projected direct jobs.',
      body: 'Join the rollout of EQUIPMALL’s first physical hub combining B2B/B2C marketplace, verified sourcing, and secure escrow payments.',
      target_label: 'View tiers',
    },
    defaultTargetUrl: '/crowdfunding',
  },
  {
    slug: 'cms-press-kit',
    pageKey: 'press',
    pageRoute: '/press',
    sectionLabelFr: 'Kit Média & Presse — Présentation officielle',
    sectionLabelEn: 'Press & Media Kit — Official Overview',
    defaultFr: {
      title: 'Kit Média & Dossier Institutionnel HORIZONXPERT',
      excerpt: 'Logos officiels, biographie vérifiée du fondateur, chiffres clés et fiches écosystèmes prêts pour la presse et les partenaires.',
      body: 'Pour toute demande d’interview, accréditation ou partenariat média : horizonxpert1@gmail.com · +228 92 36 67 89.',
      target_label: 'Contacter le service presse',
    },
    defaultEn: {
      title: 'HORIZONXPERT Official Press & Media Kit',
      excerpt: 'Official logos, verified founder biography, key figures, and ecosystem fact sheets for press and partners.',
      body: 'For interviews, accreditation, or media partnerships: horizonxpert1@gmail.com · +228 92 36 67 89.',
      target_label: 'Contact press desk',
    },
    defaultTargetUrl: '/contact?topic=Presse',
  },
  {
    slug: 'cms-contact-info',
    pageKey: 'contact',
    pageRoute: '/contact',
    sectionLabelFr: 'Contact & Coordonnées officielles',
    sectionLabelEn: 'Contact & Official Coordinates',
    defaultFr: {
      title: 'Contacter HORIZONXPERT',
      excerpt: 'Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo · Email : horizonxpert1@gmail.com · WhatsApp : +228 92 36 67 89 / +228 98 67 59 20 / +223 70 07 75 81.',
      body: 'Notre équipe répond sous 24 à 48h ouvrées pour toute demande de devis, sourcing, partenariat ou dossier investisseur.',
      target_label: 'Envoyer un message',
    },
    defaultEn: {
      title: 'Contact HORIZONXPERT',
      excerpt: 'Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo · Email: horizonxpert1@gmail.com · WhatsApp: +228 92 36 67 89 / +228 98 67 59 20 / +223 70 07 75 81.',
      body: 'Our team responds within 24–48 business hours for quotes, sourcing, partnerships, or investor inquiries.',
      target_label: 'Send a message',
    },
    defaultTargetUrl: '/contact',
  },
];

interface SiteCmsContextValue {
  blocks: Record<string, PublicContentItem>;
  loaded: boolean;
  refresh: () => Promise<void>;
}

const CACHE_KEY = 'hx_site_cms_blocks_v1';

const SiteCmsContext = createContext<SiteCmsContextValue>({
  blocks: {},
  loaded: false,
  refresh: async () => {},
});

function readCachedBlocks(): Record<string, PublicContentItem> {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function SiteCmsProvider({ children }: { children: React.ReactNode }) {
  const [blocks, setBlocks] = useState<Record<string, PublicContentItem>>(() => readCachedBlocks());
  const [loaded, setLoaded] = useState(false);

  const loadBlocks = async () => {
    if (!supabase) {
      setLoaded(true);
      return;
    }
    try {
      const { data, error } = await supabase
        .from('hx_public_content_items')
        .select('id,content_type,slug,title,excerpt,body,image_url,image_alt,target_url,target_label,status,is_featured,sort_order,translations,metadata,published_at,updated_at')
        .like('slug', 'cms-%')
        .eq('status', 'published');
      if (!error && Array.isArray(data)) {
        const map: Record<string, PublicContentItem> = {};
        for (const row of data as PublicContentItem[]) {
          map[row.slug] = row;
        }
        setBlocks(map);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(map));
        } catch {
          // ignore storage quota
        }
      }
    } catch {
      // keep cache or defaults
    } finally {
      setLoaded(true);
    }
  };

  useEffect(() => {
    void loadBlocks();
  }, []);

  const value = useMemo(() => ({ blocks, loaded, refresh: loadBlocks }), [blocks, loaded]);
  return <SiteCmsContext.Provider value={value}>{children}</SiteCmsContext.Provider>;
}

export function useCmsBlock(slug: string, locale: string) {
  const { blocks } = useContext(SiteCmsContext);
  const def = CMS_PAGE_BLOCKS.find((b) => b.slug === slug);
  const row = blocks[slug];
  const lang = locale === 'en' ? 'en' : 'fr';
  const fallback = lang === 'en' ? def?.defaultEn : def?.defaultFr;
  const tr = row?.translations?.[lang] || {};

  return {
    isCustomized: Boolean(row),
    title: (tr.title || (lang === 'fr' ? row?.title : '') || fallback?.title || '').trim(),
    excerpt: (tr.excerpt || (lang === 'fr' ? row?.excerpt : '') || fallback?.excerpt || '').trim(),
    body: (tr.body || (lang === 'fr' ? row?.body : '') || fallback?.body || '').trim(),
    targetLabel: (tr.target_label || (lang === 'fr' ? row?.target_label : '') || fallback?.target_label || '').trim(),
    targetUrl: (row?.target_url || def?.defaultTargetUrl || '').trim(),
    imageUrl: (row?.image_url || def?.defaultImageUrl || '').trim(),
    imageAlt: (tr.image_alt || row?.image_alt || '').trim(),
    raw: row || null,
  };
}

export function useSiteCmsRefresh() {
  return useContext(SiteCmsContext).refresh;
}


export function routePathToSeoSlug(routePath: string): string {
  const clean = routePath.replace(/^\/+|\/+$/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `cms-seo-${clean || 'home'}`;
}

export function useCmsSeoOverride(pathname: string, locale: string) {
  const { blocks } = useContext(SiteCmsContext);
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const slug = routePathToSeoSlug(normalized);
  const row = blocks[slug];
  if (!row) return null;
  const lang = locale === 'en' ? 'en' : 'fr';
  const tr = row.translations?.[lang] || {};
  const md = (row.metadata || {}) as Record<string, unknown>;
  return {
    title: (tr.title || (lang === 'fr' ? row.title : '') || '').trim(),
    description: (tr.excerpt || (lang === 'fr' ? row.excerpt : '') || '').trim(),
    keywords: String(lang === 'en' ? md.keywords_en || '' : md.keywords_fr || row.body || '').trim(),
    ogImage: (row.image_url || '').trim(),
    noindex: typeof md.noindex === 'boolean' ? md.noindex : undefined,
  };
}

export function useCmsGeoProfile() {
  const { blocks } = useContext(SiteCmsContext);
  return blocks['cms-geo-profile'] || null;
}
