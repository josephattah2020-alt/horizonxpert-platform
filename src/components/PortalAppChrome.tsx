import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Briefcase, Download, FolderKanban, Home, Layers, Send, Sparkles, User, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { getV4Copy } from '../lib/v4I18n';
import { supabase } from '../lib/supabase';

type AiCta = { label: string; to: string; external?: boolean };

export default function PortalAppChrome() {
  const { pathname } = useLocation();
  const { locale } = useLanguage();
  const fr = locale === 'fr';
  const copy = getV4Copy(locale);

  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [cta, setCta] = useState<AiCta | null>(null);
  const [reply, setReply] = useState(
    fr
      ? 'Bonjour ! Choisissez un profil ci-dessous ou posez votre question sur HORIZONXPERT, nos projets, EQUIPMALL ou la Data Room Investisseurs.'
      : 'Hello! Pick a track below or ask anything about HORIZONXPERT, our projects, EQUIPMALL or our Investor Data Room.'
  );
  const [pwaEvt, setPwaEvt] = useState<any>(null);
  const [pwaDismissed, setPwaDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('hx_pwa_dismissed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const h = (e: any) => {
      e.preventDefault();
      setPwaEvt(e);
    };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);

  function dismissPwa() {
    setPwaDismissed(true);
    try {
      sessionStorage.setItem('hx_pwa_dismissed', '1');
    } catch {}
  }

  const quickIntents = [
    {
      label: fr ? 'Portefeuille Projets' : 'Project Portfolio',
      answer: fr
        ? 'Consultez nos projets classés selon notre référentiel officiel à 9 statuts de maturité.'
        : 'Explore our projects classified under our official 9-stage maturity framework.',
      cta: { label: fr ? 'Voir nos projets' : 'View projects', to: '/projects' },
    },
    {
      label: fr ? 'Investir / Data Room' : 'Invest / Data Room',
      answer: fr
        ? 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914) propose 5 instruments de financement distincts et une Data Room sous accès contrôlé.'
        : 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914) structures 5 financing instruments and a controlled-access Data Room.',
      cta: { label: fr ? 'Accéder à la Data Room' : 'Open Data Room', to: '/invest' },
    },
    {
      label: fr ? 'Écosystème EQUIPMALL' : 'EQUIPMALL Ecosystem',
      answer: fr
        ? 'EQUIPMALL est notre plateforme dédiée aux équipements professionnels, au solaire, au BTP et au sourcing international.'
        : 'EQUIPMALL is our dedicated platform for professional equipment, solar, construction and international sourcing.',
      cta: { label: fr ? 'Ouvrir EQUIPMALL' : 'Open EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true },
    },
  ];

  async function askAi(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    setBusy(true);
    setCta(null);
    let txt = '';
    try {
      const r = await supabase?.functions.invoke('hx-ecosystem-gateway', {
        body: {
          action: 'ai_assist',
          prompt: `Tu es le Concierge IA du groupe HORIZONXPERT (Lomé, Togo · RCCM TG-LFW-01-2025-A10-00914). HORIZONXPERT développe 6 pôles stratégiques, un portefeuille projets structuré et les plateformes EQUIPMALL et NENYO. Réponds en 3 phrases claires et pro à : ${query}`,
        },
      });
      txt = r?.data?.text || '';
    } catch {}
    setBusy(false);
    const low = query.toLowerCase();
    if (/invest|capital|nda|data room|finance|crowd/.test(low)) {
      setCta({ label: fr ? 'Ouvrir l’espace Investisseurs' : 'Open Investor Hub', to: '/invest' });
    } else if (/projet|project|nenyo/.test(low)) {
      setCta({ label: fr ? 'Voir le portefeuille projets' : 'View project portfolio', to: '/projects' });
    } else if (/equipmall|acheter|prix|solaire|machine|produit/.test(low)) {
      setCta({ label: fr ? 'Explorer EQUIPMALL' : 'Explore EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true });
    } else {
      setCta({ label: fr ? 'Entrer en relation' : 'Get in touch', to: `/contact?topic=${encodeURIComponent(query.slice(0, 120))}` });
    }
    setReply(
      txt ||
        (fr
          ? `Merci pour votre question sur « ${query} ». HORIZONXPERT structure 6 pôles stratégiques, un portefeuille de projets et ses écosystèmes EQUIPMALL et NENYO. Vous pouvez nous écrire directement ou contacter le +228 92 36 67 89.`
          : `Thanks for asking about "${query}". HORIZONXPERT structures 6 strategic pillars, a project portfolio and its EQUIPMALL and NENYO ecosystems. Reach out directly or message +228 92 36 67 89.`)
    );
    setQ('');
  }

  // Barre mobile institutionnelle V4 (5 entrées cohérentes — fini Crowd/Ads en bas)
  const tabs = [
    { to: '/', l: copy.dock.home, I: Home },
    { to: '/divisions', l: copy.dock.activities, I: Layers },
    { to: '/projects', l: copy.dock.projects, I: FolderKanban },
    { to: '/invest', l: copy.dock.invest, I: Briefcase },
    { to: '/account', l: copy.dock.account, I: User },
  ];

  return (
    <>
      {pwaEvt && !pwaDismissed && (
        <div className="hx-pwa-install-pill" role="region" aria-label={fr ? 'Installation application' : 'App install'}>
          <button
            type="button"
            onClick={() => {
              pwaEvt.prompt();
              setPwaEvt(null);
            }}
            className="hx-pwa-install-btn"
          >
            <Download size={14} />
            {fr ? 'Installer l’app' : 'Install app'}
          </button>
          <button type="button" onClick={dismissPwa} aria-label={fr ? 'Fermer' : 'Close'} className="hx-pwa-dismiss-btn">
            <X size={13} />
          </button>
        </div>
      )}

      <button
        type="button"
        aria-label="Assistant HORIZONXPERT"
        onClick={() => setOpen((v) => !v)}
        style={{
          position: 'fixed',
          right: 14,
          bottom: 76,
          zIndex: 80,
          width: 50,
          height: 50,
          borderRadius: 999,
          border: '2px solid #F8C46C',
          background: 'linear-gradient(135deg,#00205B,#0052CC)',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 10px 24px rgba(0,32,91,.35)',
          cursor: 'pointer',
        }}
      >
        {open ? <X size={20} /> : <Sparkles size={20} color="#F8C46C" />}
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            right: 14,
            bottom: 136,
            width: 'min(360px,calc(100vw - 28px))',
            background: '#fff',
            border: '1px solid #D9E2F0',
            borderRadius: 18,
            boxShadow: '0 18px 48px rgba(0,32,91,.24)',
            zIndex: 85,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg,#00205B,#003D99)',
              color: '#fff',
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <strong style={{ fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={15} color="#F8C46C" />
              HORIZONXPERT AI
            </strong>
            <button type="button" onClick={() => setOpen(false)} style={{ background: 'transparent', border: 0, color: '#fff', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>
          <div style={{ padding: '10px 12px 0', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {quickIntents.map((intent) => (
              <button
                key={intent.label}
                type="button"
                onClick={() => {
                  setReply(intent.answer);
                  setCta(intent.cta);
                }}
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  background: '#EBF2FF',
                  color: '#002D7A',
                  border: '1px solid #BDD3FF',
                  borderRadius: 999,
                  padding: '5px 10px',
                  cursor: 'pointer',
                }}
              >
                {intent.label}
              </button>
            ))}
          </div>
          <div style={{ padding: 14, fontSize: 14, lineHeight: 1.55, color: '#102342', maxHeight: 200, overflowY: 'auto' }}>
            <div>{busy ? (fr ? 'Analyse en cours…' : 'Thinking…') : reply}</div>
            {!busy && cta && (
              <div style={{ marginTop: 10 }}>
                {cta.external ? (
                  <a
                    href={cta.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: '#003D99',
                      color: '#fff',
                      padding: '7px 12px',
                      borderRadius: 999,
                      fontSize: 12.5,
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    {cta.label}
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <Link
                    to={cta.to}
                    onClick={() => setOpen(false)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      background: '#003D99',
                      color: '#fff',
                      padding: '7px 12px',
                      borderRadius: 999,
                      fontSize: 12.5,
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    {cta.label}
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            )}
          </div>
          <form onSubmit={askAi} style={{ display: 'flex', gap: 6, padding: 10, borderTop: '1px solid #D9E2F0' }}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={fr ? 'Poser une question…' : 'Ask anything…'}
              style={{ flex: 1, border: '1px solid #D9E2F0', borderRadius: 999, padding: '8px 12px', fontSize: 14 }}
            />
            <button
              type="submit"
              disabled={busy}
              style={{ background: '#003D99', color: '#fff', border: 0, borderRadius: 999, width: 40, height: 40, display: 'grid', placeItems: 'center', cursor: 'pointer' }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      <nav aria-label={fr ? 'Navigation rapide' : 'Quick navigation'} className="hx-bottom-dock">
        {tabs.map(({ to, l, I }) => {
          const on = pathname === to || (to !== '/' && pathname.startsWith(to));
          return (
            <Link key={to} to={to} className={on ? 'is-active' : ''}>
              <I size={20} />
              <span>{l}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
