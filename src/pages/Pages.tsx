import { lazy, Suspense, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, ArrowRight, Check, Globe2, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { divisions, imageUrl } from '../lib/content';
import { DivisionCards } from './Home';
import type { PageKind } from '../lib/hxTranslations';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import { submitContactMessage } from '../lib/v4Portfolio';

const UserAccount = lazy(() => import('../components/UserAccount'));

export function ContentPage({ kind }: { kind: PageKind }) {
  const { t } = useLanguage();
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
      {kind === 'about' && (
        <section className="section hx-founder hx-founder--compact" aria-labelledby="hx-founder-heading">
          <div className="container hx-founder-grid">
            <div className="hx-founder-portrait">
              <img src="/portrait-fondateur-horizonxpert.png" loading="lazy" alt={t.founder.alt} />
            </div>
            <div className="hx-founder-copy">
              <span className="eyebrow">{t.founder.eyebrow}</span>
              <h2 id="hx-founder-heading">{t.founder.title}</h2>
              <p className="hx-founder-lead">{t.founder.paragraphs[0]}</p>
              <div className="hx-founder-signature">
                <strong>Sefa Kossi Joseph ATTAH</strong>
                <span>{t.founder.role}</span>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function DivisionsPage() {
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">{t.divisionLabel}</span>
        <h1 className="page-title">{t.divisionTitle}</h1>
        <p className="page-intro">{t.divisionText}</p>

        <DivisionCards />
        <div className="hx-public-activity-cta">
          <div>
            <strong>
              {fr
                ? 'Vous avez un besoin commercial, technique ou d’approvisionnement ?'
                : 'Do you have a commercial, technical or procurement requirement?'}
            </strong>
            <p>
              {fr
                ? 'Consultez nos offres et présentez votre cahier des charges pour étude.'
                : 'Explore our services and share your specifications for assessment.'}
            </p>
          </div>
          <Link className="button" to="/solutions">
            {fr ? 'Voir les offres et services' : 'View services and offerings'}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DivisionPage({ trade = false }: { trade?: boolean }) {
  const { slug } = useParams();
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  const requestedSlug = trade ? 'global-trade' : slug === 'materials' ? 'equipment' : slug;
  const index = divisions.findIndex((division) => division.slug === requestedSlug);
  if (index < 0) return <NotFound />;
  const division = divisions[index];
  return (
    <>
      <section className="division-detail">
        <img src={imageUrl(division.image, 1800)} alt="" />
        <div className="container">
          <Link className="back-link" to="/divisions">
            <ArrowLeft size={15} />
            {fr ? 'Nos activités' : 'Activities'}
          </Link>
          <span className="eyebrow">HORIZONXPERT / 0{index + 1}</span>
          <h1>{t.divisionNames[index]}</h1>
          <p>{t.divisionDescriptions[index]}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">{t.divisionLabel}</span>
            <h2>{t.divisionDescriptions[index]}</h2>
            <p>{t.divisionText}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              <Link to={'/contact?topic=' + encodeURIComponent('Pôle : ' + t.divisionNames[index])} className="button">
                {fr ? 'Présenter un besoin' : 'Submit a requirement'}
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/projects" className="button button-ghost">
                {fr ? 'Voir les projets associés' : 'View related projects'}
              </Link>
              <Link to="/solutions" className="button button-ghost">
                {fr ? 'Offres & services' : 'Services & solutions'}
              </Link>
            </div>
            <p style={{ marginTop: 12, fontSize: 13, color: '#64748b' }}>
              {fr ? 'Lien direct du pôle : ' : 'Direct pillar URL: '}
              <code>/divisions/{division.slug}</code>
            </p>
          </div>
          <div className="detail-list">
            {t.divisionSpecifics[index].map((item) => (
              <div key={item}>
                <Check size={20} />
                <h3>{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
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

export function Contact() {
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(() => new URLSearchParams(window.location.search).get('topic') || '');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'fallback'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    const result = await submitContactMessage({
      fullName: name,
      email,
      topic,
      message,
    });
    if (result.ok) {
      setState('success');
      setName('');
      setEmail('');
      setTopic('');
      setMessage('');
    } else {
      setState('fallback');
    }
  }

  return (
    <section className="section">
      <div className="container contact-grid">
        <div>
          <span className="eyebrow">{t.contactEyebrow}</span>
          <h1 className="page-title">{t.contactTitle}</h1>
          <p className="page-intro">{t.contactText}</p>
          <div className="contact-details">
            <div className="contact-detail">
              <MapPin size={21} aria-hidden="true" />
              <div>
                <strong>{t.contactAddressLabel}</strong>
                <p>{HORIZONXPERT_CONTACT.address}</p>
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
                {HORIZONXPERT_CONTACT.phones.map((phone) => (
                  <div className="contact-phone-row" key={phone.tel}>
                    <span>{phone.label}</span>
                    <span className="contact-actions">
                      <a href={'tel:' + phone.tel}>{t.contactCallAction}</a>
                      <a href={'https://wa.me/' + phone.whatsapp} target="_blank" rel="noreferrer">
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
                  <a
                    href={'mailto:' + HORIZONXPERT_CONTACT.email}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {t.contactEmailAction}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-note">
            <Globe2 size={24} />
            {t.contactNote}
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>{t.contactFormTitle}</h2>
          <label htmlFor="name">{t.nameCompany}</label>
          <input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={160}
            autoComplete="organization"
          />
          <label htmlFor="email">{t.emailLabel}</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            maxLength={254}
          />
          <label htmlFor="topic">{t.subject}</label>
          <input
            id="topic"
            name="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            required
            maxLength={160}
          />
          <label htmlFor="message">{t.message}</label>
          <textarea
            id="message"
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            minLength={20}
            maxLength={5000}
            rows={5}
          />
          <p className="form-hint">{t.privacyHint}</p>
          <button className="button" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? t.sending : t.sendInquiry}
            <ArrowUpRight size={17} />
          </button>
          <div aria-live="polite">
            {state === 'success' && <p className="form-feedback">{t.successMessage}</p>}
            {state === 'fallback' && (
              <p className="form-hint" role="status">
                {fr ? 'Envoi direct recommandé par email : ' : 'Direct email recommended: '}
                <a
                  href={`mailto:${HORIZONXPERT_CONTACT.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`}
                  style={{ fontWeight: 700, textDecoration: 'underline' }}
                >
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