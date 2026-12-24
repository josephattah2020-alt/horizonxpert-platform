import AboutEnterpriseV63 from '../components/AboutEnterpriseV63';
import { DivisionsPageV63, DivisionDetailPageV63 } from '../components/PillarsV63Views';
import { lazy, Suspense, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, ArrowRight, Globe2, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import type { PageKind } from '../lib/hxTranslations';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import { submitContactMessage } from '../lib/v4Portfolio';

const UserAccount = lazy(() => import('../components/UserAccount'));

export function ContentPage({ kind }: { kind: PageKind }) {
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';

  // PAGE L'ENTREPRISE (Section 7 du document d'audit V4.2.0)
  if (kind === 'about') {
    return <AboutEnterpriseV63 />;
  }

  const page = t.pages[kind];
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link className="back-link" to="/">
            <ArrowLeft size={15} />
            {t.back}
          </Link>
          <span className="eyebrow">{page.label}</span>
          <h1>{page.title}</h1>
          <p>{page.text}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">HORIZONXPERT / {page.label}</span>
            <h2>{kind === 'equipmall' ? t.ecosystemTitle : t.divisionTitle}</h2>
            <p>{kind === 'equipmall' ? t.roadmap : t.divisionText}</p>
            {kind === 'equipmall' ? (
              <a className="button" href={ECOSYSTEM_URLS.equipmall} target="_blank" rel="noopener noreferrer">
                {t.ecosystemCta}
                <ArrowUpRight size={17} />
              </a>
            ) : (
              <Link className="button" to="/contact">
                {t.contact}
                <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
          <div className="detail-list">
            {page.items.map((item, index) => (
              <Link to={'/contact?topic=' + encodeURIComponent(item)} key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
                <ArrowUpRight size={21} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// PAGE ACTIVITÉS (Section 8 du document d'audit V4.2.0)
export function DivisionsPage() {
  return <DivisionsPageV63 />;
}

export function DivisionPage({ trade = false }: { trade?: boolean }) {
  return <DivisionDetailPageV63 trade={trade} />;
}

export function Workspace({ admin = false }: { admin?: boolean }) {
  return (
    <Suspense
      fallback={
        <section className="section">
          <div className="container">
            <p role="status">Chargement de votre espace…</p>
          </div>
        </section>
      }
    >
      <UserAccount admin={admin} />
    </Suspense>
  );
}

// PAGE CONTACT (Section 14 du document d'audit V4.2.0)
export function Contact() {
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [commPref, setCommPref] = useState('written_email');
  const [topic, setTopic] = useState(() => new URLSearchParams(window.location.search).get('topic') || '');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'fallback'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) return;
    setState('sending');
    const enrichedMessage = [
      organization ? `Organisation: ${organization}` : '',
      country ? `Pays: ${country}` : '',
      phone ? `Téléphone: ${phone}` : '',
      `Préférence de communication: ${commPref}`,
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const result = await submitContactMessage({
      fullName: name,
      email,
      topic,
      message: enrichedMessage,
    });
    if (result.ok) {
      setState('success');
      setName('');
      setOrganization('');
      setCountry('');
      setEmail('');
      setPhone('');
      setTopic('');
      setMessage('');
      setConsent(false);
    } else {
      setState('fallback');
    }
  }

  return (
    <section className="section">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">{fr ? 'CONTACT · HORIZONXPERT' : 'CONTACT · HORIZONXPERT'}</span>
          <h1 className="page-title">{fr ? 'Parlons de votre besoin ou de votre projet.' : 'Let us discuss your need or project.'}</h1>
          <p className="page-intro">
            {fr
              ? 'Vous souhaitez soumettre une demande d’approvisionnement, rechercher un équipement, proposer une collaboration ou échanger sur un projet ? Décrivez votre besoin avec le plus de précision possible.'
              : 'Looking to submit a procurement request, source equipment, propose a collaboration or discuss a project? Describe your requirement in as much detail as possible.'}
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <MapPin size={21} aria-hidden="true" />
              <div>
                <strong>{t.contactAddressLabel}</strong>
                <p>
                  {HORIZONXPERT_CONTACT.address} · RCCM {HORIZONXPERT_CONTACT.rccm} · NIF {HORIZONXPERT_CONTACT.nif}
                </p>
                <a href={HORIZONXPERT_CONTACT.mapUrl} target="_blank" rel="noreferrer">
                  {t.contactMapAction}
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <Phone size={21} aria-hidden="true" />
              <div>
                <strong>{t.contactPhoneLabel}</strong>
                {HORIZONXPERT_CONTACT.phones.map((p) => (
                  <div className="contact-phone-row" key={p.tel}>
                    <span>{p.label}</span>
                    <span className="contact-actions">
                      <a href={'tel:' + p.tel}>{t.contactCallAction}</a>
                      <a href={'https://wa.me/' + p.whatsapp} target="_blank" rel="noreferrer">
                        <MessageCircle size={13} />
                        {t.contactWhatsappAction}
                      </a>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="contact-detail">
              <Mail size={21} aria-hidden="true" />
              <div>
                <strong>{t.emailLabel}</strong>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                  <a href={'mailto:' + HORIZONXPERT_CONTACT.email}>{HORIZONXPERT_CONTACT.email}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-note">
            <Globe2 size={24} />
            {fr
              ? 'Les informations transmises sont utilisées pour traiter votre demande et assurer le suivi de l’échange.'
              : 'Submitted information is used strictly to process and follow up on your enquiry.'}
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <h2>{fr ? 'Présenter votre demande' : 'Submit your enquiry'}</h2>
          <label htmlFor="name">{fr ? 'Nom et prénom *' : 'Full name *'}</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={160} />

          <label htmlFor="org">{fr ? 'Organisation (facultatif)' : 'Organization (optional)'}</label>
          <input id="org" value={organization} onChange={(e) => setOrganization(e.target.value)} maxLength={160} />

          <label htmlFor="country">{fr ? 'Pays' : 'Country'}</label>
          <input id="country" value={country} onChange={(e) => setCountry(e.target.value)} maxLength={100} />

          <label htmlFor="email">{fr ? 'Adresse e-mail *' : 'Email address *'}</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={254} />

          <label htmlFor="phone">{fr ? 'Téléphone / WhatsApp (facultatif)' : 'Phone / WhatsApp (optional)'}</label>
          <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={60} />

          <label htmlFor="commPref">{fr ? 'Préférence d’échange (accessibilité & confort)' : 'Preferred communication channel'}</label>
          <select id="commPref" value={commPref} onChange={(e) => setCommPref(e.target.value)}>
            <option value="written_email">{fr ? 'Écrit par e-mail (recommandé)' : 'Written via email (recommended)'}</option>
            <option value="whatsapp_text">{fr ? 'Écrit sur WhatsApp' : 'Written via WhatsApp'}</option>
            <option value="phone_call">{fr ? 'Appel téléphonique' : 'Phone call'}</option>
          </select>

          <label htmlFor="topic">{fr ? 'Objet / Type de demande *' : 'Subject / Type of request *'}</label>
          <input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} required maxLength={160} />

          <label htmlFor="message">{fr ? 'Description du besoin *' : 'Description of your need *'}</label>
          <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} required minLength={15} maxLength={5000} rows={5} />

          <label style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: 10, fontSize: 13, fontWeight: 500, marginTop: 8 }}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required style={{ width: 'auto', marginTop: 3 }} />
            <span>
              {fr
                ? 'J’accepte que mes informations soient traitées par HORIZONXPERT pour répondre à ma demande, conformément à la politique de confidentialité.'
                : 'I agree that my information may be processed by HORIZONXPERT to respond to my enquiry in accordance with the privacy policy.'}
            </span>
          </label>

          <button className="button" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? t.sending : fr ? 'Envoyer ma demande' : 'Send enquiry'}
            <ArrowUpRight size={17} />
          </button>

          <div aria-live="polite">
            {state === 'success' && (
              <p className="form-feedback">
                {fr
                  ? 'Merci pour votre message. Votre demande a été transmise à HORIZONXPERT. Nous reviendrons vers vous après examen des informations communiquées. L’envoi du formulaire ne constitue pas une acceptation de commande ou un engagement contractuel.'
                  : 'Thank you for your message. Your enquiry has been received by HORIZONXPERT. Submitting this form does not constitute order acceptance or a contractual commitment.'}
              </p>
            )}
            {state === 'fallback' && (
              <p className="form-hint" role="status">
                {fr ? 'Envoi direct recommandé par email : ' : 'Direct email recommended: '}
                <a href={`mailto:${HORIZONXPERT_CONTACT.email}?subject=${encodeURIComponent(topic)}`} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                  {HORIZONXPERT_CONTACT.email}
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

export function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 className="page-title">{t.notFound}</h1>
        <Link to="/" className="button">
          {t.back}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}