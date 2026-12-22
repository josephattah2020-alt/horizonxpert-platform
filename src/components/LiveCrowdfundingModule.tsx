import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  HeartHandshake,
  PlayCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { pick4, resolveCoreLang } from '../lib/v4I18n';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import { supabase } from '../lib/supabase';
import HxHorizontalRail from './HxHorizontalRail';

export type FundingTypeKey =
  | 'don'
  | 'recompense'
  | 'precommande'
  | 'sponsoring'
  | 'subvention'
  | 'nature'
  | 'pret'
  | 'capital';

const FUNDING_TYPES: Array<{ key: FundingTypeKey; fr: string; en: string; regulated?: boolean }> = [
  { key: 'don', fr: 'Don (sans contrepartie financière)', en: 'Donation (no financial return)' },
  { key: 'recompense', fr: 'Récompense (contrepartie non financière)', en: 'Reward (non-financial perk)' },
  { key: 'precommande', fr: 'Précommande (produit / équipement à livrer)', en: 'Pre-order (product / service delivery)' },
  { key: 'sponsoring', fr: 'Sponsoring (visibilité / partenariat)', en: 'Sponsoring (visibility / contract)' },
  { key: 'subvention', fr: 'Subvention (organisme / fondation)', en: 'Grant (institution / foundation)' },
  { key: 'nature', fr: 'Contribution en nature (matériel, expertise)', en: 'In-kind contribution (equipment, expertise)' },
  { key: 'pret', fr: 'Prêt remboursable (encadré par contrat)', en: 'Loan (regulated contract)', regulated: true },
  { key: 'capital', fr: 'Investissement en capital (encadré)', en: 'Equity investment (regulated)', regulated: true },
];

export interface LiveCampaign {
  id: string;
  tag: string;
  title: Record<'fr' | 'en' | 'es' | 'pt', string>;
  desc: Record<'fr' | 'en' | 'es' | 'pt', string>;
  image: string;
  videoUrl?: string;
  goalXof: number;
  presetAmountXof: number;
  pledgedXof: number;
  collectedConfirmedXof: number;
  refundedXof: number;
  backers: number;
  daysLeft: number;
  isTemplatePreset: boolean;
  liveSource: 'supabase' | 'baseline';
  externalUrl?: string;
  externalLabel?: string;
  milestones: string[];
}

function resolveVideoEmbed(raw?: string): { kind: 'iframe' | 'video'; src: string } | null {
  const u = (raw || '').trim();
  if (!u) return null;
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (yt) return { kind: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}` };
  const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { kind: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}` };
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(u)) return { kind: 'video', src: u };
  return null;
}

