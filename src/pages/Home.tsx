import { PILLARS_V63 } from '../data/pillarsV63';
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
import { EcosystemArchitectureDiagram, EcowasCorridorMap } from '../components/HxVisualShowcase';
import { V4_BASELINE_PROJECTS, getStatusLabel, localizeProject } from '../lib/v4Portfolio';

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
              <img src={PILLARS_V63[index]?.image || imageUrl(division.image, 640)} alt={pillar.title} loading="lazy" />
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
                {copy.explorePillar}
                <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>
        );
      })}
    </HxHorizontalRail>
  );
}

const PROJECT_COVERS_V64: Record<string, string> = {
  equipmall: '/visuals/pole-02-equipements-industrie.webp',
  nenyo: '/visuals/nenyo-territorial-lome.webp',
  agro: '/visuals/pole-03-agro-industrie.webp',
  sourcing: '/visuals/pole-01-commerce-sourcing.webp',
  digital: '/visuals/pole-04-conseil-numerique.webp',
  distribution: '/visuals/pole-06-representation-distribution.webp',
};
function getProjectCoverV64(slug: string, idx: number): string {
  const key = slug.toLowerCase();
  if (key.includes('equipmall')) return PROJECT_COVERS_V64.equipmall;
  if (key.includes('nenyo') || key.includes('territor')) return PROJECT_COVERS_V64.nenyo;
  if (key.includes('agro') || key.includes('agri')) return PROJECT_COVERS_V64.agro;
  if (key.includes('sourc') || key.includes('trade') || key.includes('comm')) return PROJECT_COVERS_V64.sourcing;
  if (key.includes('digit') || key.includes('ia')) return PROJECT_COVERS_V64.digital;
  const fallback = Object.values(PROJECT_COVERS_V64);
  return fallback[idx % fallback.length];
}

export default function Home() {
  const { locale } = useLanguage();
  const copy = getV4Copy(locale);

  return (
    <>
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
            <div className="hx-v4-card" style={{ borderLeft: '4px solid #087A5B', background: '#FFFFFF' }}>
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

            <section className="section">
        <div className="container">
          <div className="hx63-home-identity">
            <img
              className="hx63-home-founder-thumb"
              src="/portrait-fondateur-horizonxpert.webp"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/portrait-fondateur-horizonxpert.png';
              }}
              alt="ATTAH Sefa Kossi Joseph — Fondateur HORIZONXPERT"
              loading="lazy"
            />
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {locale === 'fr' ? 'CAP STRATÉGIQUE · GENÈSE & FONDATEUR' : 'STRATEGIC DIRECTION · GENESIS & FOUNDER'}
              </span>
              <h2 style={{ margin: '6px 0 8px' }}>
                {locale === 'fr'
                  ? 'Une vision claire, une genèse terrain (2018–2026) et un fondateur engagé.'
                  : 'Clear Mission, Values, Vision & Objectives, field genesis (2018–2026) and committed founder.'}
              </h2>
              <p style={{ color: '#34445A', lineHeight: 1.65, margin: '0 0 14px' }}>
                {locale === 'fr'
                  ? 'Portée par ATTAH Sefa Kossi Joseph (Alumni FASEG — Université de Lomé (Économie Internationale, 2010–2013), Alumni Van Duyse Entrepreneurial Leadership Institute (VELI Cotonou, Bénin, 2013–2016 — Business Administration & Leadership Education), Alumni TEF-PNUD & GAIN–AFREXIMBANK, incubateur CUBE), HORIZONXPERT réunit commerce, approvisionnement, agro-industrie et services professionnels depuis Lomé.'
                  : 'Led by ATTAH Sefa Kossi Joseph (FASEG Alumni — University of Lomé (International Economics, 2010–2013), Alumni Van Duyse Entrepreneurial Leadership Institute (VELI Cotonou, Benin, 2013–2016), Business Administration & Leadership Education, TEF-UNDP & GAIN–AFREXIMBANK Alumni, CUBE Incubator), HORIZONXPERT unites trade, procurement, agro-industry and professional services from Lomé.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link to="/about#mivavo" className="button">
                  {locale === 'fr' ? 'Découvrir notre Cap Stratégique' : 'Read our Strategic Direction'} <ArrowUpRight size={15} />
                </Link>
                <Link to="/about#fondateur" className="button button-ghost">
                  {locale === 'fr' ? 'Genèse & Parcours du fondateur' : 'Genesis & Founder Bio'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <span className="hx-v4-method-num">
                  {copy.stepPrefix} {step.num}
                </span>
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
            {V4_BASELINE_PROJECTS.map((project, pIdx) => {
              const loc = localizeProject(project, locale);
              return (
                <article className="hx-v4-card" key={project.slug} style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#071B3A' }}>
                    <img src={getProjectCoverV64(project.slug, pIdx)} alt={loc.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <div className="hx-v4-card-meta">
                    <span className={`hx-v4-badge hx-v4-badge--${project.status}`}>
                      {getStatusLabel(project.status, locale)}
                    </span>
                    <span style={{ fontSize: 12, color: '#5C6B80' }}>{project.geography}</span>
                  </div>
                  <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#087A5B' }}>
                    {loc.pillar}
                  </small>
                  <h3>{loc.title}</h3>
                  <p>{loc.summary}</p>
                  <div className="hx-v4-card-footer" style={{ marginTop: 'auto' }}>
                    <Link to={`/invest?project=${encodeURIComponent(project.slug)}`}>
                      {copy.sections.requestDossier} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                  </div>
                </article>
              );
            })}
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
              <Link className="underlined-link" to="/ecosystems">
                {copy.sections.ecosystemsLink}
                <ArrowUpRight size={17} />
              </Link>
            </div>
            <EcosystemCards compact />
          </div>
        </div>
      </section>
      <EcosystemArchitectureDiagram />
      <EcowasCorridorMap />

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
              <Handshake size={16} />
              {copy.sections.partnersBtn}
            </Link>
          </div>
          <HxHorizontalRail itemCount={copy.partnerCategories.length} cardMinWidth={265}>
            {copy.partnerCategories.map((cat) => (
              <article className="hx-v4-card" key={cat.title}>
                <UsersRound size={20} color="#087A5B" />
                <h3 style={{ fontSize: 16.5 }}>{cat.title}</h3>
                <p>{cat.text}</p>
              </article>
            ))}
          </HxHorizontalRail>
          <p style={{ marginTop: 16, fontSize: 13, color: '#5C6B80' }}>{copy.sections.partnersNote}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="hx-v4-card"
            style={{
              background: 'linear-gradient(135deg, #071B3A 0%, #0F2C59 100%)',
              color: '#FFFFFF',
              borderColor: '#0F2C59',
              padding: '32px 28px',
            }}
          >
            <span className="eyebrow" style={{ color: '#E3BC73' }}>
              <span className="hx-gold-line" />
              {copy.sections.investEyebrow}
            </span>
            <h2 style={{ color: '#FFFFFF', margin: '6px 0 8px' }}>{copy.sections.investTitle}</h2>
            <p style={{ color: 'rgba(255,255,255,0.88)', maxWidth: 820 }}>{copy.sections.investLead}</p>
            <div style={{ marginTop: 10 }}>
              <Link className="button button-champagne" to="/invest">
                <HandCoins size={16} />
                {copy.sections.investBtn}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
