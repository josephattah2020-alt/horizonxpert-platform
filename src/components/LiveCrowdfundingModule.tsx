import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Flame,
  HeartHandshake,
  Play,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Square,
  TrendingUp,
  Users,
  Video,
  Volume2,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../lib/Language';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';

interface RewardTier {
  id: string;
  amount: number;
  title: string;
  perk: string;
}

interface AllocationRow {
  label: string;
  pct: number;
}

interface PitchSlide {
  num: number;
  kicker: string;
  title: string;
  bullets: string[];
  narration: string;
}

interface FaqItem {
  q: string;
  a: string;
}

interface PublicCampaign {
  id: string;
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  category: string;
  country: string;
  currency: string;
  organizer: string;
  goalXof: number;
  raisedXof: number;
  backersCount: number;
  daysLeft: number;
  imageUrl: string;
  videoUrl: string;
  summary: string;
  problemText: string;
  solutionText: string;
  pitchScript5min: string;
  rewards: RewardTier[];
  allocation: AllocationRow[];
  slides: PitchSlide[];
  faqs: FaqItem[];
  externalUrl: string;
  externalLabel: string;
  source: 'pitch_decks' | 'campaigns' | 'verified_v315';
}

const EQUIPMALL_V315_CAMPAIGN: PublicCampaign = {
  id: 'equipmall-mall-hybride-lome-2027',
  slug: 'equipmall-mall-hybride-lome-2027',
  tag: 'PILOTE LOMÉ 2027 · PLAN INTÉGRAL v3.15',
  title: 'EQUIPMALL — Le mall hybride de l’équipement en Afrique',
  subtitle:
    'Showroom pilote R+1 (128 m² utiles à Avédji Wessomé, Lomé) + Stock propre sélectif (35 M FCFA) + Plateforme numérique P0 pensée pour 54 pays + Garantie opposable & SAV + Programme Énergie Autonome.',
  category: 'Commerce B2B & Équipement',
  country: 'Lomé, Togo (UEMOA)',
  currency: 'FCFA',
  organizer: 'HORIZONXPERT · ATTAH Sefa Kossi Joseph (RCCM TG-LFW-01-2025-A10-00914 / NIF 1002020014)',
  goalXof: 88000000,
  raisedXof: 1000000,
  backersCount: 1,
  daysLeft: 90,
  imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  videoUrl: '',
  summary:
    'Programme d’investissement du pilote Scénario A : 88 000 000 FCFA (Édition révisée v3.15, Novembre 2026). Qualification transparente : 1 000 000 FCFA d’apport personnel promoteur engagé (500 000 FCFA disponibles + 500 000 FCFA à mobiliser). Les apports en capital associés (22 800 000 FCFA, portant les fonds propres visés à 27,0 % > plancher prêteurs 20 %), le crédit senior (55 400 000 FCFA, 120 mois, différé 24 mois, taux réf. 7,5 %) et la ligne de montée en charge (8 800 000 FCFA, 84 mois, différé 12 mois) sont RECHERCHÉS et NON ACQUIS à ce jour. Ouverture commerciale visée : Mois 7 (2027).',
  problemText:
    'En Afrique de l’Ouest, les ménages, PME, hôtels-restaurants, unités agroalimentaires et institutions peinent à identifier un fournisseur fiable, comparer des coûts rendus transparents (fret, TEC CEDEAO), obtenir une facture et une garantie opposable, puis sécuriser la livraison, l’installation et le service après-vente.',
  solutionText:
    'EQUIPMALL combine trois fonctions complémentaires : (1) vente directe sur un stock propre sélectif de 35 M FCFA exposé dans un showroom pilote R+1 à Avédji Wessomé (RDC 48 m² + R+1 80 m² = 128 m² utiles sur parcelle 300 m², ossature prévue pour R+2), (2) intermédiation et plateforme numérique P0 conçue pour 54 pays (catalogue, RFQ, passeport équipement) sans immobiliser un stock exhaustif, et (3) services de cycle de vie (garantie opposable, techniciens SAV agréés, Programme Énergie Autonome).',
  pitchScript5min:
    'Bonjour, je suis Sefa Kossi Joseph Attah, fondateur d’HORIZONXPERT et promoteur d’EQUIPMALL : le mall hybride de l’équipement en Afrique. Depuis 2018 entre le Mali et le Togo, avec SEFA GLOBAL SERVICES puis HORIZONXPERT, nous répondons à un blocage concret : trouver un équipement fiable, à coût rendu transparent, livré et garanti avec un vrai service après-vente. EQUIPMALL réunit un showroom pilote R+1 de 128 mètres carrés utiles à Avédji Wessomé à Lomé, un stock initial en pleine propriété de 35 millions de francs CFA, une plateforme numérique P0 pensée pour 54 pays africains, une garantie opposable avec SAV et notre Programme Énergie Autonome. Notre traction terrain est documentée : 621 contacts qualifiés en 50 jours lors de l’étude CUBE 2023, 41 demandes qualifiées au registre, 73 millions livrés à la mine SEMOS au Mali, ainsi que des références comme ALIMA et Biomédicalis. Le programme d’investissement du pilote Scénario A s’élève exactement à 88 millions de francs CFA, dont 35 millions de stock initial et 32 millions de travaux R+1. En toute transparence : mon apport engagé est de 1 million de francs CFA ; nous recherchons 22,8 millions de capital associés après transformation en SAS et 64,2 millions de crédits, aucun de ces financements recherchés n’étant encore acquis. Sur le plan arbitré 2027–2036, sans jamais confondre GMV et chiffre d’affaires, EQUIPMALL vise 52,27 millions de chiffre d’affaires sur 6 mois en 2027 jusqu’à 317,91 millions en 2036, un DSCR minimum de 1,61, une VAN de plus 21,44 millions à 12 pour cent, un TRI de 16,7 pour cent et 20 emplois directs dès l’ouverture jusqu’à 42 à 60 en 2036. Merci pour votre intérêt.',
  rewards: [
    {
      id: 'tier-soutien-pionnier',
      amount: 50000,
      title: 'Soutien Pionnier EQUIPMALL (Don avec contrepartie)',
      perk: 'Inscription au Mur des Pionniers du showroom Avédji Wessomé + invitation à l’inauguration (Mois 7) + bon d’achat 25 000 FCFA sur le catalogue EQUIPMALL.',
    },
    {
      id: 'tier-precommande-pro',
      amount: 250000,
      title: 'Précommande Équipement & Énergie Autonome',
      perk: 'Avoir intégral de 250 000 FCFA utilisable sur un équipement pro, électroménager ou kit Énergie Autonome + priorité livraison & diagnostic SAV gratuit 12 mois.',
    },
    {
      id: 'tier-sponsor-b2b',
      amount: 1000000,
      title: 'Partenaire Vitrine & Sponsoring B2B (Marque / Fournisseur)',
      perk: 'Espace de démonstration 6 mois au showroom R+1 (128 m² utiles) + mise en avant prioritaire sur la plateforme EQUIPMALL (non dilutif).',
    },
    {
      id: 'tier-eoi-investisseur',
      amount: 5000000,
      title: 'Manifestation d’Intérêt Investisseur / Associé (Placement privé SAS)',
      perk: 'Accès Data Room complète (Plan Intégral v3.15 de 127 pages, modèle 2027–2036, proformas 2026) pour discussion bilatérale sur l’enveloppe de 22,8 M FCFA recherchée après passage en SAS.',
    },
  ],
  allocation: [
    { label: 'Stock initial en pleine propriété (35 000 000 FCFA — 70 % pro, 20 % électroménager, 10 % nouvelles marques)', pct: 39.8 },
    { label: 'Travaux & aménagement Showroom R+1 Avédji Wessomé (32 000 000 FCFA)', pct: 36.4 },
    { label: 'Trésorerie de démarrage & réserve imprévus (10 000 000 FCFA)', pct: 11.4 },
    { label: 'Numérique, plateforme P0 & informatique (6 000 000 FCFA)', pct: 6.8 },
    { label: 'Mobilier, études techniques & lancement (5 000 000 FCFA)', pct: 5.7 },
  ],
  slides: [
    {
      num: 1,
      kicker: 'VISION & IDENTITÉ',
      title: 'EQUIPMALL : Le mall hybride de l’équipement en Afrique',
      bullets: [
        'Porté par HORIZONXPERT (Lomé, RCCM TG-LFW-01-2025-A10-00914) et adossé à SEFA GLOBAL SERVICES (Bamako, 2019)',
        'Marque EQUIPMALL déposée OAPI couvrant 17 pays africains',
        'Showroom pilote R+1 à Avédji Wessomé (128 m² utiles, parcelle 300 m², ossature R+2) + plateforme P0 pensée pour 54 pays',
      ],
      narration:
        'EQUIPMALL est le mall hybride de l’équipement en Afrique, porté par HORIZONXPERT à Lomé avec une marque déposée OAPI dans 17 pays, associant un showroom pilote R+1 de 128 mètres carrés utiles et une plateforme numérique pensée pour 54 pays.',
    },
    {
      num: 2,
      kicker: 'TRACTION DOCUMENTÉE (2018–2026)',
      title: 'Une demande terrain validée avant même l’ouverture',
      bullets: [
        '621 contacts qualifiés en 50 jours (étude CUBE 2023 Mali / Togo) et 41 demandes qualifiées au registre',
        'Références B2B : SEMOS mines Mali (73 000 000 FCFA), ONG ALIMA, Biomédicalis, factures LKA (1,8 M) & Ouadiour (1,7 M)',
        'Proformas 2026 à coût rendu : restaurant Lomé (42 / 75,8 / 109 M FCFA), agroalimentaire (9,6 à 24 M), électricité-plomberie (8 M)',
      ],
      narration:
        'La demande est documentée depuis 2018 : 621 contacts qualifiés en 50 jours lors de l’étude CUBE 2023, 41 demandes qualifiées, 73 millions livrés à la mine SEMOS au Mali et des proformas 2026 à coût rendu jusqu’à 109 millions.',
    },
    {
      num: 3,
      kicker: 'MODÈLE & DIFFÉRENCIATION',
      title: 'Stock sélectif, Garantie opposable & Programme Énergie Autonome',
      bullets: [
        'Stock propre sélectif de 35 M FCFA (70 % pro 24,5 M, 20 % électroménager 7 M, 10 % nouvelles marques 3,5 M)',
        'Sourcing à coût rendu (fret, TEC CEDEAO), marges cibles affichées 8–22 %, garantie opposable et techniciens SAV agréés',
        '5 segments adressés : ménages, PME/pro, institutions & marchés publics, revendeurs/grossistes et programmes employés (B2E)',
      ],
      narration:
        'EQUIPMALL réunit un stock propre sélectif de 35 millions de francs CFA, un sourcing à coût rendu transparent, une garantie opposable servie par des techniciens agréés et un Programme Énergie Autonome.',
    },
    {
      num: 4,
      kicker: 'PROGRAMME PILOTE (SCÉNARIO A)',
      title: '88 000 000 FCFA structurés en 4 lignes transparentes',
      bullets: [
        'Emplois : Stock 35 M (39,8 %) · Travaux R+1 32 M (36,4 %) · Trésorerie 10 M (11,4 %) · Numérique 6 M (6,8 %) · Mobilier & lancement 5 M (5,7 %)',
        'Fonds propres visés 27,0 % (> plancher 20 %) : 1 M FCFA promoteur engagé + 22,8 M FCFA capital associés (recherché, non acquis)',
        'Dette sollicitée (non acquise) : Crédit senior 55,4 M (120 mois, différé 24 mois, 7,5 %) + Ligne 8,8 M (84 mois, différé 12 mois)',
      ],
      narration:
        'Le programme pilote Scénario A s’élève à 88 millions de francs CFA, avec 27 pour cent de fonds propres visés : 1 million engagé par le promoteur, 22,8 millions de capital recherchés et 64,2 millions de crédits sollicités.',
    },
    {
      num: 5,
      kicker: 'TRAJECTOIRE FINANCIÈRE & IMPACT (2027–2036)',
      title: 'Rentabilité prouvée, DSCR 1,61 et 20 à 60 emplois directs',
      bullets: [
        'CA arbitré (GMV jamais comptée en CA) : 52,27 M FCFA (2027, 6 mois) → 237,59 M (2031) → 317,91 M FCFA (2036)',
        'EBITDA : 7,33 M FCFA (2027) → 45,52 M FCFA (2036) · Résultat net 2031 : 13,93 M FCFA',
        'DSCR min 1,61 en 2029 (covenant 1,30) · VAN (12 %) +21,44 M FCFA · TRI 16,7 % · 20 emplois salariés en 2027 (dont 5 tech) → 42–60 en 2036',
      ],
      narration:
        'Sur le plan arbitré 2027 à 2036 sans jamais confondre GMV et chiffre d’affaires, EQUIPMALL vise 52,27 millions en 2027 jusqu’à 317,91 millions en 2036, un DSCR minimum de 1,61, un TRI de 16,7 pour cent et 20 à 60 emplois directs.',
    },
    {
      num: 6,
      kicker: 'GOUVERNANCE & CONDITIONS SUSPENSIVES',
      title: 'Discipline juridique avant tout décaissement',
      bullets: [
        'Transformation d’HORIZONXPERT en SAS avec pacte d’associés obligatoire avant toute entrée au capital',
        'Sécurisation foncière écrite & convention notariée 20 ans (Avédji Wessomé) ou replis B/C/D/locatif avant travaux',
        'Garanties proposées : convention notariée 20 ans, nantissement du stock (35 M), assurances · Contact : +228 92 36 67 89',
      ],
      narration:
        'Avant tout décaissement, trois conditions suspensives protègent les partenaires : passage d’HORIZONXPERT en SAS avec pacte d’associés, sécurisation foncière notariée du site pilote et offres fermes de crédit.',
    },
  ],
  faqs: [
    {
      q: 'Les financements de 22,8 M FCFA (capital) et 64,2 M FCFA (crédits) sont-ils déjà acquis ?',
      a: 'Non. Conformément à la grille de qualification du Plan Intégral v3.15, seul l’apport personnel du promoteur (1 000 000 FCFA : 500 000 disponibles + 500 000 à mobiliser) est engagé. Les apports en capital (22,8 M) et crédits (55,4 M + 8,8 M) sont recherchés et non acquis à ce jour.',
    },
    {
      q: 'Quelles sont les conditions suspensives avant travaux et entrée en capital ?',
      a: '(1) Transformation d’HORIZONXPERT en SAS avec pacte d’associés avant toute entrée au capital ; (2) Accord écrit et convention notariée 20 ans sur la parcelle d’Avédji Wessomé (ou activation d’un plan de repli B/C/D/locatif) avant tout travaux ; (3) Offres fermes de crédit.',
    },
    {
      q: 'Les précommandes et soutiens ici constituent-ils un appel public à l’épargne (UEMOA) ?',
      a: 'Non. Les dons avec contreparties, précommandes d’équipements et parrainages vitrine B2B sont des opérations commerciales ou de mécénat sans émission de titres. Toute prise de participation en capital (cible 22,8 M FCFA) se traite uniquement en placement privé bilatéral après création de la SAS.',
    },
    {
      q: 'Quelle est la formation et l’expérience du promoteur ?',
      a: 'ATTAH Sefa Kossi Joseph exerce l’intermédiation d’équipements depuis 2018 (SEFA GLOBAL SERVICES au Mali dès 2019, EQUIPEMENTAFRIQUE, HORIZONXPERT au Togo). Parcours : DEUG 2, Van Duyse Entrepreneurial Leadership Institute, FAIEJ, FETAPH-ANPE, TEF-PNUD, AgauRà8 CUBE et GAIN (AFREXIMBANK).',
    },
  ],
  externalUrl: ECOSYSTEM_URLS.equipmall,
  externalLabel: 'Ouvrir EQUIPMALL Live',
  source: 'verified_v315',
};

