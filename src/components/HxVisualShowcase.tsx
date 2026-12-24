import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Compass,
  ExternalLink,
  FolderKanban,
  Globe2,
  HandCoins,
  Handshake,
  Layers3,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import HxHorizontalRail from './HxHorizontalRail';
import type { V4FinancingInstrument, V4ProjectItem } from '../lib/v4Portfolio';

/* ============================================================================
 * 1. VITRINE PHOTO D'ARCHITECTURE DE L'ÉCOSYSTÈME HORIZONXPERT
 *    - Rail horizontal glissable sur mobile, grille équilibrée sur desktop
 *    - Photo propre 16:9 AU-DESSUS du texte (zéro texte sur les visages)
 *    - Visuels WebP ouest-africains dédiés
 * ==========================================================================*/
export function EcosystemArchitectureDiagram() {
  const { locale } = useLanguage();
  const t = pick4(locale, {
    fr: {
      eyebrow: 'ARCHITECTURE INSTITUTIONNELLE & PLATEFORMES',
      title: 'Une entreprise multisectorielle structurée autour de plateformes vivantes et de hubs opérationnels.',
      subtitle: 'Chaque entité combine ancrage terrain en Afrique de l’Ouest, gouvernance rigoureuse et outils numériques dédiés.',
      entities: [
        {
          tag: 'SIÈGE & GOUVERNANCE · LOMÉ, TOGO',
          name: 'HORIZONXPERT',
          desc: 'Entreprise de commerce et services multisectoriels : coordination stratégique, conformité RCCM/NIF, sourcing international et structuration.',
          img: '/visuals/hx-corporate-lome.webp',
          to: '/about',
          external: false,
          accent: '#071B3A',
        },
        {
          tag: 'EN LIGNE · MARKETPLACE B2B/B2C',
          name: 'EQUIPMALL',
          desc: 'Le mall hybride de l’équipement en Afrique : catalogue numérique, showroom pilote de Lomé, sourcing à coût rendu et SAV.',
          img: '/visuals/pole-02-equipements-industrie.webp',
          to: ECOSYSTEM_URLS.equipmall,
          external: true,
          accent: '#087A5B',
        },
        {
          tag: 'EN LIGNE · ÉCOSYSTÈME TERRITORIAL',
          name: 'NENYO',
          desc: 'Plateforme numérique dédiée aux territoires : services de proximité, marchés locaux, informations utiles et opportunités.',
          img: '/visuals/nenyo-territorial-lome.webp',
          to: ECOSYSTEM_URLS.nenyo,
          external: true,
          accent: '#071B3A',
        },
      ],
      hubs: [
        {
          to: '/projects',
          title: 'Project Hub (Portefeuille)',
          desc: 'Tous les projets classés selon leur maturité réelle (étude, pilote, exécution)',
          img: '/visuals/pole-05-projets-territoriaux.webp',
          icon: FolderKanban,
        },
        {
          to: '/crowdfunding',
          title: 'Funding Hub (Levée active)',
          desc: 'Uniquement les campagnes ouvertes au financement, paliers & partage',
          img: '/visuals/pole-02-equipements-industrie.webp',
          icon: HandCoins,
        },
        {
          to: '/invest',
          title: 'Espace Investisseurs & NDA',
          desc: '5 instruments de structuration & Data Room sur demande qualifiée',
          img: '/visuals/pole-04-conseil-numerique.webp',
          icon: Building2,
        },
        {
          to: '/partners',
          title: 'Réseau Partenaires',
          desc: 'Co-déploiement CEDEAO, fournisseurs, ONG & institutions',
          img: '/visuals/pole-06-representation-distribution.webp',
          icon: Handshake,
        },
      ],
    },
    en: {
      eyebrow: 'INSTITUTIONAL ARCHITECTURE & PLATFORMS',
      title: 'A multisector group structured around live platforms and operational hubs.',
      subtitle: 'Each entity combines West African field execution, disciplined governance and dedicated digital infrastructure.',
      entities: [
        {
          tag: 'HEADQUARTERS · LOMÉ, TOGO',
          name: 'HORIZONXPERT',
          desc: 'Multisector commerce & services company: strategic coordination, compliance, international sourcing and project structuring.',
          img: '/visuals/hx-corporate-lome.webp',
          to: '/about',
          external: false,
          accent: '#071B3A',
        },
        {
          tag: 'LIVE · B2B/B2C MARKETPLACE',
          name: 'EQUIPMALL',
          desc: 'Hybrid equipment mall for Africa: digital catalog, Lomé pilot showroom, landed-cost sourcing and after-sales support.',
          img: '/visuals/pole-02-equipements-industrie.webp',
          to: ECOSYSTEM_URLS.equipmall,
          external: true,
          accent: '#087A5B',
        },
        {
          tag: 'LIVE · TERRITORIAL ECOSYSTEM',
          name: 'NENYO',
          desc: 'Digital platform organizing local services, community information, markets and territorial opportunities.',
          img: '/visuals/nenyo-territorial-lome.webp',
          to: ECOSYSTEM_URLS.nenyo,
          external: true,
          accent: '#071B3A',
        },
      ],
      hubs: [
        {
          to: '/projects',
          title: 'Project Hub (Portfolio)',
          desc: 'All projects organized by real maturity stage (study, pilot, execution)',
          img: '/visuals/pole-05-projets-territoriaux.webp',
          icon: FolderKanban,
        },
        {
          to: '/crowdfunding',
          title: 'Funding Hub (Active Raise)',
          desc: 'Only campaigns currently open for financing, tiers & sharing kit',
          img: '/visuals/pole-02-equipements-industrie.webp',
          icon: HandCoins,
        },
        {
          to: '/invest',
          title: 'Investor & Data Room',
          desc: '5 structuring instruments & NDA-controlled access',
          img: '/visuals/pole-04-conseil-numerique.webp',
          icon: Building2,
        },
        {
          to: '/partners',
          title: 'Partner Network',
          desc: 'ECOWAS co-deployment, suppliers, NGOs & institutions',
          img: '/visuals/pole-06-representation-distribution.webp',
          icon: Handshake,
        },
      ],
    },
    es: {
      eyebrow: 'ARQUITECTURA INSTITUCIONAL Y PLATAFORMAS',
      title: 'Un grupo multisectorial estructurado en torno a plataformas activas y hubs operativos.',
      subtitle: 'Cada entidad combina ejecución en África Occidental, gobernanza y herramientas digitales.',
      entities: [
        {
          tag: 'SEDE · LOMÉ, TOGO',
          name: 'HORIZONXPERT',
          desc: 'Empresa de comercio y servicios multisectoriales: coordinación estratégica, sourcing internacional y estructuración.',
          img: '/visuals/hx-corporate-lome.webp',
          to: '/about',
          external: false,
          accent: '#071B3A',
        },
        {
          tag: 'ACTIVO · MARKETPLACE B2B',
          name: 'EQUIPMALL',
          desc: 'Mall híbrido de equipos en África: catálogo digital, showroom piloto en Lomé y sourcing.',
          img: '/visuals/pole-02-equipements-industrie.webp',
          to: ECOSYSTEM_URLS.equipmall,
          external: true,
          accent: '#087A5B',
        },
        {
          tag: 'ACTIVO · ECOSISTEMA TERRITORIAL',
          name: 'NENYO',
          desc: 'Plataforma digital para servicios locales, mercados y oportunidades territoriales.',
          img: '/visuals/nenyo-territorial-lome.webp',
          to: ECOSYSTEM_URLS.nenyo,
          external: true,
          accent: '#071B3A',
        },
      ],
      hubs: [
        { to: '/projects', title: 'Project Hub (Cartera)', desc: 'Todos los proyectos por nivel de madurez real', img: '/visuals/pole-05-projets-territoriaux.webp', icon: FolderKanban },
        { to: '/crowdfunding', title: 'Funding Hub (Campañas)', desc: 'Solo campañas abiertas a financiación activa', img: '/visuals/pole-02-equipements-industrie.webp', icon: HandCoins },
        { to: '/invest', title: 'Inversores & Data Room', desc: '5 instrumentos y acceso bajo NDA', img: '/visuals/pole-04-conseil-numerique.webp', icon: Building2 },
        { to: '/partners', title: 'Red de Socios', desc: 'Despliegue CEDEAO, proveedores y ONG', img: '/visuals/pole-06-representation-distribution.webp', icon: Handshake },
      ],
    },
    pt: {
      eyebrow: 'ARQUITETURA INSTITUCIONAL E PLATAFORMAS',
      title: 'Um grupo multissetorial estruturado em torno de plataformas ativas e hubs operacionais.',
      subtitle: 'Cada entidade combina execução na África Ocidental, governação rigorosa e infraestrutura digital.',
      entities: [
        {
          tag: 'SEDE · LOMÉ, TOGO',
          name: 'HORIZONXPERT',
          desc: 'Empresa de comércio e serviços multissetoriais: coordenação estratégica, sourcing internacional e estruturação.',
          img: '/visuals/hx-corporate-lome.webp',
          to: '/about',
          external: false,
          accent: '#071B3A',
        },
        {
          tag: 'ATIVO · MARKETPLACE B2B',
          name: 'EQUIPMALL',
          desc: 'Mall híbrido de equipamentos em África: catálogo digital, showroom piloto em Lomé e sourcing.',
          img: '/visuals/pole-02-equipements-industrie.webp',
          to: ECOSYSTEM_URLS.equipmall,
          external: true,
          accent: '#087A5B',
        },
        {
          tag: 'ATIVO · ECOSSISTEMA TERRITORIAL',
          name: 'NENYO',
          desc: 'Plataforma digital para serviços locais, mercados e oportunidades territoriais.',
          img: '/visuals/nenyo-territorial-lome.webp',
          to: ECOSYSTEM_URLS.nenyo,
          external: true,
          accent: '#071B3A',
        },
      ],
      hubs: [
        { to: '/projects', title: 'Project Hub (Portfólio)', desc: 'Todos os projetos por nível real de maturidade', img: '/visuals/pole-05-projets-territoriaux.webp', icon: FolderKanban },
        { to: '/crowdfunding', title: 'Funding Hub (Captação)', desc: 'Apenas campanhas abertas a financiamento ativo', img: '/visuals/pole-02-equipements-industrie.webp', icon: HandCoins },
        { to: '/invest', title: 'Investidores & Data Room', desc: '5 instrumentos e acesso sob NDA', img: '/visuals/pole-04-conseil-numerique.webp', icon: Building2 },
        { to: '/partners', title: 'Rede de Parceiros', desc: 'Co-implantação CEDEAO, fornecedores e ONG', img: '/visuals/pole-06-representation-distribution.webp', icon: Handshake },
      ],
    },
  });

  return (
    <section className="section" style={{ background: '#F7F5EF', padding: '52px 0' }}>
      <div className="container">
        <div style={{ marginBottom: 24, maxWidth: 820 }}>
          <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span className="hx-gold-line" />
            {t.eyebrow}
          </span>
          <h2 style={{ margin: '8px 0 8px', color: '#071B3A', fontSize: 'clamp(1.35rem, 2.5vw, 2rem)' }}>
            {t.title}
          </h2>
          <p style={{ margin: 0, color: '#34445A', fontSize: 15, lineHeight: 1.6 }}>{t.subtitle}</p>
        </div>

        {/* Niveau 1 : Rail horizontal glissable — Photo 16:9 propre AU-DESSUS du texte */}
        <div style={{ marginBottom: 22 }}>
          <HxHorizontalRail itemCount={t.entities.length} cardMinWidth={290}>
            {t.entities.map((ent) => {
              const inner = (
                <article
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid #E4E8ED',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    boxShadow: '0 8px 24px rgba(7,27,58,0.06)',
                  }}
                >
                  <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#071B3A' }}>
                    <img
                      src={ent.img}
                      alt={ent.name}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        fontSize: 10.5,
                        fontWeight: 800,
                        letterSpacing: '0.07em',
                        color: ent.accent === '#087A5B' ? '#D1FAE5' : '#E3BC73',
                        background: ent.accent === '#087A5B' ? 'rgba(8,122,91,0.92)' : 'rgba(7,27,58,0.9)',
                        padding: '4px 10px',
                        borderRadius: 999,
                      }}
                    >
                      {ent.tag}
                    </span>
                  </div>
                  <div style={{ padding: '16px 18px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <h3 style={{ margin: 0, fontSize: 19, color: '#071B3A', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span>{ent.name}</span>
                      {ent.external ? <ExternalLink size={15} color="#087A5B" /> : <ArrowUpRight size={16} color="#087A5B" />}
                    </h3>
                    <p style={{ margin: 0, fontSize: 13.8, color: '#34445A', lineHeight: 1.55 }}>{ent.desc}</p>
                  </div>
                </article>
              );

              return ent.external ? (
                <a key={ent.name} href={ent.to} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                  {inner}
                </a>
              ) : (
                <Link key={ent.name} to={ent.to} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                  {inner}
                </Link>
              );
            })}
          </HxHorizontalRail>
        </div>

        {/* Niveau 2 : 4 Hubs Opérationnels en rail horizontal glissable */}
        <HxHorizontalRail itemCount={t.hubs.length} cardMinWidth={240}>
          {t.hubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <Link
                key={hub.to}
                to={hub.to}
                style={{
                  background: '#FFFFFF',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid #E4E8ED',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  boxShadow: '0 6px 18px rgba(7,27,58,0.05)',
                }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#071B3A' }}>
                  <img
                    src={hub.img}
                    alt={hub.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 12,
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      background: '#071B3A',
                      color: '#E3BC73',
                      display: 'grid',
                      placeItems: 'center',
                      border: '1px solid rgba(227,188,115,0.45)',
                    }}
                  >
                    <Icon size={16} />
                  </span>
                </div>
                <div style={{ padding: '14px 15px', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong style={{ fontSize: 14.5, color: '#071B3A' }}>{hub.title}</strong>
                    <ArrowUpRight size={15} color="#087A5B" />
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: '#536578', lineHeight: 1.45 }}>{hub.desc}</p>
                </div>
              </Link>
            );
          })}
        </HxHorizontalRail>
      </div>
    </section>
  );
}

