import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Coins,
  Compass,
  FileLock2,
  FolderLock,
  Globe2,
  HandCoins,
  Handshake,
  Landmark,
  Leaf,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sprout,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { CURRENCY_LIST, useCurrency, type CurrencyCode } from '../lib/CurrencyContext';
import { AGRO_PLATEAUX_PROJECT } from '../data/agroPlateauxProject';
import CampaignShareToolbar from '../components/CampaignShareToolbar';
import { HORIZONXPERT_CONTACT } from '../lib/contact';

type TabKey = 'overview' | 'products' | 'finance' | 'governance' | 'esg';

export default function AgroPlateauxProjectPage() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const {
    currency,
    setCurrency,
    country,
    isAutoDetected,
    ratesSource,
    formatFromXof,
    formatXofReference,
    convertBetween,
    resetToAutoLocation,
  } = useCurrency();

  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [selectedDebtCode, setSelectedDebtCode] = useState<'A' | 'C' | 'D' | 'E' | 'F'>('E');
  const [pledgeTierXof, setPledgeTierXof] = useState<number>(100_000);
  const [pledgeName, setPledgeName] = useState<string>('');
  const [pledgePhone, setPledgePhone] = useState<string>('');
  const [pledgeSent, setPledgeSent] = useState<boolean>(false);

  // Interactive currency converter widget state
  const [convAmount, setConvAmount] = useState<string>('250000000');
  const [convFrom, setConvFrom] = useState<CurrencyCode>('XOF');
  const [convTo, setConvTo] = useState<CurrencyCode>(currency === 'XOF' ? 'EUR' : currency);

  const p = AGRO_PLATEAUX_PROJECT;
  const f = p.financials;
  const selectedDebt = p.debtStructures.find((d) => d.code === selectedDebtCode) || p.debtStructures[0];

  const parsedConv = Number(convAmount.replace(/[^0-9.]/g, '')) || 0;
  const convertedResult = convertBetween(parsedConv, convFrom, convTo);
  const numLocale = fr ? 'fr-FR' : 'en-US';

  function Money({ xof, compact = true }: { xof: number; compact?: boolean }) {
    return (
      <span>
        {formatFromXof(xof, { compact })}
        {currency !== 'XOF' && (
          <small style={{ display: 'block', fontSize: 11, fontWeight: 500, opacity: 0.72, marginTop: 2 }}>
            ≈ {formatXofReference(xof, compact)}
          </small>
        )}
      </span>
    );
  }

  // SVG chart scaling for 10-year Revenue & EBITDA
  const maxRev = 360_000_000;
  const chartW = 680;
  const chartH = 240;
  const padL = 54;
  const padR = 20;
  const padT = 20;
  const padB = 42;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  return (
    <div style={{ paddingBottom: 56, background: '#F3F6FC' }}>
      {/* HERO INSTITUTIONNEL BLEU ROYAL COBALT */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0032A8 0%, #002382 48%, #010D38 100%)',
          color: '#FFFFFF',
          padding: '38px 0 34px',
          borderBottom: '3px solid #F07814',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 28,
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: '#F7B34D',
                    background: 'rgba(240,120,20,0.16)',
                    border: '1px solid rgba(240,120,20,0.45)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  {fr ? 'PROJET PILOTE · LEVÉE DE FONDS & PARTENARIATS' : 'FLAGSHIP PROJECT · FUNDRAISING & PARTNERSHIPS'}
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    color: '#DCE8FF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <MapPin size={13} color="#F7B34D" />
                  {fr ? p.localityFr : p.localityEn}
                </span>
              </div>

              <h1 style={{ margin: 0, fontSize: 'clamp(1.65rem, 3.3vw, 2.45rem)', lineHeight: 1.15, color: '#FFFFFF' }}>
                {fr ? p.titleFr : p.titleEn}
              </h1>

              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: '#DCE8FF', maxWidth: 640 }}>
                {fr ? p.subtitleFr : p.subtitleEn}
              </p>

              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.5, color: '#B4CBFA' }}>
                {fr ? p.promoterFr : p.promoterEn}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
                <Link
                  to={`/invest?project=${p.slug}&instrument=project_finance`}
                  className="button button-champagne"
                  style={{ background: '#F07814', borderColor: '#F07814', color: '#FFFFFF', fontWeight: 700 }}
                >
                  <FolderLock size={16} />
                  {fr ? 'Accéder à la Data Room (12 dossiers)' : 'Request Data Room Access (12 folders)'}
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveTab('finance')}
                  className="button"
                  style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF' }}
                >
                  <TrendingUp size={15} />
                  {fr ? 'Plan financier & DSCR' : 'Financial Plan & DSCR'}
                </button>
              </div>
            </div>

            <div>
              <figure style={{ margin: 0 }}>
                <div
                  style={{
                    borderRadius: 18,
                    overflow: 'hidden',
                    border: '2px solid rgba(240,120,20,0.55)',
                    boxShadow: '0 18px 40px rgba(1,13,56,0.45)',
                    background: '#051548',
                  }}
                >
                  <img
                    src="/visuals/agro-plateaux/campus-aerial.webp"
                    alt={
                      fr
                        ? 'Illustration conceptuelle aérienne du Complexe Agro-Industriel Intégré des Plateaux'
                        : 'Conceptual aerial visualization of the Plateaux Integrated Agro-Industrial Complex'
                    }
                    style={{ width: '100%', height: 'auto', display: 'block', aspectRatio: '16 / 9', objectFit: 'cover' }}
                  />
                </div>
                <figcaption style={{ marginTop: 8, fontSize: 11.5, color: '#B4CBFA', textAlign: 'right' }}>
                  {fr
                    ? 'Illustration conceptuelle d’aménagement — le plan topographique réel (2,4026 ha) est disponible en Data Room.'
                    : 'Conceptual site layout — actual topographic survey (2.4026 ha) is available in the Data Room.'}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4 KPI CARDS CONVERTIS EN DEVISE DU VISITEUR */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 14,
              marginTop: 26,
            }}
          >
            <div style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, padding: '14px 16px' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#F7B34D', textTransform: 'uppercase' }}>
                {fr ? 'Coût total du projet' : 'Total project cost'}
              </span>
              <div style={{ fontSize: 21, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                <Money xof={f.totalCostXof} />
              </div>
              <small style={{ fontSize: 11.5, color: '#C9DCFF' }}>
                {fr ? '70,6 % immobilisations · 29,4 % BFR' : '70.6% CAPEX · 29.4% working capital'}
              </small>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(240,120,20,0.55)', borderRadius: 14, padding: '14px 16px' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#F7B34D', textTransform: 'uppercase' }}>
                {fr ? 'Financement sollicité (80 %)' : 'Financing sought (80%)'}
              </span>
              <div style={{ fontSize: 21, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>
                <Money xof={f.debtRequestedXof} />
              </div>
              <small style={{ fontSize: 11.5, color: '#C9DCFF' }}>
                {fr ? '+ 20 % apport promoteur & co-investisseurs' : '+ 20% sponsor & co-investor equity'}
              </small>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, padding: '14px 16px' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#F7B34D', textTransform: 'uppercase' }}>
                {fr ? 'Assiette foncière projetée' : 'Projected land footprint'}
              </span>
              <div style={{ fontSize: 21, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>32,5 ha</div>
              <small style={{ fontSize: 11.5, color: '#C9DCFF' }}>
                {fr ? '2,40 ha acquis (topo) + 30 ha baux à signer' : '2.40 ha owned (surveyed) + 30 ha leases pending'}
              </small>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, padding: '14px 16px' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#F7B34D', textTransform: 'uppercase' }}>
                {fr ? 'Emplois & Bancabilité cible' : 'Jobs & Target Bankability'}
              </span>
              <div style={{ fontSize: 21, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>35–50 {fr ? 'directs' : 'direct'}</div>
              <small style={{ fontSize: 11.5, color: '#C9DCFF' }}>
                {fr ? 'DSCR min 1,76× (Struct. E) · TRI projet 23 %' : 'Min DSCR 1.76× (Struct. E) · Project IRR 23%'}
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* BARRE DE LOCALISATION & CONVERTISSEUR DE DEVISE EN DIRECT */}
      <section style={{ background: '#FFFFFF', borderBottom: '1px solid #DCE4F2', padding: '14px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, fontSize: 13, color: '#0B1D45' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: '#EDF3FF',
                  color: '#002382',
                  fontWeight: 700,
                  padding: '5px 11px',
                  borderRadius: 999,
                  border: '1px solid #C8D9FA',
                }}
              >
                <Globe2 size={14} />
                {country.flag} {fr ? country.countryNameFr : country.countryNameEn} · {currency}
                {isAutoDetected ? (fr ? ' (auto)' : ' (auto)') : ''}
              </span>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                <Coins size={14} color="#F07814" />
                {fr ? 'Afficher les montants en :' : 'Display amounts in:'}
                <select
                  aria-label={fr ? 'Choisir la devise d’affichage' : 'Choose display currency'}
                  value={currency}
                  onChange={(e) => {
                    const next = e.target.value as CurrencyCode;
                    setCurrency(next);
                    if (next !== 'XOF') setConvTo(next);
                  }}
                  style={{
                    padding: '5px 10px',
                    borderRadius: 8,
                    border: '1px solid #B7C7E6',
                    background: '#F8FAFF',
                    color: '#010D38',
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  {CURRENCY_LIST.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} — {fr ? c.nameFr : c.nameEn}
                    </option>
                  ))}
                </select>
              </label>

              {!isAutoDetected && (
                <button
                  type="button"
                  onClick={resetToAutoLocation}
                  style={{
                    background: 'transparent',
                    border: '1px solid #CBD5E1',
                    borderRadius: 8,
                    padding: '5px 9px',
                    fontSize: 12,
                    color: '#334155',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <RotateCcw size={12} /> {fr ? 'Auto-détecter' : 'Auto-detect'}
                </button>
              )}
            </div>

            <div style={{ fontSize: 11.5, color: '#475569' }}>
              {fr
                ? `Parité officielle fixe 1 EUR = 655,957 FCFA · Taux ${ratesSource === 'live' ? 'actualisés en ligne' : 'de référence'} (référence comptable OHADA en FCFA)`
                : `Official fixed parity 1 EUR = 655.957 XOF · ${ratesSource === 'live' ? 'Live FX feed' : 'Reference rates'} (OHADA statutory accounts in XOF)`}
            </div>
          </div>
        </div>
      </section>

      {/* ONGLETS DE NAVIGATION DE LA FICHE PROJET */}
      <section style={{ padding: '22px 0 0' }}>
        <div className="container">
          <div className="hx61-tabs-rail" style={{ marginBottom: 20 }}>
            {[
              { id: 'overview', icon: Compass, fr: 'Synthèse & Infrastructures', en: 'Overview & Infrastructure' },
              { id: 'products', icon: Sprout, fr: '6 Familles de produits', en: '6 Product Families' },
              { id: 'finance', icon: TrendingUp, fr: 'Plan financier & Graphiques', en: 'Financials & Charts' },
              { id: 'governance', icon: ShieldCheck, fr: 'Gouvernance & 8 Conditions', en: 'Governance & 8 Conditions' },
              { id: 'esg', icon: Leaf, fr: 'Impact ESG & ODD', en: 'ESG Impact & SDGs' },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`hx61-tab-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id as TabKey)}
                >
                  <Icon size={14} /> {fr ? tab.fr : tab.en}
                </button>
              );
            })}
          </div>

          {/* TAB 1: OVERVIEW & INFRASTRUCTURE */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: 18,
                }}
              >
                <article className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: '#0032A8', textTransform: 'uppercase' }}>
                    {fr ? 'MODÈLE INTÉGRÉ « DU CHAMP À L’EXPORT »' : 'INTEGRATED FARM-TO-EXPORT MODEL'}
                  </span>
                  <h2 style={{ margin: '8px 0 10px', fontSize: 20, color: '#010D38' }}>
                    {fr ? 'Capter la valeur ajoutée sur le plateau de Danyi' : 'Capturing industrial value in the Danyi highlands'}
                  </h2>
                  <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.65, color: '#334155' }}>
                    {fr
                      ? 'Implanté dans la localité de Danyi Wetrope (Préfecture de Danyi, Région des Plateaux, à ~170 km de Lomé et 50 km de Kpalimé), le complexe combine production agricole diversifiée, transformation primaire et secondaire sur site, et mise en marché B2B/export.'
                      : 'Located in the locality of Danyi Wetrope (Danyi Prefecture, Plateaux Region, ~170 km from Lomé and 50 km from Kpalimé), the complex integrates diversified farming, on-site primary/secondary processing, and B2B/export commercialization.'}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.8, lineHeight: 1.7, color: '#1E293B' }}>
                    <li>
                      <strong>{fr ? 'Irrigation solaire (20 ha)' : 'Solar drip irrigation (20 ha)'}</strong> :{' '}
                      {fr ? 'forage dédié et réservoirs de 40 000 litres sécurisant les rendements hors saison.' : 'dedicated borehole and 40,000-liter storage tanks securing year-round yields.'}
                    </li>
                    <li>
                      <strong>{fr ? 'Unité de transformation inox' : 'Stainless-steel processing unit'}</strong> :{' '}
                      {fr ? 'séchage solaire/tunnel (12 m²), broyage, tamisage, alambic de distillation 100 L et mini-laboratoire qualité.' : '12 m² solar tunnel drying, milling, sieving, 100 L essential oil alembic and quality mini-lab.'}
                    </li>
                    <li>
                      <strong>{fr ? 'Capacité à maturité (An 6–10)' : 'Maturity capacity (Y6–10)'}</strong> :{' '}
                      {fr ? '~330 tonnes brutes produites donnant 82 180 kg de produits transformés commercialisés/an.' : '~330 raw tons yielding 82,180 kg of processed marketable output per year.'}
                    </li>
                  </ul>
                </article>

                <article className="hx-v4-card" style={{ background: '#FFFFFF', borderLeft: '4px solid #F07814' }}>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: '#B45309', textTransform: 'uppercase' }}>
                    {fr ? 'TRANSPARENCE FONCIÈRE & BANCABILITÉ' : 'LAND TRANSPARENCY & BANKABILITY'}
                  </span>
                  <h2 style={{ margin: '8px 0 10px', fontSize: 20, color: '#010D38' }}>
                    {fr ? 'Une assiette de 32,5 ha clairement distinguée' : 'A clearly delineated 32.5 ha land architecture'}
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: 12, padding: 12 }}>
                      <strong style={{ color: '#002382', fontSize: 14 }}>
                        1. {fr ? 'Noyau foncier en propriété : 2,5 ha (2,4026 ha au plan topo)' : 'Owned nucleus parcel: 2.5 ha (2.4026 ha surveyed)'}
                      </strong>
                      <p style={{ margin: '4px 0 0', fontSize: 13, color: '#334155' }}>
                        {fr
                          ? 'Dédié aux bâtiments administratifs, hangars de transformation, pépinière, zone expérimentale et cultures pérennes. Apport en nature hors double comptage.'
                          : 'Dedicated to admin buildings, processing hangars, nursery, experimental plots and perennials. Contributed in-kind without double counting.'}
                      </p>
                    </div>
                    <div style={{ background: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: 12, padding: 12 }}>
                      <strong style={{ color: '#9A3412', fontSize: 14 }}>
                        2. {fr ? 'Extension agricole : 30 ha en baux ruraux longue durée (à signer)' : 'Agricultural expansion: 30 ha long-term rural leases (pending)'}
                      </strong>
                      <p style={{ margin: '4px 0 0', fontSize: 13, color: '#334155' }}>
                        {fr
                          ? `Condition suspensive n°1 avant décaissement. Loyer budgété à ${formatFromXof(f.leaseCostPerHaXof)}/ha/an, soit ${formatFromXof(f.annualLeaseCostXof)}/an.`
                          : `Condition precedent #1 prior to disbursement. Modeled rent at ${formatFromXof(f.leaseCostPerHaXof)}/ha/yr (${formatFromXof(f.annualLeaseCostXof)}/yr).`}
                      </p>
                    </div>
                  </div>
                </article>
              </div>

              {/* 2 VISUELS HAUTE QUALITÉ : TRANSFORMATION HACCP + IRRIGATION SOLAIRE */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
                <figure className="hx-v4-card" style={{ margin: 0, padding: 14, background: '#FFFFFF' }}>
                  <img
                    src="/visuals/agro-plateaux/haccp-processing-unit.webp"
                    alt={fr ? 'Unité de transformation inox et contrôle qualité HACCP' : 'Stainless processing unit and HACCP quality lab'}
                    style={{ width: '100%', borderRadius: 12, aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }}
                  />
                  <figcaption style={{ marginTop: 10, fontSize: 13, color: '#334155' }}>
                    <strong style={{ color: '#010D38' }}>{fr ? 'Unité de transformation & distillation (Illustration conceptuelle)' : 'Processing & distillation unit (Conceptual visual)'}</strong>
                    <br />
                    {fr ? 'Broyage inox, tamisage, alambic 100 L, contrôle qualité et conditionnement export.' : 'Stainless milling, sieving, 100 L alembic, quality lab and export packaging.'}
                  </figcaption>
                </figure>

                <figure className="hx-v4-card" style={{ margin: 0, padding: 14, background: '#FFFFFF' }}>
                  <img
                    src="/visuals/agro-plateaux/solar-irrigation-plateaux.webp"
                    alt={fr ? 'Irrigation goutte-à-goutte solaire sur les plateaux' : 'Solar drip irrigation in the Plateaux highlands'}
                    style={{ width: '100%', borderRadius: 12, aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' }}
                  />
                  <figcaption style={{ marginTop: 10, fontSize: 13, color: '#334155' }}>
                    <strong style={{ color: '#010D38' }}>{fr ? 'Irrigation solaire 20 ha & résilience climatique (Illustration conceptuelle)' : '20 ha solar irrigation & climate resilience (Conceptual visual)'}</strong>
                    <br />
                    {fr ? 'Pompage photovoltaïque, goutte-à-goutte et stockage 40 000 L pour sécuriser deux cycles.' : 'Photovoltaic pumping, drip lines and 40,000 L storage to secure multi-cycle yields.'}
                  </figcaption>
                </figure>
              </div>
            </div>
          )}

          {/* TAB 2: 6 PRODUCT FAMILIES */}
          {activeTab === 'products' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <figure className="hx-v4-card" style={{ margin: 0, padding: 14, background: '#FFFFFF' }}>
                <img
                  src="/visuals/agro-plateaux/botanical-portfolio.webp"
                  alt={fr ? 'Portefeuille des six familles botaniques du complexe' : 'Portfolio of six botanical families'}
                  style={{ width: '100%', maxHeight: 360, borderRadius: 12, objectFit: 'cover', display: 'block' }}
                />
                <figcaption style={{ marginTop: 10, fontSize: 12.5, color: '#475569' }}>
                  {fr
                    ? 'Visuel éditorial représentatif des 6 gammes commerciales prévues (gingembre 29,0 % CA, curcuma 24,8 %, aromatiques & autres 23,7 %, hibiscus 14,7 %, aloe vera 7,8 %).'
                    : 'Editorial showcase of the 6 commercial lines (ginger 29.0% of maturity revenue, turmeric 24.8%, aromatics & others 23.7%, hibiscus 14.7%, aloe vera 7.8%).'}
                </figcaption>
              </figure>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
                {p.productFamilies.map((fam) => (
                  <article key={fam.id} className="hx-v4-card" style={{ background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: '#0032A8', background: '#EDF3FF', padding: '4px 9px', borderRadius: 999 }}>
                        {fr ? fam.areaLabelFr : fam.areaLabelEn}
                      </span>
                      {fam.revenueSharePct !== null && (
                        <span style={{ fontSize: 12, fontWeight: 800, color: '#B45309' }}>
                          {fam.revenueSharePct.toFixed(1)} % {fr ? 'CA maturité' : 'maturity rev.'}
                        </span>
                      )}
                    </div>
                    <h3 style={{ margin: 0, fontSize: 17, color: '#010D38' }}>{fr ? fam.titleFr : fam.titleEn}</h3>
                    <p style={{ margin: 0, fontSize: 13.5, color: '#334155', lineHeight: 1.55 }}>
                      <strong>{fr ? 'Espèces : ' : 'Species: '}</strong>
                      {fr ? fam.speciesFr : fam.speciesEn}
                    </p>
                    <p style={{ margin: 'auto 0 0', fontSize: 13, color: '#087A5B', background: '#ECFDF5', padding: '8px 10px', borderRadius: 10 }}>
                      <strong>{fr ? 'Formes livrées : ' : 'Commercial forms: '}</strong>
                      {fr ? fam.outputsFr : fam.outputsEn}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: FINANCIAL PLAN, CHARTS & LIVE CONVERTER */}
          {activeTab === 'finance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {/* KPI BANCAIRES */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                {[
                  { lblFr: 'CA à maturité (An 6–10)', lblEn: 'Maturity Revenue (Y6–10)', val: <Money xof={f.maturityRevenueXof} /> },
                  { lblFr: 'EBITDA maturité (66,4 %)', lblEn: 'Maturity EBITDA (66.4%)', val: <Money xof={f.maturityEbitdaXof} /> },
                  { lblFr: 'Résultat net maturité (44,9 %)', lblEn: 'Maturity Net Income (44.9%)', val: <Money xof={f.maturityNetIncomeXof} /> },
                  { lblFr: 'VAN (12 %, Struct. E)', lblEn: 'NPV (12%, Struct. E)', val: <Money xof={f.npv12StructureEXof} /> },
                  { lblFr: 'Point mort corrigé (42,9 % CA)', lblEn: 'Corrected Breakeven (42.9%)', val: <Money xof={f.breakevenRevenueXof} /> },
                  { lblFr: 'TRI Projet / Fonds propres', lblEn: 'Project / Equity IRR', val: <span>23,0 % / 40,5 %<small style={{ display: 'block', fontSize: 11, fontWeight: 500, opacity: 0.72 }}>{fr ? 'Récupération : 4,89 ans' : 'Payback: 4.89 yrs'}</small></span> },
                ].map((k, i) => (
                  <div key={i} className="hx-v4-card" style={{ background: '#FFFFFF', padding: 14 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase' }}>{fr ? k.lblFr : k.lblEn}</span>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#010D38', marginTop: 6 }}>{k.val}</div>
                  </div>
                ))}
              </div>

              {/* GRAPHIQUE SVG #1 : TRAJECTOIRE CA & EBITDA */}
              <div className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 800, color: '#0032A8', textTransform: 'uppercase' }}>
                      {fr ? 'PROJECTIONS FINANCIÈRES 2026–2035 (NON AUDITÉES)' : '2026–2035 FINANCIAL PROJECTIONS (UNAUDITED)'}
                    </span>
                    <h3 style={{ margin: '4px 0 0', fontSize: 18, color: '#010D38' }}>
                      {fr ? `Montée en puissance du Chiffre d’affaires et de l’EBITDA (${currency})` : `Revenue & EBITDA Ramp-up Trajectory (${currency})`}
                    </h3>
                  </div>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 12 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 12, height: 12, borderRadius: 3, background: '#0032A8', display: 'inline-block' }} />
                      {fr ? 'Chiffre d’affaires' : 'Revenue'}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 12, height: 12, borderRadius: 3, background: '#F07814', display: 'inline-block' }} />
                      EBITDA
                    </span>
                  </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: '100%', minWidth: 520, height: 'auto', display: 'block' }} role="img" aria-label="Revenue and EBITDA ramp-up chart">
                    {[0, 0.25, 0.5, 0.75, 1].map((tick, idx) => {
                      const y = padT + plotH * (1 - tick);
                      return (
                        <g key={idx}>
                          <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                          <text x={padL - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#64748B">
                            {formatFromXof(maxRev * tick, { compact: true })}
                          </text>
                        </g>
                      );
                    })}
                    {/* Breakeven dashed line */}
                    {(() => {
                      const beY = padT + plotH * (1 - f.breakevenRevenueXof / maxRev);
                      return (
                        <g>
                          <line x1={padL} y1={beY} x2={chartW - padR} y2={beY} stroke="#087A5B" strokeWidth="1.5" strokeDasharray="5 4" />
                          <text x={chartW - padR - 4} y={beY - 5} textAnchor="end" fontSize="10" fontWeight="700" fill="#087A5B">
                            {fr ? 'Point mort' : 'Breakeven'}: {formatFromXof(f.breakevenRevenueXof, { compact: true })}
                          </text>
                        </g>
                      );
                    })()}
                    {p.revenueRamp.map((row, idx) => {
                      const groupW = plotW / p.revenueRamp.length;
                      const cx = padL + idx * groupW + groupW / 2;
                      const revH = (row.revenueXof / maxRev) * plotH;
                      const ebH = (row.ebitdaXof / maxRev) * plotH;
                      return (
                        <g key={row.year}>
                          <rect x={cx - 26} y={padT + plotH - revH} width={24} height={revH} rx={4} fill="#0032A8" />
                          <rect x={cx + 2} y={padT + plotH - ebH} width={24} height={ebH} rx={4} fill="#F07814" />
                          <text x={cx} y={chartH - 22} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">
                            {row.label}
                          </text>
                          <text x={cx} y={chartH - 8} textAnchor="middle" fontSize="9.5" fill="#64748B">
                            {row.capacityPct}%
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* GRAPHIQUE #2 : COMPARATEUR INTERACTIF DES STRUCTURES DE DETTE (A À F) */}
              <div className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0032A8', textTransform: 'uppercase' }}>
                  {fr ? 'BANCABILITÉ & COUVERTURE DU SERVICE DE LA DETTE (SECTION 9.16)' : 'BANKABILITY & DEBT SERVICE COVERAGE (DSCR)'}
                </span>
                <h3 style={{ margin: '4px 0 12px', fontSize: 18, color: '#010D38' }}>
                  {fr ? 'Comparateur des 5 structures de financement (seuil bancaire DSCR ≥ 1,25×)' : 'Interactive Debt Structure Comparator (Bankability DSCR ≥ 1.25×)'}
                </h3>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                  {p.debtStructures.map((st) => (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => setSelectedDebtCode(st.code)}
                      style={{
                        padding: '8px 13px',
                        borderRadius: 10,
                        border: selectedDebtCode === st.code ? '2px solid #0032A8' : '1px solid #CBD5E1',
                        background: selectedDebtCode === st.code ? '#0032A8' : st.warning ? '#FEF2F2' : '#F8FAFC',
                        color: selectedDebtCode === st.code ? '#FFFFFF' : st.warning ? '#991B1B' : '#0F172A',
                        fontWeight: 700,
                        fontSize: 12.5,
                        cursor: 'pointer',
                      }}
                    >
                      {fr ? `Struct. ${st.code}` : `Struct. ${st.code}`} · DSCR {st.dscrMin.toFixed(2)}×
                    </button>
                  ))}
                </div>

                {/* Barres DSCR visuelles */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                  {p.debtStructures.map((st) => {
                    const pct = Math.min(100, (st.dscrMin / 2.2) * 100);
                    const thresholdPct = (1.25 / 2.2) * 100;
                    const barColor = st.warning ? '#DC2626' : st.recommended ? '#087A5B' : '#0032A8';
                    return (
                      <div key={st.code} onClick={() => setSelectedDebtCode(st.code)} style={{ cursor: 'pointer' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 4 }}>
                          <span style={{ color: st.warning ? '#991B1B' : '#010D38' }}>
                            {fr ? st.labelFr : st.labelEn}
                          </span>
                          <span style={{ color: barColor }}>
                            DSCR min {st.dscrMin.toFixed(2)}× {st.warning ? '⚠' : '✓'}
                          </span>
                        </div>
                        <div style={{ position: 'relative', height: 14, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: 999 }} />
                          <div
                            title={fr ? 'Seuil bancaire 1,25×' : 'Bank threshold 1.25×'}
                            style={{
                              position: 'absolute',
                              left: `${thresholdPct}%`,
                              top: 0,
                              bottom: 0,
                              width: 2,
                              background: '#F07814',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Fiche détaillée de la structure sélectionnée */}
                <div
                  style={{
                    background: selectedDebt.warning ? '#FEF2F2' : '#EFF6FF',
                    border: `1px solid ${selectedDebt.warning ? '#FECACA' : '#BFDBFE'}`,
                    borderRadius: 12,
                    padding: 14,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <strong style={{ color: selectedDebt.warning ? '#991B1B' : '#002382', fontSize: 15 }}>
                      {fr ? selectedDebt.labelFr : selectedDebt.labelEn}
                    </strong>
                    <span style={{ fontSize: 11.5, fontWeight: 800, color: selectedDebt.warning ? '#B91C1C' : '#087A5B' }}>
                      {fr ? selectedDebt.tagFr : selectedDebt.tagEn}
                    </span>
                  </div>
                  <p style={{ margin: '6px 0', fontSize: 13.5, color: '#1E293B' }}>
                    {fr ? selectedDebt.rateDescFr : selectedDebt.rateDescEn} —{' '}
                    <strong>{formatFromXof(selectedDebt.amountXof)}</strong>
                  </p>
                  <p style={{ margin: 0, fontSize: 13, color: '#334155', lineHeight: 1.55 }}>
                    {fr ? selectedDebt.summaryFr : selectedDebt.summaryEn}
                  </p>
                </div>
              </div>

              {/* RÉPARTITION DES IMMOBILISATIONS + CONVERTISSEUR INTERACTIF */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
                <div className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                  <h3 style={{ margin: '0 0 12px', fontSize: 17, color: '#010D38' }}>
                    {fr ? 'Allocation des immobilisations' : 'CAPEX Breakdown'} ({formatFromXof(f.capexXof, { compact: true })})
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {p.capexBreakdown.map((item, idx) => (
                      <div key={idx}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, gap: 8 }}>
                          <span style={{ color: '#1E293B', fontWeight: 600 }}>{fr ? item.labelFr : item.labelEn}</span>
                          <strong style={{ color: '#002382', whiteSpace: 'nowrap' }}>
                            {formatFromXof(item.amountXof, { compact: true })} ({item.sharePct}%)
                          </strong>
                        </div>
                        <div style={{ height: 7, background: '#E2E8F0', borderRadius: 999, marginTop: 4 }}>
                          <div style={{ width: `${item.sharePct}%`, height: '100%', background: idx % 2 === 0 ? '#0032A8' : '#F07814', borderRadius: 999 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CONVERTISSEUR DE DEVISES INTERACTIF */}
                <div className="hx-v4-card" style={{ background: '#010D38', color: '#FFFFFF' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#F7B34D', fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase' }}>
                    <ArrowLeftRight size={14} /> {fr ? 'CONVERTISSEUR MULTI-DEVISES INVESTISSEURS' : 'INVESTOR MULTI-CURRENCY CONVERTER'}
                  </div>
                  <h3 style={{ margin: '8px 0 12px', fontSize: 18, color: '#FFFFFF' }}>
                    {fr ? 'Simuler un ticket ou un poste budgétaire' : 'Convert any ticket or budget line instantly'}
                  </h3>

                  <div style={{ display: 'grid', gap: 10 }}>
                    <label style={{ fontSize: 12.5, color: '#DCE8FF' }}>
                      {fr ? 'Montant à convertir' : 'Amount to convert'}
                      <input
                        type="number"
                        min={0}
                        value={convAmount}
                        onChange={(e) => setConvAmount(e.target.value)}
                        style={{
                          width: '100%',
                          marginTop: 4,
                          padding: '9px 12px',
                          borderRadius: 10,
                          border: '1px solid rgba(255,255,255,0.25)',
                          background: 'rgba(255,255,255,0.1)',
                          color: '#FFFFFF',
                          fontWeight: 700,
                          fontSize: 15,
                        }}
                      />
                    </label>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <label style={{ fontSize: 12, color: '#DCE8FF' }}>
                        {fr ? 'De' : 'From'}
                        <select
                          value={convFrom}
                          onChange={(e) => setConvFrom(e.target.value as CurrencyCode)}
                          style={{ width: '100%', marginTop: 4, padding: '8px', borderRadius: 8, background: '#0A1E5E', color: '#FFFFFF', border: '1px solid #3B62C4' }}
                        >
                          {CURRENCY_LIST.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.flag} {c.code}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label style={{ fontSize: 12, color: '#DCE8FF' }}>
                        {fr ? 'Vers' : 'To'}
                        <select
                          value={convTo}
                          onChange={(e) => setConvTo(e.target.value as CurrencyCode)}
                          style={{ width: '100%', marginTop: 4, padding: '8px', borderRadius: 8, background: '#0A1E5E', color: '#FFFFFF', border: '1px solid #3B62C4' }}
                        >
                          {CURRENCY_LIST.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.flag} {c.code}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {[
                        { label: '250 M FCFA', val: '250000000' },
                        { label: '312,5 M FCFA', val: '312500000' },
                        { label: '62,5 M FCFA', val: '62500000' },
                      ].map((preset) => (
                        <button
                          key={preset.val}
                          type="button"
                          onClick={() => {
                            setConvFrom('XOF');
                            setConvAmount(preset.val);
                          }}
                          style={{
                            padding: '4px 9px',
                            borderRadius: 999,
                            border: '1px solid rgba(247,179,77,0.45)',
                            background: 'rgba(240,120,20,0.16)',
                            color: '#FDE68A',
                            fontSize: 11.5,
                            cursor: 'pointer',
                          }}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '12px 14px', border: '1px solid rgba(240,120,20,0.55)' }}>
                      <span style={{ fontSize: 11.5, color: '#B4CBFA' }}>{fr ? 'Équivalent estimé' : 'Estimated equivalent'}</span>
                      <div style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 2 }}>
                        {new Intl.NumberFormat(numLocale, { maximumFractionDigits: 2 }).format(convertedResult)} {convTo}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GOVERNANCE & 8 SUSPENSIVE CONDITIONS */}
          {activeTab === 'governance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="hx-v4-card" style={{ background: '#FFFFFF', borderLeft: '4px solid #0032A8' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: 18, color: '#010D38' }}>
                  {fr ? 'Véhicule juridique prévu (SAS OHADA) & Feuille de route Qualité' : 'Planned OHADA SAS Vehicle & Certification Roadmap'}
                </h3>
                <p style={{ margin: '0 0 12px', fontSize: 13.8, color: '#334155', lineHeight: 1.6 }}>
                  {fr
                    ? 'Le projet est actuellement porté par HORIZONXPERT (entreprise individuelle enregistrée à Lomé, RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014). La transformation en SAS de droit OHADA (budget 2,5 M FCFA) est prévue afin d’accueillir 20 à 30 % de capital externe, d’instaurer une comptabilité SYSCOHADA auditée annuellement, un comité stratégique et un reporting trimestriel.'
                    : 'The project is currently sponsored by HORIZONXPERT (sole proprietorship registered in Lomé, RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014). Conversion into an OHADA SAS (2.5M XOF budget) is planned to welcome 20–30% external equity, audited SYSCOHADA accounting, a strategic committee and quarterly investor reporting.'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    fr ? 'An 2 : Démarche HACCP' : 'Year 2: HACCP System',
                    fr ? 'An 3 : Agrément Export & Phyto' : 'Year 3: Export & Phyto Compliance',
                    fr ? 'An 4 : Certification Bio' : 'Year 4: Organic Certification',
                    fr ? 'An 5+ : Préparation normes FDA' : 'Year 5+: FDA Export Readiness',
                  ].map((step) => (
                    <span key={step} style={{ background: '#EDF3FF', color: '#002382', fontWeight: 700, fontSize: 12, padding: '6px 12px', borderRadius: 999 }}>
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                <h3 style={{ margin: '0 0 12px', fontSize: 18, color: '#010D38' }}>
                  {fr ? 'Suivi transparent des 8 conditions suspensives avant décaissement' : 'Transparent Tracker of the 8 Conditions Precedent'}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
                  {p.suspensiveConditions.map((c) => {
                    const bg =
                      c.status === 'done'
                        ? '#ECFDF5'
                        : c.status === 'priority'
                          ? '#FEF2F2'
                          : c.status === 'to_attach'
                            ? '#EFF6FF'
                            : '#F8FAFC';
                    const badgeColor =
                      c.status === 'done'
                        ? '#065F46'
                        : c.status === 'priority'
                          ? '#991B1B'
                          : c.status === 'to_attach'
                            ? '#1E40AF'
                            : '#475569';
                    return (
                      <div key={c.num} style={{ background: bg, border: '1px solid #E2E8F0', borderRadius: 12, padding: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                          <span style={{ fontWeight: 800, fontSize: 12, color: '#010D38' }}>#{c.num}</span>
                          <span style={{ fontSize: 11, fontWeight: 800, color: badgeColor, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            {c.status === 'done' ? <CheckCircle2 size={12} /> : c.status === 'priority' ? <AlertTriangle size={12} /> : null}
                            {fr ? c.statusLabelFr : c.statusLabelEn}
                          </span>
                        </div>
                        <strong style={{ fontSize: 14, color: '#010D38', display: 'block', marginBottom: 4 }}>
                          {fr ? c.titleFr : c.titleEn}
                        </strong>
                        <p style={{ margin: 0, fontSize: 12.8, color: '#334155', lineHeight: 1.5 }}>
                          {fr ? c.detailFr : c.detailEn}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: ESG IMPACT & SDGs */}
          {activeTab === 'esg' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              <article className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#087A5B', textTransform: 'uppercase' }}>{fr ? 'EMPLOI & INCLUSION' : 'JOBS & INCLUSION'}</span>
                <h3 style={{ margin: '6px 0', fontSize: 22, color: '#010D38' }}>35–50 {fr ? 'emplois directs' : 'direct jobs'}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#334155', lineHeight: 1.6 }}>
                  {fr
                    ? `Estimation à maturité, complétée par 100–150 emplois indirects, au moins 40 % de femmes dans les ateliers de transformation et plus de ${formatFromXof(f.localInjectionAnnualXof, { compact: true })}/an injectés dans l’économie locale.`
                    : `Estimated at maturity, plus 100–150 indirect jobs, at least 40% women in processing workshops and over ${formatFromXof(f.localInjectionAnnualXof, { compact: true })}/yr injected locally.`}
                </p>
              </article>

              <article className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#087A5B', textTransform: 'uppercase' }}>{fr ? 'CLIMAT & CARBONE' : 'CLIMATE & CARBON'}</span>
                <h3 style={{ margin: '6px 0', fontSize: 22, color: '#010D38' }}>≈ +5 tCO₂e / {fr ? 'an' : 'yr'}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: '#334155', lineHeight: 1.6 }}>
                  {fr
                    ? 'Bilan carbone quasi neutre (+50 tCO₂e d’émissions compensées par −45 tCO₂e évitées/séquestrées via le pompage solaire, le séchage solaire et l’agroforesterie pérenne).'
                    : 'Near-neutral carbon footprint (+50 tCO₂e emissions offset by −45 tCO₂e avoided/sequestered through solar pumping, solar drying and perennial agroforestry).'}
                </p>
              </article>

              <article className="hx-v4-card" style={{ background: '#FFFFFF' }}>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0032A8', textTransform: 'uppercase' }}>{fr ? 'ALIGNEMENT BAILLEURS' : 'DFI ALIGNMENT'}</span>
                <h3 style={{ margin: '6px 0', fontSize: 18, color: '#010D38' }}>6 ODD · {fr ? 'Normes SFI' : 'IFC Standards'}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                  {p.impact.sdgs.map((s) => (
                    <span key={s} style={{ background: '#ECFDF5', color: '#065F46', fontWeight: 700, fontSize: 11.5, padding: '4px 9px', borderRadius: 999 }}>
                      {s}
                    </span>
                  ))}
                  {p.impact.ifcStandards.map((s) => (
                    <span key={s} style={{ background: '#EDF3FF', color: '#002382', fontWeight: 700, fontSize: 11.5, padding: '4px 9px', borderRadius: 999 }}>
                      SFI {s}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          )}

          
          {/* VOLET B : TRANCHE PARTICIPATIVE & PRÉCOMMANDES PILOTES (15 M FCFA EN PARALLÈLE DU DOSSIER BANCAIRE) */}
          <div
            className="hx-v4-card"
            style={{
              marginTop: 26,
              background: '#FFFFFF',
              border: '1px solid #C8D9FA',
              borderTop: '4px solid #F07814',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#F07814', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {fr ? 'VOLET B · FINANCEMENT PARTICIPATIF & PRÉCOMMANDES (PARALLÈLE AU DOSSIER BANCAIRE)' : 'TRACK B · PARTICIPATORY PRE-ORDERS & SEED CO-INVESTMENT (PARALLEL TO BANK DOSSIER)'}
                </span>
                <h2 style={{ margin: '6px 0 4px', fontSize: 20, color: '#010D38' }}>
                  {fr ? `Tranche Amorçage & Précommandes : ${formatFromXof(15_000_000, { compact: true })}` : `Seed & Pre-Order Tranche: ${formatFromXof(15_000_000, { compact: true })}`}
                </h2>
                <p style={{ margin: 0, fontSize: 13.5, color: '#475569', maxWidth: 760, lineHeight: 1.55 }}>
                  {fr
                    ? 'En parallèle du crédit bancaire/bailleurs (250 M FCFA), cette tranche correspond à la ligne co-investisseurs & précommandes (15 M FCFA sur les 62,5 M FCFA d’apport promoteur). Elle permet aux particuliers, professionnels et membres de la diaspora de précommander les récoltes, parrainer l’irrigation solaire ou manifester un intérêt co-investisseur privé.'
                    : 'Running alongside the 250M XOF bank/DFI dossier, this tranche corresponds to the 15M XOF co-investor & pre-order line inside the 62.5M XOF sponsor equity. Individuals, B2B buyers and diaspora partners can pre-order harvests, sponsor solar irrigation or register private co-investor interest.'}
                </p>
              </div>
              <span style={{ background: '#EDF3FF', color: '#002382', fontWeight: 800, fontSize: 12, padding: '6px 12px', borderRadius: 999 }}>
                {fr ? 'Renforce l’apport bancaire · Sans appel public à l’épargne' : 'Strengthens bank equity · Non-public commercial pre-orders'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10, marginBottom: 16 }}>
              {[
                { xof: 25_000, fr: 'Précommande Coffret Bien-Être', en: 'Wellness Harvest Pre-Order', subFr: 'Gingembre, curcuma & hibiscus séchés livrés sur 1re récolte', subEn: 'Dried ginger, turmeric & hibiscus box from 1st harvest' },
                { xof: 100_000, fr: 'Lot Pro / Diaspora', en: 'Pro / Diaspora Pack', subFr: 'Avoir commercial intégral sur poudres inox & infusions', subEn: 'Full commercial credit on milled spices & infusions' },
                { xof: 500_000, fr: 'Parrainage Irrigation Solaire', en: 'Solar Irrigation Sponsor', subFr: 'Mention partenaire + visite site Danyi Wetrope + lots annuels', subEn: 'Partner recognition + site visit + annual botanical boxes' },
                { xof: 2_500_000, fr: 'Intérêt Co-Investisseur SAS', en: 'Private SAS Co-Investor', subFr: 'Placement privé bilatéral sous NDA (ouverture 20–30 % SAS OHADA)', subEn: 'Bilateral private placement under NDA (20–30% OHADA SAS)' },
              ].map((tier) => {
                const active = pledgeTierXof === tier.xof;
                return (
                  <button
                    key={tier.xof}
                    type="button"
                    onClick={() => setPledgeTierXof(tier.xof)}
                    style={{
                      textAlign: 'left',
                      padding: 13,
                      borderRadius: 12,
                      border: active ? '2px solid #0032A8' : '1px solid #D8E2F2',
                      background: active ? '#EDF3FF' : '#F8FAFF',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <strong style={{ fontSize: 16, color: '#002382' }}>{formatFromXof(tier.xof)}</strong>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#010D38' }}>{fr ? tier.fr : tier.en}</span>
                    <span style={{ fontSize: 11.8, color: '#475569', lineHeight: 1.4 }}>{fr ? tier.subFr : tier.subEn}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, alignItems: 'end', marginBottom: 16 }}>
              <label style={{ fontSize: 12.5, fontWeight: 600, color: '#1E293B' }}>
                {fr ? 'Votre nom ou organisation' : 'Your name or organization'}
                <input
                  value={pledgeName}
                  onChange={(e) => setPledgeName(e.target.value)}
                  placeholder={fr ? 'Ex. K. Mensah / Diaspora' : 'e.g. K. Mensah'}
                  style={{ width: '100%', marginTop: 4, padding: '9px 11px', borderRadius: 9, border: '1px solid #CBD5E1' }}
                />
              </label>
              <label style={{ fontSize: 12.5, fontWeight: 600, color: '#1E293B' }}>
                {fr ? 'WhatsApp ou e-mail' : 'WhatsApp or email'}
                <input
                  value={pledgePhone}
                  onChange={(e) => setPledgePhone(e.target.value)}
                  placeholder="+228 ... / email@..."
                  style={{ width: '100%', marginTop: 4, padding: '9px 11px', borderRadius: 9, border: '1px solid #CBD5E1' }}
                />
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <a
                  href={`https://wa.me/${HORIZONXPERT_CONTACT.phones[0].whatsapp}?text=${encodeURIComponent(
                    `Bonjour HORIZONXPERT, je souhaite participer au Volet B (Tranche 15 M FCFA) du Complexe Agro-Industriel Intégré des Plateaux — Palier : ${formatFromXof(pledgeTierXof)} (${pledgeTierXof.toLocaleString('fr-FR')} FCFA). Nom : ${pledgeName || 'Non précisé'} | Contact : ${pledgePhone || 'WhatsApp'}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setPledgeSent(true)}
                  className="button button-champagne"
                  style={{ background: '#F07814', borderColor: '#F07814', color: '#FFFFFF', fontWeight: 700, padding: '10px 14px', fontSize: 13 }}
                >
                  {fr ? 'Confirmer mon engagement' : 'Confirm my pledge'} <ArrowUpRight size={14} />
                </a>
                <Link
                  to={`/invest?project=${p.slug}&instrument=equity`}
                  className="button"
                  style={{ background: '#0032A8', borderColor: '#0032A8', color: '#FFFFFF', padding: '10px 14px', fontSize: 13 }}
                >
                  {fr ? 'Formulaire investisseur' : 'Investor form'}
                </Link>
              </div>
            </div>

            {pledgeSent && (
              <p style={{ margin: '0 0 14px', fontSize: 12.5, color: '#065F46', background: '#ECFDF5', padding: '8px 12px', borderRadius: 10 }}>
                {fr
                  ? 'Votre intention de participation a été préparée. Aucun prélèvement automatique n’est effectué sur le site : HORIZONXPERT confirme chaque précommande ou dossier bilatéral par écrit.'
                  : 'Your participation intent is ready. No automatic charge is made online: HORIZONXPERT confirms every pre-order or bilateral dossier in writing.'}
              </p>
            )}

            <CampaignShareToolbar
              title={fr ? p.titleFr : p.titleEn}
              summary={fr ? '32,5 ha projetés sur le plateau de Danyi (Togo) · Financement bancaire 250 M FCFA + Tranche participative 15 M FCFA' : '32.5 ha projected in Danyi Plateaux (Togo) · 250M XOF bank dossier + 15M XOF participatory tranche'}
            />
          </div>

          {/* 4 PARCOURS D'ENGAGEMENT QUALIFIÉS + APERÇU DATA ROOM 12 DOSSIERS */}
          <div
            style={{
              marginTop: 28,
              background: '#010D38',
              color: '#FFFFFF',
              borderRadius: 18,
              padding: '24px 22px',
              border: '1px solid #1E3A8A',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#F7B34D', letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                  {fr ? 'ESPACE PRIVÉ INVESTISSEURS & BAILLEURS · 12 DOSSIERS (A À L)' : 'PRIVATE INVESTOR & DONOR SPACE · 12 FOLDERS (A TO L)'}
                </span>
                <h2 style={{ margin: '6px 0 0', fontSize: 21, color: '#FFFFFF' }}>
                  {fr ? 'Engager une instruction ou demander l’accès Data Room sous NDA' : 'Start due diligence or request NDA Data Room access'}
                </h2>
              </div>
              <Link
                to={`/invest?project=${p.slug}&instrument=project_finance`}
                className="button button-champagne"
                style={{ background: '#F07814', borderColor: '#F07814', color: '#FFFFFF', fontWeight: 700 }}
              >
                <FileLock2 size={15} /> {fr ? 'Ouvrir la Data Room' : 'Open Data Room'} <ArrowUpRight size={15} />
              </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
              {[
                { inst: 'project_finance', icon: Landmark, fr: 'Banque / Institution financière', en: 'Bank / Financial Institution', subFr: 'Structures E (120m/36m) ou D', subEn: 'Structure E (120m/36m) or D' },
                { inst: 'grant_program', icon: Building2, fr: 'Bailleur / Fonds d’impact', en: 'DFI / Impact Fund', subFr: 'Structure F mixte + ESG SFI', subEn: 'Blended Struct. F + IFC ESG' },
                { inst: 'equity', icon: HandCoins, fr: 'Co-investisseur Equity', en: 'Equity Co-Investor', subFr: 'Ouverture 20–30 % SAS OHADA', subEn: '20–30% OHADA SAS equity' },
                { inst: 'industrial_partnership', icon: Handshake, fr: 'Partenaire commercial / technique', en: 'Commercial / Technical Partner', subFr: 'LOI, off-take & équipements', subEn: 'LOIs, off-take & equipment' },
              ].map((cta) => {
                const Icon = cta.icon;
                return (
                  <Link
                    key={cta.inst}
                    to={`/invest?project=${p.slug}&instrument=${cta.inst}`}
                    style={{
                      textDecoration: 'none',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      borderRadius: 12,
                      padding: 13,
                      color: '#FFFFFF',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <Icon size={17} color="#F7B34D" />
                    <strong style={{ fontSize: 13.5 }}>{fr ? cta.fr : cta.en}</strong>
                    <span style={{ fontSize: 12, color: '#B4CBFA' }}>{fr ? cta.subFr : cta.subEn}</span>
                  </Link>
                );
              })}
            </div>

            <p style={{ margin: '16px 0 0', fontSize: 11.8, color: '#94A3B8', lineHeight: 1.55 }}>
              {fr
                ? 'Avertissement institutionnel : Les données financières et d’impact présentées sont des projections modélisées (2026–2035, non auditées) issues du dossier de soumission d’octobre 2026. Elles ne constituent ni une offre publique de titres ni une garantie de rendement. Le plan d’affaires complet (96 pages) et le modèle Excel sont communiqués exclusivement sur demande qualifiée et sous engagement de confidentialité.'
                : 'Institutional notice: Financial and impact figures shown are modeled projections (2026–2035, unaudited) from the October 2026 submission dossier. They do not constitute a public offering or a guarantee of returns. The complete 96-page business plan and Excel model are shared exclusively upon qualified request under NDA.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
