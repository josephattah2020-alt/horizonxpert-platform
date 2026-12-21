import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Newspaper, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { PublicAnnouncements } from '../components/PublicContentStreams';

export default function NewsPage() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const institutionalUpdates = [
    {
      date: '2026',
      categoryFr: 'Gouvernance & Portail',
      categoryEn: 'Governance & Portal',
      titleFr: 'Déploiement du portail institutionnel HORIZONXPERT V4',
      titleEn: 'Rollout of the HORIZONXPERT V4 Institutional Portal',
      summaryFr:
        'Refonte complète de l’architecture éditoriale, intégration du référentiel projets à 9 statuts, structuration des 5 instruments investisseurs et mise en place de la Data Room à accès contrôlé.',
      summaryEn:
        'Full overhaul of the editorial architecture, 9-stage project framework, 5 investor instruments and controlled-access Data Room.',
      ctaUrl: '/invest',
      ctaLabelFr: 'Découvrir l’espace investisseurs',
      ctaLabelEn: 'Explore investor portal',
    },
    {
      date: '2026',
      categoryFr: 'Écosystèmes Numériques',
      categoryEn: 'Digital Ecosystems',
      titleFr: 'Structuration autonome des plateformes EQUIPMALL et NENYO',
      titleEn: 'Autonomous structuring of EQUIPMALL and NENYO platforms',
      summaryFr:
        'Chaque plateforme du portefeuille dispose de son périmètre technique, de son domaine dédié et de sa gouvernance opérationnelle propre, sous la coordination stratégique de HORIZONXPERT.',
      summaryEn:
        'Each portfolio platform operates with its own technical scope, dedicated domain and operational governance under HORIZONXPERT strategic coordination.',
      ctaUrl: '/ecosystems',
      ctaLabelFr: 'Explorer nos écosystèmes',
      ctaLabelEn: 'Explore ecosystems',
    },
    {
      date: '2025',
      categoryFr: 'Immatriculation Officielle',
      categoryEn: 'Official Registration',
      titleFr: 'Enregistrement officiel de HORIZONXPERT au Togo',
      titleEn: 'Official registration of HORIZONXPERT in Togo',
      summaryFr:
        'Immatriculation au Registre du Commerce et du Crédit Mobilier (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) à Lomé, posant le socle juridique de nos activités multisectorielles.',
      summaryEn:
        'Registered with the Trade and Personal Property Credit Register in Lomé (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014), establishing the legal foundation of our multisector activities.',
      ctaUrl: '/about',
      ctaLabelFr: 'Consulter le profil du groupe',
      ctaLabelEn: 'View group profile',
    },
  ];

  return (
    <div className="hx-news-page">
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {fr ? 'ACTUALITÉS, PUBLICATIONS & RAPPORTS' : 'NEWS, PUBLICATIONS & REPORTS'}
          </div>
          <h1>{fr ? 'Annonces officielles et jalons du groupe.' : 'Official announcements and group milestones.'}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {fr
              ? 'Suivez l’avancement vérifié de nos pôles d’activité, de nos projets structurés et de nos écosystèmes numériques.'
              : 'Follow verified progress across our business divisions, structured projects and digital ecosystems.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {fr ? 'COMMUNICATIONS INSTITUTIONNELLES' : 'INSTITUTIONAL COMMUNICATIONS'}
              </span>
              <h2>{fr ? 'Repères et publications récentes.' : 'Recent milestones and publications.'}</h2>
            </div>
          </div>

          <div className="hx-v4-grid">
            {institutionalUpdates.map((item) => (
              <article className="hx-v4-card" key={item.titleFr}>
                <div className="hx-v4-card-meta">
                  <span className="hx-v4-badge hx-v4-badge--structuring">
                    <Newspaper size={12} /> {fr ? item.categoryFr : item.categoryEn}
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: '#667386' }}>{item.date}</span>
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
            <h2 style={{ margin: '6px 0 8px' }}>{fr ? 'Besoin d’un dossier officiel ou d’une note de presse ?' : 'Need an official dossier or press note?'}</h2>
            <p style={{ margin: 0, color: '#667386' }}>
              <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#0B7A5C' }} />
              {fr ? 'Nos documents officiels sont transmis sur demande qualifiée via la Data Room.' : 'Official documents are shared upon qualified request through the Data Room.'}
            </p>
          </div>
          <Link to="/invest" className="button">
            {fr ? 'Accéder à la Data Room' : 'Access Data Room'} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
