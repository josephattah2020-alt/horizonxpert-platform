import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import {
  fetchEquipmallPublicMetrics,
  UNAVAILABLE_EQUIPMALL_METRICS,
  type EquipmallPublicMetrics
} from '../lib/equipmallLiveBridge';

type PillarStatusItem = {
  code: string;
  nameFr: string;
  nameEn: string;
  scopeFr: string;
  scopeEn: string;
  statusFr: string;
  statusEn: string;
  tone: 'emerald' | 'navy' | 'gold';
};

/**
 * V4 P0 (AUD-003 & AUD-004):
 * - Removed all hardcoded deployment percentages (92%, 86%, 78%, 95%, 74%, 82%).
 * - Removed unverified "100% Conformité OHADA" badge.
 * - Removed hardcoded initial poll counts (14/9/11/12).
 * Displays only verifiable institutional facts and official qualitative V4 statuses.
 */
const V4_STRATEGIC_PILLARS: PillarStatusItem[] = [
  {
    code: '01',
    nameFr: 'Commerce & marchés',
    nameEn: 'Trade & markets',
    scopeFr: 'Négoce, sourcing, approvisionnement et mise en relation fournisseurs',
    scopeEn: 'Trading, sourcing, procurement and supplier coordination',
    statusFr: 'En structuration active',
    statusEn: 'Active structuring',
    tone: 'emerald'
  },
  {
    code: '02',
    nameFr: 'Industrie & infrastructures',
    nameEn: 'Industry & infrastructure',
    scopeFr: 'Équipements professionnels, machines, matériaux et BTP sur cahier des charges',
    scopeEn: 'Professional equipment, machinery, materials and civil works on specification',
    statusFr: 'En préparation · Sur étude',
    statusEn: 'In preparation · Case by case',
    tone: 'navy'
  },
  {
    code: '03',
    nameFr: 'Agro-industrie & économie verte',
    nameEn: 'Agribusiness & green economy',
    scopeFr: 'Chaînes de valeur agricoles, élevage, aquaculture et transformation locale',
    scopeEn: 'Agricultural value chains, livestock, aquaculture and local processing',
    statusFr: 'En étude · Recherche de partenaires',
    statusEn: 'Under study · Seeking partners',
    tone: 'gold'
  },
  {
    code: '04',
    nameFr: 'Ingénierie & innovation numérique',
    nameEn: 'Engineering & digital innovation',
    scopeFr: 'Conseil, cadrage fonctionnel et développement de plateformes numériques',
    scopeEn: 'Advisory, functional scoping and digital platform development',
    statusFr: 'En structuration',
    statusEn: 'Structuring',
    tone: 'navy'
  },
  {
    code: '05',
    nameFr: 'Développement territorial & projets',
    nameEn: 'Territorial development & projects',
    scopeFr: 'Montage de dossiers de projets, inclusion économique et initiatives locales',
    scopeEn: 'Project dossier structuring, economic inclusion and local initiatives',
    statusFr: 'En structuration',
    statusEn: 'Structuring',
    tone: 'navy'
  },
  {
    code: '06',
    nameFr: 'Distribution & représentation commerciale',
    nameEn: 'Distribution & commercial representation',
    scopeFr: 'Réseaux commerciaux, mandats de représentation et services de proximité',
    scopeEn: 'Commercial networks, representation mandates and proximity services',
    statusFr: 'En préparation · Sous mandat',
    statusEn: 'In preparation · Under mandate',
    tone: 'gold'
  }
];