/* ============================================================================
 * 2. PARCOURS PROJET EN 6 ÉTAPES
 * ==========================================================================*/
export function ProjectLifecycleDiagram() {
  const { locale } = useLanguage();
  const t = pick4(locale, {
    fr: {
      eyebrow: 'MÉTHODOLOGIE DE MATURATION & GOUVERNANCE',
      title: 'Un parcours transparent en 6 étapes, du dossier initial au suivi d’exécution.',
      steps: [
        ['01', 'Cadrage', 'Fiche projet, statut réel et besoins documentés'],
        ['02', 'Studio IA', 'Business Plan, Pitch Deck et vidéo de présentation'],
        ['03', 'Qualification', 'Vérifications, conformité et signature de NDA'],
        ['04', 'Mobilisation', 'Funding Hub transparent et échanges investisseurs'],
        ['05', 'Exécution', 'Sourcing, livraison équipements et jalons terrain'],
        ['06', 'Redevabilité', 'Suivi des décaissements, justificatifs et rapports'],
      ],
    },
    en: {
      eyebrow: 'MATURATION & GOVERNANCE METHODOLOGY',
      title: 'A transparent 6-stage lifecycle from initial brief to field accountability.',
      steps: [
        ['01', 'Scoping', 'Project brief, real maturity status and documented needs'],
        ['02', 'AI Studio', 'Business Plan, Investor Pitch Deck and video pitch'],
        ['03', 'Qualification', 'Due diligence, compliance checks and NDA'],
        ['04', 'Mobilization', 'Transparent Funding Hub and investor outreach'],
        ['05', 'Execution', 'Sourcing, equipment delivery and verified milestones'],
        ['06', 'Accountability', 'Disbursement tracking, invoices and backer reports'],
      ],
    },
    es: {
      eyebrow: 'METODOLOGÍA DE MADURACIÓN Y GOBERNANZA',
      title: 'Un recorrido transparente en 6 etapas, del expediente inicial al seguimiento.',
      steps: [
        ['01', 'Encuadre', 'Ficha, estado real y necesidades documentadas'],
        ['02', 'Estudio IA', 'Plan de Negocio, Pitch Deck y video de presentación'],
        ['03', 'Calificación', 'Verificación, cumplimiento y acuerdo NDA'],
        ['04', 'Movilización', 'Funding Hub transparente e inversores'],
        ['05', 'Ejecución', 'Sourcing, entrega de equipos e hitos'],
        ['06', 'Rendición', 'Seguimiento de desembolsos, facturas e informes'],
      ],
    },
    pt: {
      eyebrow: 'METODOLOGIA DE MATURAÇÃO E GOVERNAÇÃO',
      title: 'Um percurso transparente em 6 etapas, do dossiê inicial à prestação de contas.',
      steps: [
        ['01', 'Enquadramento', 'Ficha, estado real e necessidades documentadas'],
        ['02', 'Estúdio IA', 'Plano de Negócios, Pitch Deck e vídeo pitch'],
        ['03', 'Qualificação', 'Verificações, conformidade e acordo NDA'],
        ['04', 'Mobilização', 'Funding Hub transparente e investidores'],
        ['05', 'Execução', 'Sourcing, entrega de equipamentos e marcos'],
        ['06', 'Prestação', 'Monitorização de desembolsos, faturas e relatórios'],
      ],
    },
  });

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E4E8ED',
        borderRadius: 18,
        padding: '22px 20px',
        marginBottom: 20,
        boxShadow: '0 8px 24px rgba(7,27,58,0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <Compass size={16} color="#087A5B" />
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', color: '#087A5B' }}>
          {t.eyebrow}
        </span>
      </div>
      <h3 style={{ margin: '0 0 16px', fontSize: 18, color: '#071B3A' }}>{t.title}</h3>

      <HxHorizontalRail itemCount={t.steps.length} cardMinWidth={200}>
        {t.steps.map(([num, title, desc], idx) => {
          const accent = idx === 0 || idx === 5 ? '#087A5B' : idx === 3 ? '#C8943E' : '#071B3A';
          return (
            <div
              key={num}
              style={{
                background: '#F7F5EF',
                borderRadius: 14,
                padding: '14px 13px',
                borderTop: `3px solid ${accent}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                height: '100%',
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 800, color: accent, letterSpacing: '0.06em' }}>
                ÉTAPE {num}
              </span>
              <strong style={{ fontSize: 14.5, color: '#071B3A' }}>{title}</strong>
              <span style={{ fontSize: 12, color: '#536578', lineHeight: 1.45 }}>{desc}</span>
            </div>
          );
        })}
      </HxHorizontalRail>
    </div>
  );
}

/* ============================================================================
 * 3. GRAPHIQUE DYNAMIQUE DE MATURITÉ DU PORTEFEUILLE
 * ==========================================================================*/
export function PortfolioMaturityChart({ projects }: { projects: V4ProjectItem[] }) {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const operationalCount = projects.filter((p) =>
    ['operational', 'deploying', 'pilot'].includes(p.status)
  ).length;
  const structuringCount = projects.filter((p) =>
    ['structuring', 'study', 'concept'].includes(p.status)
  ).length;
  const openPartnerCount = projects.filter((p) =>
    ['seeking_partners', 'seeking_funding', 'open_investment'].includes(p.status)
  ).length;

  const total = Math.max(projects.length, 1);
  const rows = [
    {
      label: fr ? 'Opérationnel, pilote ou en déploiement' : 'Operational, pilot or deploying',
      count: operationalCount,
      pct: Math.round((operationalCount / total) * 100),
      color: '#087A5B',
    },
    {
      label: fr ? 'En structuration ou à l’étude' : 'Under structuring or study',
      count: structuringCount,
      pct: Math.round((structuringCount / total) * 100),
      color: '#071B3A',
    },
    {
      label: fr ? 'Ouvert aux partenaires / financements' : 'Open to partners / financing',
      count: openPartnerCount,
      pct: Math.round((openPartnerCount / total) * 100),
      color: '#C8943E',
    },
  ];

  const C = 276.46;
  const seg1 = (operationalCount / total) * C;
  const seg2 = (structuringCount / total) * C;
  const seg3 = (openPartnerCount / total) * C;

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E4E8ED',
        borderRadius: 18,
        padding: '20px',
        marginBottom: 22,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
        gap: 20,
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <svg width="104" height="104" viewBox="0 0 112 112" aria-label="Portfolio maturity breakdown" style={{ flexShrink: 0 }}>
          <circle cx="56" cy="56" r="44" fill="none" stroke="#E4E8ED" strokeWidth="14" />
          <circle cx="56" cy="56" r="44" fill="none" stroke="#087A5B" strokeWidth="14" strokeDasharray={`${seg1} ${C}`} transform="rotate(-90 56 56)" />
          <circle cx="56" cy="56" r="44" fill="none" stroke="#071B3A" strokeWidth="14" strokeDasharray={`${seg2} ${C}`} strokeDashoffset={-seg1} transform="rotate(-90 56 56)" />
          <circle cx="56" cy="56" r="44" fill="none" stroke="#C8943E" strokeWidth="14" strokeDasharray={`${seg3} ${C}`} strokeDashoffset={-(seg1 + seg2)} transform="rotate(-90 56 56)" />
          <text x="56" y="53" textAnchor="middle" fill="#071B3A" fontSize="22" fontWeight="800">
            {projects.length}
          </text>
          <text x="56" y="70" textAnchor="middle" fill="#536578" fontSize="10" fontWeight="700">
            {fr ? 'PROJETS' : 'PROJECTS'}
          </text>
        </svg>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: '#087A5B' }}>
            <Layers3 size={14} /> {fr ? 'DONNÉES RÉELLES DU PORTEFEUILLE' : 'LIVE PORTFOLIO BREAKDOWN'}
          </div>
          <h3 style={{ margin: '4px 0 6px', fontSize: 17, color: '#071B3A' }}>
            {fr ? 'Répartition par niveau de maturité' : 'Distribution by maturity stage'}
          </h3>
          <p style={{ margin: 0, fontSize: 12.5, color: '#536578', lineHeight: 1.45 }}>
            {fr
              ? 'Calcul automatique sur les fiches publiées dans le portefeuille HORIZONXPERT.'
              : 'Calculated automatically from published HORIZONXPERT portfolio dossiers.'}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        {rows.map((row) => (
          <div key={row.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
              <span style={{ color: '#071B3A', fontWeight: 600 }}>{row.label}</span>
              <strong style={{ color: row.color }}>
                {row.count} ({row.pct}%)
              </strong>
            </div>
            <div style={{ height: 8, background: '#EDF1F5', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${row.pct}%`, height: '100%', background: row.color, borderRadius: 999 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. BANNIÈRE PHOTO ANCRAGE LOMÉ & CORRIDORS CEDEAO (ZERO DEBORDEMENT MOBILE)
 * ==========================================================================*/
export function EcowasCorridorMap() {
  const { locale } = useLanguage();
  const t = pick4(locale, {
    fr: {
      eyebrow: 'ANCRAGE TERRITORIAL & CORRIDORS COMMERCIAUX',
      title: 'Depuis Lomé, une passerelle opérationnelle entre la CEDEAO et les marchés internationaux.',
      lead: 'Implantée à Avédji / Adidogomé Wessomé, Carrefour 4e Zone (Lomé, Togo), HORIZONXPERT s’appuie sur la position portuaire stratégique du Togo pour coordonner le sourcing international (Asie, Turquie, Émirats, Europe) et le déploiement en Afrique de l’Ouest.',
      cta: 'Discuter d’un partenariat régional',
      hubTitle: 'Hub Principal',
      hubPlace: 'Lomé, Togo (Port Autonome & Corridor CEDEAO)',
      regionalTitle: 'Corridors Afrique de l’Ouest',
      intlTitle: 'Axes de Sourcing International',
      intlList: ['Asie (Machines, Solaire & Outillage)', 'Turquie & Moyen-Orient (Équipements & Matériaux)', 'Europe (Industrie & Ingénierie)'],
    },
    en: {
      eyebrow: 'REGIONAL FOOTPRINT & TRADE CORRIDORS',
      title: 'From Lomé, an operational gateway connecting ECOWAS and global supply chains.',
      lead: 'Headquartered at Avédji / Adidogomé Wessomé, Carrefour 4e Zone (Lomé, Togo), HORIZONXPERT leverages Togo’s strategic port position to coordinate international sourcing and West African deployment.',
      cta: 'Discuss a regional partnership',
      hubTitle: 'Primary Hub',
      hubPlace: 'Lomé, Togo (Deep-Water Port & ECOWAS Corridor)',
      regionalTitle: 'West African Corridors',
      intlTitle: 'International Sourcing Axes',
      intlList: ['Asia (Machinery, Solar & Tools)', 'Turkey & Middle East (Equipment & Materials)', 'Europe (Industry & Engineering)'],
    },
    es: {
      eyebrow: 'ANCLAJE TERRITORIAL Y CORREDORES COMERCIALES',
      title: 'Desde Lomé, una pasarela operativa entre la CEDEAO y los mercados internacionales.',
      lead: 'Con sede en Avédji / Adidogomé Wessomé, Carrefour 4e Zone (Lomé, Togo), HORIZONXPERT coordina el sourcing internacional y el despliegue en África Occidental.',
      cta: 'Conversar sobre una alianza regional',
      hubTitle: 'Hub Principal',
      hubPlace: 'Lomé, Togo (Puerto y Corredor CEDEAO)',
      regionalTitle: 'Corredores África Occidental',
      intlTitle: 'Ejes de Sourcing Internacional',
      intlList: ['Asia (Maquinaria, Solar y BTP)', 'Turquía y Oriente Medio (Equipos)', 'Europa (Industria e Ingeniería)'],
    },
    pt: {
      eyebrow: 'PRESENÇA TERRITORIAL E CORREDORES COMERCIAIS',
      title: 'A partir de Lomé, uma ponte operacional entre a CEDEAO e os mercados internacionais.',
      lead: 'Sediada em Avédji / Adidogomé Wessomé, Carrefour 4e Zone (Lomé, Togo), a HORIZONXPERT coordena o sourcing internacional e a atuação na África Ocidental.',
      cta: 'Discutir uma parceria regional',
      hubTitle: 'Hub Principal',
      hubPlace: 'Lomé, Togo (Porto e Corredor CEDEAO)',
      regionalTitle: 'Corredores África Ocidental',
      intlTitle: 'Eixos de Sourcing Internacional',
      intlList: ['Ásia (Máquinas, Solar e BTP)', 'Turquia e Médio Oriente (Equipamentos)', 'Europa (Indústria e Engenharia)'],
    },
  });

  const countries = ['Togo (Siège)', 'Bénin', 'Ghana', 'Côte d’Ivoire', 'Burkina Faso', 'Mali', 'Niger', 'Sénégal'];

  return (
    <section className="section" style={{ padding: '40px 0' }}>
      <div className="container">
        <div
          style={{
            position: 'relative',
            borderRadius: 20,
            overflow: 'hidden',
            color: '#FFFFFF',
            border: '1px solid rgba(200,148,62,0.35)',
            boxShadow: '0 18px 44px rgba(7,27,58,0.16)',
            maxWidth: '100%',
            boxSizing: 'border-box',
          }}
        >
          <img
            src="/visuals/pole-01-commerce-sourcing.webp"
            alt="Corridor portuaire et commerce international Lomé, Togo"
            loading="lazy"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(115deg, rgba(7,27,58,0.95) 0%, rgba(7,27,58,0.88) 58%, rgba(8,80,62,0.84) 100%)',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              padding: '26px 20px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 22,
              alignItems: 'center',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, color: '#E3BC73', fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', flexWrap: 'wrap' }}>
                <Globe2 size={15} /> {t.eyebrow}
              </div>
              <h2
                style={{
                  margin: '10px 0 12px',
                  color: '#FFFFFF',
                  fontSize: 'clamp(1.25rem, 4.5vw, 1.85rem)',
                  lineHeight: 1.25,
                  overflowWrap: 'break-word',
                }}
              >
                {t.title}
              </h2>
              <p style={{ margin: '0 0 18px', color: '#E2E8F0', fontSize: 14.2, lineHeight: 1.6, overflowWrap: 'break-word' }}>
                {t.lead}
              </p>
              <Link
                to="/partners"
                className="button button-champagne"
                style={{ maxWidth: '100%', whiteSpace: 'normal', textAlign: 'left', boxSizing: 'border-box' }}
              >
                <span>{t.cta}</span> <ArrowUpRight size={15} style={{ flexShrink: 0 }} />
              </Link>
            </div>

            <div style={{ display: 'grid', gap: 12, minWidth: 0 }}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(227,188,115,0.45)',
                  borderRadius: 14,
                  padding: '14px 15px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#E3BC73', fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase' }}>
                  <MapPin size={14} /> {t.hubTitle}
                </div>
                <strong style={{ display: 'block', marginTop: 4, fontSize: 14.5, color: '#FFFFFF' }}>{t.hubPlace}</strong>
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: 14,
                  padding: '14px 15px',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 800, color: '#6EE7B7', textTransform: 'uppercase', marginBottom: 8 }}>
                  {t.regionalTitle}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {countries.map((c, i) => (
                    <span
                      key={c}
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: i === 0 ? '#C8943E' : 'rgba(255,255,255,0.12)',
                        color: i === 0 ? '#071B3A' : '#FFFFFF',
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: 14,
                  padding: '14px 15px',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 800, color: '#E3BC73', textTransform: 'uppercase', marginBottom: 6 }}>
                  {t.intlTitle}
                </div>
                <div style={{ display: 'grid', gap: 4, fontSize: 12.5, color: '#E2E8F0' }}>
                  {t.intlList.map((item) => (
                    <span key={item}>• {item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 5. MATRICE VISUELLE DES 5 INSTRUMENTS INVESTISSEURS
 * ==========================================================================*/
export function InvestorInstrumentsMatrix({
  selectedInstrument,
  onSelect,
}: {
  selectedInstrument: V4FinancingInstrument;
  onSelect: (code: V4FinancingInstrument) => void;
}) {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const rows: Array<{
    code: V4FinancingInstrument;
    name: string;
    horizon: string;
    vehicle: string;
    governance: string;
    focus: string;
  }> = [
    {
      code: 'equity',
      name: fr ? 'Prise de participation' : 'Equity Investment',
      horizon: fr ? 'Moyen / Long terme' : 'Medium / Long term',
      vehicle: fr ? 'Holding ou SPV dédié' : 'Holding or dedicated SPV',
      governance: fr ? 'Pacte d’associés + NDA' : 'Shareholders agreement + NDA',
      focus: fr ? 'Croissance globale & plateformes' : 'Group growth & platforms',
    },
    {
      code: 'project_finance',
      name: fr ? 'Financement de projet' : 'Project Finance',
      horizon: fr ? '12 – 48 mois' : '12 – 48 months',
      vehicle: fr ? 'Compte projet dédié' : 'Dedicated project facility',
      governance: fr ? 'Décaissement par jalons' : 'Milestone-based disbursement',
      focus: fr ? 'Négoce, agro-industrie, digital' : 'Trade, agro-industry, digital',
    },
    {
      code: 'equipment_finance',
      name: fr ? 'Financement équipements' : 'Equipment Financing',
      horizon: fr ? '6 – 36 mois' : '6 – 36 months',
      vehicle: fr ? 'Leasing / crédit fournisseur' : 'Leasing / vendor credit',
      governance: fr ? 'Actif adossé + suivi' : 'Asset-backed + tracking',
      focus: fr ? 'Machines BTP, solaire, logistique' : 'Construction, solar, logistics',
    },
    {
      code: 'industrial_partnership',
      name: fr ? 'Partenariat industriel' : 'Industrial Partnership',
      horizon: fr ? 'Pluriannuel' : 'Multi-year',
      vehicle: fr ? 'Accord cadre / Co-entreprise' : 'Framework / Joint Venture',
      governance: fr ? 'Comité technique conjoint' : 'Joint technical committee',
      focus: fr ? 'Lignes fournisseurs & CEDEAO' : 'Supply lines & ECOWAS rollout',
    },
    {
      code: 'grant_program',
      name: fr ? 'Subventions & Programmes' : 'Grants & Programs',
      horizon: fr ? 'Cycle programme' : 'Program cycle',
      vehicle: fr ? 'Convention bailleur / ONG' : 'Donor / NGO agreement',
      governance: fr ? 'Reporting d’impact audité' : 'Audited impact reporting',
      focus: fr ? 'Transition verte, digital, emploi' : 'Green transition, digital, jobs',
    },
  ];

  return (
    <div
      style={{
        background: '#FFFFFF',
        border: '1px solid #E4E8ED',
        borderRadius: 18,
        overflow: 'hidden',
        marginTop: 16,
        marginBottom: 18,
        boxShadow: '0 10px 28px rgba(7,27,58,0.06)',
      }}
    >
      <div style={{ position: 'relative', height: 110, overflow: 'hidden', display: 'flex', alignItems: 'flex-end', padding: '14px 20px' }}>
        <img
          src="/visuals/pole-04-conseil-numerique.webp"
          alt="Analyse financière et gouvernance investisseurs"
          loading="lazy"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(7,27,58,0.92) 0%, rgba(8,122,91,0.72) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 10, color: '#FFFFFF' }}>
          <Sparkles size={17} color="#E3BC73" />
          <div>
            <div style={{ fontSize: 10.5, fontWeight: 800, color: '#E3BC73', letterSpacing: '0.08em' }}>
              {fr ? 'GOUVERNANCE & STRUCTURATION' : 'GOVERNANCE & STRUCTURING'}
            </div>
            <strong style={{ fontSize: 16 }}>
              {fr ? 'Matrice comparative des 5 instruments investisseurs' : 'Comparative matrix of the 5 investor instruments'}
            </strong>
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', padding: '14px 16px' }}>
        <table style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#F7F5EF', color: '#071B3A', textAlign: 'left' }}>
              <th style={{ padding: '10px 12px', borderBottom: '1px solid #E4E8ED' }}>{fr ? 'Instrument' : 'Instrument'}</th>
              <th style={{ padding: '10px 12px', borderBottom: '1px solid #E4E8ED' }}>{fr ? 'Horizon' : 'Horizon'}</th>
              <th style={{ padding: '10px 12px', borderBottom: '1px solid #E4E8ED' }}>{fr ? 'Véhicule' : 'Vehicle'}</th>
              <th style={{ padding: '10px 12px', borderBottom: '1px solid #E4E8ED' }}>{fr ? 'Gouvernance' : 'Governance'}</th>
              <th style={{ padding: '10px 12px', borderBottom: '1px solid #E4E8ED' }}>{fr ? 'Cible' : 'Target'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const active = r.code === selectedInstrument;
              return (
                <tr
                  key={r.code}
                  onClick={() => onSelect(r.code)}
                  style={{
                    cursor: 'pointer',
                    background: active ? 'rgba(8,122,91,0.08)' : 'transparent',
                    borderBottom: '1px solid #EDF1F5',
                  }}
                >
                  <td style={{ padding: '10px 12px', fontWeight: 700, color: active ? '#087A5B' : '#071B3A' }}>
                    {active ? '● ' : ''}
                    {r.name}
                  </td>
                  <td style={{ padding: '10px 12px', color: '#34445A' }}>{r.horizon}</td>
                  <td style={{ padding: '10px 12px', color: '#34445A' }}>{r.vehicle}</td>
                  <td style={{ padding: '10px 12px', color: '#34445A' }}>{r.governance}</td>
                  <td style={{ padding: '10px 12px', color: '#34445A' }}>{r.focus}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
