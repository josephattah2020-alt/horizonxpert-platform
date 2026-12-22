import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Compass,
  ExternalLink,
  Filter,
  Flame,
  FolderKanban,
  Layers3,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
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
import { ProjectLifecycleDiagram, PortfolioMaturityChart } from '../components/HxVisualShowcase';
import AiProjectPitchStudio, { type PitchSeed } from '../components/AiProjectPitchStudio';

export default function ProjectsPage() {
  const { locale } = useLanguage();
  const [projects, setProjects] = useState<V4ProjectItem[]>(V4_BASELINE_PROJECTS);
  const [selectedStatus, setSelectedStatus] = useState<'all' | V4ProjectStatus>('all');
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'crowdfunding' | 'portfolio' | 'ai_studio'>('crowdfunding');
  const [aiSeed, setAiSeed] = useState<PitchSeed | undefined>(undefined);

  const ui = pick4(locale, {
    fr: {
      eyebrow: 'PROJETS, CROWDFUNDING LIVE & STUDIO IA',
      h1: 'Des projets présentés selon leur maturité réelle, ouverts au financement et structurés par l’IA.',
      lead: 'Explorez nos campagnes de financement participatif en direct (fonds levés, restant à lever, contributeurs), parcourez le portefeuille par statut ou convertissez votre idée en Business Plan et PowerPoint investisseur.',
      tabCrowd: 'Crowdfunding Live',
      tabPortfolio: 'Portefeuille (9 statuts)',
      tabAi: 'Studio IA · Business Plan & PowerPoint',
      legendTitle: 'Légende des statuts de maturité',
      legendText: 'Vert : activité opérationnelle ou en déploiement. Bleu nuit : projet en structuration ou à l’étude. Doré : projet ouvert aux partenaires techniques ou financiers.',
      allPillars: 'Tous les pôles',
      resetStatus: 'Réinitialiser le statut',
      emptyTitle: 'Aucun projet publié à ce stade précis',
      emptyText: 'Sélectionnez un autre statut ou affichez l’ensemble du portefeuille.',
      viewAll: 'Voir tous les projets',
      resourcesLabel: 'Ressources recherchées : ',
      requestDossier: 'Demander le dossier',
      openSite: 'Ouvrir le site',
      pitchWithAi: 'Business Plan / PPT IA',
    },
    en: {
      eyebrow: 'PROJECTS, LIVE CROWDFUNDING & AI STUDIO',
      h1: 'Projects presented by real maturity, open to live funding and structured with AI.',
      lead: 'Explore live crowdfunding campaigns (funds raised, remaining target, backers), browse the portfolio by stage, or turn your idea into a full Business Plan and Investor Pitch Deck.',
      tabCrowd: 'Live Crowdfunding',
      tabPortfolio: 'Portfolio (9 stages)',
      tabAi: 'AI Studio · Business Plan & PowerPoint',
      legendTitle: 'Maturity status legend',
      legendText: 'Green: operational or deploying activity. Navy: project under structuring or study. Gold: open to technical or financial partners.',
      allPillars: 'All pillars',
      resetStatus: 'Reset status filter',
      emptyTitle: 'No published project at this exact stage',
      emptyText: 'Select another status or view the complete portfolio.',
      viewAll: 'View all projects',
      resourcesLabel: 'Resources sought: ',
      requestDossier: 'Request dossier',
      openSite: 'Open live site',
      pitchWithAi: 'AI Business Plan / PPT',
    },
    es: {
      eyebrow: 'PROYECTOS, CROWDFUNDING EN VIVO Y ESTUDIO IA',
      h1: 'Proyectos presentados según su madurez real, abiertos a financiación y estructurados con IA.',
      lead: 'Explore nuestras campañas de crowdfunding en vivo (fondos recaudados, pendiente, colaboradores), filtre la cartera por estado o convierta su idea en un Plan de Negocio y PowerPoint inversor.',
      tabCrowd: 'Crowdfunding en vivo',
      tabPortfolio: 'Cartera (9 estados)',
      tabAi: 'Estudio IA · Plan de Negocio y PowerPoint',
      legendTitle: 'Leyenda de estados de madurez',
      legendText: 'Verde: actividad operativa o en despliegue. Azul noche: en estructuración o estudio. Dorado: abierto a socios técnicos o financieros.',
      allPillars: 'Todos los polos',
      resetStatus: 'Restablecer estado',
      emptyTitle: 'Ningún proyecto publicado en esta etapa',
      emptyText: 'Seleccione otro estado o muestre toda la cartera.',
      viewAll: 'Ver todos los proyectos',
      resourcesLabel: 'Recursos buscados: ',
      requestDossier: 'Solicitar expediente',
      openSite: 'Abrir sitio',
      pitchWithAi: 'Plan de Negocio / PPT IA',
    },
    pt: {
      eyebrow: 'PROJETOS, CROWDFUNDING AO VIVO E ESTÚDIO IA',
      h1: 'Projetos apresentados segundo a sua maturidade real, abertos a financiamento e estruturados com IA.',
      lead: 'Explore as campanhas de crowdfunding ao vivo (fundos angariados, falta angariar, apoiantes), filtre o portfólio ou transforme a sua ideia num Plano de Negócios e PowerPoint investidor.',
      tabCrowd: 'Crowdfunding ao vivo',
      tabPortfolio: 'Portfólio (9 estados)',
      tabAi: 'Estúdio IA · Plano de Negócios e PowerPoint',
      legendTitle: 'Legenda dos estados de maturidade',
      legendText: 'Verde: atividade operacional ou em implementação. Azul-noite: em estruturação ou estudo. Dourado: aberto a parceiros técnicos ou financeiros.',
      allPillars: 'Todos os polos',
      resetStatus: 'Repor estado',
      emptyTitle: 'Nenhum projeto publicado nesta etapa',
      emptyText: 'Selecione outro estado ou veja todo o portfólio.',
      viewAll: 'Ver todos os projetos',
      resourcesLabel: 'Recursos procurados: ',
      requestDossier: 'Solicitar dossiê',
      openSite: 'Abrir site',
      pitchWithAi: 'Plano de Negócios / PPT IA',
    },
  });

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
    projects.forEach((p) => {
      map.set(p.pillarSlug, localizeProject(p, locale).pillar);
    });
    return Array.from(map.entries());
  }, [projects, locale]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const okStatus = selectedStatus === 'all' || p.status === selectedStatus;
      const okPillar = selectedPillar === 'all' || p.pillarSlug === selectedPillar;
      return okStatus && okPillar;
    });
  }, [projects, selectedStatus, selectedPillar]);

  function openInAiStudio(seed: PitchSeed) {
    setAiSeed(seed);
    setViewMode('ai_studio');
    window.scrollTo({ top: 240, behavior: 'smooth' });
  }

  return (
    <div className="hx-projects-page">
      <section className="hx-v4-hero" style={{ padding: '52px 0 42px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {ui.eyebrow}
          </div>
          <h1 style={{ maxWidth: 860 }}>{ui.h1}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 20 }}>
            {ui.lead}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href={ECOSYSTEM_URLS.equipmall}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-champagne button-small"
            >
              EQUIPMALL (Cloudflare) <ExternalLink size={14} />
            </a>
            <a
              href={ECOSYSTEM_URLS.nenyo}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-small"
              style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.34)' }}
            >
              NENYO (Cloudflare) <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="section hx-v4-ivory" style={{ padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className={`hx-v4-filter-btn ${viewMode === 'crowdfunding' ? 'is-active' : ''}`}
            onClick={() => setViewMode('crowdfunding')}
          >
            <Flame size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            {ui.tabCrowd}
          </button>
          <button
            type="button"
            className={`hx-v4-filter-btn ${viewMode === 'portfolio' ? 'is-active' : ''}`}
            onClick={() => setViewMode('portfolio')}
          >
            <FolderKanban size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            {ui.tabPortfolio}
          </button>
          <button
            type="button"
            className={`hx-v4-filter-btn ${viewMode === 'ai_studio' ? 'is-active' : ''}`}
            onClick={() => setViewMode('ai_studio')}
          >
            <Sparkles size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
            {ui.tabAi}
          </button>
        </div>
      </section>

      <section className="section" style={{ padding: '24px 0 0' }}>
        <div className="container">
          <ProjectLifecycleDiagram />
          <PortfolioMaturityChart projects={projects} />
        </div>
      </section>

      {viewMode === 'crowdfunding' && (
        <section className="section">
          <div className="container">
            <LiveCrowdfundingModule
              onSelectForAi={(c) => openInAiStudio({ title: c.title, budgetXof: c.budgetXof, summary: c.summary })}
            />
          </div>
        </section>
      )}

      {viewMode === 'ai_studio' && (
        <section className="section">
          <div className="container">
            <AiProjectPitchStudio key={aiSeed?.title || 'default'} seed={aiSeed} />
          </div>
        </section>
      )}

      {viewMode === 'portfolio' && (
        <>
          <section className="section hx-v4-ivory" style={{ padding: '24px 0' }}>
            <div className="container">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#071B3A' }}>
                <Compass size={15} color="#087A5B" />
                {ui.legendTitle}
              </div>
              <p style={{ margin: '0 0 12px', fontSize: 13.5, color: '#34445A', lineHeight: 1.55, maxWidth: 860 }}>
                <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#087A5B' }} />
                {ui.legendText}
              </p>
              <div style={{ display: 'flex', flexWrap: 'nowrap', overflowX: 'auto', gap: 8, paddingBottom: 6, WebkitOverflowScrolling: 'touch' }}>
                {V4_PROJECT_STATUSES.map((st) => (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => setSelectedStatus(selectedStatus === st.code ? 'all' : st.code)}
                    className={`hx-v4-badge hx-v4-badge--${st.code}`}
                    style={{
                      cursor: 'pointer',
                      outline: selectedStatus === st.code ? '2px solid #071B3A' : 'none',
                    }}
                  >
                    <span>{st.order}.</span> {getStatusLabel(st.code, locale)}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 22 }}>
                <div className="hx-v4-filters" style={{ marginBottom: 0 }}>
                  <button
                    type="button"
                    className={`hx-v4-filter-btn ${selectedPillar === 'all' ? 'is-active' : ''}`}
                    onClick={() => setSelectedPillar('all')}
                  >
                    <Filter size={13} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                    {ui.allPillars} ({projects.length})
                  </button>
                  {pillars.map(([slug, label]) => (
                    <button
                      key={slug}
                      type="button"
                      className={`hx-v4-filter-btn ${selectedPillar === slug ? 'is-active' : ''}`}
                      onClick={() => setSelectedPillar(slug)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {selectedStatus !== 'all' && (
                  <button type="button" className="hx-v4-filter-btn" onClick={() => setSelectedStatus('all')}>
                    {ui.resetStatus}
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="hx-v4-card" style={{ textAlign: 'center', padding: 40 }}>
                  <Layers3 size={28} style={{ margin: '0 auto', color: '#34445A' }} />
                  <h3>{ui.emptyTitle}</h3>
                  <p>{ui.emptyText}</p>
                  <div>
                    <button
                      type="button"
                      className="button"
                      onClick={() => {
                        setSelectedStatus('all');
                        setSelectedPillar('all');
                      }}
                    >
                      {ui.viewAll}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="hx-v4-grid">
                  {filtered.map((project) => {
                    const loc = localizeProject(project, locale);
                    return (
                      <article className="hx-v4-card" key={project.slug}>
                        <div className="hx-v4-card-meta">
                          <span className={`hx-v4-badge hx-v4-badge--${project.status}`}>
                            {getStatusLabel(project.status, locale)}
                          </span>
                          <span style={{ fontSize: 12, color: '#34445A', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <MapPin size={12} /> {project.geography}
                          </span>
                        </div>
                        <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C8943E' }}>
                          {loc.pillar}
                        </small>
                        <h3>{loc.title}</h3>
                        <p>{loc.summary}</p>
                        <div style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 10, padding: '10px 12px', fontSize: 12.5, color: '#34445A' }}>
                          <strong style={{ color: '#071B3A' }}>{ui.resourcesLabel}</strong>
                          {loc.need}
                        </div>
                        <div className="hx-v4-card-footer" style={{ flexWrap: 'wrap', gap: 10 }}>
                          <Link to={`/invest?project=${encodeURIComponent(project.slug)}`}>
                            {ui.requestDossier} <ArrowUpRight size={14} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openInAiStudio({ title: loc.title, sector: loc.pillar, summary: loc.summary })}
                            style={{ background: 'transparent', border: 0, color: '#071B3A', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                          >
                            <Sparkles size={13} color="#C8943E" /> {ui.pitchWithAi}
                          </button>
                          {project.externalUrl && (
                            <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#087A5B' }}>
                              {ui.openSite} <ArrowUpRight size={14} />
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
