import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Newspaper, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { PublicAnnouncements } from '../components/PublicContentStreams';

export default function NewsPage() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const institutionalUpdates = [
    {
      date: '2025',
      categoryFr: 'Immatriculation officielle',
      categoryEn: 'Official registration',
      titleFr: 'Enregistrement officiel de HORIZONXPERT au Togo',
      titleEn: 'Official registration of HORIZONXPERT in Togo',
      summaryFr:
        'HORIZONXPERT est enregistrée au Togo depuis 2025 (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, siège à Lomé), établissant le socle juridique de ses activités commerciales, de sourcing et de structuration de projets.',
      summaryEn:
        'HORIZONXPERT has been registered in Togo since 2025 (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, based in Lomé), establishing the legal foundation for its commercial, sourcing and project structuring activities.',
      ctaUrl: '/about',
      ctaLabelFr: 'Consulter le profil de l’entreprise',
      ctaLabelEn: 'View company profile',
    },
    {
      dateFr: 'En cours',
      dateEn: 'Ongoing',
      categoryFr: 'Portefeuille & Écosystèmes',
      categoryEn: 'Portfolio & Ecosystems',
      titleFr: 'Présentation structurée des pôles d’activité et projets numériques',
      titleEn: 'Structured presentation of business divisions and digital projects',
      summaryFr:
        'Le portail présente les six pôles d’activité de HORIZONXPERT ainsi que l’avancement transparent de ses initiatives numériques dédiées (EQUIPMALL en développement et NENYO en structuration), distinguées selon leur niveau réel de maturité.',
      summaryEn:
        'The portal presents HORIZONXPERT’s six business pillars alongside transparent progress updates on its dedicated digital initiatives (EQUIPMALL in development and NENYO under structuring), classified by real maturity stage.',
      ctaUrl: '/projects',
      ctaLabelFr: 'Explorer le portefeuille projets',
      ctaLabelEn: 'Explore project portfolio',
    },
    {
      dateFr: 'Ouvert',
      dateEn: 'Open',
      categoryFr: 'Partenariats & Fournisseurs',
      categoryEn: 'Partnerships & Suppliers',
      titleFr: 'Ouverture des échanges avec partenaires techniques, fournisseurs et investisseurs',
      titleEn: 'Open dialogue with technical partners, suppliers and investors',
      summaryFr:
        'HORIZONXPERT reçoit les demandes de devis professionnels, les propositions de partenariats fournisseurs ou techniques ainsi que les demandes d’accès qualifié à la documentation investisseurs.',
      summaryEn:
        'HORIZONXPERT welcomes professional quotation requests, supplier and technical partnership proposals, as well as qualified requests for investor documentation access.',
      ctaUrl: '/partners',
      ctaLabelFr: 'Découvrir nos partenariats',
      ctaLabelEn: 'Explore partnerships',
    },
  ];

  return (
    <div className="hx-news-page">
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {fr ? 'ACTUALITÉS & PUBLICATIONS' : 'NEWS & PUBLICATIONS'}
          </div>
          <h1>{fr ? 'Repères vérifiés et communications officielles.' : 'Verified milestones and official updates.'}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {fr
              ? 'Suivez les repères vérifiés de HORIZONXPERT, l’évolution de nos pôles d’activité et nos annonces officielles.'
              : 'Follow HORIZONXPERT’s verified milestones, business division updates and official announcements.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'REPÈRES INSTITUTIONNELS' : 'INSTITUTIONAL MILESTONES'}
              </span>
              <h2>{fr ? 'Informations vérifiées et jalons en cours.' : 'Verified information and ongoing milestones.'}</h2>
            </div>
          </div>

          <div
            style={{
              background: '#F7F5EF',
              border: '1px solid #E4E8ED',
              borderLeft: '4px solid #C8943E',
              borderRadius: 12,
              padding: '14px 18px',
              marginBottom: 24,
              fontSize: 13.5,
              color: '#34445A',
              lineHeight: 1.55,
            }}
          >
            <strong style={{ color: '#071B3A' }}>{fr ? 'Règle éditoriale : ' : 'Editorial rule: '}</strong>
            {fr
              ? 'Aucune actualité n’est publiée avec une date approximative ou une réalisation non vérifiée. Seuls les jalons juridiques établis, les orientations actives et les publications confirmées par HORIZONXPERT figurent sur cette page.'
              : 'No news item is published with an approximate date or unverified claim. Only established legal milestones, active directions and confirmed HORIZONXPERT publications appear on this page.'}
          </div>

          <div className="hx-v4-grid">
            {institutionalUpdates.map((item) => (
              <article className="hx-v4-card" key={item.titleFr}>
                <div className="hx-v4-card-meta">
                  <span className="hx-v4-badge hx-v4-badge--structuring">
                    <Newspaper size={12} /> {fr ? item.categoryFr : item.categoryEn}
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: '#34445A' }}>
                    {item.date ?? (fr ? item.dateFr : item.dateEn)}
                  </span>
                </div>
                <h3>{fr ? item.titleFr : item.titleEn}</h3>
                <p>{fr ? item.summaryFr : item.summaryEn}</p>
                <div className="hx-v4-card-footer">
                  <Link to={item.ctaUrl}>
                    {fr ? item.ctaLabelFr : item.ctaLabelEn} <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PublicAnnouncements />

      <section className="section hx-v4-ivory">
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
          <div>
            <span className="eyebrow">
              <FileText size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {fr ? 'DOCUMENTATION & PRESSE' : 'DOCUMENTATION & PRESS'}
            </span>
            <h2 style={{ margin: '6px 0 8px' }}>{fr ? 'Besoin d’un dossier de présentation ou d’une précision officielle ?' : 'Need a presentation dossier or official clarification?'}</h2>
            <p style={{ margin: 0, color: '#34445A' }}>
              <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#087A5B' }} />
              {fr ? 'Les documents de présentation détaillés sont transmis sur demande qualifiée.' : 'Detailed presentation documents are shared upon qualified request.'}
            </p>
          </div>
          <Link to="/invest" className="button">
            {fr ? 'Demander un accès documentaire' : 'Request document access'} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
