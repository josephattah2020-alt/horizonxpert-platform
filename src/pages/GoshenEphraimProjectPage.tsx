import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Fish,
  Landmark,
  Layers,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Sun,
  Tractor,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { useCurrency } from '../lib/CurrencyContext';
import CampaignShareToolbar from '../components/CampaignShareToolbar';

type PhaseKey = 'A' | 'B' | 'B+' | 'C';

const PHASES: Array<{
  key: PhaseKey;
  periodFr: string;
  periodEn: string;
  titleFr: string;
  titleEn: string;
  capexXof: number;
  gateFr: string;
  gateEn: string;
  scopeFr: string[];
  scopeEn: string[];
}> = [
  {
    key: 'A',
    periodFr: 'Années 1–2 · Phase d’amorçage productif',
    periodEn: 'Years 1–2 · Productive Launch Phase',
    titleFr: 'Manioc mécanisé, niébé & maraîchage sous serre',
    titleEn: 'Mechanized Cassava, Cowpea & Greenhouse Vegetables',
    capexXof: 334_145_300,
    gateFr: 'Financement initial sécurisé (note : optimisation CAPEX Phase A en cours pour prioriser les équipements productifs avant les bâtiments résidentiels)',
    gateEn: 'Initial financing secured (note: Phase A CAPEX optimization underway to prioritize productive machinery ahead of residential buildings)',
    scopeFr: [
      '30 ha manioc mécanisé (tracteur LOVOL TD1204, planteuse & récolteuse) + niébé intercalaire',
      '1 ha de serres maraîchères hors-saison (tomate, pomme de terre, haricot vert, laitue)',
      'Irrigation solaire 2 HP + arroseur enrouleur JP75-400 + goutte-à-goutte',
      'Camion HINO 8,5 t & motos dumper · 20 emplois directs (8 permanents, 12 temporaires)',
    ],
    scopeEn: [
      '30 ha mechanized cassava (LOVOL TD1204 tractor, planter & harvester) + intercropped cowpea',
      '1 ha off-season greenhouse vegetables (tomato, potato, green bean, lettuce)',
      '2 HP solar pumping + JP75-400 reel irrigator + greenhouse drip irrigation',
      '8.5-ton HINO truck & dumper trikes · 20 direct jobs (8 permanent, 12 seasonal)',
    ],
  },
  {
    key: 'B',
    periodFr: 'Années 3–4 · Industrialisation tubercules & énergie',
    periodEn: 'Years 3–4 · Tuber Processing & Solar Energy',
    titleFr: 'Usine amidon/gari/farine & centrale solaire hybride 750 kW',
    titleEn: 'Starch/Gari/Flour Plant & 750 kW Hybrid Solar Plant',
    capexXof: 722_175_019,
    gateFr: 'Déclenchée uniquement après 2 campagnes Phase A ≥ 20 t/ha, DSCR ≥ 1,5×, marge brute ≥ 30 %, contrats ≥ 60 % et levée dédiée',
    gateEn: 'Triggered only after 2 Phase A seasons ≥ 20 t/ha, DSCR ≥ 1.5×, gross margin ≥ 30%, ≥ 60% offtake contracts and dedicated funding',
    scopeFr: [
      'Ligne amidon de manioc (2 t/h input · 300 M FCFA) + lignes gari et farine de foufou (500 kg/h)',
      'Centrale solaire hybride 750 kW / 1,5 MWh avec batteries (autonomie énergétique industrielle)',
      'Agrégation de 200 à 500 ha de producteurs partenaires sous contrats d’achat garantis',
    ],
    scopeEn: [
      'Cassava starch line (2 t/h input · 300M XOF) + gari & foufou flour lines (500 kg/h)',
      '750 kW / 1.5 MWh hybrid solar + battery plant for industrial energy autonomy',
      'Outgrower aggregation across 200 to 500 ha under guaranteed minimum-price contracts',
    ],
  },
  {
    key: 'B+',
    periodFr: 'Années 3–4 · Économie circulaire & aliments',
    periodEn: 'Years 3–4 · Circular Livestock & Aquafeed',
    titleFr: 'Élevages intégrés (volaille, ovins) & ligne aliments poissons',
    titleEn: 'Integrated Poultry/Sheep & Floating Fish Feed Line',
    capexXof: 116_642_500,
    gateFr: 'Phase A validée et levée dédiée de 116,6 M FCFA',
    gateEn: 'Phase A validated plus dedicated 116.6M XOF funding',
    scopeFr: [
      'Élevages intégrés volaille (poulets locaux améliorés + œufs) et ovins (45 M FCFA)',
      'Ligne de production d’aliments poissons 400–600 kg/h (71,6 M FCFA) réduisant le coût alimentaire de 15–20 %',
      'Valorisation circulaire des épluchures de manioc en alimentation animale et du fumier en compost',
    ],
    scopeEn: [
      'Integrated poultry (improved local breeds + eggs) and sheep units (45M XOF)',
      '400–600 kg/h fish feed production line (71.6M XOF) cutting feed costs by 15–20%',
      'Circular valorization of cassava peels into animal feed and manure into organic compost',
    ],
  },
  {
    key: 'C',
    periodFr: 'Années 5–7 · Souveraineté halieutique (Quota 10 % Togo)',
    periodEn: 'Years 5–7 · Fish Sovereignty (Togo 10% Quota)',
    titleFr: 'Aquaculture RAS 3 000 t tilapia/an & usine de filetage',
    titleEn: '3,000 t/yr RAS Tilapia Aquaculture & Processing Plant',
    capexXof: 4_243_995_000,
    gateFr: 'Phases A, B, B+ validées (CA ≥ 400 M FCFA, RN ≥ 150 M, FP ≥ 500 M) + financement fournisseur / Eximbank',
    gateEn: 'Phases A, B, B+ validated (Revenue ≥ 400M XOF, Net Income ≥ 150M, Equity ≥ 500M) + supplier/Eximbank credit',
    scopeFr: [
      'Système RAS en circuit fermé : 1 000 t/cycle × 3 cycles/an = 3 000 t de tilapia frais/an',
      'Usine de filetage (1 t/h) + chambre froide multi-températures 150 tonnes',
      'Marché captif soutenu par l’interdiction d’importation du tilapia (2018) et le quota légal de 10 % d’achat local (février 2025)',
    ],
    scopeEn: [
      'Closed-loop RAS aquaculture: 1,000 t/cycle × 3 cycles/yr = 3,000 t fresh tilapia/yr',
      'Filleting plant (1 t/h) + 150-ton multi-temperature cold storage facility',
      'Captive demand backed by Togo’s tilapia import ban (2018) and mandatory 10% local purchase quota (Feb 2025)',
    ],
  },
];