export default function EcosystemAnalytics() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [eqm, setEqm] = useState<EquipmallPublicMetrics>(UNAVAILABLE_EQUIPMALL_METRICS);

  useEffect(() => {
    let active = true;
    void fetchEquipmallPublicMetrics().then((data) => {
      if (active) setEqm(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const badgeStyle = (tone: PillarStatusItem['tone']) => {
    if (tone === 'emerald') return { background: '#ecfdf5', color: '#065f46', border: '1px solid #a7f3d0' };
    if (tone === 'gold') return { background: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' };
    return { background: '#eff6ff', color: '#0e3154', border: '1px solid #bfdbfe' };
  };

  return (
    <section
      className="section hx-v4-governance-section"
      style={{ background: '#F6F4EF', borderTop: '1px solid #DCE2E9' }}
    >
      <div className="container">
        <span className="eyebrow">
          <span className="orange-line" />
          {fr ? 'GOUVERNANCE, MATURITÉ & TRANSPARENCE V4' : 'GOVERNANCE, MATURITY & V4 TRANSPARENCY'}
        </span>
        <h2 style={{ marginTop: 8, marginBottom: 10, color: '#071B3A' }}>
          {fr
            ? 'Un déploiement progressif, factuel et vérifiable.'
            : 'A progressive, factual and verifiable rollout.'}
        </h2>
        <p style={{ maxWidth: 760, color: '#293647', marginBottom: 24, lineHeight: 1.6 }}>
          {fr
            ? 'Conformément à notre charte institutionnelle V4, chaque pôle et chaque plateforme affiche son stade réel d’avancement sans indicateur estimatif non documenté.'
            : 'In line with our V4 institutional charter, each division and platform displays its real stage of maturity without undocumented estimated metrics.'}
        </p>

        {/* Repères institutionnels factuels (zéro chiffre inventé) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 14,
            marginBottom: 24
          }}
        >
          <div style={{ background: '#ffffff', border: '1px solid #DCE2E9', borderRadius: 14, padding: '16px 18px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#087C68', textTransform: 'uppercase', letterSpacing: '.04em' }}>
              {fr ? 'Identité juridique' : 'Legal status'}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#071B3A', marginTop: 6 }}>
              {fr ? 'Immatriculée au Togo' : 'Registered in Togo'}
            </div>
            <div style={{ fontSize: 12.5, color: '#667386', marginTop: 4 }}>
              {fr ? 'RCCM & NIF vérifiables sur demande' : 'RCCM & Tax ID verifiable on request'}
            </div>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #DCE2E9', borderRadius: 14, padding: '16px 18px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#0E3154', textTransform: 'uppercase', letterSpacing: '.04em' }}>
              {fr ? 'Architecture métier' : 'Business architecture'}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#071B3A', marginTop: 6 }}>
              {fr ? '6 pôles stratégiques' : '6 strategic divisions'}
            </div>
            <div style={{ fontSize: 12.5, color: '#667386', marginTop: 4 }}>
              {fr ? 'Siège à Lomé · Ambition Afrique de l’Ouest' : 'HQ in Lomé · West Africa scope'}
            </div>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #DCE2E9', borderRadius: 14, padding: '16px 18px' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#C6A15B', textTransform: 'uppercase', letterSpacing: '.04em' }}>
              {fr ? 'Écosystèmes portés' : 'Ecosystem platforms'}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#071B3A', marginTop: 6 }}>
              EQUIPMALL · NENYO
            </div>
            <div style={{ fontSize: 12.5, color: '#667386', marginTop: 4 }}>
              {eqm.availability === 'live' && eqm.activeOffers !== null
                ? fr
                  ? `EQUIPMALL live : ${eqm.activeOffers} offres (${eqm.verifiedAt})`
                  : `EQUIPMALL live: ${eqm.activeOffers} offers (${eqm.verifiedAt})`
                : fr
                  ? 'Plateformes distinctes · Données live sur API'
                  : 'Independent platforms · Live data via API'}
            </div>
          </div>

          <div style={{ background: '#071B3A', border: '1px solid #0E3154', borderRadius: 14, padding: '16px 18px', color: '#ffffff' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#C6A15B', textTransform: 'uppercase', letterSpacing: '.04em' }}>
              {fr ? 'Espace Investisseurs' : 'Investor Relations'}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#ffffff', marginTop: 6 }}>
              {fr ? 'Data Room sur demande' : 'Data Room on request'}
            </div>
            <div style={{ fontSize: 12.5, color: '#cbd5e1', marginTop: 4 }}>
              <Link to="/invest" style={{ color: '#F6F4EF', textDecoration: 'underline', fontWeight: 600 }}>
                {fr ? 'Accéder aux dossiers structurés →' : 'Access structured dossiers →'}
              </Link>
            </div>
          </div>
        </div>

        {/* Matrice transparente des 6 pôles stratégiques (statuts qualitatifs V4) */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #DCE2E9',
            borderRadius: 18,
            padding: '20px 22px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            <strong style={{ fontSize: 15, color: '#071B3A' }}>
              {fr ? 'État de maturité officiel des 6 pôles stratégiques' : 'Official maturity stage of the 6 strategic divisions'}
            </strong>
            <span style={{ fontSize: 12, color: '#667386' }}>
              {fr ? 'Référentiel V4 — statuts qualitatifs vérifiés' : 'V4 register — verified qualitative statuses'}
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {V4_STRATEGIC_PILLARS.map((p) => (
              <div
                key={p.code}
                style={{
                  border: '1px solid #DCE2E9',
                  borderRadius: 12,
                  padding: '14px 16px',
                  background: '#fafaf8',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#C6A15B' }}>PÔLE {p.code}</span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '3px 9px',
                      borderRadius: 999,
                      ...badgeStyle(p.tone)
                    }}
                  >
                    {fr ? p.statusFr : p.statusEn}
                  </span>
                </div>
                <strong style={{ fontSize: 14.5, color: '#071B3A' }}>{fr ? p.nameFr : p.nameEn}</strong>
                <span style={{ fontSize: 12.5, color: '#475569', lineHeight: 1.45 }}>
                  {fr ? p.scopeFr : p.scopeEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
