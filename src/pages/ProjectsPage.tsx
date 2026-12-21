import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Filter, Layers3, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
import {
  V4_BASELINE_PROJECTS,
  V4_PROJECT_STATUSES,
  fetchV4Projects,
  getStatusLabel,
  localizeProject,
  type V4ProjectItem,
  type V4ProjectStatus,
} from '../lib/v4Portfolio';

export default function ProjectsPage() {
  const { locale } = useLanguage();
  const [projects, setProjects] = useState<V4ProjectItem[]>(V4_BASELINE_PROJECTS);
  const [selectedStatus, setSelectedStatus] = useState<'all' | V4ProjectStatus>('all');
  const [selectedPillar, setSelectedPillar] = useState<string>('all');

  const ui = pick4(locale, {
    fr: {
      eyebrow: 'PORTEFEUILLE DE PROJETS',
      h1: 'Des projets présentés selon leur niveau réel de maturité.',
      lead: 'Chaque projet est classé de manière transparente : actif, en développement, en structuration, à l’étude ou en recherche de partenaires. Aucune initiative en préparation n’est présentée comme déjà déployée.',
      legendTitle: 'Légende des statuts de maturité',
      legendText: 'Vert : activité opérationnelle ou en déploiement. Bleu nuit : projet en structuration ou à l’étude. Doré : projet ouvert aux partenaires techniques ou financiers. Filtrer ci-dessous pour parcourir chaque niveau.',
      allPillars: 'Tous les pôles',
      resetStatus: 'Réinitialiser le statut',
      emptyTitle: 'Aucun projet publié à ce stade précis',
      emptyText: 'Sélectionnez un autre statut ou affichez l’ensemble du portefeuille.',
      viewAll: 'Voir tous les projets',
      resourcesLabel: 'Ressources recherchées : ',
      requestDossier: 'Demander le dossier',
      open: 'Accéder',
    },
    en: {
      eyebrow: 'PROJECT PORTFOLIO',
      h1: 'Projects presented according to their real maturity level.',
      lead: 'Each project is transparently classified: active, in development, under structuring, under study or seeking partners. No initiative in preparation is presented as already deployed.',
      legendTitle: 'Maturity status legend',
      legendText: 'Green: operational or deploying activity. Navy: project under structuring or study. Gold: open to technical or financial partners. Filter below to browse by stage.',
      allPillars: 'All pillars',
      resetStatus: 'Reset status filter',
      emptyTitle: 'No published project at this exact stage',
      emptyText: 'Select another status or view the complete portfolio.',
      viewAll: 'View all projects',
      resourcesLabel: 'Resources sought: ',
      requestDossier: 'Request dossier',
      open: 'Open',
    },
    es: {
      eyebrow: 'CARTERA DE PROYECTOS',
      h1: 'Proyectos presentados según su nivel real de madurez.',
      lead: 'Cada proyecto se clasifica con transparencia: activo, en desarrollo, en estructuración, en estudio o en búsqueda de socios. Ninguna iniciativa en preparación se presenta como ya desplegada.',
      legendTitle: 'Leyenda de estados de madurez',
      legendText: 'Verde: actividad operativa o en despliegue. Azul noche: proyecto en estructuración o estudio. Dorado: abierto a socios técnicos o financieros. Filtre abajo para explorar cada nivel.',
      allPillars: 'Todos los polos',
      resetStatus: 'Restablecer estado',
      emptyTitle: 'Ningún proyecto publicado en esta etapa',
      emptyText: 'Seleccione otro estado o muestre toda la cartera.',
      viewAll: 'Ver todos los proyectos',
      resourcesLabel: 'Recursos buscados: ',
      requestDossier: 'Solicitar expediente',
      open: 'Abrir',
    },
    pt: {
      eyebrow: 'PORTFÓLIO DE PROJETOS',
      h1: 'Projetos apresentados segundo o seu nível real de maturidade.',
      lead: 'Cada projeto é classificado com transparência: ativo, em desenvolvimento, em estruturação, em estudo ou à procura de parceiros. Nenhuma iniciativa em preparação é apresentada como já operacional.',
      legendTitle: 'Legenda dos estados de maturidade',
      legendText: 'Verde: atividade operacional ou em implementação. Azul-noite: projeto em estruturação ou estudo. Dourado: aberto a parceiros técnicos ou financeiros. Filtre abaixo para explorar cada nível.',
      allPillars: 'Todos os polos',
      resetStatus: 'Repor estado',
      emptyTitle: 'Nenhum projeto publicado nesta etapa',
      emptyText: 'Selecione outro estado ou veja todo o portfólio.',
      viewAll: 'Ver todos os projetos',
      resourcesLabel: 'Recursos procurados: ',
      requestDossier: 'Solicitar dossiê',
      open: 'Abrir',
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

  return (
    <div className="hx-projects-page">
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {ui.eyebrow}
          </div>
          <h1 style={{ maxWidth: 820 }}>{ui.h1}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {ui.lead}
          </p>
        </div>
      </section>

      <section className="section hx-v4-ivory" style={{ padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#071B3A' }}>
            <Compass size={15} color="#087A5B" />
            {ui.legendTitle}
          </div>
          <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#34445A', lineHeight: 1.55, maxWidth: 860 }}>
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
                    <div className="hx-v4-card-footer">
                      <Link to={`/invest?project=${encodeURIComponent(project.slug)}`}>
                        {ui.requestDossier} <ArrowUpRight size={14} />
                      </Link>
                      {project.externalUrl && (
                        <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#087A5B' }}>
                          {ui.open} <ArrowUpRight size={14} />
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
    </div>
  );
}
