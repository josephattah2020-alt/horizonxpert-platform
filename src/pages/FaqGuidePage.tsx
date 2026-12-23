import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp, ExternalLink, HelpCircle, ShieldCheck } from 'lucide-react';
import { ECOSYSTEM_URLS } from '../lib/ecosystems';

interface FaqEntry {
  cat: 'general' | 'equipmall' | 'crowdfunding' | 'services';
  q: string;
  a: string;
}

const FAQS: FaqEntry[] = [
  {
    cat: 'general',
    q: 'Qu’est-ce que HORIZONXPERT et quel est son cœur de métier ?',
    a: 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014, Avédji Wessomé, Lomé, Togo) est une entreprise de commerce et services multisectoriels organisée autour de 3 pôles : Commerce et approvisionnement, Production et transformation (agriculture, élevage, agro-industrie), et Services professionnels (sourcing, location, représentation commerciale, conseil et commerce international). Elle opère les écosystèmes numériques autonomes EQUIPMALL et NENYO.',
  },
  {
    cat: 'general',
    q: 'HORIZONXPERT finance-t-il les projets d’autres entreprises ?',
    a: 'Non. HORIZONXPERT n’est pas un établissement financier et n’accorde pas de prêts ou financements à des tiers. Le portail présente ses propres projets structurés (comme le pilote EQUIPMALL à Lomé) et accompagne ses partenaires en sourcing, équipement et structuration opérationnelle.',
  },
  {
    cat: 'equipmall',
    q: 'Comment fonctionne le projet pilote EQUIPMALL (Plan Intégral v3.15) ?',
    a: 'EQUIPMALL est le mall hybride de l’équipement en Afrique : un showroom pilote R+1 de 128 m² utiles à Avédji Wessomé (Lomé), un stock propre sélectif de 35 M FCFA, une plateforme numérique P0 conçue pour 54 pays, une garantie opposable servie par des techniciens agréés et un Programme Énergie Autonome. Le programme d’investissement pilote Scénario A est de 88 000 000 FCFA.',
  },
  {
    cat: 'crowdfunding',
    q: 'Les précommandes et soutiens sur HorizonXpert relèvent-ils de l’appel public à l’épargne (UEMOA) ?',
    a: 'Non. Les dons avec contreparties matérielles, précommandes d’équipements et parrainages vitrine B2B sont des opérations commerciales ou de mécénat sans émission de titres financiers. Toute entrée au capital (enveloppe de 22,8 M FCFA recherchée pour EQUIPMALL) se traite exclusivement en placement privé bilatéral après transformation juridique d’HORIZONXPERT en SAS.',
  },
  {
    cat: 'crowdfunding',
    q: 'Quelles sont les conditions suspensives avant tout décaissement sur EQUIPMALL ?',
    a: 'Trois conditions suspensives protègent les partenaires : (1) transformation d’HORIZONXPERT en SAS avec pacte d’associés avant toute levée en capital, (2) sécurisation foncière écrite et convention notariée 20 ans sur la parcelle d’Avédji Wessomé (ou activation d’un plan de repli locatif/acquisition) avant travaux, et (3) obtention d’offres fermes de crédit.',
  },
  {
    cat: 'services',
    q: 'Comment commander un équipement ou demander un sourcing international ?',
    a: 'Vous pouvez parcourir le catalogue actif sur EQUIPMALL ou envoyer directement votre cahier des charges via la page Contact / Demandes d’HORIZONXPERT. Nos équipes fournissent une proforma à coût rendu (prix usine, fret, TEC CEDEAO, délais et garantie).',
  },
];

const GUIDES = [
  {
    badge: 'GUIDE 01 · CLIENTS & PME',
    title: 'Acheter ou sourcer un équipement avec garantie',
    steps: [
      'Consultez le catalogue actif sur EQUIPMALL ou décrivez votre besoin via Contact.',
      'Recevez un devis transparent à coût rendu avec délai et conditions de garantie.',
      'Validez la commande, suivez l’acheminement et bénéficiez de l’installation / SAV.',
    ],
    ctaLabel: 'Ouvrir EQUIPMALL',
    href: ECOSYSTEM_URLS.equipmall,
    external: true,
  },
  {
    badge: 'GUIDE 02 · CONTRIBUTEURS & SPONSORING',
    title: 'Soutenir le pilote EQUIPMALL par précommande ou vitrine B2B',
    steps: [
      'Ouvrez l’onglet Projets → Crowdfunding Live et consultez le diaporama narré.',
      'Choisissez un palier (Soutien Pionnier 50 000, Précommande 250 000 ou Vitrine B2B 1 000 000 FCFA).',
      'Enregistrez votre engagement pour recevoir une confirmation écrite officielle.',
    ],
    ctaLabel: 'Voir la campagne EQUIPMALL',
    href: '/projects',
    external: false,
  },
  {
    badge: 'GUIDE 03 · INVESTISSEURS & BANQUES',
    title: 'Accéder à la Data Room v3.15 (127 pages)',
    steps: [
      'Consultez la synthèse financière (88 M FCFA, DSCR min 1,61, VAN +21,44 M, TRI 16,7 %).',
      'Déposez une manifestation d’intérêt sur /invest ou via le palier Data Room.',
      'Signez le NDA et accédez aux pièces justificatives (annexes B & C) avant structuration SAS.',
    ],
    ctaLabel: 'Accéder à l’espace Investisseurs',
    href: '/invest',
    external: false,
  },
  {
    badge: 'GUIDE 04 · ÉCOSYSTÈME TERRITORIAL',
    title: 'Découvrir NENYO et les services locaux',
    steps: [
      'Accédez à NENYO Sovereign OS pour les services territoriaux et locaux.',
      'Explorez les fiches vérifiées, annuaires et solutions dédiées aux collectivités et citoyens.',
      'Contactez l’équipe pour tout partenariat institutionnel ou déploiement local.',
    ],
    ctaLabel: 'Ouvrir NENYO',
    href: ECOSYSTEM_URLS.nenyo,
    external: true,
  },
];

