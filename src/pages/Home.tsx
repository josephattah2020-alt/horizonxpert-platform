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
import EcosystemCards from '../components/EcosystemCards';
import EcosystemAnalytics from '../components/EcosystemAnalytics';
import { PublicAnnouncements } from '../components/PublicContentStreams';
import { V4_BASELINE_PROJECTS, V4_INVESTOR_INSTRUMENTS, getStatusLabel } from '../lib/v4Portfolio';

const icons = [ShoppingCart, Factory, Sprout, Lightbulb, Building2, Truck];

export function DivisionCards() {
  const { t } = useLanguage();
  return (
    <div className="division-grid">
      {divisions.map((division, index) => {
        const Icon = icons[index];
        return (
          <Link to={'/divisions/' + division.slug} className="division-card" key={division.slug}>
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
    </div>
  );
}

export default function Home() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const featuredProjects = V4_BASELINE_PROJECTS.slice(0, 3);

  return (
    <>
      {/* 1. HERO INSTITUTIONNEL V4 — Compréhension en moins de 10 secondes */}
      <section className="hx-v4-hero">
        <img
          className="hx-v4-hero-bg"
          src={imageUrl('photo-1494412519320-aa613dfb7738', 2000)}
          alt={fr ? 'Logistique portuaire et échanges commerciaux internationaux' : 'Maritime port logistics and international trade'}
          fetchPriority="high"
        />
        <div className="container hx-v4-hero-inner">
          <div>
            <div className="hx-v4-hero-eyebrow">
              <span className="hx-gold-line" />
              HORIZONXPERT · {fr ? 'COMMERCE, SERVICES & PROJETS MULTISECTORIELS' : 'MULTISECTOR COMMERCE, SERVICES & PROJECTS'}
            </div>
            <h1>
              {fr
                ? 'Relier les marchés. Structurer les opportunités. Accélérer la croissance.'
                : 'Connecting markets. Structuring opportunities. Accelerating growth.'}
            </h1>
            <p className="hx-v4-hero-lead">
              {fr
                ? 'Entreprise togolaise de commerce et de services multisectoriels, HORIZONXPERT développe des activités commerciales, des solutions d’approvisionnement et des projets entrepreneuriaux à vocation régionale et internationale.'
                : 'A Togolese multisector commerce and services company, HORIZONXPERT develops trading operations, procurement solutions and entrepreneurial ventures with regional and international reach.'}
            </p>
            <div className="hx-v4-domain-pills">
              <span className="hx-v4-domain-pill">
                <ShoppingCart size={14} /> {fr ? 'Commerce & distribution' : 'Trade & distribution'}
              </span>
              <span className="hx-v4-domain-pill">
                <Factory size={14} /> {fr ? 'Équipements & industrie' : 'Equipment & industry'}
              </span>
              <span className="hx-v4-domain-pill">
                <Sprout size={14} /> {fr ? 'Agro-industrie' : 'Agro-industry'}
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link className="button button-champagne" to="/invest">
                <FolderLock size={16} /> {fr ? 'Accéder à l’espace investisseurs' : 'Open investor portal'}
                <ArrowUpRight size={16} />
              </Link>
              <Link
                className="button"
                to="/projects"
                style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.28)' }}
              >
                {fr ? 'Explorer nos projets' : 'Explore our projects'}
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hx-v4-hero-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} color="#C6A15B" />
                <strong>{fr ? 'Lomé, Togo' : 'Lomé, Togo'}</strong> ·{' '}
                {fr ? 'Rayonnement régional et international' : 'Regional and international reach'}
              </span>
              <span>RCCM TG-LFW-01-2025-A10-00914</span>
            </div>
          </div>

          <aside className="hx-v4-tracks-card" aria-label={fr ? 'Trois parcours prioritaires' : 'Three priority tracks'}>
            <p className="hx-v4-tracks-title">{fr ? 'TROIS PARCOURS PRIORITAIRES' : 'THREE PRIORITY TRACKS'}</p>
            <div className="hx-v4-track-list">
              <Link to="/divisions" className="hx-v4-track-link">
                <div>
                  <strong>{fr ? 'Découvrir l’entreprise et ses activités' : 'Discover the company and its activities'}</strong>
                  <span>{fr ? '6 pôles stratégiques, offres et périmètres d’intervention' : '6 strategic pillars, services and operating scope'}</span>
                </div>
                <ArrowUpRight size={18} color="#C6A15B" />
              </Link>
              <Link to="/partners" className="hx-v4-track-link">
                <div>
                  <strong>{fr ? 'Explorer les opportunités de partenariat' : 'Explore partnership opportunities'}</strong>
                  <span>{fr ? 'Fournisseurs, industriels, partenaires techniques et institutions' : 'Suppliers, industry, technical partners and institutions'}</span>
                </div>
                <ArrowUpRight size={18} color="#C6A15B" />
              </Link>
              <Link to="/invest" className="hx-v4-track-link">
                <div>
                  <strong>{fr ? 'Accéder à l’espace investisseurs' : 'Access the investor portal'}</strong>
                  <span>{fr ? '5 instruments de financement et Data Room sous contrôle' : '5 financing instruments and controlled Data Room'}</span>
                </div>
                <ArrowUpRight size={18} color="#C6A15B" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. REPÈRES INSTITUTIONNELS FACTUELS (V4 assaini — zéro chiffre inventé) */}
      <EcosystemAnalytics />

      {/* 3. NOS SIX PÔLES STRATÉGIQUES RÉCONCILIÉS */}
      <section className="section divisions" id="divisions">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'NOS SIX PÔLES STRATÉGIQUES' : 'OUR SIX STRATEGIC PILLARS'}
              </span>
              <h2>
                {fr
                  ? 'Une architecture multisectorielle cohérente et lisible.'
                  : 'A coherent, structured multisector architecture.'}
              </h2>
              <p>
                {fr
                  ? 'Chaque pôle regroupe nos métiers, nos solutions d’approvisionnement et nos projets en préparation selon une gouvernance progressive.'
                  : 'Each pillar organizes our commercial capabilities, procurement solutions and projects under phased governance.'}
              </p>
            </div>
            <Link className="underlined-link" to="/solutions">
              {fr ? 'Voir nos offres et services' : 'View services and offerings'}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <DivisionCards />
        </div>
      </section>

      {/* 4. PORTEFEUILLE DE PROJETS — RÉFÉRENTIEL 9 STATUTS */}
      <section className="section hx-v4-ivory">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'PORTEFEUILLE PROJETS' : 'PROJECT PORTFOLIO'}
              </span>
              <h2>
                {fr
                  ? 'Des projets documentés, classés selon leur maturité réelle.'
                  : 'Documented projects, classified by real maturity stage.'}
              </h2>
              <p>
                {fr
                  ? 'Notre référentiel à 9 statuts permet aux investisseurs et partenaires de distinguer clairement les plateformes en déploiement des dossiers à l’étude.'
                  : 'Our 9-stage framework enables investors and partners to clearly distinguish active rollouts from projects under study.'}
              </p>
            </div>
            <Link className="underlined-link" to="/projects">
              {fr ? 'Voir tout le portefeuille' : 'View full portfolio'}
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hx-v4-grid">
            {featuredProjects.map((project) => (
              <article className="hx-v4-card" key={project.slug}>
                <div className="hx-v4-card-meta">
                  <span className={`hx-v4-badge hx-v4-badge--${project.status}`}>
                    {getStatusLabel(project.status, fr)}
                  </span>
                  <span style={{ fontSize: 12, color: '#667386' }}>{project.geography}</span>
                </div>
                <small style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#C6A15B' }}>
                  {fr ? project.pillarFr : project.pillarEn}
                </small>
                <h3>{fr ? project.titleFr : project.titleEn}</h3>
                <p>{fr ? project.summaryFr : project.summaryEn}</p>
                <div className="hx-v4-card-footer">
                  <Link to={`/invest?project=${encodeURIComponent(project.slug)}`}>
                    {fr ? 'Demander le dossier' : 'Request dossier'} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NOS ÉCOSYSTÈMES NUMÉRIQUES */}
      <section className="hx-ecosystem-preview">
        <div className="container">
          <div className="hx-ecosystem-preview-head">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'NOS ÉCOSYSTÈMES NUMÉRIQUES' : 'OUR DIGITAL ECOSYSTEMS'}
              </span>
              <h2>
                {fr
                  ? 'Des plateformes autonomes portées par une vision commune.'
                  : 'Autonomous platforms guided by a shared vision.'}
              </h2>
              <p>
                {fr
                  ? 'EQUIPMALL et NENYO disposent de leurs périmètres propres tout en s’inscrivant dans la stratégie de développement multisectoriel de HORIZONXPERT.'
                  : 'EQUIPMALL and NENYO maintain autonomous scopes within HORIZONXPERT’s broader multisector development strategy.'}
              </p>
            </div>
            <Link className="hx-ecosystem-preview-link" to="/ecosystems">
              {fr ? 'Explorer nos écosystèmes' : 'Explore ecosystems'}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <EcosystemCards compact />
        </div>
      </section>

      {/* 6. MOBILISATION INVESTISSEURS — 5 INSTRUMENTS DISTINCTS */}
      <section className="section hx-v4-ivory">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'INVESTISSEURS & FINANCEMENT' : 'INVESTORS & FINANCING'}
              </span>
              <h2>
                {fr
                  ? 'Cinq instruments clairs pour participer à notre croissance.'
                  : 'Five clear instruments to participate in our growth.'}
              </h2>
            </div>
            <Link className="button" to="/invest">
              {fr ? 'Ouvrir l’espace investisseurs' : 'Open investor portal'}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="hx-v4-instrument-grid">
            {V4_INVESTOR_INSTRUMENTS.map((inst) => (
              <Link
                key={inst.code}
                to="/invest"
                className="hx-v4-instrument-card"
                style={{ textDecoration: 'none' }}
              >
                <strong style={{ fontSize: 15.5, color: '#071B3A' }}>{fr ? inst.titleFr : inst.titleEn}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: '#293647', lineHeight: 1.5 }}>
                  {fr ? inst.summaryFr : inst.summaryEn}
                </p>
                <span style={{ marginTop: 'auto', fontSize: 12, fontWeight: 700, color: '#087C68' }}>
                  {fr ? inst.horizonFr : inst.horizonEn} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PARTENARIATS À MOBILISER */}
      <section className="hx-partnership-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'PARTENARIATS À MOBILISER' : 'PARTNERSHIPS TO MOBILIZE'}
              </span>
              <h2>
                {fr
                  ? 'Collaborer avec des acteurs techniques, industriels et institutionnels.'
                  : 'Collaborating with technical, industrial and institutional actors.'}
              </h2>
              <p>
                {fr
                  ? 'HORIZONXPERT engage des échanges structurés avec des partenaires capables d’apporter capacité d’approvisionnement, ingénierie, distribution ou cofinancement.'
                  : 'HORIZONXPERT engages structured discussions with partners bringing procurement capacity, engineering, distribution or co-financing.'}
              </p>
            </div>
          </div>
          <div className="hx-partnership-grid">
            {[
              {
                icon: HandCoins,
                title: fr ? 'Investisseurs & financeurs' : 'Investors & funders',
                text: fr
                  ? 'Étudier les dossiers documentés, les besoins par projet et les modalités d’intervention.'
                  : 'Review documented dossiers, project needs and financing structures.',
              },
              {
                icon: Handshake,
                title: fr ? 'Partenaires techniques' : 'Technical partners',
                text: fr
                  ? 'Contribuer aux études de faisabilité, à l’ingénierie et à l’assistance spécialisée.'
                  : 'Contribute feasibility studies, engineering and specialist assistance.',
              },
              {
                icon: Factory,
                title: fr ? 'Fournisseurs & industriels' : 'Suppliers & industry',
                text: fr
                  ? 'Structurer des lignes d’approvisionnement, d’équipements, d’installation et de maintenance.'
                  : 'Structure supply lines, equipment delivery, installation and maintenance.',
              },
              {
                icon: UsersRound,
                title: fr ? 'Institutions & coopération' : 'Institutions & cooperation',
                text: fr
                  ? 'Identifier les programmes d’appui économique, vert et territorial en Afrique de l’Ouest.'
                  : 'Identify economic, green and territorial support programmes in West Africa.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <span className="hx-partnership-icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="hx-partnership-cta">
            <p>
              {fr
                ? 'Cette rubrique présente les catégories de partenariats recherchées et non une liste d’accords déjà signés.'
                : 'This section presents partnership categories sought, not a list of signed agreements.'}
            </p>
            <Link className="button" to="/partners">
              {fr ? 'Explorer l’espace partenaires' : 'Explore partner space'}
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
              {fr ? 'GOUVERNANCE & VISION' : 'GOVERNANCE & VISION'}
            </span>
            <h2>
              {fr
                ? 'Bâtir une entreprise africaine crédible, structurée et orientée résultats.'
                : 'Building a credible, structured, results-driven African enterprise.'}
            </h2>
          </div>
          <div>
            <p>
              {fr
                ? 'Immatriculée à Lomé en 2025, HORIZONXPERT s’appuie sur une approche progressive, la transparence sur le niveau de maturité de chaque initiative et la mobilisation de partenaires solides.'
                : 'Registered in Lomé in 2025, HORIZONXPERT relies on phased execution, full transparency on project maturity and disciplined partnerships.'}
            </p>
            <Link to="/about" className="underlined-link">
              {fr ? 'Découvrir le groupe HORIZONXPERT' : 'Discover the HORIZONXPERT group'}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
