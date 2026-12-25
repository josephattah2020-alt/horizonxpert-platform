import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, Copy, Download, FileText, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../lib/Language';

export default function PressKitPage() {
  const { locale } = useLanguage();
  const isFr = locale === 'fr';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const bios = isFr
    ? [
        {
          id: 'bio-short',
          label: 'Biographie courte (LinkedIn, conférences, Google Business Profile)',
          text: "ATTAH Sefa Kossi Joseph est le fondateur et Directeur Général d'HORIZONXPERT, entreprise individuelle togolaise de commerce et de services multisectoriels basée à Lomé (RCCM TG-LFW-01-2025-A10-00914). Fort d'un parcours terrain depuis 2018 entre le Togo, le Mali et les marchés internationaux, il structure des solutions d'approvisionnement en équipements professionnels et développe les plateformes numériques EQUIPMALL et NENYO. Confronté à une déficience auditive bilatérale depuis 1998, il place la précision écrite, la rigueur documentaire et l'inclusion économique au cœur de sa démarche entrepreneuriale.",
        },
        {
          id: 'bio-long',
          label: 'Biographie institutionnelle (Presse, bailleurs & dossiers partenaires)',
          text: "Alumni FASEG — Université de Lomé (Économie Internationale, 2010–2013) et Alumni du Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Bénin, 2013–2016 — Business Administration & Leadership Education), ATTAH Sefa Kossi Joseph est Alumni TEF–PNUD Mali (2020), accompagné par l'incubateur CUBE Togo · AgauRà8 (2023) et Alumni du programme GAIN–AFREXIMBANK « Entrepreneurship & Intra-Africa Trade 2.0 » (2023). Actif dans le sourcing d'équipements, le commerce et l'intermédiation depuis 2018 entre le Togo et le Mali (où il a immatriculé SEFA GLOBAL SERVICES en 2019), il a fondé HORIZONXPERT à Lomé en 2025 pour structurer une offre multisectorielle alliant approvisionnement B2B, conseil et écosystèmes numériques (EQUIPMALL, NENYO). Vivant avec une déficience auditive bilatérale depuis 1998, il défend un entrepreneuriat africain exigeant, fondé sur l'autonomie, la traçabilité écrite et la création de valeur mesurable.",
        },
        {
          id: 'company-pitch',
          label: 'Présentation officielle d’HORIZONXPERT (texte certifié)',
          text: "Immatriculée au Togo en 2025 (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) et basée à Avédji / Adidogomé Wessomé (Carrefour 4e Zone, Lomé), HORIZONXPERT est une entreprise individuelle de commerce et de services multisectoriels structurée autour de trois grands axes : commerce et approvisionnement, production et transformation, services et solutions professionnelles. Elle prépare et déploie progressivement ses projets et plateformes numériques dédiées — notamment EQUIPMALL (équipements professionnels et sourcing) et NENYO (écosystème numérique territorial) — en lien avec des partenaires commerciaux, techniques et financiers en Afrique de l'Ouest et à l'international.",
        },
      ]
    : [
        {
          id: 'bio-short',
          label: 'Short Bio (LinkedIn, Conferences, Google Business Profile)',
          text: 'ATTAH Sefa Kossi Joseph is the Founder and Managing Director of HORIZONXPERT, a registered Togolese multisector commerce and services enterprise based in Lomé (RCCM TG-LFW-01-2025-A10-00914). Active since 2018 across Togo, Mali and international sourcing hubs, he structures B2B equipment procurement solutions and leads the rollout of digital platforms EQUIPMALL and NENYO. Living with bilateral hearing loss since 1998, he places written precision, documentary rigor and economic inclusion at the core of his leadership.',
        },
        {
          id: 'bio-long',
          label: 'Institutional Bio (Press, Donors & Partner Dossiers)',
          text: 'FASEG Alumnus — University of Lomé (International Economics, 2010–2013) and Alumnus of the Van Duyse Entrepreneurial Leadership Institute (VELI, Cotonou, Benin, 2013–2016 — Business Administration & Leadership Education), ATTAH Sefa Kossi Joseph is a TEF–UNDP Mali Alumnus (2020), incubated at CUBE Togo · AgauRà8 (2023), and an Alumnus of the GAIN–AFREXIMBANK "Entrepreneurship & Intra-Africa Trade 2.0" program (2023). Active in equipment sourcing and trading since 2018 between Togo and Mali (where he registered SEFA GLOBAL SERVICES in 2019), he established HORIZONXPERT in Lomé in 2025 to build a structured multisector enterprise spanning B2B procurement, advisory and digital platforms (EQUIPMALL, NENYO).',
        },
        {
          id: 'company-pitch',
          label: 'Official HORIZONXPERT Profile (Verified Boilerplate)',
          text: 'Registered in Togo in 2025 (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014) and headquartered at Avédji / Adidogomé Wessomé (Carrefour 4e Zone, Lomé), HORIZONXPERT is a multisector commerce and services enterprise organized around three core areas: trade & procurement, production & processing, and professional services & solutions. It progressively structures its projects and digital platforms — including EQUIPMALL and NENYO — alongside commercial, technical and financial partners across West Africa and internationally.',
        },
      ];

  const assets = [
    {
      title: isFr ? 'Fiche Institutionnelle Officielle (PDF 2026)' : 'Official Institutional Profile (2026 PDF)',
      format: 'PDF · A4',
      href: '/docs/HORIZONXPERT_Fiche_Institutionnelle_2026.pdf',
      preview: '/og/og-about-1200x630.jpg?v=7.0.0',
    },
    {
      title: isFr ? 'Logo officiel HORIZONXPERT (fond clair)' : 'Official HORIZONXPERT Logo (Light)',
      meta: 'PNG · Haute résolution',
      href: '/horizonxpert-logo.png',
      preview: '/horizonxpert-logo.webp?v=7.0.0',
      dark: false,
    },
    {
      title: isFr ? 'Logo officiel HORIZONXPERT (fond sombre)' : 'Official HORIZONXPERT Logo (Dark)',
      meta: 'WebP · Optimisé',
      href: '/horizonxpert-logo-dark.webp?v=7.0.0',
      preview: '/horizonxpert-logo-dark.webp?v=7.0.0',
      dark: true,
    },
    {
      title: isFr ? 'Portrait officiel du fondateur' : 'Official Founder Portrait',
      meta: 'WebP · ATTAH Sefa Kossi Joseph',
      href: '/portrait-fondateur-horizonxpert.webp',
      preview: '/portrait-fondateur-horizonxpert.webp',
      dark: false,
    },
    {
      title: isFr ? 'Visuel Open Graph institutionnel (1200×630)' : 'Institutional Open Graph Card (1200×630)',
      meta: 'JPG · LinkedIn, Facebook, Presse',
      href: '/og/og-facebook-linkedin-1200x630.jpg?v=7.0.0',
      preview: '/og/og-facebook-linkedin-1200x630.jpg?v=7.0.0',
      dark: false,
    },
  ];

  return (
    <div className="hx63-page">
      <section style={{ background: 'linear-gradient(135deg, #0b1f3a 0%, #12315a 100%)', color: '#fff', padding: '52px 0 42px' }}>
        <div className="container">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: 'rgba(212,168,83,0.16)', border: '1px solid rgba(212,168,83,0.4)', color: '#f3d48c', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            <FileText size={14} />
            {isFr ? 'ESPACE PRESSE & KIT MÉDIA OFFICIEL' : 'PRESS ROOM & OFFICIAL MEDIA KIT'}
          </span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.8vw, 2.7rem)', margin: '16px 0 12px', color: '#fff', fontWeight: 800 }}>
            {isFr ? 'Ressources vérifiées pour médias, partenaires et institutions' : 'Verified Resources for Media, Partners & Institutions'}
          </h1>
          <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'rgba(255,255,255,0.86)', maxWidth: 700, margin: 0 }}>
            {isFr
              ? "Retrouvez en un seul espace les coordonnées légales vérifiables d'HORIZONXPERT, les biographies prêtes à publier du fondateur ainsi que les visuels officiels téléchargeables."
              : 'Access HORIZONXPERT verified legal details, ready-to-publish founder biographies, and official downloadable brand assets in one place.'}
          </p>
        </div>
      </section>

      {/* OFFICIAL IDENTITY CARD */}
      <section style={{ padding: '44px 0 24px' }}>
        <div className="container" style={{ maxWidth: 980 }}>
          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 18, padding: 26, boxShadow: '0 6px 24px rgba(11,31,58,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <Building2 size={20} color="#0e6b54" />
              <h2 style={{ fontSize: 20, margin: 0, color: '#0b1f3a' }}>
                {isFr ? 'Fiche d’identité officielle' : 'Official Corporate Fact Sheet'}
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 16, fontSize: 14.5 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>{isFr ? 'Raison sociale & activité' : 'Legal Name & Activity'}</div>
                <div style={{ fontWeight: 700, color: '#0b1f3a', marginTop: 4 }}>HORIZONXPERT</div>
                <div style={{ color: '#47586c', marginTop: 2 }}>{isFr ? 'Entreprise individuelle de commerce et de services multisectoriels (immatriculée en 2025)' : 'Sole proprietorship — multisector commerce and services enterprise (registered 2025)'}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>{isFr ? 'Immatriculation Togo' : 'Togo Registration'}</div>
                <div style={{ fontWeight: 700, color: '#0b1f3a', marginTop: 4 }}>RCCM : TG-LFW-01-2025-A10-00914</div>
                <div style={{ color: '#47586c', marginTop: 2 }}>NIF : 1002020014</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>{isFr ? 'Siège & localisation' : 'Headquarters'}</div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, color: '#0b1f3a', marginTop: 4, fontWeight: 600 }}>
                  <MapPin size={15} style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>Avédji / Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo</span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>{isFr ? 'Contact presse & partenariats' : 'Press & Partner Contact'}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0b1f3a', marginTop: 4, fontWeight: 600 }}>
                  <Mail size={14} /> horizonxpert1@gmail.com
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#47586c', marginTop: 3 }}>
                  <Phone size={14} /> +228 92 36 67 89 · +228 98 67 59 20
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COPYABLE BIOS */}
      <section style={{ padding: '24px 0 36px' }}>
        <div className="container" style={{ maxWidth: 980 }}>
          <h2 style={{ fontSize: 22, color: '#0b1f3a', marginBottom: 18 }}>
            {isFr ? 'Biographies et textes officiels (copier en un clic)' : 'Official Biographies & Boilerplate (One-Click Copy)'}
          </h2>
          <div style={{ display: 'grid', gap: 18 }}>
            {bios.map((b) => (
              <article key={b.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 22 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <h3 style={{ fontSize: 15.5, color: '#0b1f3a', margin: 0 }}>{b.label}</h3>
                  <button
                    type="button"
                    onClick={() => copyText(b.id, b.text)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 14px',
                      borderRadius: 999,
                      border: '1px solid #cbd5e1',
                      background: copiedId === b.id ? '#0e6b54' : '#f8fafc',
                      color: copiedId === b.id ? '#fff' : '#0b1f3a',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {copiedId === b.id ? <Check size={14} /> : <Copy size={14} />}
                    {copiedId === b.id ? (isFr ? 'Copié' : 'Copied') : isFr ? 'Copier le texte' : 'Copy text'}
                  </button>
                </div>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.72, color: '#334155' }}>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND ASSETS */}
      <section style={{ padding: '24px 0 56px', background: '#f8f9fb', borderTop: '1px solid #e6ebf2' }}>
        <div className="container" style={{ maxWidth: 980 }}>
          <h2 style={{ fontSize: 22, color: '#0b1f3a', marginBottom: 18 }}>
            {isFr ? 'Visuels officiels & kit graphique' : 'Official Visuals & Brand Assets'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 18 }}>
            {assets.map((a) => (
              <div key={a.href} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 150, background: a.dark ? '#0b1f3a' : '#f1f5f9', display: 'grid', placeItems: 'center', overflow: 'hidden', padding: 12 }}>
                  <img src={a.preview} alt={a.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: 8 }} />
                </div>
                <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14.5, color: '#0b1f3a' }}>{a.title}</div>
                  <div style={{ fontSize: 12.5, color: '#64748b' }}>{a.meta}</div>
                  <a
                    href={a.href}
                    download
                    style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, color: '#0e6b54', fontWeight: 700, fontSize: 13.5, textDecoration: 'none' }}
                  >
                    <Download size={14} />
                    {isFr ? 'Télécharger' : 'Download'}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28, padding: 20, borderRadius: 14, background: '#fff', border: '1px solid #dbe5f0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, maxWidth: 640 }}>
              <ShieldCheck size={18} color="#0e6b54" style={{ flexShrink: 0, marginTop: 2 }} />
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: '#47586c' }}>
                {isFr
                  ? "Transparence éditoriale : les visuels de projets en cours de structuration (comme le showroom pilote EQUIPMALL Lomé) illustrent des objectifs de déploiement et ne représentent pas des infrastructures déjà détenues."
                  : 'Editorial transparency: visuals for projects under structuring (such as the EQUIPMALL Lomé pilot showroom) illustrate target rollouts and do not represent already-owned facilities.'}
              </p>
            </div>
            <Link to="/founder" className="button button-small">
              {isFr ? 'Lire le parcours du fondateur' : 'Read Founder Story'}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
