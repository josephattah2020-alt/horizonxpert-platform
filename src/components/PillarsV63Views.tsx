import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  Layers,
  MessageCircle,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { getV4Copy } from '../lib/v4I18n';
import { PILLARS_V63, findPillarV63 } from '../data/pillarsV63';
import HxHorizontalRail from './HxHorizontalRail';

export function DivisionsPageV63() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  return (
    <>
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {copy.sections.pillarsEyebrow}
          </div>
          <h1 style={{ maxWidth: 860 }}>{copy.sections.pillarsTitle}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {fr
              ? 'HORIZONXPERT intervient comme entreprise de commerce et de services multisectoriels à travers six pôles structurés. Cliquez sur un pôle pour consulter sa finalité, ses objectifs, son périmètre vérifiable et sa méthodologie d’exécution.'
              : 'HORIZONXPERT operates as a multisector commerce and services enterprise across six structured pillars. Select any pillar to view its purpose, objectives, verifiable scope and execution methodology.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {[
            {
              kickerFr: 'DIVISION 01 · COMMERCE & APPROVISIONNEMENT',
              kickerEn: 'DIVISION 01 · TRADE & PROCUREMENT',
              titleFr: 'Négoce, sourcing international et équipements techniques',
              titleEn: 'Trading, international sourcing and technical equipment',
              descFr: 'Qualification fournisseurs, comparaison d’offres et fourniture de machines, matériaux et matériels professionnels.',
              descEn: 'Supplier qualification, offer benchmarking and supply of industrial machinery, materials and equipment.',
              slugs: ['global-trade', 'equipment'],
            },
            {
              kickerFr: 'DIVISION 02 · PRODUCTION & TRANSFORMATION',
              kickerEn: 'DIVISION 02 · PRODUCTION & PROCESSING',
              titleFr: 'Agro-industrie et valorisation des chaînes de valeur',
              titleEn: 'Agro-industry and value-chain processing',
              descFr: 'Équipements agricoles, unités de transformation agroalimentaire et structuration de filières productives.',
              descEn: 'Agricultural equipment, food-processing units and productive value-chain structuring.',
              slugs: ['agriculture'],
            },
            {
              kickerFr: 'DIVISION 03 · SERVICES & SOLUTIONS PROFESSIONNELLES',
              kickerEn: 'DIVISION 03 · PROFESSIONAL SERVICES & SOLUTIONS',
              titleFr: 'Conseil, numérique, initiatives territoriales et représentation commerciale',
              titleEn: 'Advisory, digital solutions, territorial initiatives and commercial representation',
              descFr: 'Ingénierie de projets, plateformes numériques, inclusion économique et réseaux de distribution B2B.',
              descEn: 'Project structuring, digital platforms, economic inclusion and B2B distribution networks.',
              slugs: ['digital', 'services', 'logistics'],
            },
          ].map((group) => (
            <div key={group.kickerFr} className="hx67-division-group">
              <div className="hx67-division-header">
                <div>
                  <span className="hx67-division-kicker">{fr ? group.kickerFr : group.kickerEn}</span>
                  <h2>{fr ? group.titleFr : group.titleEn}</h2>
                  <p>{fr ? group.descFr : group.descEn}</p>
                </div>
              </div>
              <div className="hx63-pillar-grid">
                {PILLARS_V63.filter((p) => group.slugs.includes(p.slug)).map((pillar) => {
              const title = fr ? pillar.titleFr : pillar.titleEn;
              const summary = fr ? pillar.summaryFr : pillar.summaryEn;
              const highlights = (fr ? pillar.scopeFr : pillar.scopeEn).slice(0, 3);
              return (
                <article key={pillar.slug} className="hx63-pillar-card">
                  <Link to={`/divisions/${pillar.slug}`} className="hx63-pillar-media" aria-label={title}>
                    <img src={pillar.image} alt={title} loading="lazy" />
                    <span className="hx63-pillar-badge">
                      {pillar.code} · {copy.pillarPrefix}
                    </span>
                  </Link>

                  <div className="hx63-pillar-body">
                    <h3>
                      <Link to={`/divisions/${pillar.slug}`}>{title}</Link>
                    </h3>
                    <p className="hx63-pillar-summary">{summary}</p>

                    <ul className="hx63-pillar-bullets">
                      {highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={15} color="#087A5B" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="hx63-pillar-note">{copy.availabilityFormula}</div>

                    <div className="hx63-pillar-actions">
                      <Link to={`/divisions/${pillar.slug}`} className="button">
                        {fr ? 'Détails du pôle' : 'Pillar details'} <ArrowUpRight size={15} />
                      </Link>
                      <Link
                        to={`/contact?topic=${encodeURIComponent(title)}`}
                        className="button button-ghost"
                      >
                        {fr ? 'Présenter un besoin' : 'Submit need'}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function DivisionDetailPageV63({ trade = false }: { trade?: boolean }) {
  const { slug } = useParams();
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  const pillar = findPillarV63(trade ? 'global-trade' : slug) || PILLARS_V63[0];
  const title = fr ? pillar.titleFr : pillar.titleEn;
  const tagline = fr ? pillar.taglineFr : pillar.taglineEn;
  const purpose = fr ? pillar.purposeFr : pillar.purposeEn;
  const objectives = fr ? pillar.objectivesFr : pillar.objectivesEn;
  const scope = fr ? pillar.scopeFr : pillar.scopeEn;
  const deliverables = fr ? pillar.deliverablesFr : pillar.deliverablesEn;
  const methodology = fr ? pillar.methodologyFr : pillar.methodologyEn;
  const proofs = fr ? pillar.proofsFr : pillar.proofsEn;
  const audiences = fr ? pillar.audiencesFr : pillar.audiencesEn;
  const otherPillars = PILLARS_V63.filter((p) => p.slug !== pillar.slug);

  const whatsappUrl = `https://wa.me/22892366789?text=${encodeURIComponent(
    fr
      ? `Bonjour HORIZONXPERT, je souhaite échanger au sujet du pôle ${pillar.code} (${pillar.titleFr}).`
      : `Hello HORIZONXPERT, I would like to discuss Pillar ${pillar.code} (${pillar.titleEn}).`
  )}`;

  return (
    <>
      <section className="hx63-detail-hero">
        <img className="hx63-detail-hero-img" src={pillar.image} alt={title} />
        <div className="hx63-detail-hero-overlay" />
        <div className="container hx63-detail-hero-inner">
          <Link className="hx63-back-pill" to="/divisions">
            <ArrowLeft size={15} />
            {fr ? 'Tous les pôles d’activité' : 'All business pillars'}
          </Link>
          <div className="hx-v4-hero-eyebrow" style={{ marginTop: 18 }}>
            <span className="hx-gold-line" />
            HORIZONXPERT · {copy.pillarPrefix} {pillar.code}
          </div>
          <h1>{title}</h1>
          <p className="hx63-detail-tagline">{tagline}</p>
          <div className="hx63-detail-hero-cta">
            <Link
              to={`/contact?topic=${encodeURIComponent(`Pôle ${pillar.code} : ${title}`)}`}
              className="button button-champagne"
            >
              {fr ? 'Présenter mon besoin' : 'Submit my requirement'} <ArrowUpRight size={16} />
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="button hx63-wa-btn">
              <MessageCircle size={16} />
              {fr ? 'Échanger sur WhatsApp' : 'Chat on WhatsApp'}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container hx63-two-col">
          <article className="hx63-panel">
            <span className="hx63-kicker">
              <Compass size={15} />
              {fr ? 'FINALITÉ & ENJEU TERRAIN' : 'PURPOSE & FIELD CONTEXT'}
            </span>
            <h2>{fr ? 'Pourquoi ce pôle existe' : 'Why this pillar exists'}</h2>
            <p className="hx63-prose">{purpose}</p>
            <div className="hx63-pillar-note" style={{ marginTop: 18 }}>
              {copy.availabilityFormula}
            </div>
          </article>

          <article className="hx63-panel hx63-panel--tinted">
            <span className="hx63-kicker">
              <Target size={15} />
              {fr ? 'OBJECTIFS OPÉRATIONNELS' : 'OPERATIONAL OBJECTIVES'}
            </span>
            <h2>{fr ? 'Nos objectifs concrets' : 'Our concrete objectives'}</h2>
            <ul className="hx63-check-list">
              {objectives.map((obj) => (
                <li key={obj}>
                  <CheckCircle2 size={17} color="#087A5B" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section hx-v4-ivory">
        <div className="container hx63-two-col">
          <div>
            <span className="hx63-kicker">
              <Layers size={15} />
              {fr ? 'PÉRIMÈTRE D’INTERVENTION' : 'SCOPE OF SERVICES'}
            </span>
            <h2 style={{ marginTop: 8 }}>
              {fr ? 'Domaines couverts par ce pôle' : 'Areas covered by this pillar'}
            </h2>
            <div className="hx63-scope-grid">
              {scope.map((item, idx) => (
                <div key={item} className="hx63-scope-item">
                  <span className="hx63-scope-num">0{idx + 1}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hx63-stack">
            <article className="hx63-panel">
              <span className="hx63-kicker">
                <FileCheck2 size={15} />
                {fr ? 'LIVRABLES DOCUMENTÉS' : 'DOCUMENTED DELIVERABLES'}
              </span>
              <h3>{fr ? 'Ce que vous recevez concrètement' : 'What you concretely receive'}</h3>
              <ul className="hx63-check-list">
                {deliverables.map((del) => (
                  <li key={del}>
                    <CheckCircle2 size={16} color="#087A5B" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="hx63-panel">
              <span className="hx63-kicker">
                <Users size={15} />
                {fr ? 'PUBLICS CONCERNÉS' : 'WHO THIS SERVES'}
              </span>
              <div className="hx63-tags">
                {audiences.map((aud) => (
                  <span key={aud} className="hx63-tag">
                    {aud}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="hx63-kicker">
            <ShieldCheck size={15} />
            {fr ? 'MÉTHODOLOGIE CERTIFIABLE' : 'CERTIFIABLE METHODOLOGY'}
          </span>
          <h2 style={{ margin: '8px 0 22px' }}>
            {fr ? 'Un parcours d’exécution en 4 étapes vérifiables' : 'A verifiable 4-step execution workflow'}
          </h2>
          <div className="hx63-steps-grid">
            {methodology.map((m) => (
              <article key={m.step} className="hx63-step-card">
                <span className="hx63-step-badge">
                  {fr ? 'ÉTAPE' : 'STEP'} {m.step}
                </span>
                <h3>{m.title}</h3>
                <p>{m.detail}</p>
              </article>
            ))}
          </div>

          <div className="hx63-proof-box">
            <div>
              <span className="hx63-kicker" style={{ color: '#E3BC73' }}>
                <ShieldCheck size={15} />
                {fr ? 'REPÈRES & ENGAGEMENTS VÉRIFIABLES' : 'VERIFIABLE BENCHMARKS & COMMITMENTS'}
              </span>
              <h3>{fr ? 'La preuve avant l’affirmation' : 'Evidence before claims'}</h3>
              <ul>
                {proofs.map((proof) => (
                  <li key={proof}>{proof}</li>
                ))}
              </ul>
            </div>
            <div className="hx63-proof-actions">
              <Link
                to={`/contact?topic=${encodeURIComponent(`Pôle ${pillar.code} : ${title}`)}`}
                className="button button-champagne"
              >
                {fr ? 'Soumettre mon cahier des charges' : 'Submit my brief'} <ArrowUpRight size={16} />
              </Link>
              {pillar.relatedLink &&
                (pillar.relatedLink.external ? (
                  <a
                    href={pillar.relatedLink.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button hx63-outline-light"
                  >
                    {fr ? pillar.relatedLink.labelFr : pillar.relatedLink.labelEn} <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <Link to={pillar.relatedLink.to} className="button hx63-outline-light">
                    {fr ? pillar.relatedLink.labelFr : pillar.relatedLink.labelEn} <ArrowUpRight size={15} />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section hx-v4-ivory">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'CONTINUER LA DÉCOUVERTE' : 'CONTINUE EXPLORING'}
              </span>
              <h2>{fr ? 'Les autres pôles d’activité HORIZONXPERT' : 'Other HORIZONXPERT business pillars'}</h2>
            </div>
            <Link to="/about" className="underlined-link">
              {fr ? 'Cap Stratégique & Fondateur' : 'Strategic Direction & Founder'} <ArrowUpRight size={16} />
            </Link>
          </div>
          <HxHorizontalRail itemCount={otherPillars.length} cardMinWidth={265}>
            {otherPillars.map((other) => (
              <Link key={other.slug} to={`/divisions/${other.slug}`} className="hx63-mini-pillar">
                <img src={other.image} alt={fr ? other.titleFr : other.titleEn} loading="lazy" />
                <div className="hx63-mini-pillar-body">
                  <span>{other.code} · {copy.pillarPrefix}</span>
                  <h4>{fr ? other.titleFr : other.titleEn}</h4>
                </div>
              </Link>
            ))}
          </HxHorizontalRail>
        </div>
      </section>
    </>
  );
}
