import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Globe2, Layers3, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';
import type { V4FinancingInstrument, V4ProjectItem } from '../lib/v4Portfolio';

/* ============================================================================
 * 1. SCHÉMA D'ARCHITECTURE DE L'ÉCOSYSTÈME HORIZONXPERT (SVG INTERACTIF)
 * ==========================================================================*/
export function EcosystemArchitectureDiagram() {
  const { locale } = useLanguage();
  const t = pick4(locale, {
    fr: {
      eyebrow: 'ARCHITECTURE INSTITUTIONNELLE & TECHNOLOGIQUE',
      title: 'Un écosystème intégré : holding multisectorielle, plateformes souveraines et hubs projets.',
      subtitle: 'Cliquez sur un nœud du schéma pour accéder directement au hub ou à la plateforme correspondante.',
      centerSub: 'LOMÉ, TOGO · RCCM & NIF',
      topLeftTitle: 'EQUIPMALL',
      topLeftSub: 'Marketplace B2B & Logistique',
      topRightTitle: 'NENYO',
      topRightSub: 'OS Territorial Souverain',
      midLeftTitle: 'Project Hub',
      midLeftSub: 'Portefeuille & 9 statuts',
      midRightTitle: 'Funding Hub',
      midRightSub: 'Crowdfunding & Pitch IA',
      botLeftTitle: '6 Divisions Métiers',
      botLeftSub: 'Commerce, Sourcing, BTP, Agro',
      botMidTitle: 'Investor & Partner Hub',
      botMidSub: 'Data Room, NDA & CEDEAO',
      botRightTitle: 'Enterprise OS Admin',
      botRightSub: 'CRM, BI, Monitoring & Audit',
    },
    en: {
      eyebrow: 'INSTITUTIONAL & TECHNOLOGICAL ARCHITECTURE',
      title: 'An integrated ecosystem: multisector holding, sovereign platforms and project hubs.',
      subtitle: 'Select any node in the diagram to jump directly to the corresponding hub or live platform.',
      centerSub: 'LOMÉ, TOGO · REGISTERED',
      topLeftTitle: 'EQUIPMALL',
      topLeftSub: 'B2B Marketplace & Logistics',
      topRightTitle: 'NENYO',
      topRightSub: 'Sovereign Territorial OS',
      midLeftTitle: 'Project Hub',
      midLeftSub: 'Portfolio & 9 stages',
      midRightTitle: 'Funding Hub',
      midRightSub: 'Crowdfunding & AI Pitch',
      botLeftTitle: '6 Business Divisions',
      botLeftSub: 'Trade, Sourcing, Industrial, Agro',
      botMidTitle: 'Investor & Partner Hub',
      botMidSub: 'Data Room, NDA & ECOWAS',
      botRightTitle: 'Enterprise OS Admin',
      botRightSub: 'CRM, BI, Monitoring & Audit',
    },
    es: {
      eyebrow: 'ARQUITECTURA INSTITUCIONAL Y TECNOLÓGICA',
      title: 'Un ecosistema integrado: holding multisectorial, plataformas soberanas y hubs de proyectos.',
      subtitle: 'Haga clic en cualquier nodo del esquema para abrir el hub o plataforma correspondiente.',
      centerSub: 'LOMÉ, TOGO · REGISTRADA',
      topLeftTitle: 'EQUIPMALL',
      topLeftSub: 'Marketplace B2B y Logística',
      topRightTitle: 'NENYO',
      topRightSub: 'OS Territorial Soberano',
      midLeftTitle: 'Project Hub',
      midLeftSub: 'Cartera y 9 estados',
      midRightTitle: 'Funding Hub',
      midRightSub: 'Crowdfunding y Pitch IA',
      botLeftTitle: '6 Divisiones',
      botLeftSub: 'Comercio, Sourcing, BTP, Agro',
      botMidTitle: 'Investor & Partner Hub',
      botMidSub: 'Data Room, NDA y CEDEAO',
      botRightTitle: 'Enterprise OS Admin',
      botRightSub: 'CRM, BI, Seguimiento y Auditoría',
    },
    pt: {
      eyebrow: 'ARQUITETURA INSTITUCIONAL E TECNOLÓGICA',
      title: 'Um ecossistema integrado: holding multissetorial, plataformas soberanas e hubs de projetos.',
      subtitle: 'Clique em qualquer nó do esquema para aceder diretamente ao hub ou plataforma correspondente.',
      centerSub: 'LOMÉ, TOGO · REGISTADA',
      topLeftTitle: 'EQUIPMALL',
      topLeftSub: 'Marketplace B2B e Logística',
      topRightTitle: 'NENYO',
      topRightSub: 'OS Territorial Soberano',
      midLeftTitle: 'Project Hub',
      midLeftSub: 'Portfólio e 9 estados',
      midRightTitle: 'Funding Hub',
      midRightSub: 'Crowdfunding e Pitch IA',
      botLeftTitle: '6 Divisões',
      botLeftSub: 'Comércio, Sourcing, BTP, Agro',
      botMidTitle: 'Investor & Partner Hub',
      botMidSub: 'Data Room, NDA e CEDEAO',
      botRightTitle: 'Enterprise OS Admin',
      botRightSub: 'CRM, BI, Monitorização e Auditoria',
    },
  });

  return (
    <section className="section" style={{ background: '#F7F5EF', padding: '56px 0' }}>
      <div className="container">
        <div style={{ marginBottom: 22, maxWidth: 820 }}>
          <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span className="hx-gold-line" />
            {t.eyebrow}
          </span>
          <h2 style={{ margin: '8px 0 8px', color: '#071B3A', fontSize: 'clamp(1.35rem, 2.5vw, 1.95rem)' }}>
            {t.title}
          </h2>
          <p style={{ margin: 0, color: '#34445A', fontSize: 14.5 }}>{t.subtitle}</p>
        </div>

        <div
          style={{
            background: 'linear-gradient(145deg, #071B3A 0%, #0D2750 60%, #0A2E38 100%)',
            borderRadius: 20,
            padding: '22px 16px',
            border: '1px solid rgba(200,148,62,0.35)',
            boxShadow: '0 20px 48px rgba(7,27,58,0.16)',
            overflowX: 'auto',
          }}
        >
          <svg
            viewBox="0 0 960 440"
            role="img"
            aria-label={t.title}
            style={{ width: '100%', minWidth: 680, height: 'auto', display: 'block' }}
          >
            <defs>
              <linearGradient id="hxGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E3BC73" />
                <stop offset="100%" stopColor="#C8943E" />
              </linearGradient>
              <linearGradient id="hxGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10A37F" />
                <stop offset="100%" stopColor="#087A5B" />
              </linearGradient>
              <pattern id="hxGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
            </defs>

            <rect width="960" height="440" rx="14" fill="url(#hxGrid)" />

            {/* Connector lines from center (480, 210) */}
            <g stroke="rgba(227,188,115,0.45)" strokeWidth="2" strokeDasharray="5 4" fill="none">
              <path d="M480 155 C480 110, 290 115, 250 96" />
              <path d="M480 155 C480 110, 670 115, 710 96" />
              <path d="M355 210 L245 210" />
              <path d="M605 210 L715 210" />
              <path d="M410 265 C360 310, 240 315, 190 338" />
              <path d="M480 265 L480 338" />
              <path d="M550 265 C600 310, 720 315, 770 338" />
            </g>

            {/* Pulse rings around center */}
            <circle cx="480" cy="210" r="88" fill="none" stroke="rgba(8,122,91,0.35)" strokeWidth="1.5" />
            <circle cx="480" cy="210" r="106" fill="none" stroke="rgba(200,148,62,0.18)" strokeWidth="1" />

            {/* Center Node: HORIZONXPERT */}
            <g>
              <rect x="355" y="155" width="250" height="110" rx="16" fill="#071B3A" stroke="url(#hxGoldGrad)" strokeWidth="2.5" />
              <rect x="425" y="167" width="110" height="20" rx="10" fill="rgba(200,148,62,0.18)" />
              <text x="480" y="181" textAnchor="middle" fill="#E3BC73" fontSize="10" fontWeight="700" letterSpacing="1.1">
                PORTAIL CENTRAL
              </text>
              <text x="480" y="213" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" letterSpacing="1.2">
                HORIZONXPERT
              </text>
              <text x="480" y="238" textAnchor="middle" fill="#CBD5E1" fontSize="11.5" fontWeight="600">
                {t.centerSub}
              </text>
            </g>

            {/* Top Left: EQUIPMALL (Live external link) */}
            <a href={ECOSYSTEM_URLS.equipmall} target="_blank" rel="noopener noreferrer">
              <g style={{ cursor: 'pointer' }}>
                <rect x="125" y="26" width="250" height="72" rx="14" fill="rgba(8,122,91,0.22)" stroke="url(#hxGreenGrad)" strokeWidth="2" />
                <circle cx="152" cy="52" r="5" fill="#34D399" />
                <text x="166" y="56" fill="#FFFFFF" fontSize="15" fontWeight="800">
                  {t.topLeftTitle} ↗
                </text>
                <text x="148" y="79" fill="#D1FAE5" fontSize="12">
                  {t.topLeftSub}
                </text>
              </g>
            </a>

            {/* Top Right: NENYO (Live external link) */}
            <a href={ECOSYSTEM_URLS.nenyo} target="_blank" rel="noopener noreferrer">
              <g style={{ cursor: 'pointer' }}>
                <rect x="585" y="26" width="250" height="72" rx="14" fill="rgba(8,122,91,0.22)" stroke="url(#hxGreenGrad)" strokeWidth="2" />
                <circle cx="612" cy="52" r="5" fill="#34D399" />
                <text x="626" y="56" fill="#FFFFFF" fontSize="15" fontWeight="800">
                  {t.topRightTitle} ↗
                </text>
                <text x="608" y="79" fill="#D1FAE5" fontSize="12">
                  {t.topRightSub}
                </text>
              </g>
            </a>

            {/* Mid Left: Project Hub */}
            <a href="/projects">
              <g style={{ cursor: 'pointer' }}>
                <rect x="35" y="174" width="210" height="72" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(227,188,115,0.55)" strokeWidth="1.5" />
                <text x="55" y="205" fill="#E3BC73" fontSize="14.5" fontWeight="800">
                  {t.midLeftTitle} →
                </text>
                <text x="55" y="228" fill="#E2E8F0" fontSize="12">
                  {t.midLeftSub}
                </text>
              </g>
            </a>

            {/* Mid Right: Funding Hub */}
            <a href="/crowdfunding">
              <g style={{ cursor: 'pointer' }}>
                <rect x="715" y="174" width="210" height="72" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(227,188,115,0.55)" strokeWidth="1.5" />
                <text x="735" y="205" fill="#E3BC73" fontSize="14.5" fontWeight="800">
                  {t.midRightTitle} →
                </text>
                <text x="735" y="228" fill="#E2E8F0" fontSize="12">
                  {t.midRightSub}
                </text>
              </g>
            </a>

            {/* Bottom Left: 6 Divisions */}
            <a href="/divisions">
              <g style={{ cursor: 'pointer' }}>
                <rect x="60" y="338" width="250" height="74" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
                <text x="80" y="369" fill="#FFFFFF" fontSize="14" fontWeight="700">
                  {t.botLeftTitle} →
                </text>
                <text x="80" y="392" fill="#CBD5E1" fontSize="11.5">
                  {t.botLeftSub}
                </text>
              </g>
            </a>

            {/* Bottom Center: Investor & Partner Hub */}
            <a href="/invest">
              <g style={{ cursor: 'pointer' }}>
                <rect x="355" y="338" width="250" height="74" rx="14" fill="rgba(200,148,62,0.14)" stroke="rgba(227,188,115,0.65)" strokeWidth="1.5" />
                <text x="375" y="369" fill="#E3BC73" fontSize="14" fontWeight="700">
                  {t.botMidTitle} →
                </text>
                <text x="375" y="392" fill="#F1F5F9" fontSize="11.5">
                  {t.botMidSub}
                </text>
              </g>
            </a>

            {/* Bottom Right: Enterprise OS Admin */}
            <a href="/partners">
              <g style={{ cursor: 'pointer' }}>
                <rect x="650" y="338" width="250" height="74" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
                <text x="670" y="369" fill="#FFFFFF" fontSize="14" fontWeight="700">
                  {t.botRightTitle}
                </text>
                <text x="670" y="392" fill="#CBD5E1" fontSize="11.5">
                  {t.botRightSub}
                </text>
              </g>
            </a>
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 2. DIAGRAMME DU PARCOURS PROJET EN 6 ÉTAPES (MÉTHODOLOGIE)
 * ==========================================================================*/
export function ProjectLifecycleDiagram() {
  const { locale } = useLanguage();
  const t = pick4(locale, {
    fr: {
      eyebrow: 'MÉTHODOLOGIE DE MATURATION & GOUVERNANCE',
      title: 'Du dossier initial au suivi d’exécution : un parcours transparent en 6 étapes.',
      steps: [
        ['01', 'Cadrage', 'Présentation, statut réel & besoin'],
        ['02', 'Studio IA', 'Business Plan, Pitch Deck & Vidéo'],
        ['03', 'Qualification', 'Vérification, conformité & NDA'],
        ['04', 'Mobilisation', 'Funding Hub & Investisseurs'],
        ['05', 'Exécution', 'Sourcing, équipements & jalons'],
        ['06', 'Redevabilité', 'Monitoring, justificatifs & rapports'],
      ],
    },
    en: {
      eyebrow: 'MATURATION & GOVERNANCE METHODOLOGY',
      title: 'From initial brief to execution tracking: a transparent 6-stage lifecycle.',
      steps: [
        ['01', 'Scoping', 'Brief, real status & funding need'],
        ['02', 'AI Studio', 'Business Plan, Pitch Deck & Video'],
        ['03', 'Qualification', 'Due diligence, compliance & NDA'],
        ['04', 'Mobilization', 'Funding Hub & Investors'],
        ['05', 'Execution', 'Sourcing, equipment & milestones'],
        ['06', 'Accountability', 'Monitoring, receipts & reporting'],
      ],
    },
    es: {
      eyebrow: 'METODOLOGÍA DE MADURACIÓN Y GOBERNANZA',
      title: 'Del expediente inicial al seguimiento: un recorrido transparente en 6 etapas.',
      steps: [
        ['01', 'Encuadre', 'Ficha, estado real y necesidad'],
        ['02', 'Estudio IA', 'Plan de Negocio, Deck y Video'],
        ['03', 'Calificación', 'Verificación, cumplimiento y NDA'],
        ['04', 'Movilización', 'Funding Hub e Inversores'],
        ['05', 'Ejecución', 'Sourcing, equipos e hitos'],
        ['06', 'Rendición', 'Monitoring, justificantes e informes'],
      ],
    },
    pt: {
      eyebrow: 'METODOLOGIA DE MATURAÇÃO E GOVERNAÇÃO',
      title: 'Do dossiê inicial à monitorização: um percurso transparente em 6 etapas.',
      steps: [
        ['01', 'Enquadramento', 'Ficha, estado real e necessidade'],
        ['02', 'Estúdio IA', 'Plano de Negócios, Deck e Vídeo'],
        ['03', 'Qualificação', 'Verificação, conformidade e NDA'],
        ['04', 'Mobilização', 'Funding Hub e Investidores'],
        ['05', 'Execução', 'Sourcing, equipamentos e marcos'],
        ['06', 'Prestação', 'Monitorização, faturas e relatórios'],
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
        marginBottom: 24,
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

      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: 4 }}>
        <svg
          viewBox="0 0 960 128"
          role="img"
          aria-label={t.title}
          style={{ width: '100%', minWidth: 720, height: 'auto', display: 'block' }}
        >
          <line x1="70" y1="36" x2="890" y2="36" stroke="#E4E8ED" strokeWidth="3" />
          <line x1="70" y1="36" x2="890" y2="36" stroke="#087A5B" strokeWidth="2" strokeDasharray="6 6" />
          {t.steps.map(([num, title, desc], idx) => {
            const x = 80 + idx * 160;
            const fill = idx === 0 || idx === 5 ? '#087A5B' : idx === 3 ? '#C8943E' : '#071B3A';
            return (
              <g key={num}>
                <circle cx={x} cy="36" r="22" fill={fill} stroke="#FFFFFF" strokeWidth="3" />
                <text x={x} y="41" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
                  {num}
                </text>
                <text x={x} y="80" textAnchor="middle" fill="#071B3A" fontSize="13.5" fontWeight="800">
                  {title}
                </text>
                <text x={x} y="100" textAnchor="middle" fill="#536578" fontSize="10.5">
                  {desc}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. GRAPHIQUE DYNAMIQUE DE MATURITÉ DU PORTEFEUILLE (DONNÉES RÉELLES)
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

  // Donut stroke calculations (r=44, circumference = 276.46)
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
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 20,
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <svg width="112" height="112" viewBox="0 0 112 112" aria-label="Portfolio maturity donut">
          <circle cx="56" cy="56" r="44" fill="none" stroke="#E4E8ED" strokeWidth="14" />
          <circle
            cx="56"
            cy="56"
            r="44"
            fill="none"
            stroke="#087A5B"
            strokeWidth="14"
            strokeDasharray={`${seg1} ${C}`}
            transform="rotate(-90 56 56)"
          />
          <circle
            cx="56"
            cy="56"
            r="44"
            fill="none"
            stroke="#071B3A"
            strokeWidth="14"
            strokeDasharray={`${seg2} ${C}`}
            strokeDashoffset={-seg1}
            transform="rotate(-90 56 56)"
          />
          <circle
            cx="56"
            cy="56"
            r="44"
            fill="none"
            stroke="#C8943E"
            strokeWidth="14"
            strokeDasharray={`${seg3} ${C}`}
            strokeDashoffset={-(seg1 + seg2)}
            transform="rotate(-90 56 56)"
          />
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
 * 4. CARTE SCHÉMATIQUE HUB LOMÉ & CORRIDORS CEDEAO / INTERNATIONAL
 * ==========================================================================*/
export function EcowasCorridorMap() {
  const { locale } = useLanguage();
  const t = pick4(locale, {
    fr: {
      eyebrow: 'ANCRAGE TERRITORIAL & CORRIDORS COMMERCIAUX',
      title: 'Lomé comme hub opérationnel pour l’Afrique de l’Ouest et le sourcing international.',
      lead: 'Depuis Adidogomé (Lomé, Togo), HORIZONXPERT connecte les corridors logistiques CEDEAO aux filières d’approvisionnement Europe, Asie et Turquie.',
      cta: 'Discuter d’un partenariat régional',
    },
    en: {
      eyebrow: 'REGIONAL FOOTPRINT & TRADE CORRIDORS',
      title: 'Lomé as an operational hub for West Africa and international sourcing.',
      lead: 'From Adidogomé (Lomé, Togo), HORIZONXPERT connects ECOWAS logistics corridors with Europe, Asia and Turkey supply chains.',
      cta: 'Discuss a regional partnership',
    },
    es: {
      eyebrow: 'ANCLAJE TERRITORIAL Y CORREDORES COMERCIALES',
      title: 'Lomé como hub operativo para África Occidental y el sourcing internacional.',
      lead: 'Desde Adidogomé (Lomé, Togo), HORIZONXPERT conecta los corredores CEDEAO con cadenas de suministro de Europa, Asia y Turquía.',
      cta: 'Conversar sobre una alianza regional',
    },
    pt: {
      eyebrow: 'PRESENÇA TERRITORIAL E CORREDORES COMERCIAIS',
      title: 'Lomé como hub operacional para a África Ocidental e o sourcing internacional.',
      lead: 'A partir de Adidogomé (Lomé, Togo), a HORIZONXPERT liga os corredores da CEDEAO às cadeias de abastecimento da Europa, Ásia e Turquia.',
      cta: 'Discutir uma parceria regional',
    },
  });

  const hubs = [
    { name: 'Sénégal', x: 115, y: 150 },
    { name: 'Mali', x: 255, y: 120 },
    { name: 'Burkina Faso', x: 375, y: 155 },
    { name: 'Côte d’Ivoire', x: 270, y: 248 },
    { name: 'Ghana', x: 375, y: 252 },
    { name: 'Bénin', x: 495, y: 245 },
    { name: 'Niger', x: 540, y: 130 },
  ];

  const lome = { x: 440, y: 258 };

  return (
    <section className="section" style={{ padding: '44px 0' }}>
      <div className="container">
        <div
          style={{
            background: '#071B3A',
            color: '#FFFFFF',
            borderRadius: 20,
            padding: '28px 22px',
            border: '1px solid rgba(200,148,62,0.35)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 24,
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#E3BC73', fontSize: 11, fontWeight: 800, letterSpacing: '0.08em' }}>
              <Globe2 size={15} /> {t.eyebrow}
            </div>
            <h2 style={{ margin: '10px 0 12px', color: '#FFFFFF', fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)' }}>
              {t.title}
            </h2>
            <p style={{ margin: '0 0 18px', color: '#CBD5E1', fontSize: 14.5, lineHeight: 1.6 }}>
              {t.lead}
            </p>
            <Link to="/partners" className="button button-champagne">
              {t.cta} <ArrowUpRight size={15} />
            </Link>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 12, border: '1px solid rgba(255,255,255,0.1)' }}>
            <svg viewBox="0 0 680 330" role="img" aria-label={t.title} style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Subtle West Africa regional silhouette */}
              <path
                d="M75 135 Q150 75 310 85 Q475 75 595 118 Q620 185 570 255 Q460 288 340 278 Q210 275 115 225 Z"
                fill="rgba(8,122,91,0.16)"
                stroke="rgba(8,122,91,0.5)"
                strokeWidth="1.5"
              />

              {/* International Sourcing Arcs into Lomé */}
              <path d="M440 258 Q560 70 645 48" fill="none" stroke="#E3BC73" strokeWidth="1.8" strokeDasharray="4 4" />
              <path d="M440 258 Q390 65 445 35" fill="none" stroke="#E3BC73" strokeWidth="1.8" strokeDasharray="4 4" />
              <text x="445" y="25" textAnchor="middle" fill="#E3BC73" fontSize="11" fontWeight="700">
                Europe · Sourcing
              </text>
              <text x="612" y="38" textAnchor="middle" fill="#E3BC73" fontSize="11" fontWeight="700">
                Asie &amp; Turquie
              </text>

              {/* Regional Corridor Arcs */}
              {hubs.map((h) => (
                <g key={h.name}>
                  <line
                    x1={lome.x}
                    y1={lome.y}
                    x2={h.x}
                    y2={h.y}
                    stroke="rgba(52,211,153,0.55)"
                    strokeWidth="1.6"
                  />
                  <circle cx={h.x} cy={h.y} r="5" fill="#10A37F" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x={h.x} y={h.y - 10} textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600">
                    {h.name}
                  </text>
                </g>
              ))}

              {/* Lomé Primary Hub */}
              <circle cx={lome.x} cy={lome.y} r="18" fill="rgba(200,148,62,0.28)" />
              <circle cx={lome.x} cy={lome.y} r="9" fill="#C8943E" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x={lome.x} y={lome.y + 28} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
                LOMÉ · TOGO (SIÈGE &amp; HUB)
              </text>
            </svg>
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
        borderRadius: 16,
        padding: '18px',
        marginTop: 16,
        marginBottom: 18,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <ShieldCheck size={16} color="#087A5B" />
        <strong style={{ fontSize: 14.5, color: '#071B3A' }}>
          {fr ? 'Matrice comparative des 5 instruments de structuration' : 'Comparative matrix of the 5 structuring instruments'}
        </strong>
      </div>
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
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