function fmtXof(n: number): string {
  return `${Math.round(n || 0).toLocaleString('fr-FR')} FCFA`;
}

function getEmbedUrl(raw: string): string {
  const url = (raw || '').trim();
  if (!url) return '';
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return url;
}

export default function LiveCrowdfundingModule(_props: { onSelectForAi?: (c: { title: string; sector?: string; summary?: string; budgetXof?: number }) => void }) {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const [campaigns, setCampaigns] = useState<PublicCampaign[]>([EQUIPMALL_V315_CAMPAIGN]);
  const [selectedId, setSelectedId] = useState<string>(EQUIPMALL_V315_CAMPAIGN.id);
  const [activeTab, setActiveTab] = useState<'overview' | 'finance' | 'traction' | 'rewards' | 'faq'>('overview');
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [speaking, setSpeaking] = useState<boolean>(false);

  // Formulaire de contribution / précommande / manifestation d'intérêt
  const [selectedTierId, setSelectedTierId] = useState<string>(EQUIPMALL_V315_CAMPAIGN.rewards[0].id);
  const [pledgeType, setPledgeType] = useState<string>('precommande');
  const [amount, setAmount] = useState<string>('250000');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string>('');
  const [copyMsg, setCopyMsg] = useState<string>('');

  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    async function loadPublicCampaigns() {
      const sb = supabase;
      if (!sb) return;
      const merged: PublicCampaign[] = [];
      const seenSlugs = new Set<string>();

      // 1. Priorité aux Pitch Decks publiés (V6.0)
      const { data: decks } = await sb
        .from('hx_crowdfunding_pitch_decks')
        .select('*')
        .eq('is_published', true)
        .order('updated_at', { ascending: false });

      if (decks && decks.length > 0) {
        for (const d of decks as any[]) {
          const slug = String(d.slug || d.id);
          seenSlugs.add(slug);
          const isEquipmall = slug.includes('equipmall');
          merged.push({
            id: String(d.id || slug),
            slug,
            tag: isEquipmall ? 'PILOTE LOMÉ 2027 · PLAN INTÉGRAL v3.15' : String(d.category || 'HORIZONXPERT LIVE'),
            title: String(d.title || EQUIPMALL_V315_CAMPAIGN.title),
            subtitle: String(d.subtitle || EQUIPMALL_V315_CAMPAIGN.subtitle),
            category: String(d.category || 'Projet HORIZONXPERT'),
            country: String(d.country || 'Togo (UEMOA)'),
            currency: String(d.currency || 'FCFA'),
            organizer: String(d.organizer_name || EQUIPMALL_V315_CAMPAIGN.organizer),
            goalXof: Number(d.goal_amount) || 88000000,
            raisedXof: Number(d.raised_amount) || 0,
            backersCount: Number(d.backers_count) || 0,
            daysLeft: Number(d.days_left) || 60,
            imageUrl: String(d.cover_image_url || EQUIPMALL_V315_CAMPAIGN.imageUrl),
            videoUrl: String(d.video_url || ''),
            summary: String(d.summary || EQUIPMALL_V315_CAMPAIGN.summary),
            problemText: String(d.problem_text || EQUIPMALL_V315_CAMPAIGN.problemText),
            solutionText: String(d.solution_text || EQUIPMALL_V315_CAMPAIGN.solutionText),
            pitchScript5min: String(d.pitch_script_5min || EQUIPMALL_V315_CAMPAIGN.pitchScript5min),
            rewards: Array.isArray(d.rewards_json) && d.rewards_json.length ? d.rewards_json : EQUIPMALL_V315_CAMPAIGN.rewards,
            allocation: Array.isArray(d.allocation_json) && d.allocation_json.length ? d.allocation_json : EQUIPMALL_V315_CAMPAIGN.allocation,
            slides: Array.isArray(d.slides_json) && d.slides_json.length ? d.slides_json : EQUIPMALL_V315_CAMPAIGN.slides,
            faqs: Array.isArray(d.faq_json) && d.faq_json.length ? d.faq_json : EQUIPMALL_V315_CAMPAIGN.faqs,
            externalUrl: slug.includes('nenyo') ? ECOSYSTEM_URLS.nenyo : ECOSYSTEM_URLS.equipmall,
            externalLabel: slug.includes('nenyo') ? 'Ouvrir NENYO Live' : 'Ouvrir EQUIPMALL Live',
            source: 'pitch_decks',
          });
        }
      }

      // 2. Compléter avec les autres campagnes actives de hx_crowdfunding_campaigns (hors doublon EQUIPMALL)
      const { data: legacy } = await sb
        .from('hx_crowdfunding_campaigns')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (legacy && legacy.length > 0) {
        for (const r of legacy as any[]) {
          const rid = String(r.id || '');
          const isEq = rid.includes('equipmall');
          if (isEq && Array.from(seenSlugs).some((s) => s.includes('equipmall'))) continue;
          if (seenSlugs.has(rid)) continue;
          seenSlugs.add(rid);
          merged.push({
            id: rid,
            slug: rid,
            tag: String(r.tag || 'CAMPAGNE LIVE'),
            title: String(fr ? r.title_fr || rid : r.title_en || r.title_fr || rid),
            subtitle: String(fr ? r.desc_fr || '' : r.desc_en || r.desc_fr || ''),
            category: rid.includes('nenyo') ? 'OS Territorial' : 'Écosystème HORIZONXPERT',
            country: 'Togo · Afrique de l’Ouest',
            currency: 'FCFA',
            organizer: 'HORIZONXPERT · Lomé',
            goalXof: Number(r.goal_xof) || 10000000,
            raisedXof: Number(r.raised_xof) || 0,
            backersCount: Number(r.backers_count) || 0,
            daysLeft: Number(r.days_left) || 45,
            imageUrl: String(r.image_url || EQUIPMALL_V315_CAMPAIGN.imageUrl),
            videoUrl: String(r.video_url || ''),
            summary: String(fr ? r.desc_fr || '' : r.desc_en || r.desc_fr || ''),
            problemText: EQUIPMALL_V315_CAMPAIGN.problemText,
            solutionText: String(fr ? r.desc_fr || '' : r.desc_en || r.desc_fr || ''),
            pitchScript5min: String(fr ? r.desc_fr || '' : r.desc_en || r.desc_fr || ''),
            rewards: EQUIPMALL_V315_CAMPAIGN.rewards,
            allocation: EQUIPMALL_V315_CAMPAIGN.allocation,
            slides: EQUIPMALL_V315_CAMPAIGN.slides,
            faqs: EQUIPMALL_V315_CAMPAIGN.faqs,
            externalUrl: rid.includes('nenyo') ? ECOSYSTEM_URLS.nenyo : ECOSYSTEM_URLS.equipmall,
            externalLabel: rid.includes('nenyo') ? 'Ouvrir NENYO Live' : 'Ouvrir EQUIPMALL Live',
            source: 'campaigns',
          });
        }
      }

      if (active && merged.length > 0) {
        setCampaigns(merged);
        setSelectedId(merged[0].id);
      }
    }
    void loadPublicCampaigns();
    return () => {
      active = false;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [fr]);

  const current = useMemo(
    () => campaigns.find((c) => c.id === selectedId) || campaigns[0] || EQUIPMALL_V315_CAMPAIGN,
    [campaigns, selectedId]
  );

  const pct = Math.min(100, Math.round((current.raisedXof / Math.max(1, current.goalXof)) * 1000) / 10);
  const remaining = Math.max(0, current.goalXof - current.raisedXof);
  const currentSlide = current.slides[slideIdx] || current.slides[0];
  const embedVideo = getEmbedUrl(current.videoUrl);

  const shareBaseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/projects?campaign=${encodeURIComponent(current.slug)}`
      : `https://horizonxpert-portal.phattah6.workers.dev/projects?campaign=${encodeURIComponent(current.slug)}`;

  function trackGtm(eventName: string, channel: string) {
    try {
      const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: eventName,
        campaign_slug: current.slug,
        campaign_title: current.title,
        channel,
      });
    } catch {
      // ignore
    }
  }

  function selectCampaign(c: PublicCampaign) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
    setSelectedId(c.id);
    setSlideIdx(0);
    setActiveTab('overview');
    if (c.rewards[0]) {
      setSelectedTierId(c.rewards[0].id);
      setAmount(String(c.rewards[0].amount));
    }
    detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function toggleVoicePitch() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const text = currentSlide?.narration || current.pitchScript5min;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = fr ? 'fr-FR' : 'en-US';
    utter.rate = 0.98;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  }

  function copyUtmLink(source: string) {
    const utm = `${shareBaseUrl}&utm_source=${source}&utm_medium=social&utm_campaign=${encodeURIComponent(current.slug)}`;
    void navigator.clipboard?.writeText(utm);
    trackGtm('hx_campaign_share_copy', source);
    setCopyMsg(`Lien UTM (${source}) copié !`);
    setTimeout(() => setCopyMsg(''), 2500);
  }

  async function submitPledge(e: FormEvent) {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim()) {
      setFeedback('Veuillez renseigner votre nom complet et votre email.');
      return;
    }
    setSubmitting(true);
    setFeedback('');
    const numAmount = Math.max(1000, Number(amount) || 0);
    const sb = supabase;
    try {
      if (sb) {
        const res = await sb.from('hx_v5_funding_pledges').insert({
          campaign_id: current.slug,
          pledge_type: pledgeType,
          amount_xof: numAmount,
          contributor_name: donorName.trim(),
          contributor_email: donorEmail.trim(),
          contributor_phone: donorPhone.trim(),
          notes: note.trim(),
          status: 'pending_verification',
        });
        if (res.error) {
          await sb.from('hx_v4_dataroom_requests').insert({
            project_slug: current.slug,
            full_name: donorName.trim(),
            email: donorEmail.trim(),
            phone: donorPhone.trim(),
            organization: pledgeType,
            message: `Engagement ${fmtXof(numAmount)} (${pledgeType}) — ${note.trim()}`,
          });
        }
      }
      trackGtm('hx_crowdfunding_pledge_submit', pledgeType);
      setFeedback(
        `Engagement enregistré (${fmtXof(numAmount)}) en statut "En attente de validation". L’équipe HORIZONXPERT vous contactera sur ${donorEmail.trim()} pour confirmation écrite et suivi.`
      );
      setDonorName('');
      setDonorEmail('');
      setDonorPhone('');
      setNote('');
    } catch {
      setFeedback('Enregistrement temporairement indisponible. Contact direct : horizonxpert1@gmail.com / +228 92 36 67 89.');
    } finally {
      setSubmitting(false);
    }
  }

  const shareText = encodeURIComponent(
    `${current.title} — Objectif ${fmtXof(current.goalXof)} (Pilote Lomé 2027 · HORIZONXPERT)`
  );
  const waHref = `https://wa.me/?text=${shareText}%20${encodeURIComponent(`${shareBaseUrl}&utm_source=whatsapp&utm_medium=social`)}`;
  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${shareBaseUrl}&utm_source=facebook&utm_medium=social`)}`;
  const liHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${shareBaseUrl}&utm_source=linkedin&utm_medium=social`)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(`${shareBaseUrl}&utm_source=x&utm_medium=social`)}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, width: '100%', maxWidth: '100%' }}>
      {/* 1. RAIL HORIZONTAL GLISSABLE DES CAMPAGNES CLIQUABLES (STYLE GOFUNDME / ULULE) */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <div>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#087a5b', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              CAMPAGNES OUVERTES · GLISSER & CLIQUER
            </span>
            <h2 style={{ margin: '2px 0 0', fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)', color: '#071b3a' }}>
              Projets financés & dossiers investisseurs en direct
            </h2>
          </div>
          <span style={{ fontSize: 12, color: '#475569', fontWeight: 600 }}>
            {campaigns.length} {campaigns.length > 1 ? 'campagnes actives' : 'campagne phare active'} · Glisser ↔
          </span>
        </div>

        <div className="hx61-rail" role="list">
          {campaigns.map((c) => {
            const cPct = Math.min(100, Math.round((c.raisedXof / Math.max(1, c.goalXof)) * 1000) / 10);
            const isSel = c.id === current.id;
            return (
              <article
                key={c.id}
                role="listitem"
                onClick={() => selectCampaign(c)}
                className={`hx61-rail-card hx61-crowd-card ${isSel ? 'is-selected' : ''}`}
              >
                <div className="hx61-crowd-cover">
                  <img src={c.imageUrl} alt={c.title} loading="lazy" />
                  <span className="hx61-crowd-badge">{c.tag}</span>
                </div>
                <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#c8943e', textTransform: 'uppercase' }}>
                    {c.category} · {c.country}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 15.5, lineHeight: 1.3, color: '#071b3a' }}>{c.title}</h3>
                  <div className="hx61-progress-track">
                    <div className="hx61-progress-fill" style={{ width: `${Math.max(cPct, 2)}%` }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: '#334155' }}>
                    <span>
                      <strong style={{ color: '#087a5b' }}>{fmtXof(c.raisedXof)}</strong> engagés
                    </span>
                    <span>
                      Objectif <strong>{fmtXof(c.goalXof)}</strong>
                    </span>
                  </div>
                  <button
                    type="button"
                    className="hx61-btn-primary"
                    style={{ marginTop: 'auto', padding: '9px 12px', fontSize: 13 }}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      selectCampaign(c);
                    }}
                  >
                    <Flame size={14} /> Voir le dossier & Contribuer
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 2. PAGE CAMPAGNE COMPLÈTE TYPE GOFUNDME / ULULE (ZERO DÉBORDEMENT MOBILE) */}
      <div ref={detailRef} className="hx61-detail-shell">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ecfdf5', color: '#047857', fontSize: 11.5, fontWeight: 800, padding: '4px 10px', borderRadius: 999 }}>
              <ShieldCheck size={13} /> {current.tag}
            </span>
            <h2 style={{ margin: '8px 0 4px', fontSize: 'clamp(1.25rem, 2.8vw, 1.75rem)', color: '#071b3a', lineHeight: 1.25 }}>
              {current.title}
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: '#475569' }}>{current.subtitle}</p>
          </div>
          <a
            href={current.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hx61-btn-emerald"
            style={{ textDecoration: 'none' }}
          >
            {current.externalLabel} <ExternalLink size={14} />
          </a>
        </div>

        <div className="hx61-detail-grid">
          {/* COLONNE GAUCHE : PITCH DIAPORAMA + VOIX + ONGLETS COMPACTS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
            {/* LECTEUR VIDÉO OU DIAPORAMA NARRÉ 6 SLIDES */}
            <div style={{ background: '#071b3a', color: '#ffffff', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Video size={14} /> {embedVideo ? 'VIDÉO PITCH OFFICIELLE' : `PITCH DIAPORAMA INTERACTIF · SLIDE ${slideIdx + 1}/${current.slides.length}`}
                </span>
                <button
                  type="button"
                  onClick={toggleVoicePitch}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: 0,
                    background: speaking ? '#dc2626' : '#087a5b',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 12,
                    cursor: 'pointer',
                  }}
                >
                  {speaking ? <Square size={12} /> : <Volume2 size={13} />}
                  {speaking ? 'Arrêter la voix' : 'Écouter le pitch (Voix IA)'}
                </button>
              </div>

              {embedVideo ? (
                <div style={{ position: 'relative', paddingTop: '56.25%', borderRadius: 12, overflow: 'hidden', background: '#000' }}>
                  <iframe
                    src={embedVideo}
                    title={current.title}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                    allowFullScreen
                  />
                </div>
              ) : (
                currentSlide && (
                  <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 12, padding: 16 }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: '#fbbf24', letterSpacing: '0.06em' }}>{currentSlide.kicker}</div>
                    <h3 style={{ margin: '4px 0 10px', fontSize: 17, color: '#ffffff' }}>{currentSlide.title}</h3>
                    <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5, color: '#e2e8f0', lineHeight: 1.5 }}>
                      {currentSlide.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )
              )}

              {!embedVideo && current.slides.length > 1 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i === 0 ? current.slides.length - 1 : i - 1))}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.22)', background: 'transparent', color: '#fff', fontSize: 12, cursor: 'pointer' }}
                  >
                    <ChevronLeft size={14} /> Précédent
                  </button>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {current.slides.map((s, idx) => (
                      <button
                        key={s.num}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setSlideIdx(idx)}
                        style={{
                          width: idx === slideIdx ? 22 : 8,
                          height: 8,
                          borderRadius: 999,
                          border: 0,
                          background: idx === slideIdx ? '#fbbf24' : 'rgba(255,255,255,0.32)',
                          cursor: 'pointer',
                          transition: 'all 0.18s',
                        }}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % current.slides.length)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.22)', background: 'transparent', color: '#fff', fontSize: 12, cursor: 'pointer' }}
                  >
                    Suivant <ChevronRight size={14} />
                  </button>
                </div>
              )}
            </div>

            {/* BARRE D'ONGLETS GLISSABLE HORIZONTALEMENT (ÉVITE LE MUR VERTICAL) */}
            <div className="hx61-tabs-rail" role="tablist">
              {[
                { id: 'overview', label: 'Présentation & Modèle' },
                { id: 'finance', label: 'Budget 88 M & Finances' },
                { id: 'traction', label: 'Traction & Preuves' },
                { id: 'rewards', label: 'Paliers & Contreparties' },
                { id: 'faq', label: 'Conditions & FAQ' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`hx61-tab-btn ${activeTab === t.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* CONTENU DE L'ONGLET ACTIF */}
            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 14, padding: 16, fontSize: 13.8, lineHeight: 1.65, color: '#1e293b' }}>
              {activeTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <strong style={{ color: '#071b3a' }}>Synthèse & qualification financière</strong>
                    <p style={{ margin: '4px 0 0' }}>{current.summary}</p>
                  </div>
                  <div>
                    <strong style={{ color: '#071b3a' }}>Problématique résolue</strong>
                    <p style={{ margin: '4px 0 0' }}>{current.problemText}</p>
                  </div>
                  <div>
                    <strong style={{ color: '#071b3a' }}>Solution EQUIPMALL</strong>
                    <p style={{ margin: '4px 0 0' }}>{current.solutionText}</p>
                  </div>
                  <div style={{ fontSize: 12.5, color: '#475569', borderTop: '1px solid #e2e8f0', paddingTop: 10 }}>
                    <strong>Porteur :</strong> {current.organizer}
                  </div>
                </div>
              )}

              {activeTab === 'finance' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="hx61-kpi-grid">
                    <div className="hx61-kpi-box">
                      <small style={{ color: '#64748b' }}>Programme Pilote</small>
                      <div style={{ fontWeight: 800, color: '#071b3a', fontSize: 15 }}>88 000 000 FCFA</div>
                    </div>
                    <div className="hx61-kpi-box">
                      <small style={{ color: '#64748b' }}>CA visé 2027 → 2036</small>
                      <div style={{ fontWeight: 800, color: '#087a5b', fontSize: 15 }}>52,27 M → 317,91 M</div>
                    </div>
                    <div className="hx61-kpi-box">
                      <small style={{ color: '#64748b' }}>DSCR min (2029)</small>
                      <div style={{ fontWeight: 800, color: '#071b3a', fontSize: 15 }}>1,61 (covenant 1,30)</div>
                    </div>
                    <div className="hx61-kpi-box">
                      <small style={{ color: '#64748b' }}>VAN (12 %) / TRI</small>
                      <div style={{ fontWeight: 800, color: '#087a5b', fontSize: 15 }}>+21,44 M / 16,7 %</div>
                    </div>
                  </div>
                  <div>
                    <strong style={{ color: '#071b3a', display: 'block', marginBottom: 8 }}>Répartition exacte des 5 emplois (Scénario A)</strong>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {current.allocation.map((row, idx) => (
                        <div key={idx}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 3 }}>
                            <span>{row.label}</span>
                            <strong>{row.pct} %</strong>
                          </div>
                          <div className="hx61-progress-track">
                            <div className="hx61-progress-fill" style={{ width: `${Math.min(100, row.pct)}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: 10, fontSize: 12.5, color: '#92400e' }}>
                    <strong>Qualification stricte :</strong> Apport promoteur engagé 1 000 000 FCFA (500 000 disponibles + 500 000 à mobiliser). Capital associés recherché 22,8 M FCFA (fonds propres visés 27,0 %), crédit senior sollicité 55,4 M FCFA (120 mois, différé 24 mois, 7,5 %) et ligne montée en charge 8,8 M FCFA — <strong>recherchés, non acquis</strong>. La GMV n’est jamais comptabilisée en chiffre d’affaires.
                  </div>
                </div>
              )}

              {activeTab === 'traction' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <strong style={{ color: '#071b3a' }}>Preuves terrain documentées (2018–2026)</strong>
                  <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <li><strong>621 contacts qualifiés en 50 jours</strong> lors de l’étude CUBE 2023 (Mali / Togo) et <strong>41 demandes qualifiées</strong> au registre.</li>
                    <li><strong>Références B2B réelles :</strong> mine SEMOS au Mali (<strong>73 000 000 FCFA</strong>), ONG ALIMA, Biomédicalis, factures LKA (1,8 M FCFA) et Ouadiour (1,7 M FCFA).</li>
                    <li><strong>Proformas 2026 à coût rendu :</strong> équipement restaurant Lomé (42 / 75,8 / 109 M FCFA), agroalimentaire (9,6 / 14,6 / 24 M FCFA), électricité-plomberie (8 M FCFA).</li>
                    <li><strong>Emplois projetés :</strong> 20 emplois directs salariés à l’ouverture (2027, dont 5 numérique & cybersécurité), 32 en 2031, 42 à 60 en 2036.</li>
                  </ul>
                </div>
              )}

              {activeTab === 'rewards' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{ fontSize: 12.5, color: '#475569' }}>
                    Cliquez sur un palier pour pré-remplir le formulaire d’engagement ci-contre :
                  </span>
                  {current.rewards.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      className={`hx61-tier-card ${selectedTierId === tier.id ? 'is-active' : ''}`}
                      onClick={() => {
                        setSelectedTierId(tier.id);
                        setAmount(String(tier.amount));
                        setPledgeType(tier.amount >= 5000000 ? 'manifestation_interet_sas' : tier.amount >= 250000 ? 'precommande' : 'don_contrepartie');
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <strong style={{ color: '#071b3a', fontSize: 14 }}>{tier.title}</strong>
                        <span style={{ background: '#071b3a', color: '#fff', fontSize: 12, fontWeight: 800, padding: '3px 9px', borderRadius: 999, whiteSpace: 'nowrap' }}>
                          {fmtXof(tier.amount)}
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: 12.8, color: '#334155' }}>{tier.perk}</p>
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'faq' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {current.faqs.map((item, idx) => (
                    <div key={idx} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, padding: 12 }}>
                      <strong style={{ color: '#071b3a', display: 'block', marginBottom: 4 }}>{item.q}</strong>
                      <p style={{ margin: 0, fontSize: 13, color: '#334155' }}>{item.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* KIT PARTAGE RÉSEAUX SOCIAUX & CAMPAGNES UTM / GTM */}
            <div style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 14, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                <strong style={{ fontSize: 13, color: '#071b3a', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Share2 size={14} /> Partager cette campagne (liens UTM trackés GTM)
                </strong>
                {copyMsg && <span style={{ fontSize: 12, fontWeight: 700, color: '#087a5b' }}>{copyMsg}</span>}
              </div>
              <div className="hx61-share-row">
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="hx61-share-btn" onClick={() => trackGtm('hx_share_click', 'whatsapp')}>
                  WhatsApp
                </a>
                <a href={fbHref} target="_blank" rel="noopener noreferrer" className="hx61-share-btn" onClick={() => trackGtm('hx_share_click', 'facebook')}>
                  Facebook
                </a>
                <a href={liHref} target="_blank" rel="noopener noreferrer" className="hx61-share-btn" onClick={() => trackGtm('hx_share_click', 'linkedin')}>
                  LinkedIn
                </a>
                <a href={xHref} target="_blank" rel="noopener noreferrer" className="hx61-share-btn" onClick={() => trackGtm('hx_share_click', 'x')}>
                  X / Twitter
                </a>
                <button type="button" className="hx61-share-btn" onClick={() => copyUtmLink('google_ads')}>
                  <Copy size={13} /> Copier lien Google / SEO
                </button>
              </div>
            </div>
          </div>

          {/* COLONNE DROITE : COMPTEUR TRANSPARENT + FORMULAIRE D'ENGAGEMENT (100% RESPONSIVE) */}
          <div style={{ background: '#f8fafc', border: '1px solid #dbe3ed', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 14, minWidth: 0 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: '#087a5b' }}>{fmtXof(current.raisedXof)}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>{pct} %</span>
              </div>
              <div style={{ fontSize: 12.5, color: '#475569', margin: '2px 0 8px' }}>
                engagés sur un objectif pilote de <strong style={{ color: '#071b3a' }}>{fmtXof(current.goalXof)}</strong>
              </div>
              <div className="hx61-progress-track">
                <div className="hx61-progress-fill" style={{ width: `${Math.max(pct, 2)}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 12.5, color: '#334155' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Users size={13} /> <strong>{current.backersCount}</strong> engagé (promoteur)
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <TrendingUp size={13} /> Reste : <strong>{fmtXof(remaining)}</strong>
                </span>
              </div>
            </div>

            <form onSubmit={submitPledge} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontWeight: 800, fontSize: 14.5, color: '#071b3a', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <HeartHandshake size={16} color="#087a5b" /> Soutenir, précommander ou demander la Data Room
              </div>

              <select className="hx61-input" value={pledgeType} onChange={(e) => setPledgeType(e.target.value)}>
                <option value="don_contrepartie">Soutien / Don avec contrepartie (hors APE)</option>
                <option value="precommande">Précommande d’équipement / Énergie Autonome</option>
                <option value="sponsoring_b2b">Parrainage Vitrine & Sponsoring B2B</option>
                <option value="manifestation_interet_sas">Manifestation d’intérêt Capital (Placement privé SAS)</option>
                <option value="financement_bancaire">Offre / Étude Crédit bancaire ou Leasing</option>
              </select>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
                {[50000, 250000, 1000000, 5000000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(String(val))}
                    style={{
                      padding: '9px 8px',
                      borderRadius: 10,
                      border: Number(amount) === val ? '1.5px solid #071b3a' : '1px solid #cbd5e1',
                      background: Number(amount) === val ? '#071b3a' : '#ffffff',
                      color: Number(amount) === val ? '#ffffff' : '#071b3a',
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: 'pointer',
                    }}
                  >
                    {val.toLocaleString('fr-FR')} FCFA
                  </button>
                ))}
              </div>

              <input
                type="number"
                min={1000}
                step={1000}
                className="hx61-input"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Montant en FCFA"
                required
              />
              <input
                type="text"
                className="hx61-input"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Votre nom complet ou organisation"
                required
              />
              <input
                type="email"
                className="hx61-input"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                placeholder="Votre email (pour reçu et suivi)"
                required
              />
              <input
                type="tel"
                className="hx61-input"
                value={donorPhone}
                onChange={(e) => setDonorPhone(e.target.value)}
                placeholder="Téléphone / WhatsApp (ex. +228...)"
              />
              <textarea
                rows={2}
                className="hx61-input"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Message ou équipement souhaité (optionnel)"
              />

              <button type="submit" disabled={submitting} className="hx61-btn-primary">
                {submitting ? 'Enregistrement…' : 'Enregistrer mon engagement'}
              </button>

              {feedback && (
                <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', borderRadius: 10, padding: 10, fontSize: 12.5, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{feedback}</span>
                </div>
              )}

              <div style={{ fontSize: 11.5, color: '#64748b', display: 'flex', gap: 6, alignItems: 'flex-start', lineHeight: 1.45 }}>
                <ShieldAlert size={14} style={{ flexShrink: 0, marginTop: 2, color: '#b45309' }} />
                <span>
                  Avertissement UEMOA : les engagements enregistrés ici sont des promesses / manifestations d’intérêt sans encaissement automatique. Toute opération en capital ou prêt nécessite un contrat écrit après transformation en SAS.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
