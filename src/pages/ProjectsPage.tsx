import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Flame,
  FolderKanban,
  HelpCircle,
  Layers3,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { useCurrency } from '../lib/CurrencyContext';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import {
  V4_BASELINE_PROJECTS,
  V4_PROJECT_STATUSES,
  fetchV4Projects,
  getStatusLabel,
  localizeProject,
  type V4ProjectItem,
  type V4ProjectStatus,
} from '../lib/v4Portfolio';
import LiveCrowdfundingModule from '../components/LiveCrowdfundingModule';
import CampaignShareToolbar from '../components/CampaignShareToolbar';
import { PortfolioMaturityChart } from '../components/HxVisualShowcase';
import AiProjectPitchStudio, { type PitchSeed } from '../components/AiProjectPitchStudio';

const LIFECYCLE_STEPS = [
  { num: '01', title: 'Cadrage', desc: 'Fiche projet, statut réel et besoins documentés' },
  { num: '02', title: 'Structuration', desc: 'Plan d’affaires, modèle financier et pitch deck' },
  { num: '03', title: 'Qualification', desc: 'Vérifications, conformité juridique et NDA' },
  { num: '04', title: 'Mobilisation', desc: 'Précommandes, sponsoring et échanges investisseurs' },
  { num: '05', title: 'Exécution', desc: 'Sourcing, livraison équipements et jalons terrain' },
  { num: '06', title: 'Redevabilité', desc: 'Suivi des décaissements, justificatifs et rapports' },
];

