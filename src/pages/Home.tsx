import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Factory,
  HandCoins,
  Handshake,
  Lightbulb,
  MapPin,
  ShoppingCart,
  Sprout,
  Truck,
  UsersRound,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { divisions, imageUrl } from '../lib/content';
import { getV4Copy } from '../lib/v4I18n';
import PublicSearchForm from '../components/PublicSearchForm';
import HxHorizontalRail from '../components/HxHorizontalRail';
import EcosystemCards from '../components/EcosystemCards';
import { V4_BASELINE_PROJECTS, getStatusLabel } from '../lib/v4Portfolio';

const icons = [ShoppingCart, Factory, Sprout, Lightbulb, Building2, Truck];

export function DivisionCards() {
  const { locale } = useLanguage();
  const copy = getV4Copy(locale);

  return (
    <HxHorizontalRail itemCount={copy.sixPillars.length} cardMinWidth={275}>
      {copy.sixPillars.map((pillar, index) => {
        const Icon = icons[index] || ShoppingCart;
        const division = divisions[index] || divisions[0];
        return (
          <Link to={'/divisions/' + pillar.slug} className="division-card" key={pillar.slug} style={{ height: '100%' }}>
            <div className="division-image">
              <img src={imageUrl(division.image, 640)} alt="" loading="lazy" />
              <span className="division-number">{pillar.code}</span>
              <span className="image-arrow">
                <ArrowUpRight size={19} />
              </span>
            </div>
            <div className="division-body">
              <Icon size={22} color="#087A5B" />
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
              <span className="text-link">
                {locale === 'fr' ? 'Découvrir ce pôle' : 'Explore pillar'}
                <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
        );
      })}
    </HxHorizontalRail>
  );
}

