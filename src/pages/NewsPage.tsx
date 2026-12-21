import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText, Newspaper, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';
import { pick4 } from '../lib/v4I18n';
import { PublicAnnouncements } from '../components/PublicContentStreams';

export default function NewsPage() {
  const { locale } = useLanguage();

  const ui = pick4(locale, {
    fr: {
      eyebrow: 'ACTUALITÉS & PUBLICATIONS',
      h1: 'Repères vérifiés et communications officielles.',
      lead: 'Suivez les repères vérifiés de HORIZONXPERT, l’évolution de nos pôles d’activité et nos annonces officielles.',
      secEyebrow: 'REPÈRES INSTITUTIONNELS',
      secTitle: 'Informations vérifiées et jalons en cours.',
      ruleLabel: 'Règle éditoriale : ',
      ruleText: 'Aucune actualité n’est publiée avec une date approximative ou une réalisation non vérifiée. Seuls les jalons juridiques établis, les orientations actives et les publications confirmées par HORIZONXPERT figurent sur cette page.',
      pressEyebrow: 'DOCUMENTATION & PRESSE',
      pressTitle: 'Besoin d’un dossier de présentation ou d’une précision officielle ?',
      pressNote: 'Les documents de présentation détaillés sont transmis sur demande qualifiée.',
      pressBtn: 'Demander un accès documentaire',
      updates: [
        {
          date: '2025',
          category: 'Immatriculation officielle',
          title: 'Enregistrement officiel de HORIZONXPERT au Togo',
          summary: 'HORIZONXPERT est enregistrée au Togo depuis 2025 (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, siège à Lomé), établissant le socle juridique de ses activités commerciales, de sourcing et de structuration de projets.',
          ctaUrl: '/about',
          ctaLabel: 'Consulter le profil de l’entreprise',
        },
        {
          date: 'En cours',
          category: 'Portefeuille & Écosystèmes',
          title: 'Présentation structurée des pôles d’activité et projets numériques',
          summary: 'Le portail présente les six pôles d’activité de HORIZONXPERT ainsi que l’avancement transparent de ses initiatives numériques dédiées (EQUIPMALL en développement et NENYO en structuration), distinguées selon leur niveau réel de maturité.',
          ctaUrl: '/projects',
          ctaLabel: 'Explorer le portefeuille projets',
        },
        {
          date: 'Ouvert',
          category: 'Partenariats & Fournisseurs',
          title: 'Ouverture des échanges avec partenaires techniques, fournisseurs et investisseurs',
          summary: 'HORIZONXPERT reçoit les demandes de devis professionnels, les propositions de partenariats fournisseurs ou techniques ainsi que les demandes d’accès qualifié à la documentation investisseurs.',
          ctaUrl: '/partners',
          ctaLabel: 'Découvrir nos partenariats',
        },
      ],
    },
    en: {
      eyebrow: 'NEWS & PUBLICATIONS',
      h1: 'Verified milestones and official updates.',
      lead: 'Follow HORIZONXPERT’s verified milestones, business pillar updates and official announcements.',
      secEyebrow: 'INSTITUTIONAL MILESTONES',
      secTitle: 'Verified information and ongoing milestones.',
      ruleLabel: 'Editorial rule: ',
      ruleText: 'No news item is published with an approximate date or unverified claim. Only established legal milestones, active directions and confirmed HORIZONXPERT publications appear on this page.',
      pressEyebrow: 'DOCUMENTATION & PRESS',
      pressTitle: 'Need a presentation dossier or official clarification?',
      pressNote: 'Detailed presentation documents are shared upon qualified request.',
      pressBtn: 'Request document access',
      updates: [
        {
          date: '2025',
          category: 'Official registration',
          title: 'Official registration of HORIZONXPERT in Togo',
          summary: 'HORIZONXPERT has been registered in Togo since 2025 (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, based in Lomé), establishing the legal foundation for its commercial, sourcing and project structuring activities.',
          ctaUrl: '/about',
          ctaLabel: 'View company profile',
        },
        {
          date: 'Ongoing',
          category: 'Portfolio & Ecosystems',
          title: 'Structured presentation of business pillars and digital projects',
          summary: 'The portal presents HORIZONXPERT’s six business pillars alongside transparent progress updates on its dedicated digital initiatives (EQUIPMALL in development and NENYO under structuring), classified by real maturity stage.',
          ctaUrl: '/projects',
          ctaLabel: 'Explore project portfolio',
        },
        {
          date: 'Open',
          category: 'Partnerships & Suppliers',
          title: 'Open dialogue with technical partners, suppliers and investors',
          summary: 'HORIZONXPERT welcomes professional quotation requests, supplier and technical partnership proposals, as well as qualified requests for investor documentation access.',
          ctaUrl: '/partners',
          ctaLabel: 'Explore partnerships',
        },
      ],
    },
    es: {
      eyebrow: 'NOTICIAS Y PUBLICACIONES',
      h1: 'Hitos verificados y comunicaciones oficiales.',
      lead: 'Siga los hitos verificados de HORIZONXPERT, la evolución de nuestros polos de actividad y nuestros anuncios oficiales.',
      secEyebrow: 'HITOS INSTITUCIONALES',
      secTitle: 'Información verificada y avances en curso.',
      ruleLabel: 'Regla editorial: ',
      ruleText: 'No se publica ninguna noticia con fecha aproximada o logro no verificado. Solo figuran en esta página hitos legales establecidos, líneas activas y publicaciones confirmadas por HORIZONXPERT.',
      pressEyebrow: 'DOCUMENTACIÓN Y PRENSA',
      pressTitle: '¿Necesita un dossier de presentación o una precisión oficial?',
      pressNote: 'Los documentos detallados se comparten previa solicitud calificada.',
      pressBtn: 'Solicitar acceso documental',
      updates: [
        {
          date: '2025',
          category: 'Registro oficial',
          title: 'Registro oficial de HORIZONXPERT en Togo',
          summary: 'HORIZONXPERT está registrada en Togo desde 2025 (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, sede en Lomé), estableciendo la base legal de sus actividades comerciales, de sourcing y estructuración de proyectos.',
          ctaUrl: '/about',
          ctaLabel: 'Consultar perfil de la empresa',
        },
        {
          date: 'En curso',
          category: 'Cartera y Ecosistemas',
          title: 'Presentación estructurada de polos de actividad y proyectos digitales',
          summary: 'El portal presenta los seis polos de actividad de HORIZONXPERT y el avance transparente de sus iniciativas digitales (EQUIPMALL en desarrollo y NENYO en estructuración), clasificadas según su madurez real.',
          ctaUrl: '/projects',
          ctaLabel: 'Explorar cartera de proyectos',
        },
        {
          date: 'Abierto',
          category: 'Alianzas y Proveedores',
          title: 'Intercambios abiertos con socios técnicos, proveedores e inversores',
          summary: 'HORIZONXPERT recibe solicitudes de cotización profesional, propuestas de alianzas técnicas o de suministro y solicitudes calificadas de documentación para inversores.',
          ctaUrl: '/partners',
          ctaLabel: 'Descubrir nuestras alianzas',
        },
      ],
    },
    pt: {
      eyebrow: 'NOTÍCIAS E PUBLICAÇÕES',
      h1: 'Marcos verificados e comunicações oficiais.',
      lead: 'Acompanhe os marcos verificados da HORIZONXPERT, a evolução dos nossos polos de atividade e os anúncios oficiais.',
      secEyebrow: 'MARCOS INSTITUCIONAIS',
      secTitle: 'Informação verificada e avanços em curso.',
      ruleLabel: 'Regra editorial: ',
      ruleText: 'Nenhuma notícia é publicada com data aproximada ou realização não verificada. Apenas marcos jurídicos estabelecidos, linhas ativas e publicações confirmadas pela HORIZONXPERT constam desta página.',
      pressEyebrow: 'DOCUMENTAÇÃO E IMPRENSA',
      pressTitle: 'Precisa de um dossiê de apresentação ou esclarecimento oficial?',
      pressNote: 'Os documentos detalhados são partilhados mediante pedido qualificado.',
      pressBtn: 'Solicitar acesso documental',
      updates: [
        {
          date: '2025',
          category: 'Registo oficial',
          title: 'Registo oficial da HORIZONXPERT no Togo',
          summary: 'A HORIZONXPERT está registada no Togo desde 2025 (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, sede em Lomé), estabelecendo a base jurídica das suas atividades comerciais, de sourcing e estruturação de projetos.',
          ctaUrl: '/about',
          ctaLabel: 'Consultar perfil da empresa',
        },
        {
          date: 'Em curso',
          category: 'Portfólio e Ecossistemas',
          title: 'Apresentação estruturada dos polos de atividade e projetos digitais',
          summary: 'O portal apresenta os seis polos de atividade da HORIZONXPERT e o progresso transparente das suas iniciativas digitais (EQUIPMALL em desenvolvimento e NENYO em estruturação), classificados por maturidade real.',
          ctaUrl: '/projects',
          ctaLabel: 'Explorar portfólio de projetos',
        },
        {
          date: 'Aberto',
          category: 'Parcerias e Fornecedores',
          title: 'Diálogo aberto com parceiros técnicos, fornecedores e investidores',
          summary: 'A HORIZONXPERT recebe pedidos de cotação profissional, propostas de parcerias técnicas ou de fornecimento e pedidos qualificados de documentação para investidores.',
          ctaUrl: '/partners',
          ctaLabel: 'Descobrir as nossas parcerias',
        },
      ],
    },
  });

  return (
    <div className="hx-news-page">
      <section className="hx-v4-hero" style={{ padding: '56px 0 48px' }}>
        <div className="container">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            HORIZONXPERT · {ui.eyebrow}
          </div>
          <h1>{ui.h1}</h1>
          <p className="hx-v4-hero-lead" style={{ marginBottom: 0 }}>
            {ui.lead}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="hx-gold-line" />
                {ui.secEyebrow}
              </span>
              <h2>{ui.secTitle}</h2>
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
            <strong style={{ color: '#071B3A' }}>{ui.ruleLabel}</strong>
            {ui.ruleText}
          </div>

          <div className="hx-v4-grid">
            {ui.updates.map((item) => (
              <article className="hx-v4-card" key={item.title}>
                <div className="hx-v4-card-meta">
                  <span className="hx-v4-badge hx-v4-badge--structuring">
                    <Newspaper size={12} /> {item.category}
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: '#34445A' }}>{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="hx-v4-card-footer">
                  <Link to={item.ctaUrl}>
                    {item.ctaLabel} <ArrowUpRight size={14} />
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
              {ui.pressEyebrow}
            </span>
            <h2 style={{ margin: '6px 0 8px' }}>{ui.pressTitle}</h2>
            <p style={{ margin: 0, color: '#34445A' }}>
              <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6, color: '#087A5B' }} />
              {ui.pressNote}
            </p>
          </div>
          <Link to="/invest" className="button">
            {ui.pressBtn} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