const BASELINE_CAMPAIGNS: LiveCampaign[] = [
  {
    id: 'equipmall-marketplace',
    tag: 'MODÈLE PRÉCONFIGURÉ · EQUIPMALL',
    title: {
      fr: 'EQUIPMALL — Déploiement Marketplace & Logistique Afrique de l’Ouest',
      en: 'EQUIPMALL — West Africa B2B Marketplace & Logistics Rollout',
      es: 'EQUIPMALL — Despliegue Marketplace y Logística África Occidental',
      pt: 'EQUIPMALL — Implementação Marketplace e Logística África Ocidental',
    },
    desc: {
      fr: 'Modèle de campagne adaptable : intégration des fournisseurs vérifiés, suivi logistique B2B/B2C et paiements Mobile Money sur EQUIPMALL.',
      en: 'Adaptable campaign template: verified supplier onboarding, B2B/B2C logistics tracking and Mobile Money payments on EQUIPMALL.',
      es: 'Modelo de campaña adaptable: incorporación de proveedores verificados, logística B2B/B2C y pagos Mobile Money en EQUIPMALL.',
      pt: 'Modelo de campanha adaptável: fornecedores verificados, logística B2B/B2C e pagamentos Mobile Money na EQUIPMALL.',
    },
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    goalXof: 25000000,
    presetAmountXof: 6450000,
    pledgedXof: 0,
    collectedConfirmedXof: 0,
    refundedXof: 0,
    backers: 0,
    daysLeft: 45,
    isTemplatePreset: true,
    liveSource: 'baseline',
    externalUrl: ECOSYSTEM_URLS.equipmall,
    externalLabel: 'EQUIPMALL Live',
    milestones: ['Connecteurs FedaPay / CinetPay vérifiés', 'Réseau fournisseurs Lomé–Cotonou–Abidjan', 'Centre logistique & transit'],
  },
  {
    id: 'nenyo-ecosystem',
    tag: 'MODÈLE PRÉCONFIGURÉ · NENYO',
    title: {
      fr: 'NENYO — Écosystème Numérique Territorial & Marchés Locaux',
      en: 'NENYO — Territorial Digital Ecosystem & Local Marketplaces',
      es: 'NENYO — Ecosistema Digital Territorial y Mercados Locales',
      pt: 'NENYO — Ecossistema Digital Territorial e Mercados Locais',
    },
    desc: {
      fr: 'Modèle de campagne adaptable : déploiement des services numériques territoriaux et partenariats techniques de la plateforme NENYO.',
      en: 'Adaptable campaign template: territorial digital services and technical partnerships for NENYO.',
      es: 'Modelo de campaña adaptable: servicios digitales territoriales y alianzas técnicas para NENYO.',
      pt: 'Modelo de campanha adaptável: serviços digitais territoriais e parcerias técnicas para NENYO.',
    },
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    goalXof: 15000000,
    presetAmountXof: 3100000,
    pledgedXof: 0,
    collectedConfirmedXof: 0,
    refundedXof: 0,
    backers: 0,
    daysLeft: 52,
    isTemplatePreset: true,
    liveSource: 'baseline',
    externalUrl: ECOSYSTEM_URLS.nenyo,
    externalLabel: 'NENYO Live',
    milestones: ['Architecture cloud & IA', 'Intégrations partenaires territoriaux', 'Déploiement pilote'],
  },
  {
    id: 'equipmall-machinery',
    tag: 'MODÈLE PRÉCONFIGURÉ · INDUSTRIE & BTP',
    title: {
      fr: 'Centrale d’Achat Machines, Solaire & Équipements Pro',
      en: 'Industrial Machinery, Solar & Pro Equipment Hub',
      es: 'Central de Compra de Maquinaria, Solar y Equipos Pro',
      pt: 'Central de Compra de Máquinas, Solar e Equipamentos Pro',
    },
    desc: {
      fr: 'Modèle de campagne adaptable : stock pilote d’équipements agricoles, BTP et solaires disponibles au Togo avec garantie et SAV.',
      en: 'Adaptable campaign template: pilot stock of agricultural, construction and solar equipment in Togo with warranty and service.',
      es: 'Modelo de campaña adaptable: stock piloto de equipos agrícolas, BTP y solares disponibles en Togo.',
      pt: 'Modelo de campanha adaptável: stock piloto de equipamentos agrícolas, BTP e solares disponíveis no Togo.',
    },
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
    videoUrl: '',
    goalXof: 40000000,
    presetAmountXof: 9200000,
    pledgedXof: 0,
    collectedConfirmedXof: 0,
    refundedXof: 0,
    backers: 0,
    daysLeft: 60,
    isTemplatePreset: true,
    liveSource: 'baseline',
    externalUrl: ECOSYSTEM_URLS.equipmall,
    externalLabel: 'EQUIPMALL Live',
    milestones: ['Showroom Lomé', 'Importation groupée sécurisée', 'Service après-vente & garantie'],
  },
];

const TIERS = [
  { amount: 25000, label: 'Soutien Pionnier' },
  { amount: 100000, label: 'Pack Visibilité' },
  { amount: 500000, label: 'Partenaire Projet' },
  { amount: 2500000, label: 'Co-Financement Structuré' },
];

