import { useState, type FormEvent } from 'react';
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
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import HxHorizontalRail from '../components/HxHorizontalRail';
import { InvestorInstrumentsMatrix } from '../components/HxVisualShowcase';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { AGRO_PLATEAUX_PROJECT } from '../data/agroPlateauxProject';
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

  const validInstruments: V4FinancingInstrument[] = ['equity', 'project_finance', 'equipment_finance', 'industrial_partnership', 'grant_program'];
  const qInst = searchParams.get('instrument') as V4FinancingInstrument | null;
  const [selectedInstrument, setSelectedInstrument] = useState<V4FinancingInstrument>(
    qInst && validInstruments.includes(qInst) ? qInst : 'project_finance'
  );
  const [showAgroDataRoom, setShowAgroDataRoom] = useState<boolean>(
    initialProject === 'agro-industrie-plateaux' || initialProject === 'danyi-wetrope' || initialProject === 'goshen-ephraim'
  );
  const [selectedDocs, setSelectedDocs] = useState<string[]>(['note-institutionnelle-horizonxpert']);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState(() =>
    initialProject
      ? fr
        ? `Demande d’échange investisseur concernant le projet : ${initialProject}`
        : `Investor enquiry regarding project: ${initialProject}`
      : ''
  );
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'saved' | 'fallback'>('idle');

  function toggleDoc(slug: string) {
    setSelectedDocs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) return;
    setSubmitState('sending');
    const result = await submitInvestorOrDataRoomRequest({
      fullName,
      organization: roleTitle ? `${organization} (${roleTitle})` : organization,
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
      setRoleTitle('');
      setEmail('');
      setPhone('');
      setCountry('');
      setMessage('');
      setConsent(false);
    } else {
      setSubmitState('fallback');
    }
  }

  return (
    <div className="hx-invest">
      {/* Section 12 du document d'audit V4.2.0 */}
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            {fr ? 'INVESTISSEURS, FINANCEURS & PARTENAIRES DE DÉVELOPPEMENT' : 'INVESTORS, FUNDERS & DEVELOPMENT PARTNERS'}
          </div>
          <h1 style={{ maxWidth: 840 }}>
            {fr
              ? 'Étudier des opportunités de croissance sur la base de dossiers transparents.'
              : 'Exploring growth opportunities based on transparent dossiers.'}
          </h1>
          <p className="hx-v4-hero-lead">
            {fr
              ? 'HORIZONXPERT structure progressivement ses activités et son portefeuille de projets au Togo et sur d’autres marchés africains. Les besoins, risques, hypothèses et conditions de chaque opération sont examinés séparément.'
              : 'HORIZONXPERT progressively structures its operations and project portfolio in Togo and across African markets. Needs, risks, assumptions and terms for each operation are assessed separately.'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a href="#dataroom-request" className="button button-champagne">
              <FolderLock size={17} /> {fr ? 'Demander un échange investisseur' : 'Request an investor discussion'}
            </a>
            <Link to="/projects" className="button" style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.3)' }}>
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
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'MODALITÉS POUVANT ÊTRE ÉTUDIÉES' : 'MODALITIES AVAILABLE FOR DISCUSSION'}
              </span>
              <h2>{fr ? 'Cinq pistes de structuration à étudier au cas par cas.' : 'Five structuring options reviewed case by case.'}</h2>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}><HxHorizontalRail itemCount={V4_INVESTOR_INSTRUMENTS.length} cardMinWidth={270}>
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
                    <span style={{ display: 'inline-flex', padding: 8, borderRadius: 10, background: '#071B3A', color: '#E3BC73' }}>
                      <Icon size={18} />
                    </span>
                    {active && <CheckCircle2 size={18} color="#087A5B" />}
                  </div>
                  <strong style={{ fontSize: 16, color: '#071B3A' }}>{fr ? inst.titleFr : inst.titleEn}</strong>
                  <p style={{ margin: 0, fontSize: 13.5, color: '#34445A', lineHeight: 1.55 }}>
                    {fr ? inst.summaryFr : inst.summaryEn}
                  </p>
                </button>
              );
            })}
          </HxHorizontalRail></div>
          <InvestorInstrumentsMatrix selectedInstrument={selectedInstrument} onSelect={setSelectedInstrument} />
          {/* Avertissement réglementaire obligatoire (Page 11) */}
          <div className="hx-v4-card" style={{ background: '#F7F5EF', borderLeft: '4px solid #C8943E', marginBottom: 42 }}>
            <p style={{ margin: 0, fontSize: 13.5, color: '#34445A' }}>
              <strong>{fr ? 'Avertissement : ' : 'Notice: '}</strong>
              {fr
                ? 'Ces catégories décrivent des pistes de structuration. Elles ne constituent ni une offre publique de titres, ni une promesse de rendement, ni une garantie de financement. Toute opération est soumise à l’étude, aux vérifications, aux autorisations et aux contrats applicables.'
                : 'These categories describe potential structuring frameworks. They do not constitute a public securities offering, a promise of returns or a financing guarantee. Any transaction is subject to due diligence, approvals and formal contracts.'}
            </p>
          </div>

          {/* Data Room (Page 11) */}
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                DATA ROOM
              </span>
              <h2>{fr ? 'Des documents communiqués dans un cadre maîtrisé.' : 'Documents shared within a controlled framework.'}</h2>
              <p>
                {fr
                  ? 'Les documents institutionnels, éléments de projet, hypothèses financières et pièces complémentaires peuvent être communiqués après qualification de la demande et, lorsque cela est nécessaire, signature d’un engagement de confidentialité. L’accès est accordé selon le principe du besoin d’en connaître.'
                  : 'Institutional documents, project briefs and financial assumptions may be shared after request qualification and, where required, execution of a confidentiality agreement on a need-to-know basis.'}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: 42 }}><HxHorizontalRail itemCount={V4_DATAROOM_DOCUMENTS.length} cardMinWidth={285}>
            {V4_DATAROOM_DOCUMENTS.map((doc) => {
              const checked = selectedDocs.includes(doc.slug);
              const isNda = doc.accessLevel === 'nda_required';
              return (
                <article className="hx-v4-card" key={doc.slug}>
                  <div className="hx-v4-card-meta">
                    <span className={`hx-v4-badge ${isNda ? 'hx-v4-badge--partner_search' : 'hx-v4-badge--operational'}`}>
                      {isNda ? <FileLock2 size={12} /> : <FileText size={12} />}
                      {isNda
                        ? fr
                          ? 'Sous engagement de confidentialité'
                          : 'Under confidentiality agreement'
                        : fr
                        ? 'Sur demande qualifiée'
                        : 'Upon qualified request'}
                    </span>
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
                          ? 'Sélectionné ✓'
                          : 'Selected ✓'
                        : fr
                        ? 'Ajouter à ma demande'
                        : 'Add to request'}
                    </button>
                  </div>
                </article>
              );
            })}
          </HxHorizontalRail></div>


          {/* DATA ROOM SPÉCIFIQUE 12 DOSSIERS (A À L) — COMPLEXE AGRO-INDUSTRIEL INTÉGRÉ DES PLATEAUX */}
          <div
            className="hx-v4-card"
            style={{
              background: '#FFFFFF',
              border: '1px solid #C8D9FA',
              borderTop: '4px solid #0032A8',
              marginBottom: 38,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#F07814', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {fr ? 'DATA ROOM PROJET PILOTE · 12 DOSSIERS DE DUE DILIGENCE (A À L)' : 'FLAGSHIP PROJECT DATA ROOM · 12 DUE DILIGENCE FOLDERS (A TO L)'}
                </span>
                <h3 style={{ margin: '4px 0 2px', fontSize: 19, color: '#010D38' }}>
                  {fr ? AGRO_PLATEAUX_PROJECT.titleFr : AGRO_PLATEAUX_PROJECT.titleEn}
                </h3>
                <span style={{ fontSize: 12.5, color: '#475569' }}>
                  {fr ? AGRO_PLATEAUX_PROJECT.localityFr : AGRO_PLATEAUX_PROJECT.localityEn}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Link to="/projects/goshen-ephraim" className="hx-v4-filter-btn" style={{ textDecoration: 'none' }}>GOSHEN-EPHRAIM (Prog. 2)</Link>
                <Link to="/projects/agro-industrie-plateaux" className="hx-v4-filter-btn" style={{ textDecoration: 'none' }}>
                  {fr ? 'Voir la fiche projet' : 'View project page'} <ArrowUpRight size={13} />
                </Link>
                <button
                  type="button"
                  className={`hx-v4-filter-btn ${showAgroDataRoom ? 'is-active' : ''}`}
                  onClick={() => setShowAgroDataRoom((v) => !v)}
                >
                  {showAgroDataRoom
                    ? fr ? 'Masquer les 12 dossiers' : 'Hide 12 folders'
                    : fr ? 'Afficher les 12 dossiers (A–L)' : 'Show 12 folders (A–L)'}
                </button>
              </div>
            </div>

            {showAgroDataRoom && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                {AGRO_PLATEAUX_PROJECT.dataRoomFolders.map((folder) => {
                  const checked = selectedDocs.includes(folder.slug);
                  const badgeBg =
                    folder.status === 'delivered'
                      ? '#ECFDF5'
                      : folder.status === 'priority'
                        ? '#FEF2F2'
                        : folder.status === 'to_attach'
                          ? '#EFF6FF'
                          : '#F8FAFC';
                  const badgeColor =
                    folder.status === 'delivered'
                      ? '#065F46'
                      : folder.status === 'priority'
                        ? '#991B1B'
                        : folder.status === 'to_attach'
                          ? '#1E40AF'
                          : '#475569';
                  return (
                    <div
                      key={folder.slug}
                      style={{
                        border: checked ? '1.5px solid #0032A8' : '1px solid #E2E8F0',
                        borderRadius: 12,
                        padding: 12,
                        background: checked ? '#F5F8FF' : '#FFFFFF',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 6,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 11, fontWeight: 800, background: badgeBg, color: badgeColor, padding: '3px 8px', borderRadius: 999 }}>
                          {fr ? folder.statusLabelFr : folder.statusLabelEn}
                        </span>
                        <span style={{ fontSize: 10.5, fontWeight: 700, color: '#64748B' }}>
                          {folder.access === 'nda_required' ? 'NDA' : fr ? 'Qualifié' : 'Qualified'}
                        </span>
                      </div>
                      <strong style={{ fontSize: 13.5, color: '#010D38' }}>{fr ? folder.titleFr : folder.titleEn}</strong>
                      <p style={{ margin: 0, fontSize: 12.2, color: '#475569', lineHeight: 1.45 }}>
                        {fr ? folder.descFr : folder.descEn}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleDoc(folder.slug)}
                        className={`hx-v4-filter-btn ${checked ? 'is-active' : ''}`}
                        style={{ marginTop: 'auto', fontSize: 12, padding: '5px 10px' }}
                      >
                        {checked ? (fr ? 'Inclus dans ma demande ✓' : 'Included ✓') : fr ? 'Demander ce dossier' : 'Request folder'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Formulaire exact Page 11 */}
          <div id="dataroom-request" className="hx-v4-form-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#E3BC73', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
              <ShieldCheck size={16} /> {fr ? 'DEMANDE D’ÉCHANGE INVESTISSEUR & DATA ROOM' : 'INVESTOR & DATA ROOM REQUEST'}
            </div>
            <h3>{fr ? 'Demander un échange investisseur' : 'Request an investor discussion'}</h3>
            <p>
              {fr
                ? 'Chaque demande est examinée par HORIZONXPERT avant toute transmission de documents confidentiels.'
                : 'Every request is reviewed by HORIZONXPERT prior to sharing confidential documents.'}
            </p>

            <form className="hx-v4-form-grid" onSubmit={handleSubmit}>
              <label>
                {fr ? 'Nom complet *' : 'Full name *'}
                <input required value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={140} />
              </label>
              <label>
                {fr ? 'Organisation *' : 'Organization *'}
                <input required value={organization} onChange={(e) => setOrganization(e.target.value)} maxLength={160} />
              </label>
              <label>
                {fr ? 'Fonction' : 'Role / Title'}
                <input value={roleTitle} onChange={(e) => setRoleTitle(e.target.value)} maxLength={120} />
              </label>
              <label>
                {fr ? 'Pays' : 'Country'}
                <input value={country} onChange={(e) => setCountry(e.target.value)} maxLength={100} />
              </label>
              <label>
                {fr ? 'Adresse e-mail professionnelle *' : 'Work email *'}
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} />
              </label>
              <label>
                {fr ? 'Téléphone (facultatif)' : 'Phone (optional)'}
                <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={60} />
              </label>
              <label className="is-full">
                {fr ? 'Type de collaboration envisagé *' : 'Envisaged collaboration type *'}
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
                {fr ? 'Message & projet concerné *' : 'Message & target project *'}
                <textarea required rows={4} minLength={15} maxLength={3000} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <label className="is-full" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, fontWeight: 400 }}>
                <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ width: 'auto', marginTop: 3 }} />
                <span>
                  {fr
                    ? 'Je consens au traitement de mes données par HORIZONXPERT dans le cadre exclusif de l’examen de ma demande.'
                    : 'I consent to HORIZONXPERT processing my data solely to review this enquiry.'}
                </span>
              </label>
              <div className="is-full" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
                <span style={{ fontSize: 12.5, color: 'rgba(247,245,239,0.78)' }}>
                  {fr ? `${selectedDocs.length} document(s) souhaité(s).` : `${selectedDocs.length} document(s) requested.`}
                </span>
                <button type="submit" className="button button-champagne" disabled={submitState === 'sending'}>
                  {submitState === 'sending' ? (fr ? 'Enregistrement…' : 'Submitting…') : fr ? 'Demander un échange investisseur' : 'Submit request'}
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </form>

            {submitState === 'saved' && (
              <div style={{ marginTop: 18, padding: '14px 16px', borderRadius: 12, background: 'rgba(8,122,91,0.22)', border: '1px solid #087A5B', color: '#E6F4F0', fontSize: 14 }}>
                {fr
                  ? 'Votre demande a bien été enregistrée. Elle sera examinée par HORIZONXPERT. Cet accusé de réception ne vaut ni acceptation d’un financement, ni engagement de partenariat, ni ouverture automatique de la Data Room.'
                  : 'Your request has been recorded and will be reviewed by HORIZONXPERT. This acknowledgement does not constitute financing approval, a partnership commitment or automatic Data Room access.'}
              </div>
            )}

            {submitState === 'fallback' && (
              <div style={{ marginTop: 18, padding: '14px 16px', borderRadius: 12, background: 'rgba(200,148,62,0.18)', border: '1px solid #C8943E', color: '#F7F5EF', fontSize: 14 }}>
                {fr ? 'Transmission directe par e-mail : ' : 'Direct email transmission: '}
                <a href={`mailto:${HORIZONXPERT_CONTACT.email}`} style={{ color: '#E3BC73', fontWeight: 700, textDecoration: 'underline' }}>
                  {HORIZONXPERT_CONTACT.email}
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
