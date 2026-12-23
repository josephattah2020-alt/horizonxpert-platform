import { lazy, Suspense, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, ArrowRight, Check, Globe2, MapPin, Phone, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { divisions, imageUrl } from '../lib/content';
import { getV4Copy } from '../lib/v4I18n';
import type { PageKind } from '../lib/hxTranslations';
import { HORIZONXPERT_CONTACT } from '../lib/contact';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import { submitContactMessage } from '../lib/v4Portfolio';

const UserAccount = lazy(() => import('../components/UserAccount'));

export function ContentPage({ kind }: { kind: PageKind }) {
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  // PAGE L'ENTREPRISE (Section 7 du document d'audit V4.2.0)
  if (kind === 'about') {
    const commitments = fr
      ? [
          ['Clarté', 'Définir précisément le périmètre de chaque intervention.'],
          ['Transparence', 'Communiquer le niveau réel de disponibilité et de maturité des offres et projets.'],
          ['Responsabilité', 'Ne prendre aucun engagement au nom d’un fournisseur ou partenaire sans mandat.'],
          ['Qualité', 'Privilégier la conformité des spécifications, la traçabilité des échanges et la formalisation des conditions.'],
          ['Progressivité', 'Développer les activités selon les ressources, les compétences et les partenariats mobilisés.'],
        ]
      : [
          ['Clarity', 'Clearly define the scope of every engagement.'],
          ['Transparency', 'Communicate the true availability and maturity level of offerings and projects.'],
          ['Accountability', 'Make no commitment on behalf of a supplier or partner without a mandate.'],
          ['Quality', 'Prioritize specification compliance, traceable exchanges and written terms.'],
          ['Phased growth', 'Scale activities in line with mobilized resources, skills and partnerships.'],
        ];

    return (
      <>
        <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
          <div className="container">
            <div className="hx-v4-hero-eyebrow">
              <span className="hx-gold-line" />
              {fr ? 'QUI SOMMES-NOUS' : 'ABOUT HORIZONXPERT'}
            </div>
            <h1 style={{ maxWidth: 820 }}>
              {fr
                ? 'Une entreprise togolaise tournée vers les échanges, les solutions et les partenariats.'
                : 'A Togolese enterprise dedicated to trade, solutions and lasting partnerships.'}
            </h1>
            <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
              {fr
                ? 'HORIZONXPERT est une entreprise de commerce et de services multisectoriels enregistrée en République togolaise en 2025. Établie à Lomé, elle développe une approche intégrée autour du sourcing, de l’approvisionnement, du négoce, de la représentation commerciale et de services professionnels.'
                : 'HORIZONXPERT is a multisector commerce and services company registered in the Togolese Republic in 2025. Based in Lomé, it develops an integrated approach spanning sourcing, procurement, trading, commercial representation and professional services.'}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 20 }}>
            <article className="hx-v4-card">
              <span style={{ fontSize: 12, fontWeight: 800, color: '#087A5B', textTransform: 'uppercase' }}>
                {fr ? 'Notre mission' : 'Our mission'}
              </span>
              <p>
                {fr
                  ? 'Faciliter les échanges entre les besoins des organisations et les ressources disponibles, en apportant une démarche structurée de recherche, de qualification, de coordination et de développement de partenariats.'
                  : 'Facilitate exchanges between organizational needs and available resources through structured sourcing, qualification, coordination and partnerships.'}
              </p>
            </article>
            <article className="hx-v4-card">
              <span style={{ fontSize: 12, fontWeight: 800, color: '#087A5B', textTransform: 'uppercase' }}>
                {fr ? 'Notre vision' : 'Our vision'}
              </span>
              <p>
                {fr
                  ? 'Construire depuis le Togo une entreprise multisectorielle crédible, capable de relier progressivement les marchés locaux, régionaux et internationaux grâce à des activités maîtrisées, des projets documentés et des collaborations durables.'
                  : 'Build a credible multisector company from Togo connecting local, regional and international markets through disciplined operations and documented projects.'}
              </p>
            </article>
            <article className="hx-v4-card">
              <span style={{ fontSize: 12, fontWeight: 800, color: '#087A5B', textTransform: 'uppercase' }}>
                {fr ? 'Notre modèle d’intervention' : 'Our operating model'}
              </span>
              <p>
                {fr
                  ? 'HORIZONXPERT peut intervenir directement sur les activités relevant de son périmètre ou coordonner une opération avec des fournisseurs et prestataires indépendants. La nature de l’intervention, les responsabilités, les délais, les coûts et les garanties sont définis au cas par cas dans les documents contractuels.'
                  : 'HORIZONXPERT operates directly within its scope or coordinates operations with independent suppliers and service providers under written contractual terms.'}
              </p>
            </article>
          </div>
        </section>

        <section className="section hx-v4-ivory">
          <div className="container">
            <span className="eyebrow">
              <span className="hx-gold-line" />
              {fr ? 'NOS ENGAGEMENTS' : 'OUR COMMITMENTS'}
            </span>
            <h2 style={{ margin: '8px 0 22px' }}>{fr ? 'Cinq principes directeurs.' : 'Five guiding principles.'}</h2>
            <div className="hx-v4-grid">
              {commitments.map(([title, desc]) => (
                <article key={title} className="hx-v4-card">
                  <strong style={{ color: '#071B3A', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Check size={17} color="#087A5B" /> {title}
                  </strong>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section hx-founder hx-founder--compact" aria-labelledby="hx-founder-heading">
          <div className="container hx-founder-grid">
            <div className="hx-founder-portrait">
              <img src="/portrait-fondateur-horizonxpert.webp" loading="lazy" alt="Sefa Kossi Joseph ATTAH — Fondateur de HORIZONXPERT" />
            </div>
            <div className="hx-founder-copy">
              <span className="eyebrow">{fr ? 'MOT DU FONDATEUR' : 'FOUNDER’S NOTE'}</span>
              <h2 id="hx-founder-heading">{fr ? 'Avancer par étapes, avec rigueur et transparence.' : 'Advancing step by step, with discipline and transparency.'}</h2>
              <p className="hx-founder-lead">
                {fr
                  ? '« J’ai créé HORIZONXPERT avec la conviction que de nombreuses opportunités économiques peuvent être mieux structurées lorsque les besoins, les ressources et les compétences sont mis en relation de manière claire. Notre ambition est de bâtir une entreprise rigoureuse, ouverte aux collaborations et attentive aux réalités du terrain. »'
                  : '“I founded HORIZONXPERT with the conviction that many economic opportunities can be better structured when needs, resources and skills are connected clearly. Our ambition is to build a disciplined company open to collaboration and grounded in market realities.”'}
              </p>
              <div className="hx-founder-signature">
                <strong>Sefa Kossi Joseph ATTAH</strong>
                <span>{fr ? 'Fondateur · HORIZONXPERT' : 'Founder · HORIZONXPERT'}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section hx-v4-ivory">
          <div className="container">
            <div className="hx-v4-card" style={{ borderLeft: '4px solid #C8943E' }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#071B3A', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#087A5B' }} />
                {fr ? 'Repères juridiques officiels' : 'Official legal details'}
              </span>
              <p style={{ margin: 0 }}>
                <strong>Dénomination :</strong> HORIZONXPERT · <strong>Pays d’enregistrement :</strong> République togolaise ·{' '}
                <strong>Année :</strong> 2025 · <strong>RCCM :</strong> {HORIZONXPERT_CONTACT.rccm} · <strong>NIF :</strong>{' '}
                {HORIZONXPERT_CONTACT.nif} · <strong>Siège :</strong> {HORIZONXPERT_CONTACT.address}.
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }

  // PAGE PARTENAIRES (Section 11 du document d'audit V4.2.0)
  if (kind === 'partners') {
    return (
      <>
        <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
          <div className="container">
            <div className="hx-v4-hero-eyebrow">
              <span className="hx-gold-line" />
              HORIZONXPERT · {fr ? 'PARTENAIRES' : 'PARTNERS'}
            </div>
            <h1>{fr ? 'Construisons des collaborations utiles et clairement définies.' : 'Building practical, clearly defined collaborations.'}</h1>
            <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
              {fr
                ? 'HORIZONXPERT souhaite développer des relations professionnelles avec des acteurs capables d’apporter des produits, des compétences, des capacités opérationnelles, des débouchés ou des ressources. Cette page présente des catégories de collaboration recherchées ; elle ne constitue pas une liste de partenaires déjà engagés.'
                : 'HORIZONXPERT seeks professional relationships with actors bringing products, expertise, operational capacity, outlets or resources. This page presents collaboration categories sought, not a list of signed partners.'}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="hx-v4-grid">
              {copy.partnerCategories.map((cat) => (
                <article key={cat.title} className="hx-v4-card">
                  <h3>{cat.title}</h3>
                  <p>{cat.text}</p>
                  <div className="hx-v4-card-footer">
                    <Link to={`/contact?topic=${encodeURIComponent('Partenariat : ' + cat.title)}`}>
                      {fr ? 'Proposer un partenariat' : 'Propose a partnership'} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="hx-v4-card" style={{ marginTop: 28, background: '#F7F5EF' }}>
              <p style={{ margin: 0 }}>
                {fr
                  ? 'Toute proposition est examinée selon sa pertinence, les références disponibles, les capacités réelles, les responsabilités et les conditions contractuelles. Aucun logo de partenaire ne sera publié sans autorisation.'
                  : 'Every proposal is reviewed based on relevance, references, actual capacity, responsibilities and contractual terms. No partner logo is published without authorization.'}
              </p>
              <div>
                <Link to="/contact?topic=Proposition%20de%20partenariat" className="button">
                  {fr ? 'Proposer un partenariat' : 'Propose a partnership'} <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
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
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  return (
    <>
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {copy.sections.pillarsEyebrow}
          </div>
          <h1>{copy.sections.pillarsTitle}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {copy.sections.pillarsLead}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="hx-v4-grid">
            {copy.sixPillars.map((pillar) => (
              <article key={pillar.slug} className="hx-v4-card">
                <span style={{ fontSize: 12, fontWeight: 800, color: '#087A5B', letterSpacing: '0.08em' }}>
                  {pillar.code} · {copy.pillarPrefix}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
                <p style={{ fontSize: 12.5, color: '#5C6B80', background: '#F7F5EF', padding: '10px 12px', borderRadius: 8 }}>
                  {copy.availabilityFormula}
                </p>
                <div className="hx-v4-card-footer">
                  <Link to={`/divisions/${pillar.slug}`}>
                    {fr ? 'Détails du pôle' : 'Pillar details'} <ArrowUpRight size={14} />
                  </Link>
                  <Link to={`/contact?topic=${encodeURIComponent(pillar.title)}`}>
                    {fr ? 'Présenter un besoin' : 'Submit need'} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function DivisionPage({ trade = false }: { trade?: boolean }) {
  const { slug } = useParams();
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);
  const requestedSlug = trade ? 'global-trade' : slug === 'materials' ? 'equipment' : slug;
  const index = divisions.findIndex((division) => division.slug === requestedSlug);
  if (index < 0) return <NotFound />;
  const division = divisions[index];
  const pillar = copy.sixPillars[index];

  return (
    <>
      <section className="division-detail">
        <img src={imageUrl(division.image, 1800)} alt="" />
        <div className="container">
          <Link className="back-link" to="/divisions">
            <ArrowLeft size={15} />
            {copy.nav.activities}
          </Link>
          <span className="eyebrow">HORIZONXPERT / {pillar.code}</span>
          <h1>{pillar.title}</h1>
          <p>{pillar.desc}</p>
        </div>
      </section>
      <section className="section">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">{copy.sections.pillarsEyebrow}</span>
            <h2>{pillar.title}</h2>
            <p>{copy.availabilityFormula}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
              <Link to={'/contact?topic=' + encodeURIComponent('Pôle : ' + pillar.title)} className="button">
                {fr ? 'Présenter mon besoin' : 'Submit my requirement'}
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/projects" className="button button-ghost">
                {fr ? 'Voir les projets associés' : 'View related projects'}
              </Link>
            </div>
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

// PAGE CONTACT (Section 14 du document d'audit V4.2.0)
export function Contact() {
  const { t, locale } = useLanguage();
  const fr = locale === 'fr';
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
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