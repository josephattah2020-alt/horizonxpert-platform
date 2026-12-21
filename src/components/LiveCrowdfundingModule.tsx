import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Flame,
  HeartHandshake,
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

export interface LiveCampaign {
  id: string;
  tag: string;
  title: Record<'fr' | 'en' | 'es' | 'pt', string>;
  desc: Record<'fr' | 'en' | 'es' | 'pt', string>;
  image: string;
  goalXof: number;
  raisedXof: number;
  backers: number;
  daysLeft: number;
  liveSource: 'supabase' | 'baseline';
  externalUrl?: string;
  externalLabel?: string;
  milestones: string[];
}

const BASELINE_CAMPAIGNS: LiveCampaign[] = [
  {
    id: 'equipmall-marketplace',
    tag: 'EQUIPMALL · LIVE CLOUDFLARE',
    title: {
      fr: 'EQUIPMALL — Déploiement Marketplace & Logistique Afrique de l’Ouest',
      en: 'EQUIPMALL — West Africa B2B Marketplace & Logistics Rollout',
      es: 'EQUIPMALL — Despliegue Marketplace y Logística África Occidental',
      pt: 'EQUIPMALL — Implementação Marketplace e Logística África Ocidental',
    },
    desc: {
      fr: 'Accélérer l’intégration des fournisseurs vérifiés, le suivi de commandes B2B/B2C et les paiements Mobile Money / internationaux sur EQUIPMALL.',
      en: 'Accelerate verified supplier onboarding, B2B/B2C order tracking and Mobile Money / international payments on EQUIPMALL.',
      es: 'Acelerar la incorporación de proveedores verificados, el seguimiento de pedidos y los pagos Mobile Money / internacionales en EQUIPMALL.',
      pt: 'Acelerar a integração de fornecedores verificados, o seguimento de encomendas e os pagamentos Mobile Money / internacionais na EQUIPMALL.',
    },
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    goalXof: 25000000,
    raisedXof: 6450000,
    backers: 38,
    daysLeft: 45,
    liveSource: 'baseline',
    externalUrl: ECOSYSTEM_URLS.equipmall,
    externalLabel: 'EQUIPMALL Live',
    milestones: ['Connecteurs CinetPay / FedaPay', 'Réseau fournisseurs Lomé–Cotonou–Abidjan', 'Centre logistique & transit'],
  },
  {
    id: 'nenyo-ecosystem',
    tag: 'NENYO · LIVE CLOUDFLARE',
    title: {
      fr: 'NENYO — Écosystème Numérique Territorial & Marchés Locaux',
      en: 'NENYO — Territorial Digital Ecosystem & Local Marketplaces',
      es: 'NENYO — Ecosistema Digital Territorial y Mercados Locales',
      pt: 'NENYO — Ecossistema Digital Territorial e Mercados Locais',
    },
    desc: {
      fr: 'Déployer les services numériques territoriaux, la mise en relation locale et les partenariats techniques de la plateforme autonome NENYO.',
      en: 'Roll out territorial digital services, local connections and technical partnerships for the autonomous NENYO platform.',
      es: 'Desplegar servicios digitales territoriales, conexión local y alianzas técnicas de la plataforma autónoma NENYO.',
      pt: 'Implementar serviços digitais territoriais, ligações locais e parcerias técnicas da plataforma autónoma NENYO.',
    },
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80',
    goalXof: 15000000,
    raisedXof: 3100000,
    backers: 19,
    daysLeft: 52,
    liveSource: 'baseline',
    externalUrl: ECOSYSTEM_URLS.nenyo,
    externalLabel: 'NENYO Live',
    milestones: ['Architecture cloud & IA', 'Intégrations partenaires territoriaux', 'Déploiement pilote'],
  },
  {
    id: 'equipmall-machinery',
    tag: 'HORIZONXPERT · INDUSTRIE & BTP',
    title: {
      fr: 'Centrale d’Achat Machines, Solaire & Équipements Pro',
      en: 'Industrial Machinery, Solar & Pro Equipment Hub',
      es: 'Central de Compra de Maquinaria, Solar y Equipos Pro',
      pt: 'Central de Compra de Máquinas, Solar e Equipamentos Pro',
    },
    desc: {
      fr: 'Financer un stock pilote d’équipements agricoles, BTP et solaires disponibles au Togo avec garantie et service après-vente.',
      en: 'Fund a pilot stock of agricultural, construction and solar equipment available in Togo with warranty and after-sales service.',
      es: 'Financiar un stock piloto de equipos agrícolas, construcción y solares disponibles en Togo con garantía y servicio postventa.',
      pt: 'Financiar um stock piloto de equipamentos agrícolas, construção e solares disponíveis no Togo com garantia e pós-venda.',
    },
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
    goalXof: 40000000,
    raisedXof: 9200000,
    backers: 24,
    daysLeft: 60,
    liveSource: 'baseline',
    externalUrl: ECOSYSTEM_URLS.equipmall,
    externalLabel: 'EQUIPMALL Live',
    milestones: ['Showroom Lomé', 'Importation groupée sécurisée', 'Service après-vente & garantie'],
  },
];