export default function FaqGuidePage({ initialTab = 'faq' }: { initialTab?: 'faq' | 'guide' }) {
  const [tab, setTab] = useState<'faq' | 'guide'>(initialTab);
  const [cat, setCat] = useState<'all' | FaqEntry['cat']>('all');
  const [openIdx, setOpenIdx] = useState<number>(0);

  const visibleFaqs = cat === 'all' ? FAQS : FAQS.filter((f) => f.cat === cat);

  return (
    <div style={{ paddingBottom: 48 }}>
      <section style={{ background: 'linear-gradient(135deg, #071b3a 0%, #0f2c59 100%)', color: '#ffffff', padding: '30px 0 24px' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: '#fbbf24', letterSpacing: '0.08em' }}>
            CENTRE D’AIDE · HORIZONXPERT, EQUIPMALL & NENYO
          </span>
          <h1 style={{ margin: 0, fontSize: 'clamp(1.45rem, 3vw, 2.1rem)' }}>
            Foire aux questions (FAQ) & Guide pratique
          </h1>
          <div className="hx61-tabs-rail">
            <button type="button" className={`hx61-tab-btn ${tab === 'faq' ? 'is-active' : ''}`} onClick={() => setTab('faq')}>
              <HelpCircle size={14} /> Questions fréquentes (FAQ)
            </button>
            <button type="button" className={`hx61-tab-btn ${tab === 'guide' ? 'is-active' : ''}`} onClick={() => setTab('guide')}>
              <BookOpen size={14} /> Guide pratique (4 parcours)
            </button>
          </div>
        </div>
      </section>

      <section style={{ padding: '24px 0' }}>
        <div className="container">
          {tab === 'faq' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="hx61-tabs-rail">
                {[
                  { id: 'all', label: 'Toutes les questions' },
                  { id: 'general', label: 'HORIZONXPERT' },
                  { id: 'equipmall', label: 'EQUIPMALL' },
                  { id: 'crowdfunding', label: 'Financement & UEMOA' },
                  { id: 'services', label: 'Sourcing & Commandes' },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`hx61-tab-btn ${cat === c.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setCat(c.id as typeof cat);
                      setOpenIdx(0);
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {visibleFaqs.map((item, idx) => {
                  const isOpen = openIdx === idx;
                  return (
                    <div key={item.q} className="hx61-faq-item">
                      <button
                        type="button"
                        className="hx61-faq-trigger"
                        onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.q}</span>
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                      {isOpen && <div className="hx61-faq-body">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="hx61-rail">
              {GUIDES.map((g) => (
                <article
                  key={g.title}
                  className="hx61-rail-card"
                  style={{
                    flex: '0 0 min(320px, 85vw)',
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 16,
                    padding: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#087a5b' }}>{g.badge}</span>
                  <h3 style={{ margin: 0, fontSize: 16.5, color: '#071b3a' }}>{g.title}</h3>
                  <ol style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: '#334155', lineHeight: 1.55 }}>
                    {g.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                  <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                    {g.external ? (
                      <a href={g.href} target="_blank" rel="noopener noreferrer" className="hx61-btn-emerald" style={{ textDecoration: 'none', width: '100%', boxSizing: 'border-box' }}>
                        {g.ctaLabel} <ExternalLink size={14} />
                      </a>
                    ) : (
                      <Link to={g.href} className="hx61-btn-primary" style={{ textDecoration: 'none' }}>
                        {g.ctaLabel} <ArrowUpRight size={14} />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          <div style={{ marginTop: 24, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 14, padding: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <ShieldCheck size={20} color="#087a5b" />
              <span style={{ fontSize: 13.5, color: '#1e293b' }}>
                Besoin d’un renseignement direct ? <strong>+228 92 36 67 89</strong> · <strong>horizonxpert1@gmail.com</strong>
              </span>
            </div>
            <Link to="/contact" className="hx61-btn-emerald" style={{ textDecoration: 'none' }}>
              Contacter HORIZONXPERT <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
