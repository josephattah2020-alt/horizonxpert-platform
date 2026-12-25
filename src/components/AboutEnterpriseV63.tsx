import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  GraduationCap,
  History,
  MapPin,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { useLanguage } from '../lib/Language';

export default function AboutEnterpriseV63() {
  const { locale } = useLanguage();
  const fr = locale === 'fr';

  const mivavo = fr
    ? [
        {
          code: '01',
          label: 'MISSION',
          icon: Compass,
          title: 'Connecter les besoins réels à des solutions fiables et documentées',
          text: 'Faciliter l’accès des entreprises, organisations, porteurs de projets et ménages aux équipements, approvisionnements, services professionnels et débouchés commerciaux — avec des prix rendus transparents, une qualification rigoureuse et des engagements écrits.',
        },
        {
          code: '02',
          label: 'VALEURS',
          icon: ShieldCheck,
          title: 'La preuve avant l’affirmation',
          text: 'Clarté du périmètre, transparence sur la maturité réelle des offres, discipline financière, conformité juridique et respect strict du mandat écrit. Aucun financement recherché n’est présenté comme acquis ; aucun partenaire n’est cité sans autorisation.',
        },
        {
          code: '03',
          label: 'VISION',
          icon: Eye,
          title: 'Bâtir depuis Lomé une référence multisectorielle et phygitale en Afrique',
          text: 'Construire progressivement une entreprise togolaise crédible reliant les marchés locaux, régionaux (CEDEAO / ZLECAf) et internationaux grâce à des activités maîtrisées et des écosystèmes complémentaires tels qu’EQUIPMALL et NENYO.',
        },
        {
          code: '04',
          label: 'OBJECTIFS',
          icon: Target,
          title: 'Croissance mesurable, gouvernance rigoureuse et impact durable',
          text: 'Consolider nos six pôles de commerce et services, déployer le showroom hybride pilote EQUIPMALL à Avédji Wessomé (Lomé), créer des emplois qualifiés durables et structurer une gouvernance transparente alignée sur le référentiel SYSCOHADA.',
        },
      ]
    : [
        {
          code: '01',
          label: 'MISSION',
          icon: Compass,
          title: 'Connect real needs to reliable, documented solutions',
          text: 'Facilitate access for businesses, organizations, project sponsors and households to equipment, procurement, professional services and commercial markets with transparent landed pricing and written commitments.',
        },
        {
          code: '02',
          label: 'VALUES',
          icon: ShieldCheck,
          title: 'Evidence before claims',
          text: 'Scope clarity, honesty about maturity levels, financial discipline, regulatory compliance and strict adherence to written mandates.',
        },
        {
          code: '03',
          label: 'VISION',
          icon: Eye,
          title: 'Build a credible multisector phygital enterprise from Lomé',
          text: 'Connect local, ECOWAS/AfCFTA regional and international markets through disciplined operations and dedicated ecosystems including EQUIPMALL and NENYO.',
        },
        {
          code: '04',
          label: 'OBJECTIVES',
          icon: Target,
          title: 'Measurable growth, sound governance and lasting impact',
          text: 'Strengthen our six commerce and services pillars, deploy the EQUIPMALL pilot hybrid showroom in Lomé, generate sustainable skilled jobs and maintain SYSCOHADA-aligned governance.',
        },
      ];

  const genesis = fr
    ? [
        {
          year: '2018 – 2019',
          title: 'Ancrage terrain & Sefa Global Services (Mali)',
          text: 'Début des activités d’intermédiation et de négoce d’équipements entre le Togo, le Mali et les corridors d’approvisionnement asiatiques et moyen-orientaux. Immatriculation de Sefa Global Services au Mali en 2019 (RCCM MA.BKO.2019.A.13910) dans le multiservices agropastoral, agroalimentaire et le négoce.',
        },
        {
          year: '2020 – 2023',
          title: 'Premières références B2B/ONG & Étude de marché CUBE',
          text: 'Traitement de demandes institutionnelles et B2B documentées (ONG ALIMA, Guinée, secteur médical Biomédicalis, base-vie minière SEMOS). Exploitation des plateformes EQUIPEMENTAFRIQUE et Africassime. En 2023, validation terrain au sein de l’incubateur CUBE / AgauRà8 (Togo) : 621 contacts qualifiés en 50 jours au Togo et au Mali.',
        },
        {
          year: '2024',
          title: 'Résilience & Refonte des standards d’infrastructure',
          text: 'Un incident technique sur les anciennes plateformes entraîne la perte de bases de contacts — démontrant que la demande reste forte mais exige une architecture robuste, un CRM centralisé, des procédures écrites et une adresse physique de confiance.',
        },
        {
          year: '2025',
          title: 'Création officielle d’HORIZONXPERT (Togo)',
          text: 'Immatriculation officielle d’HORIZONXPERT à Lomé (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) en tant qu’entreprise de commerce et de services multisectoriels, structurant ses pôles de commerce et services ainsi que l’écosystème EQUIPMALL.',
        },
        {
          year: '2026',
          title: 'Structuration multi-écosystèmes & Dossiers de niveau bancaire',
          text: 'Production de proformas complexes à coût rendu (restauration, agroalimentaire, électricité-plomberie), finalisation du Plan d’affaires intégral EQUIPMALL (v3.15) et déploiement des portails HORIZONXPERT, EQUIPMALL et NENYO.',
        },
      ]
    : [
        {
          year: '2018 – 2019',
          title: 'Field Roots & Sefa Global Services (Mali)',
          text: 'Start of equipment intermediation and trade across Togo, Mali, Asia and the Middle East. Registration of Sefa Global Services in Mali (2019, RCCM MA.BKO.2019.A.13910) in agro-pastoral multiservices and trading.',
        },
        {
          year: '2020 – 2023',
          title: 'B2B/NGO Traction & CUBE Market Study',
          text: 'Documented institutional and B2B inquiries (ALIMA NGO, Guinea, Biomedicalis, SEMOS mining camp) via EQUIPEMENTAFRIQUE and Africassime, followed by the 2023 CUBE / AgauRà8 incubation study: 621 qualified leads in 50 days across Togo and Mali.',
        },
        {
          year: '2024',
          title: 'Resilience & Infrastructure Standards Overhaul',
          text: 'A technical outage on legacy platforms highlighted the need for resilient cloud architecture, centralized CRM tracking, written procedures and a trusted physical showroom.',
        },
        {
          year: '2025',
          title: 'Official Launch of HORIZONXPERT (Togo)',
          text: 'Registration of HORIZONXPERT in Lomé (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) as a multisector commerce and services enterprise, structuring its trade and services pillars alongside the EQUIPMALL ecosystem.',
        },
        {
          year: '2026',
          title: 'Multi-Ecosystem Structuring & Bank-Grade Dossiers',
          text: 'Complex landed-cost proformas (hospitality, agro-processing, electrical/plumbing), completion of the EQUIPMALL Comprehensive Business Plan (v3.15) and rollout of HORIZONXPERT, EQUIPMALL and NENYO platforms.',
        },
      ];

  const trainings = fr
    ? [
        ['Alumni FASEG — Université de Lomé (2010–2013)', 'Faculté des Sciences Économiques et de Gestion (FASEG), Économie Internationale — Socle académique en économie et échanges internationaux'],
        ['Alumni VELI (2013–2016) — Business Administration & Leadership Education', 'Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Bénin, 2013–2016) — Business Administration & Leadership Education'],
        ['FAIEJ (2017–2018)', 'Programme d’appui à l’entrepreneuriat : création, gestion d’entreprise et financement'],
        ['FETAPH – ANPE Togo (2018)', 'Formation professionnelle en création d’entreprises et rédaction de projets'],
        ['Alumni TEF-PNUD Mali (2020)', 'Réseau entrepreneurial panafricain — discipline de projet et gestion de cycle'],
        ['Incubateur CUBE Togo · AgauRà8 (2023)', 'Parcours d’incubation, validation marché terrain et itération du modèle EQUIPMALL'],
        ['Alumni GAIN – AFREXIMBANK (2023)', 'Masterclass « Entrepreneurship & Intra-Africa Trade 2.0 » — corridors commerciaux et ZLECAf'],
      ]
    : [
        ['FASEG Alumni — University of Lomé (2010–2013)', 'Faculty of Economics and Management (FASEG), International Economics — Academic foundation in international trade & economics'],
        ['VELI Alumni (2013–2016) — Business Administration & Leadership Education', 'Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Benin, 2013–2016) — Business Administration & Leadership Education'],
        ['FAIEJ (2017–2018)', 'Youth entrepreneurship program: venture creation and business management'],
        ['FETAPH – ANPE Togo (2018)', 'Vocational training in business creation and project drafting'],
        ['TEF-UNDP Mali Alumni (2020)', 'Pan-African entrepreneurship network — project discipline'],
        ['CUBE Incubator Togo · AgauRà8 (2023)', 'Incubation program and field validation of EQUIPMALL'],
        ['GAIN – AFREXIMBANK Alumni (2023)', 'Masterclass “Entrepreneurship & Intra-Africa Trade 2.0” — AfCFTA trade corridors'],
      ];

  const skills = fr
    ? [
        {
          title: 'Sourcing international & coût rendu',
          desc: 'Maîtrise de la consultation multi-pays (Chine, Turquie, Émirats, sous-région) et du calcul complet FOB, fret, assurance et TEC CEDEAO.',
        },
        {
          title: 'Qualification commerciale B2B & ONG',
          desc: 'Expérience terrain de prospection multicanale (621 contacts qualifiés en 50 jours) et traitement de dossiers PME, institutions et chantiers.',
        },
        {
          title: 'Expertise équipements multisectoriels',
          desc: 'Connaissance opérationnelle de 20 familles d’équipements (HS84/HS85 : énergie solaire, froid, agro-industrie, outillage, BTP, hôtellerie).',
        },
        {
          title: 'Structuration & gouvernance de projets',
          desc: 'Rédaction de plans d’affaires auditables, séparation rigoureuse des entités, discipline contractuelle et exigence de traçabilité SYSCOHADA.',
        },
      ]
    : [
        {
          title: 'International Sourcing & Landed Cost',
          desc: 'Multi-country vendor sourcing (China, Turkey, UAE, West Africa) and full FOB, freight, insurance and ECOWAS CET costing.',
        },
        {
          title: 'B2B & Institutional Qualification',
          desc: 'Proven multi-channel lead generation (621 qualified contacts in 50 days) and SME/NGO quotation handling.',
        },
        {
          title: 'Multisector Equipment Knowledge',
          desc: 'Operational grasp of 20 HS84/HS85 equipment lines (solar energy, refrigeration, agro-processing, tools, construction).',
        },
        {
          title: 'Project Structuring & Governance',
          desc: 'Bank-grade business planning, entity isolation, contractual rigor and SYSCOHADA traceability.',
        },
      ];

  return (
    <>
      <section className="hx63-detail-hero">
        <img className="hx63-detail-hero-img" src="/visuals/hx-corporate-lome.webp" alt="HORIZONXPERT Lomé" />
        <div className="hx63-detail-hero-overlay" />
        <div className="container hx63-detail-hero-inner">
          <div className="hx-v4-hero-eyebrow">
            <span className="hx-gold-line" />
            {fr ? 'INSTITUTIONNEL · L’ENTREPRISE' : 'CORPORATE PROFILE'}
          </div>
          <h1>
            {fr
              ? 'HORIZONXPERT — Entreprise de commerce et de services multisectoriels.'
              : 'HORIZONXPERT — Multisector Commerce & Services Enterprise.'}
          </h1>
          <p className="hx63-detail-tagline">
            {fr
              ? 'Enregistrée en République togolaise en 2025 et basée à Avédji / Adidogomé Wessomé, Carrefour 4e Zone (Lomé), HORIZONXPERT structure des solutions d’approvisionnement, de production, de représentation commerciale et d’écosystèmes numériques fiables.'
              : 'Registered in the Togolese Republic in 2025 and headquartered at Avédji / Adidogomé Wessomé, Carrefour 4e Zone (Lomé), HORIZONXPERT delivers procurement, agro-industrial, commercial representation and digital ecosystem solutions.'}
          </p>
          <div className="hx63-id-strip">
            <span><Building2 size={14} /> RCCM TG-LFW-01-2025-A10-00914</span>
            <span><ShieldCheck size={14} /> NIF 1002020014</span>
            <span><MapPin size={14} /> Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé</span>
          </div>
        </div>
      </section>

      {/* SECTION MIVAVO */}
      <section className="section" id="mivavo">
        <div className="container">
          <span className="hx63-kicker">
            <Compass size={15} />
            {fr ? 'CAP STRATÉGIQUE & GOUVERNANCE' : 'STRATEGIC DIRECTION & GOVERNANCE'}
          </span>
          <h2 style={{ margin: '8px 0 10px' }}>
            {fr ? 'Mission, Valeurs, Vision & Objectifs' : 'Mission, Values, Vision & Objectives'}
          </h2>
          <p className="hx63-prose" style={{ maxWidth: 780, marginBottom: 26 }}>
            {fr
              ? 'Ces quatre piliers directeurs encadrent chaque opération d’approvisionnement, chaque mandat client et chaque projet développé par HORIZONXPERT.'
              : 'These four guiding pillars govern every procurement engagement, client mandate and project developed by HORIZONXPERT.'}
          </p>

          <div className="hx63-mivavo-grid">
            {mivavo.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.code} className="hx63-mivavo-card">
                  <div className="hx63-mivavo-head">
                    <span className="hx63-mivavo-letter">{item.code}</span>
                    <div>
                      <small>{item.label}</small>
                      <h3>{item.title}</h3>
                    </div>
                    <Icon size={20} color="#C8943E" />
                  </div>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION GENÈSE */}
      <section className="section hx-v4-ivory" id="genese">
        <div className="container">
          <span className="hx63-kicker">
            <History size={15} />
            {fr ? 'GENÈSE & TRAJECTOIRE VÉRIFIABLE (2018–2026)' : 'GENESIS & VERIFIABLE TRACK RECORD (2018–2026)'}
          </span>
          <h2 style={{ margin: '8px 0 10px' }}>
            {fr ? 'De l’expérience terrain à une entreprise multisectorielle structurée.' : 'From field experience to a structured multisector enterprise.'}
          </h2>
          <p className="hx63-prose" style={{ maxWidth: 800, marginBottom: 28 }}>
            {fr
              ? 'HORIZONXPERT n’est pas née d’une idée théorique : elle capitalise sur près d’une décennie de pratique réelle du commerce, de l’intermédiation d’équipements et de l’accompagnement entre le Togo, le Mali et les marchés internationaux.'
              : 'HORIZONXPERT was not built on theory: it builds on nearly a decade of hands-on equipment trading, sourcing and enterprise structuring between Togo, Mali and international markets.'}
          </p>

          <div className="hx63-timeline">
            {genesis.map((g) => (
              <article key={g.year} className="hx63-timeline-item">
                <div className="hx63-timeline-year">{g.year}</div>
                <div className="hx63-timeline-card">
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION FONDATEUR */}
      <section className="section" id="fondateur">
        <div className="container">
          <span className="hx63-kicker">
            <Award size={15} />
            {fr ? 'DIRECTION & GOUVERNANCE · LE FONDATEUR' : 'LEADERSHIP & GOVERNANCE · THE FOUNDER'}
          </span>
          <h2 style={{ margin: '8px 0 24px' }}>
            {fr ? 'ATTAH Sefa Kossi Joseph — Fondateur & Dirigeant' : 'ATTAH Sefa Kossi Joseph — Founder & Managing Director'}
          </h2>

          <div className="hx63-founder-grid">
            <aside className="hx63-founder-card">
              <div className="hx63-founder-photo-wrap">
                <img
                  src="/portrait-fondateur-horizonxpert.webp"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/portrait-fondateur-horizonxpert.png';
                  }}
                  alt="ATTAH Sefa Kossi Joseph — Fondateur d'HORIZONXPERT"
                />
              </div>
              <div className="hx63-founder-meta">
                <h3>ATTAH Sefa Kossi Joseph</h3>
                <p className="hx63-founder-role">
                  {fr ? 'Fondateur & Dirigeant · HORIZONXPERT (Lomé, Togo)' : 'Founder & Managing Director · HORIZONXPERT (Lomé, Togo)'}
                </p>
                <p className="hx63-founder-sub">
                  {fr
                    ? 'Promoteur de Sefa Global Services (Mali, 2019), initiateur des écosystèmes EQUIPMALL et NENYO.'
                    : 'Promoter of Sefa Global Services (Mali, 2019), founder of EQUIPMALL and NENYO ecosystems.'}
                </p>
                <blockquote className="hx63-founder-quote">
                  {fr
                    ? '« La crédibilité d’une entreprise africaine se bâtit sur la preuve documentée, la parole tenue et la qualité réelle des solutions livrées sur le terrain. »'
                    : '“An African enterprise earns lasting credibility through documented proof, kept commitments and field-proven delivery.”'}
                </blockquote>
              </div>
            </aside>

            <div className="hx63-founder-details">
              <article className="hx63-panel">
                <span className="hx63-kicker">
                  <Briefcase size={15} />
                  {fr ? 'PARCOURS ENTREPRENEURIAL & POSTURE' : 'ENTREPRENEURIAL JOURNEY & ETHOS'}
                </span>
                <p className="hx63-prose">
                  {fr
                    ? 'Entrepreneur togolais actif dans le commerce, le sourcing et l’intermédiation d’équipements depuis 2018 entre Lomé et Bamako, ATTAH Sefa Kossi Joseph combine une formation en économie internationale, un parcours académique et entrepreneurial reconnu (Alumni VELI Cotonou 2013–2016 — Business Administration & Leadership Education, CUBE, FAIEJ, TEF-PNUD, GAIN–AFREXIMBANK) et une pratique concrète des corridors d’approvisionnement Chine–Turquie–Émirats–CEDEAO. Sa démarche repose sur la rigueur documentaire, la résilience face aux défis opérationnels et la construction d’entreprises durables au service des économies africaines.'
                    : 'Active in equipment trading and sourcing since 2018 across Lomé and Bamako, ATTAH Sefa Kossi Joseph combines academic training in international economics, recognized leadership and entrepreneurship programs (Alumni Van Duyse Entrepreneurial Leadership Institute — VELI Cotonou 2013–2016, Business Administration & Leadership Education, CUBE, FAIEJ, TEF-UNDP, GAIN–AFREXIMBANK) and hands-on mastery of Asia–Middle East–ECOWAS supply corridors.'}
                </p>
              </article>

              <article className="hx63-panel hx63-panel--tinted" id="hx63-resilience-story">
                <span className="hx63-kicker">
                  <Award size={15} />
                  {fr ? 'UN PARCOURS DE RÉSILIENCE EN AFRIQUE (DEPUIS 1998)' : 'A JOURNEY OF RESILIENCE IN AFRICA (SINCE 1998)'}
                </span>
                <p className="hx63-prose">
                  {fr
                    ? 'Atteint d’une déficience auditive bilatérale depuis 1998, ATTAH Sefa Kossi Joseph s’est forgé une voie dans l’entrepreneuriat africain malgré des réalités exigeantes : un monde des affaires dominé par l’oralité, les barrières de communication, l’isolement et le poids des mentalités face au handicap. De cette épreuve est née la signature opérationnelle d’HORIZONXPERT : remplacer l’informel par la rigueur écrite, la traçabilité documentaire, la transparence tarifaire et des plateformes numériques inclusives capables de servir durablement clients et partenaires.'
                    : 'Living with bilateral hearing loss since 1998, ATTAH Sefa Kossi Joseph forged his path in African entrepreneurship despite formidable realities—an oral business culture, communication barriers, isolation and social misconceptions surrounding disability. From that challenge came HORIZONXPERT’s core operating discipline: replacing informality with written clarity, traceable documentation, transparent pricing and inclusive digital platforms built to serve clients and partners reliably.'}
                </p>
              </article>

              <article className="hx63-panel">
                <span className="hx63-kicker">
                  <GraduationCap size={15} />
                  {fr ? 'FORMATIONS, INCUBATION & RÉSEAUX CERTIFIÉS' : 'CERTIFIED EDUCATION, INCUBATION & ALUMNI NETWORKS'}
                </span>
                <ul className="hx63-training-list">
                  {trainings.map(([title, sub]) => (
                    <li key={title}>
                      <CheckCircle2 size={16} color="#087A5B" />
                      <div>
                        <strong>{title}</strong>
                        <span>{sub}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <span className="hx63-kicker">
              <ShieldCheck size={15} />
              {fr ? 'COMPÉTENCES & QUALITÉS DÉMONTRÉES' : 'DEMONSTRATED CAPABILITIES & QUALITIES'}
            </span>
            <div className="hx63-skills-grid">
              {skills.map((sk) => (
                <article key={sk.title} className="hx63-skill-card">
                  <h3>{sk.title}</h3>
                  <p>{sk.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hx63-proof-box" style={{ marginTop: 32 }}>
            <div>
              <span className="hx63-kicker" style={{ color: '#E3BC73' }}>
                {fr ? 'PASSER À L’ACTION' : 'WORK WITH US'}
              </span>
              <h3>{fr ? 'Un besoin d’approvisionnement, un projet ou un partenariat ?' : 'Have a procurement need, project or partnership inquiry?'}</h3>
              <p style={{ color: 'rgba(255,255,255,0.88)', margin: 0 }}>
                {fr
                  ? 'Rencontrons-nous à Lomé ou échangeons directement sur votre cahier des charges.'
                  : 'Meet us in Lomé or share your requirements directly with our team.'}
              </p>
            </div>
            <div className="hx63-proof-actions">
              <Link to="/divisions" className="button button-champagne">
                {fr ? 'Explorer nos 6 pôles' : 'Explore our 6 pillars'} <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="button hx63-outline-light">
                {fr ? 'Contacter HORIZONXPERT' : 'Contact HORIZONXPERT'} <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
