import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Download,
  FileLock2,
  FileText,
  FolderLock,
  HandCoins,
  Handshake,
  Landmark,
  Rocket,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import {
  fetchEquipmallPublicMetrics,
  VERIFIED_EQUIPMALL_BASELINE,
  type EquipmallPublicMetrics,
} from '../lib/equipmallLiveBridge';
import {
  V4_DATAROOM_DOCUMENTS,
  V4_INVESTOR_INSTRUMENTS,
  submitInvestorOrDataRoomRequest,
  type V4FinancingInstrument,
} from '../lib/v4Portfolio';

const instrumentIcons = {
  equity: HandCoins,
  project_finance: Landmark,
  equipment_finance: Wrench,
  industrial_partnership: Handshake,
  grant_program: Building2,
} as const;

export default function InvestmentPage() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [searchParams] = useSearchParams();
  const initialProject = searchParams.get('project') || '';

  const [eqm, setEqm] = useState<EquipmallPublicMetrics>(VERIFIED_EQUIPMALL_BASELINE);
  const [selectedInstrument, setSelectedInstrument] = useState<V4FinancingInstrument>('equity');
  const [selectedDocs, setSelectedDocs] = useState<string[]>(['note-institutionnelle-horizonxpert']);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState(() =>
    initialProject
      ? fr
        ? `Demande de dossier investisseur concernant le projet : ${initialProject}`
        : `Investor dossier request regarding project: ${initialProject}`
      : ''
  );
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'saved' | 'fallback'>('idle');

  useEffect(() => {
    let active = true;
    void fetchEquipmallPublicMetrics().then((d) => {
      if (active) setEqm(d);
    });
    return () => {
      active = false;
    };
  }, []);

  function toggleDoc(slug: string) {
    setSelectedDocs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState('sending');
    const result = await submitInvestorOrDataRoomRequest({
      fullName,
      organization,
      email,
      phone,
      country,
      instrument: selectedInstrument,
      requestedDocs: selectedDocs,
      projectSlug: initialProject || undefined,
      message,
    });
    if (result.ok) {
      setSubmitState('saved');
      setFullName('');
      setOrganization('');
      setEmail('');
      setPhone('');
      setCountry('');
      setMessage('');
    } else {
      setSubmitState('fallback');
    }
  }

  return (
    <div className="hx-invest">
      <section className="hx-v4-hero" style={{ padding: '60px 0 52px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {fr ? 'ESPACE INVESTISSEURS & DATA ROOM CONTRÔLÉE' : 'INVESTOR PORTAL & CONTROLLED DATA ROOM'}
          </div>
          <h1 style={{ maxWidth: 840 }}>
            {fr
              ? 'Mobiliser des capitaux et des partenariats sur des dossiers documentés.'
              : 'Mobilizing capital and partnerships around documented dossiers.'}
          </h1>
          <p className="hx-v4-hero-lead">
            {fr
              ? 'Entreprise immatriculée au Togo (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014), HORIZONXPERT distingue cinq instruments de participation et met à disposition une Data Room à accès contrôlé.'
              : 'Registered in Togo (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014), HORIZONXPERT structures five distinct financing instruments and provides a controlled-access Data Room.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#dataroom-request" className="button button-champagne">
              <FolderLock size={17} /> {fr ? 'Demander l’accès Data Room' : 'Request Data Room access'}
            </a>
            <Link to="/projects" className="button" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.28)' }}>
              {fr ? 'Consulter le portefeuille projets' : 'View project portfolio'} <ArrowUpRight size={16} />
            </Link>
            <button type="button" onClick={() => window.print()} className="button" style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.22)' }}>
              <Download size={16} /> {fr ? 'Imprimer la synthèse' : 'Print summary'}
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Factual institutional strip (zero invented metrics) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginBottom: 42 }}>
            {[
              {
                v: 'Togo · 2025',
                l: fr ? 'Immatriculation officielle' : 'Official registration',
                s: 'RCCM TG-LFW-01-2025-A10-00914',
              },
              {
                v: fr ? '5 Instruments' : '5 Instruments',
                l: fr ? 'Canaux de mobilisation' : 'Financing tracks',
                s: fr ? 'Capital · Projet · Équipement · Industriel · Subvention' : 'Equity · Project · Equipment · Industrial · Grant',
              },
              {
                v:
                  eqm.availability === 'live' && eqm.activeOffers !== null
                    ? `${eqm.activeOffers}`
                    : fr
                    ? 'En déploiement'
                    : 'In rollout',
                l: fr ? 'Écosystème EQUIPMALL' : 'EQUIPMALL ecosystem',
                s:
                  eqm.availability === 'live' && eqm.verifiedAt
                    ? `API live (${eqm.verifiedAt})`
                    : fr
                    ? 'Plateforme autonome dédiée'
                    : 'Dedicated autonomous platform',
              },
              {
                v: fr ? 'Sous NDA' : 'Under NDA',
                l: fr ? 'Data Room contrôlée' : 'Controlled Data Room',
                s: fr ? 'Validation préalable des accès' : 'Pre-verified access control',
              },
            ].map((kpi) => (
              <div
                key={kpi.l}
                style={{
                  background: '#002D7A',
                  color: '#FFFFFF',
                  borderRadius: 16,
                  padding: '20px 22px',
                  border: '1px solid rgba(198,161,91,0.32)',
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800, color: '#D98218' }}>{kpi.v}</div>
                <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{kpi.l}</div>
                <div style={{ fontSize: 12, color: 'rgba(246,244,239,0.74)', marginTop: 3 }}>{kpi.s}</div>
              </div>
            ))}
          </div>

          {/* 5 Official V4 Financing Instruments */}
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'CINQ INSTRUMENTS DE PARTICIPATION' : 'FIVE PARTICIPATION INSTRUMENTS'}
              </span>
              <h2>{fr ? 'Sélectionnez le cadre adapté à votre mandat.' : 'Select the framework aligned with your mandate.'}</h2>
              <p>
                {fr
                  ? 'Cliquez sur un instrument pour pré-remplir votre demande de mise en relation et d’accès Data Room.'
                  : 'Click an instrument to pre-select it in your investor and Data Room access request.'}
              </p>
            </div>
          </div>

          <div className="hx-v4-instrument-grid" style={{ marginBottom: 48 }}>
            {V4_INVESTOR_INSTRUMENTS.map((inst) => {
              const Icon = instrumentIcons[inst.code];
              const active = selectedInstrument === inst.code;
              return (
                <button
                  key={inst.code}
                  type="button"
                  onClick={() => setSelectedInstrument(inst.code)}
                  className={`hx-v4-instrument-card ${active ? 'is-selected' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <span style={{ display: 'inline-flex', padding: 8, borderRadius: 10, background: '#002D7A', color: '#D98218' }}>
                      <Icon size={18} />
                    </span>
                    {active && <CheckCircle2 size={18} color="#0B7A5C" />}
                  </div>
                  <strong style={{ fontSize: 16, color: '#002D7A' }}>{fr ? inst.titleFr : inst.titleEn}</strong>
                  <p style={{ margin: 0, fontSize: 13.5, color: '#293647', lineHeight: 1.55 }}>
                    {fr ? inst.summaryFr : inst.summaryEn}
                  </p>
                  <span style={{ marginTop: 'auto', fontSize: 12, fontWeight: 700, color: '#0B7A5C' }}>
                    {fr ? inst.horizonFr : inst.horizonEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Controlled Data Room */}
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'DATA ROOM CONTRÔLÉE' : 'CONTROLLED DATA ROOM'}
              </span>
              <h2>{fr ? 'Dossiers disponibles sur demande qualifiée.' : 'Dossiers available upon qualified request.'}</h2>
            </div>
          </div>

          <div className="hx-v4-grid" style={{ marginBottom: 48 }}>
            {V4_DATAROOM_DOCUMENTS.map((doc) => {
              const checked = selectedDocs.includes(doc.slug);
              const isNda = doc.accessLevel === 'nda_required';
              return (
                <article className="hx-v4-card" key={doc.slug}>
                  <div className="hx-v4-card-meta">
                    <span className={`hx-v4-badge ${isNda ? 'hx-v4-badge--funding_search' : 'hx-v4-badge--operational'}`}>
                      {isNda ? <FileLock2 size={12} /> : <FileText size={12} />}
                      {isNda
                        ? fr
                          ? 'Accès contrôlé · Sous NDA'
                          : 'Controlled · Under NDA'
                        : fr
                        ? 'Disponible sur demande'
                        : 'Available on request'}
                    </span>
                    <small style={{ fontSize: 11.5, color: '#667386', fontWeight: 600 }}>
                      {fr ? doc.categoryFr : doc.categoryEn}
                    </small>
                  </div>
                  <h3>{fr ? doc.titleFr : doc.titleEn}</h3>
                  <p>{fr ? doc.descFr : doc.descEn}</p>
                  <div className="hx-v4-card-footer">
                    <button
                      type="button"
                      className={`hx-v4-filter-btn ${checked ? 'is-active' : ''}`}
                      onClick={() => toggleDoc(doc.slug)}
                    >
                      {checked
                        ? fr
                          ? 'Sélectionné pour ma demande ✓'
                          : 'Selected for request ✓'
                        : fr
                        ? 'Ajouter à ma demande'
                        : 'Add to request'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Structured Data Room & Investor Request Form */}
          <div id="dataroom-request" className="hx-v4-form-panel" style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#D98218', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
              <ShieldCheck size={16} /> {fr ? 'PROCÉDURE DE QUALIFICATION & ACCÈS DATA ROOM' : 'QUALIFICATION & DATA ROOM ACCESS REQUEST'}
            </div>
            <h3>{fr ? 'Initier un échange investisseur ou demander la Data Room' : 'Initiate an investor discussion or request Data Room access'}</h3>
            <p>
              {fr
                ? 'Chaque demande est vérifiée par la direction de HORIZONXPERT avant transmission des dossiers confidentiels ou signature du protocole NDA.'
                : 'Each request is reviewed by HORIZONXPERT leadership prior to sharing confidential dossiers or executing an NDA.'}
            </p>

            <form className="hx-v4-form-grid" onSubmit={handleSubmit}>
              <label>
                {fr ? 'Nom complet *' : 'Full name *'}
                <input required value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={140} />
              </label>
              <label>
                {fr ? 'Organisation / Fonds / Institution *' : 'Organization / Fund / Institution *'}
                <input required value={organization} onChange={(e) => setOrganization(e.target.value)} maxLength={160} />
              </label>
              <label>
                {fr ? 'Email professionnel *' : 'Work email *'}
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} />
              </label>
              <label>
                {fr ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
                <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={60} />
              </label>
              <label>
                {fr ? 'Pays / Juridiction' : 'Country / Jurisdiction'}
                <input value={country} onChange={(e) => setCountry(e.target.value)} maxLength={100} />
              </label>
              <label>
                {fr ? 'Instrument privilégié *' : 'Preferred instrument *'}
                <select
                  value={selectedInstrument}
                  onChange={(e) => setSelectedInstrument(e.target.value as V4FinancingInstrument)}
                >
                  {V4_INVESTOR_INSTRUMENTS.map((inst) => (
                    <option key={inst.code} value={inst.code}>
                      {fr ? inst.titleFr : inst.titleEn}
                    </option>
                  ))}
                </select>
              </label>
              <label className="is-full">
                {fr ? 'Précisions sur votre mandat, ticket envisagé ou projet ciblé *' : 'Details on your mandate, target ticket or project *'}
                <textarea
                  required
                  rows={4}
                  minLength={15}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              <div className="is-full" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
                <span style={{ fontSize: 12.5, color: 'rgba(246,244,239,0.75)' }}>
                  {fr
                    ? `${selectedDocs.length} document(s) sélectionné(s) dans la Data Room.`
                    : `${selectedDocs.length} Data Room document(s) selected.`}
                </span>
                <button type="submit" className="button button-champagne" disabled={submitState === 'sending'}>
                  {submitState === 'sending'
                    ? fr
                      ? 'Enregistrement…'
                      : 'Submitting…'
                    : fr
                    ? 'Transmettre ma demande qualifiée'
                    : 'Submit qualified request'}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </form>

            {submitState === 'saved' && (
              <div style={{ marginTop: 18, padding: '14px 16px', borderRadius: 12, background: 'rgba(8,124,104,0.22)', border: '1px solid #0B7A5C', color: '#E6F4F1', fontSize: 14 }}>
                {fr
                  ? 'Votre demande d’accès Data Room a bien été enregistrée. La direction de HORIZONXPERT vous répondra sous 48 h ouvrées.'
                  : 'Your Data Room access request has been recorded. HORIZONXPERT leadership will respond within 48 business hours.'}
              </div>
            )}

            {submitState === 'fallback' && (
              <div style={{ marginTop: 18, padding: '14px 16px', borderRadius: 12, background: 'rgba(198,161,91,0.16)', border: '1px solid #D98218', color: '#F4F7FB', fontSize: 14 }}>
                {fr ? 'Transmission directe recommandée : ' : 'Direct transmission recommended: '}
                <a
                  href={`mailto:${HORIZONXPERT_CONTACT.email}?subject=${encodeURIComponent('Demande Data Room HORIZONXPERT — ' + organization)}&body=${encodeURIComponent(message)}`}
                  style={{ color: '#D98218', fontWeight: 700, textDecoration: 'underline' }}
                >
                  {HORIZONXPERT_CONTACT.email}
                </a>
              </div>
            )}
          </div>

          {/* Dedicated Crowdfunding separation card */}
          <div className="hx-v4-card" style={{ background: '#F4F7FB', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: 680 }}>
              <span className="hx-v4-badge hx-v4-badge--structuring" style={{ marginBottom: 8 }}>
                <Rocket size={12} /> {fr ? 'CANAL DÉDIÉ · CROWDFUNDING' : 'DEDICATED CHANNEL · CROWDFUNDING'}
              </span>
              <h3>{fr ? 'Soutien communautaire & campagnes participatives' : 'Community backing & participatory campaigns'}</h3>
              <p>
                {fr
                  ? 'Distinct de l’espace investisseurs institutionnels, l’espace Crowdfunding permet de soutenir par paliers ou précommandes des campagnes ciblées de nos écosystèmes.'
                  : 'Separate from institutional equity and project finance, the Crowdfunding space supports targeted ecosystem campaigns through tiered backing or pre-orders.'}
              </p>
            </div>
            <Link to="/crowdfunding" className="button">
              {fr ? 'Ouvrir l’espace Crowdfunding' : 'Open Crowdfunding'} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
