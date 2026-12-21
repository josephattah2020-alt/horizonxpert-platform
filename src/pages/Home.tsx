import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Factory,
  FolderLock,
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
import EcosystemAnalytics from '../components/EcosystemAnalytics';
import { PublicAnnouncements } from '../components/PublicContentStreams';
import { V4_BASELINE_PROJECTS, V4_INVESTOR_INSTRUMENTS, getStatusLabel } from '../lib/v4Portfolio';

const icons = [ShoppingCart, Factory, Sprout, Lightbulb, Building2, Truck];

export function DivisionCards() {
  const { t } = useLanguage();
  return (
    <HxHorizontalRail itemCount={divisions.length} cardMinWidth={275}>
      {divisions.map((division, index) => {
        const Icon = icons[index];
        return (
          <Link to={'/divisions/' + division.slug} className="division-card" key={division.slug} style={{ height: '100%' }}>
            <div className="division-image">
              <img src={imageUrl(division.image, 640)} alt="" loading="lazy" />
              <span className="division-number">0{index + 1}</span>
              <span className="image-arrow">
                <ArrowUpRight size={19} />
              </span>
            </div>
            <div className="division-body">
              <Icon size={22} />
              <h3>{t.divisionNames[index]}</h3>
              <p>{t.divisionDescriptions[index]}</p>
              <span className="text-link">
                {t.learn}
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
      {/* 1. HERO INSTITUTIONNEL V4.2 — Bleu Royal Lumineux + Barre de recherche principale visible */}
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

            {/* Barre de recherche principale visible directement dans le Hero */}
            <div className="hx-v4-hero-search">
              <PublicSearchForm variant="hero" />
            </div>

            <div className="hx-v4-domain-pills">
              <span className="hx-v4-domain-pill">
                <ShoppingCart size={14} /> {copy.heroPills[0]}
              </span>
              <span className="hx-v4-domain-pill">
                <Factory size={14} /> {copy.heroPills[1]}
              </span>
              <span className="hx-v4-domain-pill">
                <Sprout size={14} /> {copy.heroPills[2]}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link className="button button-champagne" to="/invest">
                <FolderLock size={16} /> {copy.heroCtaInvest}
                <ArrowUpRight size={16} />
              </Link>
              <Link
                className="button"
                to="/projects"
                style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.34)' }}
              >
                {copy.heroCtaProjects}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="hx-v4-hero-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} color="#F8C46C" />
                <strong>Lomé, Togo</strong> · {copy.heroRegion}
              </span>
              <span>RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014</span>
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
                  <ArrowUpRight size={18} color="#F8C46C" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* 2. REPÈRES INSTITUTIONNELS & MATRICE DES 6 PÔLES (rail horizontal signalé) */}
      <EcosystemAnalytics />

      {/* 3. NOS SIX PÔLES STRATÉGIQUES (rail horizontal signalé) */}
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
            <Link className="underlined-link" to="/solutions">
              {copy.sections.pillarsLink}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <DivisionCards />
        </div>
      </section>

      {/* 4. PORTEFEUILLE DE PROJETS — Rail horizontal signalé */}
      <section className="section hx-v4-ivory">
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
                  <span style={{ fontSize: 12, color: '#5B6E8C' }}>{project.geography}</span>
                </div>
                <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C87B16' }}>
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
        </div>
      </section>

      {/* 5. NOS ÉCOSYSTÈMES NUMÉRIQUES */}
      <section className="hx-ecosystem-preview">
        <div className="container">
          <div className="hx-ecosystem-preview-head">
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
      </section>

      {/* 6. MOBILISATION INVESTISSEURS — 5 INSTRUMENTS EN RAIL HORIZONTAL SIGNALÉ */}
      <section className="section hx-v4-ivory">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {copy.sections.investEyebrow}
              </span>
              <h2>{copy.sections.investTitle}</h2>
            </div>
            <Link className="button" to="/invest">
              {copy.sections.investBtn}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <HxHorizontalRail itemCount={V4_INVESTOR_INSTRUMENTS.length} cardMinWidth={260}>
            {V4_INVESTOR_INSTRUMENTS.map((inst) => (
              <Link key={inst.code} to="/invest" className="hx-v4-instrument-card" style={{ textDecoration: 'none' }}>
                <strong style={{ fontSize: 15.5, color: '#00205B' }}>{fr ? inst.titleFr : inst.titleEn}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: '#334766', lineHeight: 1.5 }}>
                  {fr ? inst.summaryFr : inst.summaryEn}
                </p>
                <span style={{ marginTop: 'auto', fontSize: 12, fontWeight: 700, color: '#0B7A5C' }}>
                  {fr ? inst.horizonFr : inst.horizonEn} →
                </span>
              </Link>
            ))}
          </HxHorizontalRail>
        </div>
      </section>

      {/* 7. PARTENARIATS À MOBILISER — Rail horizontal signalé */}
      <section className="hx-partnership-section">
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
          </div>
          <HxHorizontalRail itemCount={copy.partnerCards.length} cardMinWidth={255}>
            {[HandCoins, Handshake, Factory, UsersRound].map((Icon, index) => (
              <article key={copy.partnerCards[index].title} className="hx-v4-card">
                <span
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: '#EBF2FF',
                    color: '#003D99',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Icon size={21} />
                </span>
                <h3>{copy.partnerCards[index].title}</h3>
                <p>{copy.partnerCards[index].text}</p>
              </article>
            ))}
          </HxHorizontalRail>
          <div className="hx-partnership-cta" style={{ marginTop: 22 }}>
            <p>{copy.sections.partnersNote}</p>
            <Link className="button" to="/partners">
              {copy.sections.partnersBtn}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. ACTUALITÉS & VISION */}
      <PublicAnnouncements />

      <section className="section vision">
        <div className="container vision-grid">
          <div>
            <span className="eyebrow">
              <span className="hx-gold-line" />
              {copy.sections.visionEyebrow}
            </span>
            <h2>{copy.sections.visionTitle}</h2>
          </div>
          <div>
            <p>{copy.sections.visionLead}</p>
            <Link to="/about" className="underlined-link">
              {copy.sections.visionLink}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