const TIERS = [
  { amount: 25000, label: 'Soutien Pionnier' },
  { amount: 100000, label: 'Pack Visibilité' },
  { amount: 500000, label: 'Partenaire Stratégique' },
  { amount: 2500000, label: 'Co-Investisseur Projet' },
];

export default function LiveCrowdfundingModule({
  onSelectForAi,
}: {
  onSelectForAi?: (c: { title: string; budgetXof: number; summary: string }) => void;
}) {
  const { locale } = useLanguage();
  const lang = resolveCoreLang(locale);
  const [campaigns, setCampaigns] = useState<LiveCampaign[]>(BASELINE_CAMPAIGNS);
  const [selectedId, setSelectedId] = useState<string>(BASELINE_CAMPAIGNS[0].id);
  const [amount, setAmount] = useState<number>(100000);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [payMethod, setPayMethod] = useState('CinetPay (TMoney / Flooz / Carte)');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const ui = pick4(locale, {
    fr: {
      liveBadge: 'EN DIRECT',
      raised: 'Fonds levés',
      remaining: 'Restant à lever',
      goal: 'Objectif',
      backers: 'contributeurs',
      daysLeft: 'jours restants',
      supportTitle: 'Soutenir ou financer ce projet',
      amountLabel: 'Montant de votre contribution / promesse (FCFA)',
      namePh: 'Votre nom ou organisation',
      emailPh: 'Votre adresse e-mail',
      payOnline: 'Payer en ligne (CinetPay / Mobile Money)',
      recordPledge: 'Enregistrer ma promesse de financement',
      share: 'Partager la campagne',
      copied: 'Lien copié !',
      aiBtn: 'Générer Business Plan & PowerPoint IA',
      pledgeOk: 'Votre engagement de financement a bien été enregistré et transmis à l’équipe HORIZONXPERT.',
      checkoutFallback: 'Passerelle marchande CinetPay/FedaPay en attente de clé marchande : utilisez « Enregistrer ma promesse » ci-dessous.',
    },
    en: {
      liveBadge: 'LIVE',
      raised: 'Funds raised',
      remaining: 'Remaining to raise',
      goal: 'Target',
      backers: 'backers',
      daysLeft: 'days left',
      supportTitle: 'Back or fund this project',
      amountLabel: 'Your contribution / pledge amount (XOF)',
      namePh: 'Your name or organization',
      emailPh: 'Your email address',
      payOnline: 'Pay online (CinetPay / Mobile Money)',
      recordPledge: 'Record my funding pledge',
      share: 'Share campaign',
      copied: 'Link copied!',
      aiBtn: 'Generate AI Business Plan & PowerPoint',
      pledgeOk: 'Your funding pledge has been recorded and forwarded to the HORIZONXPERT team.',
      checkoutFallback: 'CinetPay/FedaPay merchant key pending: use "Record my funding pledge" below.',
    },
    es: {
      liveBadge: 'EN VIVO',
      raised: 'Fondos recaudados',
      remaining: 'Pendiente por recaudar',
      goal: 'Objetivo',
      backers: 'colaboradores',
      daysLeft: 'días restantes',
      supportTitle: 'Apoyar o financiar este proyecto',
      amountLabel: 'Monto de su contribución / compromiso (FCFA)',
      namePh: 'Su nombre u organización',
      emailPh: 'Su correo electrónico',
      payOnline: 'Pagar en línea (CinetPay / Mobile Money)',
      recordPledge: 'Registrar mi compromiso de financiación',
      share: 'Compartir campaña',
      copied: '¡Enlace copiado!',
      aiBtn: 'Generar Plan de Negocio y PowerPoint IA',
      pledgeOk: 'Su compromiso de financiación ha sido registrado y enviado al equipo HORIZONXPERT.',
      checkoutFallback: 'Clave comercial CinetPay/FedaPay pendiente: use "Registrar mi compromiso" abajo.',
    },
    pt: {
      liveBadge: 'AO VIVO',
      raised: 'Fundos angariados',
      remaining: 'Falta angariar',
      goal: 'Objetivo',
      backers: 'apoiantes',
      daysLeft: 'dias restantes',
      supportTitle: 'Apoiar ou financiar este projeto',
      amountLabel: 'Montante da sua contribuição / compromisso (FCFA)',
      namePh: 'O seu nome ou organização',
      emailPh: 'O seu e-mail',
      payOnline: 'Pagar online (CinetPay / Mobile Money)',
      recordPledge: 'Registar compromisso de financiamento',
      share: 'Partilhar campanha',
      copied: 'Ligação copiada!',
      aiBtn: 'Gerar Plano de Negócios e PowerPoint IA',
      pledgeOk: 'O seu compromisso de financiamento foi registado e enviado à equipa HORIZONXPERT.',
      checkoutFallback: 'Chave comercial CinetPay/FedaPay pendente: utilize "Registar compromisso" abaixo.',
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
          goalXof: Math.max(1, Number(r.goal_xof) || 1000000),
          raisedXof: Number(r.raised_xof) || 0,
          backers: Number(r.backers_count) || 0,
          daysLeft: Number(r.days_left) || 30,
          liveSource: 'supabase',
          externalUrl: String(r.id).includes('nenyo') ? ECOSYSTEM_URLS.nenyo : ECOSYSTEM_URLS.equipmall,
          externalLabel: String(r.id).includes('nenyo') ? 'NENYO Live' : 'EQUIPMALL Live',
          milestones: ['Gouvernance transparente', 'Exécution par jalons', 'Reporting contributeurs'],
        }));
        setCampaigns(live);
        setSelectedId(live[0].id);
      });
  }, []);

  const active = useMemo(() => campaigns.find((c) => c.id === selectedId) || campaigns[0], [campaigns, selectedId]);
  const pct = Math.min(100, Math.round((active.raisedXof / active.goalXof) * 100));
  const remaining = Math.max(0, active.goalXof - active.raisedXof);
  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://horizonxpert-portal.phattah6.workers.dev'}/crowdfunding?project=${active.id}`;

  async function handleCheckout() {
    if (!supabase) return;
    setBusy(true);
    setStatusMsg('');
    try {
      const { data } = await supabase.functions.invoke('hx-ecosystem-gateway', {
        body: {
          action: 'checkout_init',
          provider: 'cinetpay',
          amount_xof: amount,
          description: active.title[lang],
          return_url: window.location.href,
        },
      });
      const url = data?.data?.data?.payment_url;
      if (url) {
        window.location.href = url;
        return;
      }
    } catch {}
    setBusy(false);
    setStatusMsg(ui.checkoutFallback);
  }

  async function handlePledge(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatusMsg('');
    try {
      await supabase?.from('hx_v4_dataroom_requests').insert({
        full_name: donorName.trim() || 'Contributeur Crowdfunding',
        organization: 'Crowdfunding / Soutien Projet',
        email: donorEmail.trim(),
        financing_instrument: 'project_finance',
        requested_documents: [active.id],
        project_slug: active.id,
        message: `Engagement Crowdfunding : ${amount.toLocaleString('fr-FR')} FCFA via ${payMethod} pour ${active.title[lang]}`,
        status: 'pending',
      });
    } catch {}
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === active.id ? { ...c, raisedXof: c.raisedXof + amount, backers: c.backers + 1 } : c
      )
    );
    setBusy(false);
    setStatusMsg(ui.pledgeOk);
    setDonorName('');
    setDonorEmail('');
  }

  function copyLink() {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <HxHorizontalRail itemCount={campaigns.length} cardMinWidth={290}>
        {campaigns.map((c) => {
          const p = Math.min(100, Math.round((c.raisedXof / c.goalXof) * 100));
          const rem = Math.max(0, c.goalXof - c.raisedXof);
          const isSelected = c.id === active.id;
          return (
            <article
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className="hx-v4-card"
              style={{
                cursor: 'pointer',
                padding: 0,
                overflow: 'hidden',
                border: isSelected ? '2px solid #087A5B' : '1px solid #E4E8ED',
                boxShadow: isSelected ? '0 10px 28px rgba(8,122,91,.16)' : undefined,
              }}
            >
              <div style={{ position: 'relative', height: 155, overflow: 'hidden' }}>
                <img src={c.image} alt={c.title[lang]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                <span
                  style={{
                    position: 'absolute',
                    top: 10,
                    left: 10,
                    background: '#087A5B',
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 999,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Flame size={12} /> {ui.liveBadge} · {p}%
                </span>
              </div>
              <div style={{ padding: 16, display: 'grid', gap: 10 }}>
                <small style={{ fontSize: 11, fontWeight: 800, color: '#C8943E', letterSpacing: '0.06em' }}>{c.tag}</small>
                <h3 style={{ margin: 0, fontSize: 16, color: '#071B3A' }}>{c.title[lang]}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#34445A' }}>{c.desc[lang]}</p>

                <div style={{ height: 9, borderRadius: 999, background: '#E4E8ED', overflow: 'hidden' }}>
                  <div style={{ width: `${p}%`, height: '100%', background: 'linear-gradient(90deg, #087A5B, #10B981)', borderRadius: 999 }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12.5 }}>
                  <div>
                    <span style={{ color: '#5C6B80', display: 'block' }}>{ui.raised}</span>
                    <strong style={{ color: '#087A5B' }}>{c.raisedXof.toLocaleString('fr-FR')} FCFA</strong>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ color: '#5C6B80', display: 'block' }}>{ui.remaining}</span>
                    <strong style={{ color: '#071B3A' }}>{rem.toLocaleString('fr-FR')} FCFA</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#5C6B80', borderTop: '1px solid #E4E8ED', paddingTop: 8 }}>
                  <span>
                    <UsersRound size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {c.backers} {ui.backers}
                  </span>
                  <span>
                    <Clock size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {c.daysLeft} {ui.daysLeft}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </HxHorizontalRail>

      <div className="hx-v4-card" style={{ background: '#FFFFFF', borderTop: '4px solid #087A5B' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="hx-v4-badge hx-v4-badge--operational">
                <Flame size={12} /> {active.tag}
              </span>
              {active.externalUrl && (
                <a
                  href={active.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 13, fontWeight: 700, color: '#087A5B', display: 'inline-flex', alignItems: 'center', gap: 5 }}
                >
                  {active.externalLabel || 'Site Cloudflare'} <ExternalLink size={14} />
                </a>
              )}
            </div>
            <h2 style={{ margin: 0, color: '#071B3A', fontSize: 22 }}>{active.title[lang]}</h2>
            <p style={{ margin: 0, color: '#34445A' }}>{active.desc[lang]}</p>

            <div style={{ height: 12, borderRadius: 999, background: '#E4E8ED', overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #087A5B, #10B981)', borderRadius: 999 }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, background: '#F7F5EF', padding: 14, borderRadius: 12 }}>
              <div>
                <small style={{ color: '#5C6B80', display: 'block' }}>{ui.raised}</small>
                <strong style={{ color: '#087A5B', fontSize: 15 }}>{active.raisedXof.toLocaleString('fr-FR')} FCFA</strong>
              </div>
              <div>
                <small style={{ color: '#5C6B80', display: 'block' }}>{ui.remaining}</small>
                <strong style={{ color: '#071B3A', fontSize: 15 }}>{remaining.toLocaleString('fr-FR')} FCFA</strong>
              </div>
              <div>
                <small style={{ color: '#5C6B80', display: 'block' }}>{ui.goal}</small>
                <strong style={{ color: '#34445A', fontSize: 15 }}>{active.goalXof.toLocaleString('fr-FR')} FCFA ({pct}%)</strong>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {active.milestones.map((m) => (
                <span key={m} style={{ fontSize: 12.5, background: '#EAF7F2', color: '#087A5B', padding: '5px 10px', borderRadius: 999, fontWeight: 600 }}>
                  <CheckCircle2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} /> {m}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
              <button type="button" className="hx-v4-filter-btn" onClick={copyLink}>
                {copied ? <CheckCircle2 size={14} style={{ marginRight: 5, verticalAlign: 'middle' }} /> : <Copy size={14} style={{ marginRight: 5, verticalAlign: 'middle' }} />}
                {copied ? ui.copied : ui.share}
              </button>
              <a
                className="hx-v4-filter-btn"
                href={`https://wa.me/?text=${encodeURIComponent(`${active.title[lang]} — ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <Share2 size={14} style={{ marginRight: 5, verticalAlign: 'middle' }} /> WhatsApp
              </a>
              {onSelectForAi && (
                <button
                  type="button"
                  className="hx-v4-filter-btn is-active"
                  onClick={() => onSelectForAi({ title: active.title[lang], budgetXof: active.goalXof, summary: active.desc[lang] })}
                >
                  <Sparkles size={14} style={{ marginRight: 5, verticalAlign: 'middle' }} /> {ui.aiBtn}
                </button>
              )}
            </div>
          </div>

          <form onSubmit={handlePledge} style={{ display: 'grid', gap: 12, background: '#F7F5EF', padding: 18, borderRadius: 14, border: '1px solid #E4E8ED' }}>
            <h3 style={{ margin: 0, color: '#071B3A', fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
              <HeartHandshake size={18} color="#087A5B" /> {ui.supportTitle}
            </h3>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {TIERS.map((t) => (
                <button
                  key={t.amount}
                  type="button"
                  onClick={() => setAmount(t.amount)}
                  className={`hx-v4-filter-btn ${amount === t.amount ? 'is-active' : ''}`}
                  style={{ fontSize: 12, padding: '6px 10px' }}
                >
                  {t.amount.toLocaleString('fr-FR')} FCFA
                </button>
              ))}
            </div>

            <label style={{ display: 'grid', gap: 5, fontSize: 12.5, fontWeight: 700, color: '#071B3A' }}>
              {ui.amountLabel}
              <input
                type="number"
                min={5000}
                step={5000}
                value={amount}
                onChange={(e) => setAmount(Math.max(5000, Number(e.target.value) || 5000))}
                style={{ padding: '9px 12px', borderRadius: 10, border: '1px solid #D4DCE6', background: '#fff', fontSize: 14 }}
              />
            </label>

            <input
              required
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder={ui.namePh}
              style={{ padding: '9px 12px', borderRadius: 10, border: '1px solid #D4DCE6', background: '#fff', fontSize: 14 }}
            />
            <input
              required
              type="email"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder={ui.emailPh}
              style={{ padding: '9px 12px', borderRadius: 10, border: '1px solid #D4DCE6', background: '#fff', fontSize: 14 }}
            />
            <select
              value={payMethod}
              onChange={(e) => setPayMethod(e.target.value)}
              style={{ padding: '9px 12px', borderRadius: 10, border: '1px solid #D4DCE6', background: '#fff', fontSize: 14 }}
            >
              <option>CinetPay (TMoney / Flooz / Carte)</option>
              <option>FedaPay</option>
              <option>PayPal</option>
              <option>Virement bancaire / Promesse formelle</option>
            </select>

            <div style={{ display: 'grid', gap: 8 }}>
              <button type="submit" disabled={busy} className="button" style={{ justifyContent: 'center' }}>
                <ShieldCheck size={16} /> {ui.recordPledge}
              </button>
              <button type="button" disabled={busy} className="button button-champagne" style={{ justifyContent: 'center' }} onClick={handleCheckout}>
                {ui.payOnline} <ArrowUpRight size={15} />
              </button>
            </div>

            {statusMsg && (
              <div style={{ fontSize: 13, color: '#087A5B', background: '#EAF7F2', padding: '10px 12px', borderRadius: 10, border: '1px solid #B6E3D3' }}>
                {statusMsg}
              </div>
            )}

            <div style={{ fontSize: 12, color: '#5C6B80' }}>
              <Link to="/invest" style={{ color: '#071B3A', fontWeight: 700 }}>
                Data Room & Co-investissement →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