export default function LiveCrowdfundingModule({
  onSelectForAi,
}: {
  onSelectForAi?: (c: { title: string; budgetXof: number; summary: string }) => void;
}) {
  const { locale } = useLanguage();
  const lang = resolveCoreLang(locale);
  const fr = lang === 'fr';
  const [campaigns, setCampaigns] = useState<LiveCampaign[]>(BASELINE_CAMPAIGNS);
  const [selectedId, setSelectedId] = useState<string>(BASELINE_CAMPAIGNS[0].id);
  const [fundingType, setFundingType] = useState<FundingTypeKey>('don');
  const [amount, setAmount] = useState<number>(100000);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [payMethod, setPayMethod] = useState('Engagement / Promesse (validation écrite)');
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const ui = pick4(locale, {
    fr: {
      liveBadge: 'SUPABASE LIVE',
      presetBadge: 'MODÈLE PRÉCONFIGURÉ',
      goal: 'Montant cible',
      preset: 'Modèle préconfiguré',
      pledged: 'Engagements (promesses)',
      confirmed: 'Encaissé confirmé',
      refunded: 'Remboursé',
      net: 'Solde net mobilisé',
      backers: 'engagements',
      daysLeft: 'jours restants',
      supportTitle: 'Déposer un engagement de financement',
      namePh: 'Votre nom complet ou organisation',
      emailPh: 'Votre email (pour reçu et suivi)',
      phonePh: 'Téléphone / WhatsApp (optionnel)',
      pledgeBtn: 'Enregistrer mon engagement (en attente)',
      shareBtn: 'Partager',
      copied: 'Lien copié !',
      aiBtn: 'Ouvrir dans Project Intelligence Studio',
      pledgeOk:
        'Engagement enregistré en statut « En attente ». Il ne sera comptabilisé en « Encaissé confirmé » qu’après paiement vérifié côté serveur ou validation écrite HORIZONXPERT.',
      regulatedWarn:
        'Avertissement réglementaire : les prêts et investissements en capital ne sont pas des dons. Ils exigent une qualification investisseur, une validation juridique et un contrat écrit adapté au pays concerné.',
    },
    en: {
      liveBadge: 'SUPABASE LIVE',
      presetBadge: 'PRESET TEMPLATE',
      goal: 'Target amount',
      preset: 'Preset template value',
      pledged: 'Pledges (pending)',
      confirmed: 'Confirmed collected',
      refunded: 'Refunded',
      net: 'Net mobilized balance',
      backers: 'pledges',
      daysLeft: 'days left',
      supportTitle: 'Record a funding pledge',
      namePh: 'Your full name or organization',
      emailPh: 'Your email (for receipt & updates)',
      phonePh: 'Phone / WhatsApp (optional)',
      pledgeBtn: 'Record my funding pledge (pending)',
      shareBtn: 'Share',
      copied: 'Link copied!',
      aiBtn: 'Open in Project Intelligence Studio',
      pledgeOk:
        'Pledge recorded as "Pending". Funds are only counted as "Confirmed collected" after verified server payment or written confirmation from HORIZONXPERT.',
      regulatedWarn:
        'Regulatory notice: loans and equity investments are not donations. They require investor qualification, legal validation, and a formal written contract.',
    },
    es: {
      liveBadge: 'SUPABASE EN VIVO',
      presetBadge: 'MODELO PRECONFIGURADO',
      goal: 'Monto objetivo',
      preset: 'Valor modelo',
      pledged: 'Compromisos (pendientes)',
      confirmed: 'Cobrado confirmado',
      refunded: 'Reembolsado',
      net: 'Saldo neto movilizado',
      backers: 'compromisos',
      daysLeft: 'días restantes',
      supportTitle: 'Registrar un compromiso de financiación',
      namePh: 'Nombre completo u organización',
      emailPh: 'Correo electrónico',
      phonePh: 'Teléfono / WhatsApp',
      pledgeBtn: 'Registrar compromiso (pendiente)',
      shareBtn: 'Compartir',
      copied: '¡Enlace copiado!',
      aiBtn: 'Abrir en Project Intelligence Studio',
      pledgeOk:
        'Compromiso registrado como "Pendiente". Solo pasa a "Cobrado confirmado" tras verificación del pago en servidor o confirmación escrita.',
      regulatedWarn:
        'Aviso regulatorio: préstamos e inversiones en capital no son donaciones y requieren validación jurídica y contrato escrito.',
    },
    pt: {
      liveBadge: 'SUPABASE AO VIVO',
      presetBadge: 'MODELO PRÉ-CONFIGURADO',
      goal: 'Meta de captação',
      preset: 'Valor modelo',
      pledged: 'Compromissos (pendentes)',
      confirmed: 'Recebido confirmado',
      refunded: 'Reembolsado',
      net: 'Saldo líquido mobilizado',
      backers: 'compromissos',
      daysLeft: 'dias restantes',
      supportTitle: 'Registrar compromisso de financiamento',
      namePh: 'Nome completo ou organização',
      emailPh: 'E-mail',
      phonePh: 'Telefone / WhatsApp',
      pledgeBtn: 'Registrar compromisso (pendente)',
      shareBtn: 'Partilhar',
      copied: 'Link copiado!',
      aiBtn: 'Abrir no Project Intelligence Studio',
      pledgeOk:
        'Compromisso registado como "Pendente". Só conta como "Recebido confirmado" após confirmação no servidor ou validação escrita.',
      regulatedWarn:
        'Aviso regulatório: empréstimos e investimentos em capital não são doações e exigem validação jurídica e contrato escrito.',
    },
  });

  useEffect(() => {
    if (!supabase) return;
    void supabase
      .from('hx_crowdfunding_campaigns')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (!data?.length) return;
        const live: LiveCampaign[] = data.map((r: any) => ({
          id: String(r.id),
          tag: String(r.tag || 'HORIZONXPERT · LIVE'),
          title: {
            fr: r.title_fr || r.id,
            en: r.title_en || r.title_fr || r.id,
            es: r.title_en || r.title_fr || r.id,
            pt: r.title_en || r.title_fr || r.id,
          },
          desc: {
            fr: r.desc_fr || '',
            en: r.desc_en || r.desc_fr || '',
            es: r.desc_en || r.desc_fr || '',
            pt: r.desc_en || r.desc_fr || '',
          },
          image: r.image_url || BASELINE_CAMPAIGNS[0].image,
          videoUrl: r.video_pitch_url || r.video_url || '',
          goalXof: Math.max(1, Number(r.goal_xof) || 1000000),
          presetAmountXof: Number(r.preset_amount_xof) || 0,
          pledgedXof: Number(r.pledged_xof) || 0,
          collectedConfirmedXof: Number(r.collected_confirmed_xof ?? r.raised_xof) || 0,
          refundedXof: Number(r.refunded_xof) || 0,
          backers: Number(r.backers_count) || 0,
          daysLeft: Number(r.days_left) || 30,
          isTemplatePreset: Boolean(r.is_template_preset),
          liveSource: 'supabase',
          externalUrl: String(r.id).includes('nenyo') ? ECOSYSTEM_URLS.nenyo : ECOSYSTEM_URLS.equipmall,
          externalLabel: String(r.id).includes('nenyo') ? 'NENYO Live' : 'EQUIPMALL Live',
          milestones: ['Gouvernance transparente', 'Exécution par jalons', 'Suivi & redevabilité'],
        }));
        setCampaigns(live);
        setSelectedId(live[0].id);
      });
  }, []);

  const active = useMemo(() => campaigns.find((c) => c.id === selectedId) || campaigns[0], [campaigns, selectedId]);
  const netMobilized = Math.max(0, active.collectedConfirmedXof - active.refundedXof);
  const confirmedPct = Math.min(100, Math.round((netMobilized / active.goalXof) * 100));
  const selectedTypeObj = FUNDING_TYPES.find((t) => t.key === fundingType) || FUNDING_TYPES[0];
  const embedVideo = resolveVideoEmbed(customVideoUrl || active.videoUrl);
  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://horizonxpert-portal.phattah6.workers.dev'}/crowdfunding?project=${active.id}`;

  async function handlePledge(e: FormEvent) {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim()) return;
    setBusy(true);
    setStatusMsg('');
    try {
      const insertV5 = await supabase?.from('hx_v5_funding_pledges').insert({
        campaign_id: active.id,
        campaign_title: active.title[lang],
        contributor_name: donorName.trim(),
        contributor_email: donorEmail.trim(),
        contributor_phone: donorPhone.trim(),
        funding_type: fundingType,
        payment_channel: payMethod,
        amount_xof: Number(amount),
        pledge_status: 'engagement_en_attente',
        note: `Type: ${selectedTypeObj.fr} · Canal: ${payMethod}`,
      });
      if (insertV5?.error) {
        await supabase?.from('hx_v4_dataroom_requests').insert({
          full_name: donorName.trim(),
          organization: `Funding Hub (${selectedTypeObj.fr})`,
          email: donorEmail.trim(),
          phone: donorPhone.trim(),
          financing_instrument: fundingType,
          requested_documents: [active.id],
          project_slug: active.id,
          message: `Engagement en attente : ${amount.toLocaleString('fr-FR')} FCFA · ${selectedTypeObj.fr} · ${payMethod}`,
          status: 'pending',
        });
      }
    } catch {
      // keep UI responsive
    }
    // Increment ONLY pledgedXof (Engagements en attente), NEVER collectedConfirmedXof!
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === active.id ? { ...c, pledgedXof: c.pledgedXof + Number(amount), backers: c.backers + 1 } : c
      )
    );
    setBusy(false);
    setStatusMsg(ui.pledgeOk);
    setDonorName('');
    setDonorEmail('');
    setDonorPhone('');
  }

  function copyLink() {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div style={{ display: 'grid', gap: 24, width: '100%', maxWidth: '100%', minWidth: 0 }}>
      <HxHorizontalRail itemCount={campaigns.length}>
        {campaigns.map((camp) => {
          const net = Math.max(0, camp.collectedConfirmedXof - camp.refundedXof);
          const p = Math.min(100, Math.round((net / camp.goalXof) * 100));
          const isSel = camp.id === active.id;
          return (
            <article
              key={camp.id}
              onClick={() => setSelectedId(camp.id)}
              style={{
                cursor: 'pointer',
                background: '#fff',
                borderRadius: 18,
                overflow: 'hidden',
                border: isSel ? '2px solid #087A5B' : '1px solid #E4E8ED',
                boxShadow: isSel ? '0 14px 32px rgba(7,27,58,.12)' : '0 4px 12px rgba(7,27,58,.05)',
                width: '100%',
                display: 'grid',
              }}
            >
              <div style={{ position: 'relative', height: 155, overflow: 'hidden' }}>
                <img src={camp.image} alt={camp.title[lang]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    background: camp.isTemplatePreset ? '#C8943E' : '#087A5B',
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  {camp.isTemplatePreset ? ui.presetBadge : ui.liveBadge}
                </span>
              </div>
              <div style={{ padding: 16, display: 'grid', gap: 8 }}>
                <strong style={{ color: '#071B3A', fontSize: 15.5, lineHeight: 1.3 }}>{camp.title[lang]}</strong>
                <div style={{ height: 7, background: '#E4E8ED', borderRadius: 999, overflow: 'hidden' }}>
                  <div style={{ width: `${p}%`, height: '100%', background: '#087A5B' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: '#34445A' }}>
                  <span>{ui.confirmed} : <strong>{net.toLocaleString('fr-FR')}</strong></span>
                  <span>{ui.goal} : {camp.goalXof.toLocaleString('fr-FR')} FCFA</span>
                </div>
              </div>
            </article>
          );
        })}
      </HxHorizontalRail>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 20,
          background: '#fff',
          border: '1px solid #E4E8ED',
          borderRadius: 20,
          padding: 'clamp(14px, 3vw, 24px)',
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'grid', gap: 16, alignContent: 'start', minWidth: 0 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span style={{ background: active.isTemplatePreset ? '#fef3c7' : '#d1fae5', color: '#071B3A', padding: '4px 10px', borderRadius: 999, fontSize: 11.5, fontWeight: 800 }}>
              {active.tag}
            </span>
            <span style={{ fontSize: 12.5, color: '#34445A', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Clock size={14} /> {active.daysLeft} {ui.daysLeft}
            </span>
          </div>

          <h2 style={{ color: '#071B3A', margin: 0, fontSize: 'clamp(1.35rem, 2.6vw, 1.85rem)' }}>{active.title[lang]}</h2>
          <p style={{ color: '#34445A', margin: 0, lineHeight: 1.6 }}>{active.desc[lang]}</p>

          {/* Vidéo de présentation Pitch intégrée */}
          <div style={{ background: '#071B3A', borderRadius: 16, overflow: 'hidden', border: '1px solid #E4E8ED' }}>
            <div style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ color: '#C8943E', fontSize: 12, fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <PlayCircle size={15} /> {fr ? 'VIDÉO DE PRÉSENTATION PITCH' : 'PITCH PRESENTATION VIDEO'}
              </span>
              <input
                type="url"
                value={customVideoUrl}
                onChange={(e) => setCustomVideoUrl(e.target.value)}
                placeholder={fr ? 'Coller lien YouTube / Vimeo / MP4…' : 'Paste YouTube / Vimeo / MP4 URL…'}
                style={{ padding: '7px 10px', borderRadius: 8, border: 0, fontSize: 12.5, width: '100%', maxWidth: '100%', minWidth: 0, boxSizing: 'border-box', color: '#071B3A' }}
              />
            </div>
            {embedVideo ? (
              embedVideo.kind === 'iframe' ? (
                <iframe
                  src={embedVideo.src}
                  title="Vidéo de présentation du projet"
                  style={{ width: '100%', aspectRatio: '16 / 9', border: 0, display: 'block' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video src={embedVideo.src} controls style={{ width: '100%', maxHeight: 340, display: 'block', background: '#000' }} />
              )
            ) : (
              <div style={{ position: 'relative' }}>
                <img src={active.image} alt={active.title[lang]} style={{ width: '100%', height: 220, objectFit: 'cover', opacity: 0.72, display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 16, color: '#fff' }}>
                  <div style={{ background: 'rgba(7,27,58,.82)', padding: '10px 16px', borderRadius: 12, maxWidth: 380, fontSize: 13 }}>
                    {fr
                      ? 'Ajoutez le lien YouTube, Vimeo ou MP4 de votre pitch vidéo ci-dessus (ou dans Admin → Crowdfunding) pour l’afficher ici en direct.'
                      : 'Add your YouTube, Vimeo or MP4 pitch video link above (or in Admin → Crowdfunding) to play it here.'}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Jauge visuelle segmentée : Confirmé (vert) + Promesses en attente (or) + Reste à mobiliser */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E4E8ED', borderRadius: 12, padding: '12px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
              <span style={{ color: '#087A5B' }}>● {ui.confirmed}: {confirmedPct}%</span>
              <span style={{ color: '#C8943E' }}>● {ui.pledged}: {active.goalXof > 0 ? Math.min(100, Math.round((active.pledgedXof / active.goalXof) * 100)) : 0}%</span>
              <span style={{ color: '#536578' }}>{fr ? 'Reste' : 'Remaining'}: {Math.max(0, active.goalXof - netMobilized).toLocaleString('fr-FR')} FCFA</span>
            </div>
            <div style={{ height: 12, background: '#EDF1F5', borderRadius: 999, overflow: 'hidden', display: 'flex' }}>
              <div style={{ width: `${confirmedPct}%`, background: '#087A5B', height: '100%', transition: 'width .35s ease' }} />
              <div style={{ width: `${Math.min(100 - confirmedPct, active.goalXof > 0 ? Math.round((active.pledgedXof / active.goalXof) * 100) : 0)}%`, background: '#C8943E', height: '100%', transition: 'width .35s ease' }} />
            </div>
          </div>

          {/* 6 compteurs comptables stricts */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10 }}>
            {[
              { label: ui.goal, val: active.goalXof, color: '#071B3A' },
              { label: ui.preset, val: active.presetAmountXof, color: '#64748b' },
              { label: ui.pledged, val: active.pledgedXof, color: '#C8943E' },
              { label: ui.confirmed, val: active.collectedConfirmedXof, color: '#087A5B' },
              { label: ui.refunded, val: active.refundedXof, color: '#b91c1c' },
              { label: `${ui.net} (${confirmedPct}%)`, val: netMobilized, color: '#087A5B' },
            ].map((m) => (
              <div key={m.label} style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 12, padding: 11 }}>
                <div style={{ fontSize: 11.5, color: '#34445A', fontWeight: 700 }}>{m.label}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: m.color, marginTop: 4 }}>{m.val.toLocaleString('fr-FR')} FCFA</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {active.externalUrl && (
              <a className="button button-small" href={active.externalUrl} target="_blank" rel="noreferrer">
                {active.externalLabel} <ExternalLink size={14} />
              </a>
            )}
            {onSelectForAi && (
              <button
                type="button"
                className="button button-small button-champagne"
                onClick={() => onSelectForAi({ title: active.title[lang], budgetXof: active.goalXof, summary: active.desc[lang] })}
              >
                <Sparkles size={14} /> {ui.aiBtn}
              </button>
            )}
            <button type="button" className="button button-small button-ghost" onClick={copyLink}>
              <Copy size={14} /> {copied ? ui.copied : ui.shareBtn}
            </button>
            <a
              className="button button-small button-ghost"
              href={`https://wa.me/?text=${encodeURIComponent(`${active.title[lang]} — ${shareUrl}`)}`}
              target="_blank"
              rel="noreferrer"
            >
              <Share2 size={14} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Formulaire d'engagement honnête + 8 types de financement */}
        <form onSubmit={handlePledge} style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 18, padding: 'clamp(14px, 3vw, 20px)', display: 'grid', gap: 12, alignContent: 'start', minWidth: 0, boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ color: '#071B3A', margin: 0, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <HeartHandshake size={18} color="#087A5B" /> {ui.supportTitle}
            </h3>
            <span style={{ fontSize: 12, color: '#34445A', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <UsersRound size={14} /> {active.backers} {ui.backers}
            </span>
          </div>

          <label style={{ display: 'grid', gap: 5, fontSize: 13, fontWeight: 700, color: '#071B3A' }}>
            {fr ? 'Type de financement (8 catégories officielles)' : 'Funding type (8 official types)'}
            <select
              value={fundingType}
              onChange={(e) => setFundingType(e.target.value as FundingTypeKey)}
              style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}
            >
              {FUNDING_TYPES.map((ft) => (
                <option key={ft.key} value={ft.key}>
                  {fr ? ft.fr : ft.en}
                </option>
              ))}
            </select>
          </label>

          {selectedTypeObj.regulated && (
            <div style={{ background: '#fef3c7', borderLeft: '4px solid #C8943E', padding: '10px 12px', borderRadius: 8, fontSize: 12.5, color: '#071B3A', display: 'flex', gap: 8 }}>
              <AlertTriangle size={16} color="#b45309" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{ui.regulatedWarn}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TIERS.map((tier) => (
              <button
                key={tier.amount}
                type="button"
                className={amount === tier.amount ? 'button button-small' : 'button button-small button-ghost'}
                onClick={() => setAmount(tier.amount)}
              >
                {tier.amount.toLocaleString('fr-FR')} FCFA
              </button>
            ))}
          </div>

          <input
            type="number"
            min={5000}
            step={5000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            placeholder="Montant (FCFA)"
            required
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}
          />
          <input
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder={ui.namePh}
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}
          />
          <input
            type="email"
            required
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder={ui.emailPh}
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}
          />
          <input
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder={ui.phonePh}
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}
          />
          <select
            value={payMethod}
            onChange={(e) => setPayMethod(e.target.value)}
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', background: '#fff' }}
          >
            <option>Engagement / Promesse (validation écrite)</option>
            <option>Mobile Money TMoney / Flooz (via FedaPay / CinetPay après validation)</option>
            <option>Virement bancaire UEMOA / International</option>
            <option>Apport en nature / Équipement</option>
          </select>

          <button type="submit" className="button" disabled={busy}>
            {ui.pledgeBtn} <ArrowUpRight size={16} />
          </button>

          {statusMsg && (
            <div style={{ background: '#ecfdf5', border: '1px solid #10b981', color: '#065f46', padding: 12, borderRadius: 10, fontSize: 13, display: 'flex', gap: 8 }}>
              <CheckCircle2 size={17} style={{ flexShrink: 0 }} /> <span>{statusMsg}</span>
            </div>
          )}

          <div style={{ fontSize: 12, color: '#34445A', display: 'flex', gap: 6, alignItems: 'center' }}>
            <ShieldCheck size={15} color="#087A5B" />
            <span>
              {fr ? 'Besoin d’un dossier investisseur complet ?' : 'Need a full investor dossier?'}{' '}
              <Link to="/invest" style={{ color: '#087A5B', fontWeight: 700 }}>Data Room →</Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
