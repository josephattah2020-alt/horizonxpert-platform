import { Building2, Compass, Globe2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { getV4Copy } from '../lib/v4I18n';
import HxHorizontalRail from './HxHorizontalRail';

interface PillarStatusItem {
  code: string;
  nameFr: string;
  nameEn: string;
  statusFr: string;
  statusEn: string;
  scopeFr: string;
  scopeEn: string;
  badgeClass: string;
}

const PILLAR_MATURITY: PillarStatusItem[] = [
  {
    code: '01',
    nameFr: 'Commerce & marchés',
    nameEn: 'Trade & markets',
    statusFr: 'Structuration active',
    statusEn: 'Active structuring',
    scopeFr: 'Négoce, sourcing, approvisionnement et coordination fournisseurs',
    scopeEn: 'Trading, sourcing, procurement and supplier coordination',
    badgeClass: 'hx-v4-badge--operational',
  },
  {
    code: '02',
    nameFr: 'Industrie & infrastructures',
    nameEn: 'Industry & infrastructure',
    statusFr: 'En préparation · Sur étude',
    statusEn: 'In preparation · Case by case',
    scopeFr: 'Équipements professionnels, machines, matériaux et BTP sur cahier des charges',
    scopeEn: 'Professional equipment, machinery, materials and civil works on specification',
    badgeClass: 'hx-v4-badge--study',
  },
  {
    code: '03',
    nameFr: 'Agro-industrie & économie verte',
    nameEn: 'Agribusiness & green economy',
    statusFr: 'En étude · Partenaires recherchés',
    statusEn: 'Under study · Seeking partners',
    scopeFr: 'Filières agricoles, élevage, aquaculture et transformation locale',
    scopeEn: 'Agricultural value chains, livestock, aquaculture and local processing',
    badgeClass: 'hx-v4-badge--structuring',
  },
  {
    code: '04',
    nameFr: 'Ingénierie & innovation numérique',
    nameEn: 'Engineering & digital innovation',
    statusFr: 'En structuration',
    statusEn: 'Structuring',
    scopeFr: 'Conseil, cadrage fonctionnel et développement de plateformes numériques',
    scopeEn: 'Advisory, functional scoping and digital platform development',
    badgeClass: 'hx-v4-badge--study',
  },
  {
    code: '05',
    nameFr: 'Développement territorial & projets',
    nameEn: 'Territorial development & projects',
    statusFr: 'En structuration',
    statusEn: 'Structuring',
    scopeFr: 'Montage de dossiers projets, inclusion économique et initiatives locales',
    scopeEn: 'Project dossier structuring, economic inclusion and local initiatives',
    badgeClass: 'hx-v4-badge--study',
  },
  {
    code: '06',
    nameFr: 'Distribution & représentation commerciale',
    nameEn: 'Distribution & commercial representation',
    statusFr: 'En préparation · Sous mandat',
    statusEn: 'In preparation · Under mandate',
    scopeFr: 'Réseaux commerciaux, mandats de représentation et services de proximité',
    scopeEn: 'Commercial networks, representation mandates and proximity services',
    badgeClass: 'hx-v4-badge--structuring',
  },
];

export default function EcosystemAnalytics() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  const facts = [
    {
      icon: Building2,
      kicker: fr ? 'IMMATRICULATION' : 'REGISTRATION',
      value: fr ? 'Togo · 2025' : 'Togo · 2025',
      detail: 'RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014',
    },
    {
      icon: Compass,
      kicker: fr ? 'ARCHITECTURE' : 'ARCHITECTURE',
      value: fr ? '6 pôles stratégiques' : '6 strategic pillars',
      detail: fr ? 'Déploiement progressif et gouvernance structurée' : 'Phased rollout and structured governance',
    },
    {
      icon: Globe2,
      kicker: fr ? 'ÉCOSYSTÈMES' : 'ECOSYSTEMS',
      value: 'EQUIPMALL · NENYO',
      detail: fr ? 'Plateformes autonomes à périmètre distinct' : 'Autonomous platforms with distinct scopes',
    },
    {
      icon: ShieldCheck,
      kicker: fr ? 'INVESTISSEURS' : 'INVESTORS',
      value: fr ? 'Data Room sur demande' : 'Data Room on request',
      detail: fr ? '5 instruments de financement · Accès contrôlé' : '5 financing instruments · Controlled access',
    },
  ];

  return (
    <section className="section hx-v4-ivory" aria-label={fr ? 'Repères institutionnels HORIZONXPERT' : 'HORIZONXPERT institutional facts'}>
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <span className="hx-gold-line" />
              {fr ? 'REPÈRES INSTITUTIONNELS VÉRIFIÉS' : 'VERIFIED INSTITUTIONAL FACTS'}
            </span>
            <h2>
              {fr
                ? 'Une gouvernance transparente sur la maturité réelle de chaque pôle.'
                : 'Transparent governance on the real maturity stage of every pillar.'}
            </h2>
          </div>
        </div>

        <HxHorizontalRail itemCount={facts.length} cardMinWidth={250}>
          {facts.map(({ icon: Icon, kicker, value, detail }) => (
            <article
              key={kicker}
              style={{
                background: 'linear-gradient(135deg,#00205B,#003D99)',
                color: '#FFFFFF',
                borderRadius: 16,
                padding: '20px 22px',
                border: '1px solid rgba(248,196,108,0.35)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.1em', color: '#F8C46C' }}>
                <Icon size={15} /> {kicker}
              </div>
              <strong style={{ fontSize: 20, fontWeight: 800, color: '#FFFFFF' }}>{value}</strong>
              <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.45 }}>{detail}</span>
            </article>
          ))}
        </HxHorizontalRail>

        <div style={{ marginTop: 28 }}>
          <div style={{ marginBottom: 12 }}>
            <strong style={{ fontSize: 16, color: '#00205B' }}>
              {fr ? 'Stade officiel de maturité des 6 pôles stratégiques' : 'Official maturity stage of the 6 strategic pillars'}
            </strong>
          </div>
          <HxHorizontalRail itemCount={PILLAR_MATURITY.length} cardMinWidth={270}>
            {PILLAR_MATURITY.map((item) => (
              <article key={item.code} className="hx-v4-card">
                <div className="hx-v4-card-meta">
                  <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', color: '#C87B16' }}>
                    {copy.pillarPrefix} {item.code}
                  </span>
                  <span className={`hx-v4-badge ${item.badgeClass}`}>{fr ? item.statusFr : item.statusEn}</span>
                </div>
                <h3>{fr ? item.nameFr : item.nameEn}</h3>
                <p>{fr ? item.scopeFr : item.scopeEn}</p>
              </article>
            ))}
          </HxHorizontalRail>
        </div>
      </div>
    </section>
  );
}
