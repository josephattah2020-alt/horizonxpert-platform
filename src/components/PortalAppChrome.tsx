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
      ? 'Bonjour ! Choisissez un sujet ci-dessous ou posez votre question sur HORIZONXPERT, nos activités, nos projets, EQUIPMALL ou la documentation investisseurs.'
      : 'Hello! Pick a topic below or ask anything about HORIZONXPERT, our activities, our projects, EQUIPMALL or investor documentation.'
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
        ? 'Consultez nos projets présentés selon leur niveau réel de maturité : actif, en développement, en structuration ou à l’étude.'
        : 'Explore our projects classified by their real maturity level: active, in development, under structuring or under study.',
      cta: { label: fr ? 'Voir nos projets' : 'View projects', to: '/projects' },
    },
    {
      label: fr ? 'Investisseurs / Dossier' : 'Investors / Dossier',
      answer: fr
        ? 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) transmet ses dossiers de présentation sur demande qualifiée via un accès contrôlé.'
        : 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) shares presentation dossiers upon qualified request through controlled access.',
      cta: { label: fr ? 'Espace Investisseurs' : 'Investor Hub', to: '/invest' },
    },
    {
      label: fr ? 'Projet EQUIPMALL' : 'EQUIPMALL Project',
      answer: fr
        ? 'EQUIPMALL est un projet numérique en développement dédié aux équipements professionnels, au sourcing et à la mise en relation commerciale.'
        : 'EQUIPMALL is a digital project in development dedicated to professional equipment, sourcing and commercial matchmaking.',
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
          prompt: `Tu es l’assistant de l’entreprise HORIZONXPERT (enregistrée au Togo depuis 2025 · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014 · Lomé). HORIZONXPERT développe 6 pôles d’activité, un portefeuille de projets classés par maturité réelle et les projets numériques EQUIPMALL et NENYO. Réponds en 3 phrases claires, sobres et factuelles à : ${query}`,
        },
      });
      txt = r?.data?.text || '';
    } catch {}
    setBusy(false);
    const low = query.toLowerCase();
    if (/invest|capital|nda|data room|finance|dossier/.test(low)) {
      setCta({ label: fr ? 'Ouvrir l’espace Investisseurs' : 'Open Investor Hub', to: '/invest' });
    } else if (/projet|project|nenyo/.test(low)) {
      setCta({ label: fr ? 'Voir le portefeuille projets' : 'View project portfolio', to: '/projects' });
    } else if (/equipmall|acheter|prix|solaire|machine|produit/.test(low)) {
      setCta({ label: fr ? 'Explorer EQUIPMALL' : 'Explore EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true });
    } else {
      setCta({ label: fr ? 'Présenter mon besoin' : 'Share my request', to: `/contact?topic=${encodeURIComponent(query.slice(0, 120))}` });
    }
    setReply(
      txt ||
        (fr
          ? `Merci pour votre question sur « ${query} ». HORIZONXPERT structure 6 pôles d’activité, un portefeuille de projets et ses projets numériques EQUIPMALL et NENYO. Vous pouvez nous écrire via le formulaire de contact ou au +228 92 36 67 89.`
          : `Thanks for asking about "${query}". HORIZONXPERT structures 6 business pillars, a project portfolio and its digital projects EQUIPMALL and NENYO. Reach out via the contact form or at +228 92 36 67 89.`)
    );
    setQ('');
  }

  // Barre mobile institutionnelle V4 (5 entrées cohérentes)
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
          border: '2px solid #C8943E',
          background: 'linear-gradient(135deg,#071B3A,#0F2C59)',
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 10px 24px rgba(7,27,58,.32)',
          cursor: 'pointer',
        }}
      >
        {open ? <X size={20} /> : <Sparkles size={20} color="#E3BC73" />}
      </button>

      {open && (
        <div
          style={{
            position: 'fixed',
            right: 14,
            bottom: 136,
            width: 'min(360px,calc(100vw - 28px))',
            background: '#fff',
            border: '1px solid #E4E8ED',
            borderRadius: 18,
            boxShadow: '0 18px 48px rgba(7,27,58,.24)',
            zIndex: 85,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg,#071B3A,#0F2C59)',
              color: '#fff',
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid #C8943E',
            }}
          >
            <strong style={{ fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={15} color="#E3BC73" />
              Assistant HORIZONXPERT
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
                  background: '#F7F5EF',
                  color: '#071B3A',
                  border: '1px solid #E4E8ED',
                  borderRadius: 999,
                  padding: '5px 10px',
                  cursor: 'pointer',
                }}
              >
                {intent.label}
              </button>
            ))}
          </div>
          <div style={{ padding: 14, fontSize: 14, lineHeight: 1.55, color: '#34445A', maxHeight: 200, overflowY: 'auto' }}>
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
                      background: '#087A5B',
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
                      background: '#087A5B',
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
          <form onSubmit={askAi} style={{ display: 'flex', gap: 6, padding: 10, borderTop: '1px solid #E4E8ED', background: '#F7F5EF' }}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={fr ? 'Poser une question…' : 'Ask anything…'}
              style={{ flex: 1, border: '1px solid #E4E8ED', borderRadius: 999, padding: '8px 12px', fontSize: 14, background: '#fff' }}
            />
            <button
              type="submit"
              disabled={busy}
              style={{ background: '#071B3A', color: '#fff', border: 0, borderRadius: 999, width: 40, height: 40, display: 'grid', placeItems: 'center', cursor: 'pointer' }}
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