export default function ProjectsPage() {
  const { locale } = useLanguage();
  const { formatFromXof } = useCurrency();
  const [projects, setProjects] = useState<V4ProjectItem[]>(V4_BASELINE_PROJECTS);
  const [selectedStatus, setSelectedStatus] = useState<'all' | V4ProjectStatus>('all');
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'crowdfunding' | 'portfolio' | 'ai_studio'>('crowdfunding');
  const [aiSeed, setAiSeed] = useState<PitchSeed | undefined>(undefined);

  useEffect(() => {
    let active = true;
    void fetchV4Projects().then((items) => {
      if (active) setProjects(items);
    });
    return () => {
      active = false;
    };
  }, []);

  const pillars = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((p) => map.set(p.pillarSlug, localizeProject(p, locale).pillar));
    return Array.from(map.entries());
  }, [projects, locale]);

  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const okStatus = selectedStatus === 'all' || p.status === selectedStatus;
        const okPillar = selectedPillar === 'all' || p.pillarSlug === selectedPillar;
        return okStatus && okPillar;
      }),
    [projects, selectedStatus, selectedPillar]
  );

  function openInAiStudio(seed: PitchSeed) {
    setAiSeed(seed);
    setViewMode('ai_studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div style={{ paddingBottom: 40 }}>
      {/* HERO COMPACT (FINI LE MUR VERTICAL) */}
      <section style={{ background: 'linear-gradient(135deg, #071b3a 0%, #0f2c59 100%)', color: '#ffffff', padding: '28px 0 24px' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em' }}>
            PROJETS, CROWDFUNDING LIVE & STUDIO IA
          </span>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.45rem, 3.2vw, 2.2rem)', lineHeight: 1.2, maxWidth: 820 }}>
            Projets ouverts au soutien, au partenariat et à la co-structuration.
          </h1>
          <div className="hx61-tabs-rail" style={{ paddingTop: 4 }}>
            <button
              type="button"
              className={`hx61-tab-btn ${viewMode === 'crowdfunding' ? 'is-active' : ''}`}
              onClick={() => setViewMode('crowdfunding')}
            >
              <Flame size={14} /> Crowdfunding Live (EQUIPMALL)
            </button>
            <button
              type="button"
              className={`hx61-tab-btn ${viewMode === 'portfolio' ? 'is-active' : ''}`}
              onClick={() => setViewMode('portfolio')}
            >
              <FolderKanban size={14} /> Portefeuille ({projects.length})
            </button>
            <button
              type="button"
              className={`hx61-tab-btn ${viewMode === 'ai_studio' ? 'is-active' : ''}`}
              onClick={() => setViewMode('ai_studio')}
            >
              <Sparkles size={14} /> Studio IA · Pitch & BP
            </button>
            <Link to="/faq" className="hx61-tab-btn" style={{ textDecoration: 'none' }}>
              <HelpCircle size={14} /> FAQ
            </Link>
            <Link to="/guide" className="hx61-tab-btn" style={{ textDecoration: 'none' }}>
              <BookOpen size={14} /> Guide pratique
            </Link>
          </div>
        </div>
      </section>

      {/* PROJET PILOTE BAILLEURS & INVESTISSEURS : COMPLEXE AGRO-INDUSTRIEL INTÉGRÉ DES PLATEAUX */}
      <section style={{ padding: '18px 0 6px' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, #0032A8 0%, #010D38 100%)',
              color: '#FFFFFF',
              borderRadius: 18,
              padding: '20px 22px',
              border: '1px solid rgba(240,120,20,0.5)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 18,
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#F7B34D', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {locale === 'fr' ? 'PROGRAMME AGRO N° 1 (PRIORITAIRE) · PLANTES MÉDICINALES & ÉPICES' : 'AGRO PROGRAM #1 (PRIORITY) · MEDICINAL PLANTS & SPICES'}
              </span>
              <h2 style={{ margin: 0, fontSize: 'clamp(1.25rem, 2.5vw, 1.65rem)', color: '#FFFFFF' }}>
                {locale === 'fr' ? 'Complexe Agro-Industriel Intégré des Plateaux' : 'Plateaux Integrated Agro-Industrial Complex'}
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: '#DCE8FF', lineHeight: 1.55 }}>
                {locale === 'fr'
                  ? `Site : Danyi Wetrope (Préfecture de Danyi, Togo) · 32,5 ha projetés · Financement sollicité : ${formatFromXof(250_000_000, { compact: true })} (sur ${formatFromXof(312_500_000, { compact: true })} coût total) · DSCR cible 1,76×.`
                  : `Site: Danyi Wetrope (Danyi Prefecture, Togo) · 32.5 ha projected · Financing sought: ${formatFromXof(250_000_000, { compact: true })} (of ${formatFromXof(312_500_000, { compact: true })} total cost) · Target DSCR 1.76×.`}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
                <Link
                  to="/projects/agro-industrie-plateaux"
                  className="button button-champagne"
                  style={{ background: '#F07814', borderColor: '#F07814', color: '#FFFFFF', fontWeight: 700, padding: '9px 15px', fontSize: 13.5 }}
                >
                  {locale === 'fr' ? 'Explorer la fiche & les graphiques' : 'Explore Project & Charts'} <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/invest?project=agro-industrie-plateaux&instrument=project_finance"
                  className="button"
                  style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF', padding: '9px 14px', fontSize: 13.5 }}
                >
                  {locale === 'fr' ? 'Accès Data Room sous NDA' : 'NDA Data Room Access'}
                </Link>
              </div>
              <div style={{ marginTop: 6 }}>
                <CampaignShareToolbar
                  compact
                  dark
                  title={locale === 'fr' ? 'Complexe Agro-Industriel Intégré des Plateaux — HORIZONXPERT' : 'Plateaux Integrated Agro-Industrial Complex — HORIZONXPERT'}
                  summary={locale === 'fr' ? 'Projet agro-industriel (site de Danyi Wetrope, Togo) · Dossier bancaire 250 M FCFA + Tranche participative 15 M FCFA' : 'Agro-industrial complex (Danyi Wetrope, Togo) · 250M XOF bank dossier + 15M XOF participatory tranche'}
                  url="https://horizonxpert-portal.phattah6.workers.dev/projects/agro-industrie-plateaux"
                />
              </div>
            </div>
            <img
              src="/visuals/agro-plateaux/campus-aerial.webp"
              alt={locale === 'fr' ? 'Complexe Agro-Industriel Intégré des Plateaux' : 'Plateaux Integrated Agro-Industrial Complex'}
              style={{ width: '100%', maxHeight: 195, objectFit: 'cover', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', display: 'block' }}
            />
          </div>

          {/* PROGRAMME AGRO N° 2 : GOSHEN-EPHRAIM AGRO-INDUSTRIES (TEST PARALLÈLE MULTICANAUX) */}
          <div
            style={{
              marginTop: 14,
              background: 'linear-gradient(135deg, #0A256E 0%, #133899 100%)',
              color: '#FFFFFF',
              borderRadius: 18,
              padding: '20px 22px',
              border: '1px solid rgba(147,197,253,0.45)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 18,
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#FDBA74', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {locale === 'fr' ? 'PROGRAMME AGRO N° 2 · SOUVERAINETÉ ALIMENTAIRE & AQUACULTURE RAS' : 'AGRO PROGRAM #2 · FOOD SOVEREIGNTY & RAS AQUACULTURE'}
              </span>
              <h2 style={{ margin: 0, fontSize: 'clamp(1.2rem, 2.4vw, 1.55rem)', color: '#FFFFFF' }}>
                GOSHEN-EPHRAIM Agro-Industries
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: '#DCE8FF', lineHeight: 1.55 }}>
                {locale === 'fr'
                  ? `Plateau de Danyi (foncier dédié via dividende foncier 5 %) · Phasage A → B → B+ → C · Phase A : ${formatFromXof(334_145_300, { compact: true })} (manioc mécanisé & serres, TRI 36,2 %) · Cible Phase C : 3 000 t tilapia/an (quota légal 10 % local).`
                  : `Danyi Plateau (dedicated land via 5% land dividend) · Phased A → B → B+ → C · Phase A: ${formatFromXof(334_145_300, { compact: true })} (mechanized cassava & greenhouses, 36.2% IRR) · Phase C target: 3,000 t/yr RAS tilapia (10% local quota).`}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
                <Link
                  to="/projects/goshen-ephraim"
                  className="button button-champagne"
                  style={{ background: '#EA6A12', borderColor: '#EA6A12', color: '#FFFFFF', fontWeight: 700, padding: '9px 15px', fontSize: 13.5 }}
                >
                  {locale === 'fr' ? 'Explorer GOSHEN-EPHRAIM' : 'Explore GOSHEN-EPHRAIM'} <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/invest?project=goshen-ephraim&instrument=equity_jv"
                  className="button"
                  style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF', padding: '9px 14px', fontSize: 13.5 }}
                >
                  {locale === 'fr' ? 'Co-investir / Data Room NDA' : 'Co-Invest / NDA Data Room'}
                </Link>
              </div>
              <div style={{ marginTop: 6 }}>
                <CampaignShareToolbar
                  compact
                  dark
                  title={locale === 'fr' ? 'GOSHEN-EPHRAIM Agro-Industries — HORIZONXPERT' : 'GOSHEN-EPHRAIM Agro-Industries — HORIZONXPERT'}
                  summary={locale === 'fr' ? 'Manioc mécanisé, maraîchage sous serre & aquaculture RAS 3 000 t/an (Plateau de Danyi, Togo) · Dividende foncier 5 % · Levée multicanaux' : 'Mechanized cassava, greenhouses & 3,000 t/yr RAS tilapia (Danyi Plateau, Togo) · 5% land dividend · Multichannel fundraising'}
                  url="https://horizonxpert-portal.phattah6.workers.dev/projects/goshen-ephraim"
                />
              </div>
            </div>
            <img
              src="/visuals/goshen-ephraim/goshen-hero.webp"
              alt="GOSHEN-EPHRAIM Agro-Industries"
              style={{ width: '100%', maxHeight: 195, objectFit: 'cover', borderRadius: 12, border: '1px solid rgba(255,255,255,0.2)', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* CONTENU PRINCIPAL IMMÉDIATEMENT ACCESSIBLE */}
      <section style={{ padding: '22px 0' }}>
        <div className="container">
          {viewMode === 'crowdfunding' && <LiveCrowdfundingModule />}

          {viewMode === 'ai_studio' && <AiProjectPitchStudio seed={aiSeed} />}

          {viewMode === 'portfolio' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="hx61-tabs-rail">
                <button
                  type="button"
                  className={`hx61-tab-btn ${selectedPillar === 'all' ? 'is-active' : ''}`}
                  onClick={() => setSelectedPillar('all')}
                >
                  Tous les pôles
                </button>
                {pillars.map(([slug, label]) => (
                  <button
                    key={slug}
                    type="button"
                    className={`hx61-tab-btn ${selectedPillar === slug ? 'is-active' : ''}`}
                    onClick={() => setSelectedPillar(slug)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="hx61-tabs-rail">
                <button
                  type="button"
                  className={`hx61-tab-btn ${selectedStatus === 'all' ? 'is-active' : ''}`}
                  onClick={() => setSelectedStatus('all')}
                >
                  Tous les statuts
                </button>
                {V4_PROJECT_STATUSES.map((st) => (
                  <button
                    key={st.code}
                    type="button"
                    className={`hx61-tab-btn ${selectedStatus === st.code ? 'is-active' : ''}`}
                    onClick={() => setSelectedStatus(st.code)}
                  >
                    {getStatusLabel(st.code, locale)}
                  </button>
                ))}
              </div>

              {filtered.length === 0 ? (
                <div className="hx-v4-card" style={{ textAlign: 'center', padding: 32 }}>
                  <Layers3 size={26} style={{ margin: '0 auto 8px', color: '#34445a' }} />
                  <h3>Aucun projet à ce filtre précis</h3>
                  <button
                    type="button"
                    className="hx61-btn-emerald"
                    onClick={() => {
                      setSelectedStatus('all');
                      setSelectedPillar('all');
                    }}
                  >
                    Afficher tous les projets
                  </button>
                </div>
              ) : (
                <div className="hx61-rail">
                  {filtered.map((project) => {
                    const loc = localizeProject(project, locale);
                    return (
                      <article className="hx61-rail-card hx-v4-card" key={project.slug} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div className="hx-v4-card-meta">
                          <span className={`hx-v4-badge hx-v4-badge--${project.status}`}>
                            {getStatusLabel(project.status, locale)}
                          </span>
                          <span style={{ fontSize: 12, color: '#34445a', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <MapPin size={12} /> {project.geography}
                          </span>
                        </div>
                        <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: '#c8943e' }}>
                          {loc.pillar}
                        </small>
                        <h3 style={{ margin: 0 }}>{loc.title}</h3>
                        <p style={{ margin: 0, fontSize: 13.5 }}>{loc.summary}</p>
                        <div style={{ background: '#f7f5ef', border: '1px solid #e4e8ed', borderRadius: 10, padding: '8px 10px', fontSize: 12.5 }}>
                          <strong>Besoins : </strong>
                          {loc.need}
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto', paddingTop: 6 }}>
                          {project.slug === 'agro-industrie-plateaux' && (
                            <Link to="/projects/agro-industrie-plateaux" style={{ fontWeight: 800, fontSize: 13, color: '#0032A8' }}>
                              {locale === 'fr' ? 'Fiche complète' : 'Full showcase'} <ArrowUpRight size={13} />
                            </Link>
                          )}
                          {project.slug === 'goshen-ephraim' && (
                            <Link to="/projects/goshen-ephraim" style={{ fontWeight: 800, fontSize: 13, color: '#0032A8' }}>
                              {locale === 'fr' ? 'Fiche complète' : 'Full showcase'} <ArrowUpRight size={13} />
                            </Link>
                          )}
                          <Link to={`/invest?project=${encodeURIComponent(project.slug)}`} style={{ fontWeight: 700, fontSize: 13 }}>
                            Demander le dossier <ArrowUpRight size={13} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openInAiStudio({ title: loc.title, sector: loc.pillar, summary: loc.summary })}
                            style={{ background: 'transparent', border: 0, color: '#071b3a', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                          >
                            <Sparkles size={13} color="#c8943e" /> Pitch IA
                          </button>
                          {project.externalUrl && (
                            <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#087a5b', fontWeight: 700, fontSize: 13 }}>
                              Ouvrir <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              <CampaignShareToolbar
                compact
                title={locale === 'fr' ? 'Portefeuille Projets HORIZONXPERT' : 'HORIZONXPERT Project Portfolio'}
                summary={locale === 'fr' ? 'Découvrez les projets ouverts au financement, précommandes et partenariats chez HORIZONXPERT (Togo).' : 'Explore projects open to funding, pre-orders and partnerships at HORIZONXPERT (Togo).'}
              />
              <PortfolioMaturityChart projects={projects} />
            </div>
          )}
        </div>
      </section>

      {/* MÉTHODOLOGIE EN RAIL HORIZONTAL GLISSABLE (AU LIEU D'UN MUR VERTICAL) */}
      <section style={{ padding: '12px 0 18px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#087a5b', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Compass size={14} /> PARCOURS DE MATURATION EN 6 ÉTAPES (GLISSER ↔)
            </span>
            <div style={{ display: 'flex', gap: 10 }}>
              <a href={ECOSYSTEM_URLS.equipmall} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, fontWeight: 700, color: '#071b3a' }}>
                EQUIPMALL Live <ExternalLink size={12} />
              </a>
              <a href={ECOSYSTEM_URLS.nenyo} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, fontWeight: 700, color: '#087a5b' }}>
                NENYO Live <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="hx61-rail">
            {LIFECYCLE_STEPS.map((step) => (
              <div
                key={step.num}
                className="hx61-rail-card"
                style={{
                  flex: '0 0 min(240px, 72vw)',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderTop: '3px solid #087a5b',
                  borderRadius: 14,
                  padding: 14,
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 800, color: '#087a5b' }}>ÉTAPE {step.num}</span>
                <h4 style={{ margin: '4px 0 6px', fontSize: 15, color: '#071b3a' }}>{step.title}</h4>
                <p style={{ margin: 0, fontSize: 12.8, color: '#475569', lineHeight: 1.5 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