export default function Home() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  return (
    <>
      {/* BLOC 1 — HERO (Pages 5-6 de l'audit V4.2.0) */}
      <section className="hx-v4-hero">
        <img
          className="hx-v4-hero-bg"
          src={imageUrl('photo-1494412519320-aa613dfb7738', 2000)}
          alt=""
          fetchPriority="high"
        />
        <div className="container hx-v4-hero-inner">
          <div>
            <div className="hx-v4-hero-eyebrow">
              <span className="hx-gold-line" />
              {copy.heroEyebrow}
            </div>
            <h1>{copy.heroTitle}</h1>
            <p className="hx-v4-hero-lead">{copy.heroLead}</p>

            {/* Barre de recherche principale visible */}
            <div className="hx-v4-hero-search">
              <PublicSearchForm variant="hero" />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link className="button button-champagne" to="/contact">
                {copy.heroPrimaryCta}
                <ArrowUpRight size={16} />
              </Link>
              <Link
                className="button"
                to="/divisions"
                style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.32)' }}
              >
                {copy.heroSecondaryCta}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="hx-v4-hero-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} color="#E3BC73" />
                {copy.heroTrust}
              </span>
            </div>
          </div>

          <aside className="hx-v4-tracks-card" aria-label={copy.tracksTitle}>
            <p className="hx-v4-tracks-title">{copy.tracksTitle}</p>
            <div className="hx-v4-track-list">
              {copy.tracks.map((tr) => (
                <Link key={tr.to} to={tr.to} className="hx-v4-track-link">
                  <div>
                    <strong>{tr.title}</strong>
                    <span>{tr.sub}</span>
                  </div>
                  <ArrowUpRight size={18} color="#E3BC73" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* BLOC 2 — CE QUE NOUS FAISONS & NOTRE PROMESSE (Page 5) */}
      <section className="section hx-v4-ivory">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: 28, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {copy.whatWeDo.eyebrow}
              </span>
              <h2 style={{ marginTop: 8 }}>{copy.whatWeDo.title}</h2>
              <p style={{ color: '#34445A', lineHeight: 1.7 }}>{copy.whatWeDo.text}</p>
            </div>
            <div
              className="hx-v4-card"
              style={{ borderLeft: '4px solid #087A5B', background: '#FFFFFF' }}
            >
              <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#087A5B' }}>
                {copy.whatWeDo.promiseLabel}
              </span>
              <p style={{ fontSize: 15.5, color: '#071B3A', fontWeight: 600, lineHeight: 1.65 }}>
                {copy.whatWeDo.promiseText}
              </p>
              <div style={{ fontSize: 13, color: '#C8943E', fontWeight: 700 }}>{copy.heroSignature}</div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 3 — SIX PÔLES D'ACTIVITÉ (Pages 5-6) */}
      <section className="section divisions" id="divisions">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {copy.sections.pillarsEyebrow}
              </span>
              <h2>{copy.sections.pillarsTitle}</h2>
              <p>{copy.sections.pillarsLead}</p>
            </div>
            <Link className="underlined-link" to="/divisions">
              {copy.sections.pillarsLink}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <DivisionCards />
        </div>
      </section>

      {/* BLOC 4 — NOTRE MÉTHODE EN 5 ÉTAPES (Page 6) */}
      <section className="section hx-v4-ivory">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {copy.method.eyebrow}
              </span>
              <h2>{copy.method.title}</h2>
            </div>
          </div>
          <HxHorizontalRail itemCount={copy.method.steps.length} cardMinWidth={240}>
            {copy.method.steps.map((step) => (
              <article key={step.num} className="hx-v4-method-step">
                <span className="hx-v4-method-num">ÉTAPE {step.num}</span>
                <h3 style={{ margin: 0, fontSize: 17, color: '#071B3A' }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: '#34445A', lineHeight: 1.55 }}>{step.text}</p>
              </article>
            ))}
          </HxHorizontalRail>
          <p style={{ marginTop: 18, fontSize: 13.5, color: '#5C6B80', display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={16} color="#087A5B" />
            {copy.method.note}
          </p>
        </div>
      </section>

      {/* BLOC 5 — PROJETS ET ÉCOSYSTÈMES (Page 6) */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {copy.sections.projectsEyebrow}
              </span>
              <h2>{copy.sections.projectsTitle}</h2>
              <p>{copy.sections.projectsLead}</p>
            </div>
            <Link className="underlined-link" to="/projects">
              {copy.sections.projectsLink}
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <HxHorizontalRail itemCount={V4_BASELINE_PROJECTS.length} cardMinWidth={290}>
            {V4_BASELINE_PROJECTS.map((project) => (
              <article className="hx-v4-card" key={project.slug}>
                <div className="hx-v4-card-meta">
                  <span className={`hx-v4-badge hx-v4-badge--${project.status}`}>
                    {getStatusLabel(project.status, fr)}
                  </span>
                  <span style={{ fontSize: 12, color: '#5C6B80' }}>{project.geography}</span>
                </div>
                <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#087A5B' }}>
                  {fr ? project.pillarFr : project.pillarEn}
                </small>
                <h3>{fr ? project.titleFr : project.titleEn}</h3>
                <p>{fr ? project.summaryFr : project.summaryEn}</p>
                <div className="hx-v4-card-footer">
                  <Link to={`/invest?project=${encodeURIComponent(project.slug)}`}>
                    {copy.sections.requestDossier} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </HxHorizontalRail>

          <div style={{ marginTop: 40 }}>
            <div className="hx-ecosystem-preview-head" style={{ marginBottom: 18 }}>
              <div>
                <span className="eyebrow">
                  <span className="hx-gold-line" />
                  {copy.sections.ecosystemsEyebrow}
                </span>
                <h2>{copy.sections.ecosystemsTitle}</h2>
                <p>{copy.sections.ecosystemsLead}</p>
              </div>
              <Link className="hx-ecosystem-preview-link" to="/ecosystems">
                {copy.sections.ecosystemsLink}
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <EcosystemCards compact />
          </div>
        </div>
      </section>

      {/* BLOC 6 — PARTENARIATS (Pages 6 & 10) */}
      <section className="section hx-v4-ivory">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {copy.sections.partnersEyebrow}
              </span>
              <h2>{copy.sections.partnersTitle}</h2>
              <p>{copy.sections.partnersLead}</p>
            </div>
            <Link className="button" to="/partners">
              {copy.sections.partnersBtn}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <HxHorizontalRail itemCount={copy.partnerCategories.length} cardMinWidth={260}>
            {copy.partnerCategories.map((cat, idx) => {
              const Icon = [Factory, Truck, Lightbulb, Building2, UsersRound, HandCoins][idx] || Handshake;
              return (
                <article key={cat.title} className="hx-v4-card">
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: '#E6F4F0',
                      color: '#087A5B',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <h3>{cat.title}</h3>
                  <p>{cat.text}</p>
                </article>
              );
            })}
          </HxHorizontalRail>
          <p style={{ marginTop: 16, fontSize: 13, color: '#5C6B80' }}>{copy.sections.partnersNote}</p>
        </div>
      </section>

      {/* BLOC 7 — INVESTISSEURS (Page 6 — positionné après l'entreprise, les activités et les projets) */}
      <section className="section">
        <div className="container">
          <div
            className="hx-v4-card"
            style={{
              background: '#071B3A',
              color: '#FFFFFF',
              padding: '32px',
              borderColor: 'rgba(200,148,62,0.45)',
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <span className="eyebrow" style={{ color: '#E3BC73' }}>
                <span className="hx-gold-line" />
                {copy.sections.investEyebrow}
              </span>
              <h2 style={{ color: '#FFFFFF', margin: '8px 0 12px' }}>{copy.sections.investTitle}</h2>
              <p style={{ color: 'rgba(247,245,239,0.88)', margin: 0, lineHeight: 1.65 }}>{copy.sections.investLead}</p>
            </div>
            <Link to="/invest" className="button button-champagne">
              {copy.sections.investBtn}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
