import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Filter, Layers3, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import {
  V4_BASELINE_PROJECTS,
  V4_PROJECT_STATUSES,
  fetchV4Projects,
  getStatusLabel,
  type V4ProjectItem,
  type V4ProjectStatus,
} from '../lib/v4Portfolio';

export default function ProjectsPage() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [projects, setProjects] = useState<V4ProjectItem[]>(V4_BASELINE_PROJECTS);
  const [selectedStatus, setSelectedStatus] = useState<'all' | V4ProjectStatus>('all');
  const [selectedPillar, setSelectedPillar] = useState<string>('all');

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
      map.set(p.pillarSlug, fr ? p.pillarFr : p.pillarEn);
    });
    return Array.from(map.entries());
  }, [projects, fr]);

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
            HORIZONXPERT · {fr ? 'PORTEFEUILLE DE PROJETS' : 'PROJECT PORTFOLIO'}
          </div>
          <h1 style={{ maxWidth: 820 }}>
            {fr
              ? 'Des projets présentés selon leur niveau réel de maturité.'
              : 'Projects presented according to their real maturity level.'}
          </h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {fr
              ? 'Chaque projet est classé de manière transparente : actif, en développement, en structuration, à l’étude ou en recherche de partenaires. Aucune initiative en préparation n’est présentée comme déjà déployée.'
              : 'Each project is transparently classified: active, in development, under structuring, under study or seeking partners. No initiative in preparation is presented as already deployed.'}
          </p>
        </div>
      </section>

      <section className="section hx-v4-ivory" style={{ padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#071B3A' }}>
            <Compass size={15} color="#087A5B" />
            {fr ? 'Légende des statuts de maturité' : 'Maturity status legend'}
          </div>
          <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#34445A', lineHeight: 1.55, maxWidth: 860 }}>
            <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#087A5B' }} />
            {fr
              ? 'Vert : activité opérationnelle ou en déploiement. Bleu nuit : projet en structuration ou à l’étude. Doré : projet ouvert aux partenaires techniques ou financiers. Filtrer ci-dessous pour parcourir chaque niveau.'
              : 'Green: operational or deploying activity. Navy: project under structuring or study. Gold: open to technical or financial partners. Filter below to browse by stage.'}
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
                <span>{st.order}.</span> {fr ? st.labelFr : st.labelEn}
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
                {fr ? 'Tous les pôles' : 'All pillars'} ({projects.length})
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
              <button
                type="button"
                className="hx-v4-filter-btn"
                onClick={() => setSelectedStatus('all')}
              >
                {fr ? 'Réinitialiser le statut' : 'Reset status filter'}
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="hx-v4-card" style={{ textAlign: 'center', padding: 40 }}>
              <Layers3 size={28} style={{ margin: '0 auto', color: '#34445A' }} />
              <h3>{fr ? 'Aucun projet publié à ce stade précis' : 'No published project at this exact stage'}</h3>
              <p>
                {fr
                  ? 'Sélectionnez un autre statut ou affichez l’ensemble du portefeuille.'
                  : 'Select another status or view the complete portfolio.'}
              </p>
              <div>
                <button
                  type="button"
                  className="button"
                  onClick={() => {
                    setSelectedStatus('all');
                    setSelectedPillar('all');
                  }}
                >
                  {fr ? 'Voir tous les projets' : 'View all projects'}
                </button>
              </div>
            </div>
          ) : (
            <div className="hx-v4-grid">
              {filtered.map((project) => (
                <article className="hx-v4-card" key={project.slug}>
                  <div className="hx-v4-card-meta">
                    <span className={`hx-v4-badge hx-v4-badge--${project.status}`}>
                      {getStatusLabel(project.status, fr)}
                    </span>
                    <span style={{ fontSize: 12, color: '#34445A', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={12} /> {project.geography}
                    </span>
                  </div>
                  <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C8943E' }}>
                    {fr ? project.pillarFr : project.pillarEn}
                  </small>
                  <h3>{fr ? project.titleFr : project.titleEn}</h3>
                  <p>{fr ? project.summaryFr : project.summaryEn}</p>
                  <div style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 10, padding: '10px 12px', fontSize: 12.5, color: '#34445A' }}>
                    <strong style={{ color: '#071B3A' }}>{fr ? 'Ressources recherchées : ' : 'Resources sought: '}</strong>
                    {fr ? project.needFr : project.needEn}
                  </div>
                  <div className="hx-v4-card-footer">
                    <Link to={`/invest?project=${encodeURIComponent(project.slug)}`}>
                      {fr ? 'Demander le dossier' : 'Request dossier'} <ArrowUpRight size={14} />
                    </Link>
                    {project.externalUrl && (
                      <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#087A5B' }}>
                        {fr ? 'Accéder' : 'Open'} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