export default function GoshenEphraimProjectPage() {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';
  const { formatFromXof } = useCurrency();
  const [activePhase, setActivePhase] = useState<PhaseKey>('A');

  const selectedPhase = PHASES.find((p) => p.key === activePhase) || PHASES[0];

  const shareUrl = 'https://horizonxpert-portal.phattah6.workers.dev/projects/goshen-ephraim';
  const shareTitle = isFr
    ? 'GOSHEN-EPHRAIM Agro-Industries — Programme Souveraineté Alimentaire (Plateau de Danyi, Togo)'
    : 'GOSHEN-EPHRAIM Agro-Industries — Food Sovereignty Program (Danyi Plateau, Togo)';
  const shareSummary = isFr
    ? 'Plateforme agro-industrielle phasée (Manioc mécanisé, Maraîchage sous serre, Transformation & Aquaculture RAS 3 000 t) · Dividende foncier 5 % · Mobilisation multicanaux.'
    : 'Phased agro-industrial platform (Mechanized Cassava, Greenhouses, Processing & 3,000 t RAS Aquaculture) · 5% Land Dividend · Multichannel fundraising.';

  return (
    <div style={{ background: '#F4F7FC', paddingBottom: 64 }}>
      {/* HERO */}
      <section
        style={{
          background: 'linear-gradient(135deg, #061A52 0%, #0A256E 55%, #133899 100%)',
          color: '#FFFFFF',
          padding: '28px 0 38px',
        }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <Link
              to="/projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#DCE8FF',
                fontSize: 13,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={15} /> {isFr ? 'Retour aux projets HORIZONXPERT' : 'Back to HORIZONXPERT Projects'}
            </Link>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(234,106,18,0.18)',
                border: '1px solid rgba(234,106,18,0.6)',
                color: '#FDBA74',
                padding: '5px 12px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {isFr ? 'PROGRAMME AGRO N° 2 · SOUVERAINETÉ ALIMENTAIRE' : 'AGRO PROGRAM #2 · FOOD SOVEREIGNTY'}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#93C5FD', fontWeight: 600 }}>
                <MapPin size={14} />{' '}
                {isFr
                  ? 'Plateau de Danyi, Région des Plateaux, Togo · Foncier dédié via dividende foncier 5 %'
                  : 'Danyi Plateau, Plateaux Region, Togo · Dedicated land via 5% land dividend'}
              </span>
              <h1 style={{ margin: 0, fontSize: 'clamp(1.7rem, 3.6vw, 2.55rem)', lineHeight: 1.15, color: '#FFFFFF' }}>
                GOSHEN-EPHRAIM Agro-Industries
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: '#E2ECFF', lineHeight: 1.6 }}>
                {isFr
                  ? 'Plateforme agro-industrielle intégrée et circulaire en phasage conditionnel strict (Phases A → B → B+ → C) : manioc industriel mécanisé, maraîchage hors-saison sous serre, transformation en amidon/gari/farine, énergie solaire hybride et aquaculture intensive RAS (3 000 t de tilapia/an) adossée au quota togolais de 10 % d’achat local (2025).'
                  : 'Integrated circular agro-industrial platform built on strict conditional phasing (Phases A → B → B+ → C): mechanized cassava, off-season greenhouse farming, starch/gari/flour processing, hybrid solar energy and 3,000 t/yr RAS tilapia aquaculture aligned with Togo’s 2025 10% local purchase quota.'}
              </p>

              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  borderRadius: 12,
                  padding: '10px 14px',
                  fontSize: 12.5,
                  color: '#DBEAFE',
                  lineHeight: 1.5,
                }}
              >
                <strong>{isFr ? 'Positionnement clair dans le portefeuille :' : 'Clear portfolio positioning:'}</strong>{' '}
                {isFr
                  ? 'Programme distinct du Complexe Plantes Médicinales & Épices (Programme n° 1). Les deux filières sont testées en parallèle afin de mesurer l’appétit des co-investisseurs, des banques agricoles et des partenaires institutionnels.'
                  : 'Distinct from the Medicinal Plants & Spices Complex (Program #1). Both programs are open in parallel to gauge co-investor, agricultural bank and institutional demand.'}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
                <Link
                  to="/invest?project=goshen-ephraim&instrument=equity_jv"
                  className="button button-champagne"
                  style={{ background: '#EA6A12', borderColor: '#EA6A12', color: '#FFFFFF', fontWeight: 700, padding: '11px 18px', fontSize: 14 }}
                >
                  {isFr ? 'Demander la Data Room & Co-investir' : 'Request Data Room & Co-Invest'} <ArrowUpRight size={15} />
                </Link>
                <a
                  href={`https://wa.me/22892366789?text=${encodeURIComponent(
                    isFr
                      ? 'Bonjour HORIZONXPERT, je souhaite échanger sur le programme GOSHEN-EPHRAIM Agro-Industries (co-investissement / partenariat / Data Room).'
                      : 'Hello HORIZONXPERT, I would like to discuss GOSHEN-EPHRAIM Agro-Industries (co-investment / partnership / Data Room).'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button"
                  style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.3)', color: '#FFFFFF', padding: '11px 16px', fontSize: 14 }}
                >
                  WhatsApp Direct (+228 92 36 67 89)
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <img
                src="/visuals/goshen-ephraim/goshen-hero.webp"
                alt="GOSHEN-EPHRAIM Agro-Industries — Plateau de Danyi"
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  objectFit: 'cover',
                  borderRadius: 16,
                  border: '2px solid rgba(234,106,18,0.65)',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.32)',
                }}
              />
              <CampaignShareToolbar compact dark title={shareTitle} summary={shareSummary} url={shareUrl} />
            </div>
          </div>

          {/* KPI STRIP */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 12, paddingTop: 6 }}>
            {[
              {
                label: isFr ? 'Phase A (Budget initial)' : 'Phase A (Initial Budget)',
                value: formatFromXof(334_145_300, { compact: true }),
                sub: isFr ? 'Optimisation CAPEX en cours' : 'CAPEX optimization ongoing',
              },
              {
                label: isFr ? 'TRI / DSCR Phase A' : 'Phase A IRR / DSCR',
                value: '36,2 % · 1,37×',
                sub: isFr ? 'VAN 8 % : +286,8 M FCFA' : 'NPV 8%: +286.8M XOF',
              },
              {
                label: isFr ? 'Quota légal Togo 2025' : 'Togo 2025 Legal Quota',
                value: '10 % local',
                sub: isFr ? 'Achat obligatoire importateurs' : 'Mandatory importer local buy',
              },
              {
                label: isFr ? 'Modèle foncier innovant' : 'Land Partnership Model',
                value: '5 % dividende',
                sub: isFr ? 'Partage bénéfices propriétaires' : 'Profit share for landowners',
              },
              {
                label: isFr ? 'Cible Phase C (An 10)' : 'Phase C Target (Yr 10)',
                value: '3 000 t/an',
                sub: isFr ? 'Tilapia RAS · 350 emplois' : 'RAS Tilapia · 350 jobs',
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: 14,
                  padding: '13px 15px',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: '#FDBA74', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {kpi.label}
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#FFFFFF', marginTop: 4 }}>{kpi.value}</div>
                <div style={{ fontSize: 12, color: '#CBD5E1', marginTop: 2 }}>{kpi.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container" style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* 1. PHASAGE CONDITIONNEL INTERACTIF */}
        <section style={{ background: '#FFFFFF', borderRadius: 18, padding: 24, border: '1px solid #DDE6F5' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
            <div>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: '#EA6A12', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                {isFr ? 'GOUVERNANCE PAR JALONS (« TOYOTA WAY »)' : 'MILESTONE-GATED GOVERNANCE (“TOYOTA WAY”)'}
              </span>
              <h2 style={{ margin: '4px 0 0', color: '#0A256E', fontSize: 22 }}>
                {isFr ? 'Phasage conditionnel A → B → B+ → C' : 'Conditional Phasing A → B → B+ → C'}
              </h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {PHASES.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setActivePhase(p.key)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 10,
                    border: activePhase === p.key ? '2px solid #0A256E' : '1px solid #CBD5E1',
                    background: activePhase === p.key ? '#0A256E' : '#F8FAFC',
                    color: activePhase === p.key ? '#FFFFFF' : '#1E293B',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  Phase {p.key} · {formatFromXof(p.capexXof, { compact: true })}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              background: '#F4F7FC',
              borderRadius: 14,
              padding: 20,
              border: '1px solid #D5E2F7',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
              alignItems: 'start',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#EA6A12' }}>
                {isFr ? selectedPhase.periodFr : selectedPhase.periodEn}
              </span>
              <h3 style={{ margin: 0, color: '#0A256E', fontSize: 20 }}>
                Phase {selectedPhase.key} — {isFr ? selectedPhase.titleFr : selectedPhase.titleEn}
              </h3>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#0A256E' }}>
                {formatFromXof(selectedPhase.capexXof)}
              </div>
              <div
                style={{
                  background: '#FFF7ED',
                  border: '1px solid #FED7AA',
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: 13,
                  color: '#9A3412',
                  lineHeight: 1.5,
                }}
              >
                <strong>{isFr ? 'Condition de déclenchement :' : 'Trigger gate:'}</strong>{' '}
                {isFr ? selectedPhase.gateFr : selectedPhase.gateEn}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <strong style={{ color: '#0A256E', fontSize: 14 }}>
                {isFr ? 'Périmètre technique & livrables de la phase' : 'Technical scope & phase deliverables'}
              </strong>
              {(isFr ? selectedPhase.scopeFr : selectedPhase.scopeEn).map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.5, color: '#1E293B', lineHeight: 1.5 }}>
                  <CheckCircle2 size={16} color="#0A256E" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. STRATÉGIE DE MOBILISATION MULTICANAUX */}
        <section style={{ background: '#FFFFFF', borderRadius: 18, padding: 24, border: '1px solid #DDE6F5' }}>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: '#EA6A12', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            {isFr ? 'ARCHITECTURE FINANCIÈRE RÉALISTE' : 'REALISTIC FINANCING ARCHITECTURE'}
          </span>
          <h2 style={{ margin: '4px 0 8px', color: '#0A256E', fontSize: 22 }}>
            {isFr ? 'Stratégie de mobilisation multicanaux (4 leviers complémentaires)' : 'Multichannel Fundraising Strategy (4 Complementary Tracks)'}
          </h2>
          <p style={{ margin: '0 0 18px', fontSize: 14, color: '#475569', maxWidth: 820, lineHeight: 1.6 }}>
            {isFr
              ? 'Plutôt que de dépendre d’un guichet unique, la future SPV GOSHEN-EPHRAIM AGRO-INDUSTRIES SAS combine quatre sources adaptées à chaque étape : amorçage participatif pour les prérequis, co-investissement en capital pour les fonds propres, garanties/subventions agricoles et crédit-bail équipement.'
              : 'Rather than relying on a single source, the upcoming SPV GOSHEN-EPHRAIM AGRO-INDUSTRIES SAS combines four tailored tracks: participatory seed funding for prerequisites, private equity co-investment, agricultural grants/guarantees and equipment leasing.'}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
            {[
              {
                icon: Users,
                badge: isFr ? 'Canal 1 · Amorçage & Précommandes' : 'Track 1 · Seed & Pre-Orders',
                amount: `${formatFromXof(5_000_000, { compact: true })} – ${formatFromXof(15_000_000, { compact: true })}`,
                desc: isFr
                  ? 'Mobilisation diaspora, réseaux TEF-PNUD / AFREXIMBANK et précommandes B2B pour financer les études préalables, la création SAS et les baux.'
                  : 'Diaspora, TEF-UNDP / AFREXIMBANK networks and B2B pre-orders to fund technical studies, SAS incorporation and land leases.',
              },
              {
                icon: TrendingUp,
                badge: isFr ? 'Canal 2 · Co-investissement Equity (SAS)' : 'Track 2 · Private Equity Co-Investment',
                amount: `${formatFromXof(60_000_000, { compact: true })} – ${formatFromXof(80_000_000, { compact: true })}`,
                desc: isFr
                  ? 'Ouverture de 30 % à 45 % du capital de la SAS à un ou plusieurs co-investisseurs (fonds propres à mobiliser) pour débloquer la dette bancaire.'
                  : '30%–45% SAS equity opening to private/diaspora co-investors to supply the equity tranche that unlocks senior debt.',
              },
              {
                icon: ShieldCheck,
                badge: isFr ? 'Canal 3 · MIFA, Garanties & Subventions' : 'Track 3 · MIFA, Guarantees & Grants',
                amount: isFr ? 'Garantie 50–70 % + Subventions' : '50–70% Guarantee + Grants',
                desc: isFr
                  ? 'Couverture partielle du risque agricole (MIFA / FAGACE / FSA) et guichets d’équipement solaire / souveraineté alimentaire (PNUD, GIZ, Fonds climat).'
                  : 'Partial agricultural credit guarantee (MIFA / FAGACE) plus solar & food-sovereignty equipment grants (UNDP, GIZ, climate funds).',
              },
              {
                icon: Landmark,
                badge: isFr ? 'Canal 4 · Crédit-bail & Dette longue' : 'Track 4 · Equipment Leasing & Debt',
                amount: `${formatFromXof(170_000_000, { compact: true })} – ${formatFromXof(259_145_300, { compact: true })}`,
                desc: isFr
                  ? 'Crédit-bail sur le parc mécanisé (LOVOL TD1204, planteuse, récolteuse, camion HINO) garanti par nantissement matériel ; crédit fournisseur Eximbank envisagé en Phase C.'
                  : 'Equipment leasing on the mechanized fleet (LOVOL TD1204, planter, harvester, HINO truck) backed by equipment pledge; Eximbank supplier credit targeted for Phase C.',
              },
            ].map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.badge}
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #DDE6F5',
                    borderRadius: 14,
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#0A256E', fontWeight: 800, fontSize: 13 }}>
                    <Icon size={17} color="#EA6A12" />
                    <span>{track.badge}</span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#0A256E' }}>{track.amount}</div>
                  <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.5 }}>{track.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. VISUEL RAS & ÉCONOMIE CIRCULAIRE + PARCOURS PROMOTEUR */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          <div style={{ background: '#FFFFFF', borderRadius: 18, padding: 22, border: '1px solid #DDE6F5', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#EA6A12', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              {isFr ? 'ÉCONOMIE CIRCULAIRE & AQUACULTURE RAS' : 'CIRCULAR ECONOMY & RAS AQUACULTURE'}
            </span>
            <h3 style={{ margin: 0, color: '#0A256E', fontSize: 19 }}>
              {isFr ? 'Zéro déchet & marché captif (Quota 10 % Togo)' : 'Zero-Waste Loop & Captive Market (10% Quota)'}
            </h3>
            <img
              src="/visuals/goshen-ephraim/goshen-ras.webp"
              alt="Unité aquaculture RAS GOSHEN-EPHRAIM"
              style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 12, border: '1px solid #DDE6F5' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 13, color: '#1E293B' }}>
              <div style={{ background: '#F4F7FC', padding: 10, borderRadius: 10, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <Tractor size={16} color="#0A256E" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{isFr ? 'Mécanisation complète : −40 % de besoin en main-d’œuvre par hectare' : 'Full mechanization: −40% labor requirement per hectare'}</span>
              </div>
              <div style={{ background: '#F4F7FC', padding: 10, borderRadius: 10, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <Fish size={16} color="#0A256E" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{isFr ? 'RAS circuit fermé : 3 cycles/an, eaux riches valorisées en engrais' : 'Closed-loop RAS: 3 cycles/yr, nutrient water reused as fertilizer'}</span>
              </div>
              <div style={{ background: '#F4F7FC', padding: 10, borderRadius: 10, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <Sun size={16} color="#EA6A12" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{isFr ? 'Solaire hybride : −70 % sur la facture énergétique industrielle' : 'Hybrid solar: −70% industrial energy bill'}</span>
              </div>
              <div style={{ background: '#F4F7FC', padding: 10, borderRadius: 10, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <Sprout size={16} color="#0A256E" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{isFr ? 'Résidus de manioc → aliments animaux ; fumier → compost' : 'Cassava peels → animal feed; manure → organic compost'}</span>
              </div>
            </div>
          </div>

          <div style={{ background: '#FFFFFF', borderRadius: 18, padding: 22, border: '1px solid #DDE6F5', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: '#EA6A12', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              {isFr ? 'PORTEUR DU PROJET & RETOUR D’EXPÉRIENCE' : 'PROMOTER TRACK RECORD & FIELD INSIGHT'}
            </span>
            <h3 style={{ margin: 0, color: '#0A256E', fontSize: 19 }}>
              ATTAH Sefa Kossi Joseph — HORIZONXPERT
            </h3>
            <p style={{ margin: 0, fontSize: 13.5, color: '#334155', lineHeight: 1.6 }}>
              {isFr
                ? 'Le choix de la mécanisation intégrale découle directement des cultures réalisées entre 2016 et 2023 à Danyi Wétropé et Danyi Atigba (manioc, soja, maïs, bananiers, poivron, avocatiers), où la pénurie de main-d’œuvre et les pertes post-récolte (30–50 %) ont démontré les limites irréversibles du modèle manuel.'
                : 'The decision to mechanize stems directly from real farming operations run between 2016 and 2023 in Danyi Wétropé and Danyi Atigba (cassava, soy, maize, plantain, pepper, avocado), where labor shortages and 30–50% post-harvest losses proved the limits of manual farming.'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#1E293B' }}>
              {[
                isFr ? 'Programme Tony Elumelu Foundation — TEF-PNUD Mali (2020–2021)' : 'Tony Elumelu Foundation — TEF-UNDP Mali Program (2020–2021)',
                isFr ? 'Masterclass GAIN-AFREXIMBANK : Intra-African Trade 2.0 (Nigeria, 2023)' : 'GAIN-AFREXIMBANK Masterclass: Intra-African Trade 2.0 (Nigeria, 2023)',
                isFr ? 'Alumni Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Bénin, 2013–2016) — Business Administration & Leadership Education · Alumni FASEG — Université de Lomé (Économie Internationale, 2010–2013)' : 'Alumni Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Benin, 2013–2016) — Business Administration & Leadership Education · FASEG Alumni — University of Lomé (International Economics, 2010–2013)',
                isFr ? 'Distribution TOMAFRESH (Togo-Bénin, 2012–2016) & SEFA GLOBAL SERVICES (2018–2025)' : 'TOMAFRESH Distribution (Togo-Benin, 2012–2016) & SEFA GLOBAL SERVICES (2018–2025)',
                isFr ? 'Entreprise individuelle HORIZONXPERT · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014' : 'HORIZONXPERT Sole Proprietorship · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014',
              ].map((cred) => (
                <div key={cred} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <Award size={15} color="#EA6A12" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{cred}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link
                to="/projects/agro-industrie-plateaux"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#0A256E',
                  textDecoration: 'none',
                }}
              >
                <Layers size={15} /> {isFr ? 'Comparer avec le Programme n° 1 (Plantes & Épices)' : 'Compare with Program #1 (Medicinal Plants & Spices)'}{' '}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. PARTAGE & ACCÈS DATA ROOM */}
        <section
          style={{
            background: 'linear-gradient(135deg, #0A256E 0%, #133899 100%)',
            color: '#FFFFFF',
            borderRadius: 18,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div style={{ maxWidth: 640 }}>
              <h2 style={{ margin: 0, color: '#FFFFFF', fontSize: 21 }}>
                {isFr ? 'Intéressé par GOSHEN-EPHRAIM (Co-investissement, Crédit-bail, Partenariat) ?' : 'Interested in GOSHEN-EPHRAIM (Co-Investment, Leasing, Partnership)?'}
              </h2>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: '#DCE8FF', lineHeight: 1.55 }}>
                {isFr
                  ? 'Partagez cette page dans vos réseaux ou demandez l’accès au dossier technique complet (devis machines, modèle financier révisé, contrat-type de dividende foncier 5 %) sous accord de confidentialité.'
                  : 'Share this program across your networks or request access to the complete technical package (equipment quotes, revised financial model, 5% land-dividend lease template) under NDA.'}
              </p>
            </div>
            <Link
              to="/invest?project=goshen-ephraim&instrument=equity_jv"
              className="button button-champagne"
              style={{ background: '#EA6A12', borderColor: '#EA6A12', color: '#FFFFFF', fontWeight: 700, padding: '12px 20px' }}
            >
              <Leaf size={16} /> {isFr ? 'Ouvrir une demande Data Room' : 'Open NDA Data Room Request'}
            </Link>
          </div>
          <CampaignShareToolbar dark title={shareTitle} summary={shareSummary} url={shareUrl} />
        </section>
      </div>
    </div>
  );
}
