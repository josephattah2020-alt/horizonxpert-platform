import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import PublicAdShowcase from './PublicAdShowcase';

export default function MivavoSection() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const [open, setOpen] = useState(0);

  const pillars = fr
    ? [
        {
          k: '01',
          t: 'Mission',
          d: 'Sécuriser l’approvisionnement, la fourniture d’équipements professionnels et l’accompagnement multisectoriel des entreprises, organisations et porteurs de projets avec des offres documentées, des prix rendus transparents et des engagements écrits.',
        },
        {
          k: '02',
          t: 'Valeurs & Éthique',
          d: 'La preuve avant l’affirmation : intégrité contractuelle, clarté du périmètre, conformité légale (RCCM / NIF), discipline financière et transparence totale sur la maturité réelle de chaque offre ou projet.',
        },
        {
          k: '03',
          t: 'Vision',
          d: 'Bâtir depuis Lomé une entreprise individuelle togolaise de référence, reconnue pour la fiabilité de ses opérations multisectorielles et l’utilité concrète de ses écosystèmes numériques (EQUIPMALL, NENYO) entre le Togo, la CEDEAO et les marchés internationaux.',
        },
        {
          k: '04',
          t: 'Objectifs stratégiques',
          d: 'Consolider nos trois divisions opérationnelles (Commerce & approvisionnement, Production & transformation, Services professionnels), déployer le showroom hybride pilote EQUIPMALL à Lomé et maintenir une gestion rigoureuse alignée sur le référentiel SYSCOHADA.',
        },
      ]
    : [
        {
          k: '01',
          t: 'Mission',
          d: 'Deliver reliable procurement, professional equipment supply and multisector business services to companies, organizations and project owners through documented offers, transparent landed pricing and written commitments.',
        },
        {
          k: '02',
          t: 'Values & Ethics',
          d: 'Evidence before claims: contractual integrity, scope clarity, legal compliance (RCCM / NIF), financial discipline and full transparency on the real maturity of every offer and project.',
        },
        {
          k: '03',
          t: 'Vision',
          d: 'Build from Lomé a trusted Togolese sole-proprietorship benchmark recognized for disciplined multisector operations and practical digital ecosystems (EQUIPMALL, NENYO) connecting Togo, ECOWAS and international markets.',
        },
        {
          k: '04',
          t: 'Strategic Objectives',
          d: 'Strengthen our three operational divisions (Trade & Procurement, Production & Processing, Professional Services), launch the EQUIPMALL pilot hybrid showroom in Lomé and maintain sound SYSCOHADA-aligned governance.',
        },
      ];

  return (
    <section className="section" id="cap-strategique" style={{ background: '#F3F6FC' }}>
      <span id="mivavo" />
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20, alignItems: 'start' }}>
        <div>
          <span className="eyebrow">
            <span className="orange-line" />
            {fr ? 'CAP STRATÉGIQUE & GOUVERNANCE' : 'STRATEGIC DIRECTION & GOVERNANCE'}
          </span>
          <h2 style={{ marginTop: 8, marginBottom: 14, color: '#0032A8' }}>
            {fr ? 'Mission, Valeurs, Vision & Objectifs' : 'Mission, Values, Vision & Objectives'}
          </h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {pillars.map((m, i) => (
              <div key={m.t} style={{ background: '#FFFFFF', border: '1px solid #D9E3F5', borderRadius: 14, overflow: 'hidden' }}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '13px 15px',
                    background: 'none',
                    border: 0,
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: '#132347',
                    fontWeight: 700,
                  }}
                >
                  <span>
                    <strong style={{ color: '#F07814', marginRight: 10 }}>{m.k}</strong>
                    {m.t}
                  </span>
                  <ChevronDown size={17} style={{ color: '#0032A8', transform: open === i ? 'rotate(180deg)' : 'none', transition: '.2s' }} />
                </button>
                {open === i && (
                  <p style={{ margin: 0, padding: '0 15px 14px', color: '#526382', fontSize: 14, lineHeight: 1.65 }}>
                    {m.d}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
        <div>
          <PublicAdShowcase mode="banner" />
        </div>
      </div>
    </section>
  );
}
