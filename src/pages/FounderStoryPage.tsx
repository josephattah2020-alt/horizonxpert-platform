import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Compass, FileText, Globe2, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/Language';

export default function FounderStoryPage() {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';

  const pillars = isFr
    ? [
        {
          num: '01',
          title: 'Résilience & autonomie',
          text: "Depuis 1998, une déficience auditive bilatérale façonne ma manière de percevoir et d'interagir. Dans un environnement africain où les échanges oraux dominent les relations commerciales, j'ai transformé cette contrainte en exigence d'autonomie et de constance.",
        },
        {
          num: '02',
          title: 'Précision écrite & rigueur documentaire',
          text: "L'écrit, la traçabilité, les cahiers des charges chiffrés et les plateformes numériques structurées sont devenus mes meilleurs outils de travail : chaque engagement commercial ou technique est documenté, vérifiable et clair pour toutes les parties.",
        },
        {
          num: '03',
          title: 'Expérience construite sur plusieurs terrains',
          text: "Avant l'immatriculation d'HORIZONXPERT à Lomé en 2025, un parcours progressif entre le Togo et le Mali — négoce d'équipements, intermédiation internationale (Chine, Turquie, Émirats arabes unis), agriculture, transformation et projets numériques.",
        },
        {
          num: '04',
          title: 'Ambition économique & inclusion',
          text: "Concevoir des plateformes comme EQUIPMALL et NENYO pour ouvrir l'accès aux fournisseurs, aux marchés et aux outils professionnels, y compris pour celles et ceux qui construisent leur voie malgré des barrières d'accessibilité.",
        },
      ]
    : [
        {
          num: '01',
          title: 'Resilience & Autonomy',
          text: 'Living with bilateral hearing loss since 1998 shaped how I communicate and lead. In business environments where oral interaction dominates, I turned communication barriers into daily discipline, autonomy and persistence.',
        },
        {
          num: '02',
          title: 'Written Clarity & Documentary Rigor',
          text: 'Structured writing, itemized specifications, transparent cost breakdowns and digital workflows became core strengths — ensuring every commercial or technical commitment is verifiable and clear.',
        },
        {
          num: '03',
          title: 'Multi-Field Entrepreneurial Track Record',
          text: 'Before registering HORIZONXPERT in Lomé in 2025, years of hands-on work across Togo and Mali — equipment sourcing and intermediation (China, Turkey, UAE), agriculture, processing and digital commerce.',
        },
        {
          num: '04',
          title: 'Economic Ambition & Inclusion',
          text: 'Building platforms like EQUIPMALL and NENYO so entrepreneurs, SMEs and professionals can access suppliers, markets and structured tools beyond traditional communication barriers.',
        },
      ];

  const milestones = isFr
    ? [
        {
          period: '1998 — Fondations personnelles',
          title: 'Apprendre, s’adapter et maîtriser l’écrit',
          text: "Développement d'une méthodologie de travail fondée sur la lecture approfondie, la structuration écrite et la persévérance face aux barrières de communication et d'isolement.",
        },
        {
          period: '2017 — 2020 · Formation & premiers réseaux',
          title: 'Parcours académique et entrepreneuriat Afrique de l’Ouest',
          text: "Alumni FASEG — Université de Lomé (Économie Internationale, 2010–2013), Alumni Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Bénin, 2013–2016 — Business Administration & Leadership Education), FAIEJ (2017–2018), FETAPH–ANPE Togo (2018) et Alumni TEF–PNUD Mali (2020).",
        },
        {
          period: '2018 — 2024 · Terrain Togo–Mali & sourcing international',
          title: 'Sefa Global Services, études terrain et structuration B2B',
          text: "Activités d'intermédiation et de sourcing d'équipements entre Lomé, Bamako et les hubs internationaux, immatriculation de SEFA GLOBAL SERVICES au Mali (2019), incubation CUBE Togo · AgauRà8 (2023) avec 621 contacts qualifiés en 50 jours, et programme GAIN–AFREXIMBANK « Entrepreneurship & Intra-Africa Trade 2.0 » (2023).",
        },
        {
          period: '2025 — 2026 · HORIZONXPERT & plateformes en déploiement',
          title: 'Immatriculation officielle à Lomé et structuration d’EQUIPMALL & NENYO',
          text: "Création officielle d'HORIZONXPERT à Lomé (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) en tant qu'entreprise de commerce et de services multisectoriels, avec proformas rendus Lomé chiffrés et préparation du pilote EQUIPMALL.",
        },
      ]
    : [
        {
          period: '1998 — Personal Foundations',
          title: 'Learning, Adapting & Mastering Written Precision',
          text: 'Built a structured work method rooted in deep reading, written precision and perseverance through communication barriers and isolation.',
        },
        {
          period: '2017 — 2020 · Education & Networks',
          title: 'Academic Grounding & West African Entrepreneurship',
          text: 'FASEG Alumni — University of Lomé (International Economics, 2010–2013), Alumni Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Benin, 2013–2016 — Business Administration & Leadership Education), FAIEJ (2017–2018), FETAPH–ANPE Togo (2018), and TEF–UNDP Mali Alumni (2020).',
        },
        {
          period: '2018 — 2024 · Togo–Mali Operations & International Sourcing',
          title: 'Sefa Global Services, Market Validation & B2B Structuring',
          text: 'Equipment sourcing and intermediation across Lomé, Bamako and global hubs, registration of SEFA GLOBAL SERVICES in Mali (2019), CUBE Togo · AgauRà8 incubation (2023 — 621 qualified contacts in 50 days), and GAIN–AFREXIMBANK "Entrepreneurship & Intra-Africa Trade 2.0" (2023).',
        },
        {
          period: '2025 — 2026 · HORIZONXPERT & Digital Platforms',
          title: 'Official Lomé Registration & EQUIPMALL / NENYO Rollout',
          text: 'Official registration of HORIZONXPERT in Lomé (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) as a multisector commerce and services enterprise, with landed-cost proformas and the EQUIPMALL Lomé pilot preparation.',
        },
      ];

  return (
    <div className="hx63-page">
      {/* HERO */}
      <section className="hx63-hero" style={{ background: 'linear-gradient(135deg, #0b1f3a 0%, #102a4c 60%, #163760 100%)', color: '#fff', padding: '56px 0 48px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))', gap: 32, alignItems: 'center' }}>
            <div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: 'rgba(212,168,83,0.16)', border: '1px solid rgba(212,168,83,0.4)', color: '#f3d48c', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                <Sparkles size={14} />
                {isFr ? 'BEYOND BARRIERS · PARCOURS DU FONDATEUR' : 'BEYOND BARRIERS · FOUNDER STORY'}
              </span>
              <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.85rem)', lineHeight: 1.14, margin: '18px 0 14px', color: '#fff', fontWeight: 800 }}>
                {isFr ? 'Au-delà des barrières, construire sa voie.' : 'Beyond Barriers: Building Opportunities, Creating Value.'}
              </h1>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(255,255,255,0.88)', maxWidth: 620, marginBottom: 20 }}>
                {isFr
                  ? "Une trajectoire d'autonomie, de rigueur et d'ambition entrepreneuriale née au Togo : comment ATTAH Sefa Kossi Joseph a transformé les défis de la déficience auditive bilatérale depuis 1998 en discipline documentaire et en plateformes commerciales structurées."
                  : 'A story of autonomy, rigor and entrepreneurial ambition born in Togo: how ATTAH Sefa Kossi Joseph turned bilateral hearing loss since 1998 into documentary discipline and structured commercial platforms.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/about" className="button button-champagne">
                  {isFr ? 'Découvrir HORIZONXPERT' : 'About HORIZONXPERT'}
                  <ArrowRight size={16} />
                </Link>
                <Link to="/press" className="button" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}>
                  <FileText size={16} />
                  {isFr ? 'Kit média & Biographies' : 'Press Kit & Bios'}
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ maxWidth: 360, width: '100%', borderRadius: 20, overflow: 'hidden', border: '2px solid rgba(212,168,83,0.45)', background: '#0e2444', boxShadow: '0 20px 50px rgba(0,0,0,0.35)' }}>
                <img
                  src="/portrait-fondateur-horizonxpert.webp"
                  alt="ATTAH Sefa Kossi Joseph — Fondateur et Directeur Général d'HORIZONXPERT (Lomé, Togo)"
                  width={360}
                  height={420}
                  style={{ width: '100%', height: 340, objectFit: 'cover', objectPosition: '50% 18%', display: 'block' }}
                />
                <div style={{ padding: '16px 20px', background: '#0b1f3a' }}>
                  <div style={{ fontWeight: 800, fontSize: 17, color: '#fff' }}>ATTAH Sefa Kossi Joseph</div>
                  <div style={{ fontSize: 13, color: '#f3d48c', marginTop: 4 }}>
                    {isFr ? 'Fondateur & Directeur Général · HORIZONXPERT (Lomé, Togo)' : 'Founder & Managing Director · HORIZONXPERT (Lomé, Togo)'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO QUOTE */}
      <section style={{ padding: '44px 0', background: '#f8f9fb', borderBottom: '1px solid #e6ebf2' }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <blockquote style={{ margin: 0, padding: '26px 28px', background: '#fff', borderLeft: '4px solid #c9973b', borderRadius: 14, boxShadow: '0 6px 22px rgba(11,31,58,0.06)' }}>
            <p style={{ fontSize: 'clamp(1.08rem, 2.2vw, 1.32rem)', lineHeight: 1.65, color: '#0b1f3a', fontWeight: 600, margin: 0 }}>
              {isFr
                ? '« Je ne cherche pas à être défini par ce que je n’entends pas. Je souhaite être reconnu pour ce que je construis, les solutions que j’imagine et la valeur que je peux apporter à l’économie. »'
                : '“I do not seek to be defined by what I cannot hear. I want to be recognized for what I build, the solutions I design, and the value I bring to the economy.”'}
            </p>
            <footer style={{ marginTop: 12, fontSize: 13.5, color: '#536578', fontWeight: 600 }}>
              — ATTAH Sefa Kossi Joseph · {isFr ? 'Fondateur d’HORIZONXPERT' : 'Founder of HORIZONXPERT'}
            </footer>
          </blockquote>
        </div>
      </section>

      {/* NARRATIVE STORY */}
      <section style={{ padding: '52px 0' }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div style={{ marginBottom: 32 }}>
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0e6b54' }}>
              {isFr ? 'HISTOIRE ENTREPRENEURIALE' : 'ENTREPRENEURIAL STORY'}
            </span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', color: '#0b1f3a', margin: '8px 0 16px' }}>
              {isFr ? 'Transformer une contrainte réelle en méthode de leadership' : 'Turning a Real Constraint into a Leadership Method'}
            </h2>
            <div style={{ display: 'grid', gap: 16, fontSize: 15.5, lineHeight: 1.78, color: '#2b3b4e' }}>
              {isFr ? (
                <>
                  <p style={{ margin: 0 }}>
                    Depuis 1998, mon parcours est marqué par une déficience auditive bilatérale qui a profondément influencé ma manière d’apprendre, de communiquer et d’entreprendre. Dans des environnements où les échanges oraux dominent les relations sociales et commerciales, cette réalité expose quotidiennement aux barrières de communication, aux malentendus, à l’isolement et aux préjugés.
                  </p>
                  <p style={{ margin: 0 }}>
                    Plutôt que de rester en marge de la vie économique, j’ai choisi de bâtir ma propre voie. De mes études en économie internationale à Lomé et en leadership entrepreneurial à Cotonou, jusqu’aux premières opérations commerciales, agricoles et de sourcing entre le Togo, le Mali et les marchés internationaux, chaque étape a renforcé une même conviction : les opportunités économiques doivent être accessibles à celles et ceux qui apportent de la méthode, de la fiabilité et de la valeur.
                  </p>
                  <p style={{ margin: 0 }}>
                    C’est dans cette continuité qu’est née <strong>HORIZONXPERT</strong>, entreprise togolaise de commerce et de services multisectoriels immatriculée à Lomé en 2025. Mon histoire n’est pas une demande de compassion : c’est une démarche d’autonomie, de responsabilité et de structuration au service des entreprises, des porteurs de projets et des marchés d’Afrique de l’Ouest.
                  </p>
                </>
              ) : (
                <>
                  <p style={{ margin: 0 }}>
                    Since 1998, living with bilateral hearing loss has shaped how I learn, communicate and work. In environments where spoken interaction drives social and business networks, this reality creates daily hurdles: communication gaps, misunderstandings, isolation and limiting assumptions.
                  </p>
                  <p style={{ margin: 0 }}>
                    Rather than stepping back from economic life, I chose to build my own path. From international economics in Lomé and entrepreneurial leadership in Cotonou to hands-on trading, agribusiness and equipment sourcing across Togo, Mali and international hubs, every step reinforced one conviction: economic opportunities should be open to anyone ready to deliver reliability, structure and value.
                  </p>
                  <p style={{ margin: 0 }}>
                    That trajectory led to the official registration of <strong>HORIZONXPERT</strong> in Lomé in 2025 as a multisector commerce and services enterprise. My story is not an appeal for sympathy — it is a commitment to autonomy, accountability and value creation across West African markets.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* 4 PILLARS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 18, marginTop: 32 }}>
            {pillars.map((item) => (
              <article key={item.num} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 22, boxShadow: '0 4px 16px rgba(11,31,58,0.04)' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#0e6b54', letterSpacing: '0.08em' }}>{item.num}</div>
                <h3 style={{ fontSize: 17, color: '#0b1f3a', margin: '8px 0 10px' }}>{item.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#47586c', margin: 0 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED TIMELINE */}
      <section style={{ padding: '48px 0', background: '#f8f9fb', borderTop: '1px solid #e6ebf2' }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Award size={18} color="#0e6b54" />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0e6b54' }}>
              {isFr ? 'REPÈRES VÉRIFIABLES' : 'VERIFIABLE MILESTONES'}
            </span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 2rem)', color: '#0b1f3a', margin: '0 0 24px' }}>
            {isFr ? 'Une trajectoire progressive et documentée' : 'A Progressive, Documented Track Record'}
          </h2>
          <div style={{ display: 'grid', gap: 16 }}>
            {milestones.map((m) => (
              <div key={m.period} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '20px 22px' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#9a6f1f', marginBottom: 6 }}>{m.period}</div>
                <h3 style={{ fontSize: 17, color: '#0b1f3a', margin: '0 0 8px' }}>{m.title}</h3>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#47586c', margin: 0 }}>{m.text}</p>
              </div>
            ))}
          </div>

          {/* 3-LEVEL ARCHITECTURE NOTE */}
          <div style={{ marginTop: 32, padding: 24, borderRadius: 16, background: '#0b1f3a', color: '#fff', display: 'grid', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f3d48c', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              <ShieldCheck size={16} />
              {isFr ? 'DISTINCTION INSTITUTIONNELLE CLAIRE' : 'CLEAR INSTITUTIONAL DISTINCTION'}
            </div>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: 'rgba(255,255,255,0.88)' }}>
              {isFr
                ? "HORIZONXPERT est avant tout une entreprise de commerce et de services multisectoriels évaluée sur la qualité de ses dossiers, de son sourcing et de ses plateformes. Le parcours du fondateur éclaire la culture de rigueur et d'accessibilité qui anime l'entreprise, sans jamais remplacer l'exigence professionnelle."
                : 'HORIZONXPERT is first and foremost a multisector commerce and services enterprise judged on the quality of its sourcing, dossiers and platforms. The founder’s journey informs its culture of rigor and accessibility without ever replacing professional standards.'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
              <Link to="/press" className="button button-champagne">
                <FileText size={16} />
                {isFr ? 'Accéder au Kit média (/press)' : 'Open Press Kit (/press)'}
              </Link>
              <Link to="/projects" className="button" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}>
                <Compass size={16} />
                {isFr ? 'Voir le portefeuille projets' : 'View Project Portfolio'}
              </Link>
              <Link to="/contact" className="button" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}>
                <Globe2 size={16} />
                {isFr ? 'Prendre contact' : 'Get in Touch'}
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
