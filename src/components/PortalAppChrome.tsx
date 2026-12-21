import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Briefcase, Download, FolderKanban, Home, Layers, Send, Sparkles, User, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../lib/Language';
import { getV4Copy, pick4 } from '../lib/v4I18n';
import { supabase } from '../lib/supabase';

type AiCta = { label: string; to: string; external?: boolean };

export default function PortalAppChrome() {
  const { pathname } = useLocation();
  const { locale } = useLanguage();
  const copy = getV4Copy(locale);

  const ui = pick4(locale, {
    fr: {
      welcome: 'Bonjour ! Choisissez un sujet ci-dessous ou posez votre question sur HORIZONXPERT, nos activités, nos projets, EQUIPMALL ou la documentation investisseurs.',
      installApp: 'Installer l’app',
      close: 'Fermer',
      assistantTitle: 'Assistant HORIZONXPERT',
      thinking: 'Analyse en cours…',
      placeholder: 'Poser une question…',
      quickNav: 'Navigation rapide',
      intents: [
        {
          label: 'Portefeuille Projets',
          answer: 'Consultez nos projets présentés selon leur niveau réel de maturité : actif, en développement, en structuration ou à l’étude.',
          cta: { label: 'Voir nos projets', to: '/projects' },
        },
        {
          label: 'Investisseurs / Dossier',
          answer: 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) transmet ses dossiers de présentation sur demande qualifiée.',
          cta: { label: 'Espace Investisseurs', to: '/invest' },
        },
        {
          label: 'Projet EQUIPMALL',
          answer: 'EQUIPMALL est un projet numérique en développement dédié aux équipements professionnels, au sourcing et à la mise en relation.',
          cta: { label: 'Ouvrir EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true },
        },
      ],
      ctaInvest: 'Ouvrir l’espace Investisseurs',
      ctaProjects: 'Voir le portefeuille projets',
      ctaEquipmall: 'Explorer EQUIPMALL',
      ctaContact: 'Présenter mon besoin',
      fallbackReply: (query: string) =>
        `Merci pour votre question sur « ${query} ». HORIZONXPERT structure 6 pôles d’activité, un portefeuille de projets et ses projets numériques EQUIPMALL et NENYO. Vous pouvez nous écrire via le formulaire de contact ou au +228 92 36 67 89.`,
    },
    en: {
      welcome: 'Hello! Pick a topic below or ask anything about HORIZONXPERT, our activities, our projects, EQUIPMALL or investor documentation.',
      installApp: 'Install app',
      close: 'Close',
      assistantTitle: 'HORIZONXPERT Assistant',
      thinking: 'Thinking…',
      placeholder: 'Ask anything…',
      quickNav: 'Quick navigation',
      intents: [
        {
          label: 'Project Portfolio',
          answer: 'Explore our projects classified by their real maturity level: active, in development, under structuring or under study.',
          cta: { label: 'View projects', to: '/projects' },
        },
        {
          label: 'Investors / Dossier',
          answer: 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) shares presentation dossiers upon qualified request.',
          cta: { label: 'Investor Hub', to: '/invest' },
        },
        {
          label: 'EQUIPMALL Project',
          answer: 'EQUIPMALL is a digital project in development dedicated to professional equipment, sourcing and commercial connections.',
          cta: { label: 'Open EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true },
        },
      ],
      ctaInvest: 'Open Investor Hub',
      ctaProjects: 'View project portfolio',
      ctaEquipmall: 'Explore EQUIPMALL',
      ctaContact: 'Share my request',
      fallbackReply: (query: string) =>
        `Thanks for asking about "${query}". HORIZONXPERT structures 6 business pillars, a project portfolio and its digital projects EQUIPMALL and NENYO. Reach out via the contact form or at +228 92 36 67 89.`,
    },
    es: {
      welcome: '¡Hola! Elija un tema o haga su consulta sobre HORIZONXPERT, nuestras actividades, proyectos, EQUIPMALL o la documentación para inversores.',
      installApp: 'Instalar app',
      close: 'Cerrar',
      assistantTitle: 'Asistente HORIZONXPERT',
      thinking: 'Analizando…',
      placeholder: 'Hacer una consulta…',
      quickNav: 'Navegación rápida',
      intents: [
        {
          label: 'Cartera de Proyectos',
          answer: 'Consulte nuestros proyectos clasificados según su madurez real: activos, en desarrollo, en estructuración o en estudio.',
          cta: { label: 'Ver proyectos', to: '/projects' },
        },
        {
          label: 'Inversores / Expediente',
          answer: 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) comparte sus expedientes previa solicitud calificada.',
          cta: { label: 'Espacio Inversores', to: '/invest' },
        },
        {
          label: 'Proyecto EQUIPMALL',
          answer: 'EQUIPMALL es un proyecto digital en desarrollo dedicado a equipamiento profesional, sourcing y conexión comercial.',
          cta: { label: 'Abrir EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true },
        },
      ],
      ctaInvest: 'Abrir espacio Inversores',
      ctaProjects: 'Ver cartera de proyectos',
      ctaEquipmall: 'Explorar EQUIPMALL',
      ctaContact: 'Presentar mi necesidad',
      fallbackReply: (query: string) =>
        `Gracias por su consulta sobre « ${query} ». HORIZONXPERT estructura 6 polos de actividad, una cartera de proyectos y sus proyectos digitales EQUIPMALL y NENYO. Puede escribirnos por el formulario o al +228 92 36 67 89.`,
    },
    pt: {
      welcome: 'Olá! Escolha um tema ou coloque a sua questão sobre a HORIZONXPERT, as nossas atividades, projetos, EQUIPMALL ou documentação para investidores.',
      installApp: 'Instalar app',
      close: 'Fechar',
      assistantTitle: 'Assistente HORIZONXPERT',
      thinking: 'A analisar…',
      placeholder: 'Colocar uma questão…',
      quickNav: 'Navegação rápida',
      intents: [
        {
          label: 'Portfólio de Projetos',
          answer: 'Consulte os nossos projetos classificados segundo a sua maturidade real: ativos, em desenvolvimento, em estruturação ou em estudo.',
          cta: { label: 'Ver projetos', to: '/projects' },
        },
        {
          label: 'Investidores / Dossiê',
          answer: 'A HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) partilha os seus dossiês mediante pedido qualificado.',
          cta: { label: 'Espaço Investidores', to: '/invest' },
        },
        {
          label: 'Projeto EQUIPMALL',
          answer: 'A EQUIPMALL é um projeto digital em desenvolvimento dedicado a equipamentos profissionais, sourcing e ligação comercial.',
          cta: { label: 'Abrir EQUIPMALL', to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true },
        },
      ],
      ctaInvest: 'Abrir espaço Investidores',
      ctaProjects: 'Ver portfólio de projetos',
      ctaEquipmall: 'Explorar EQUIPMALL',
      ctaContact: 'Apresentar a minha necessidade',
      fallbackReply: (query: string) =>
        `Obrigado pela sua questão sobre « ${query} ». A HORIZONXPERT estrutura 6 polos de atividade, um portfólio de projetos e os projetos digitais EQUIPMALL e NENYO. Contacte-nos pelo formulário ou pelo +228 92 36 67 89.`,
    },
  });

  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const [cta, setCta] = useState<AiCta | null>(null);
  const [reply, setReply] = useState(ui.welcome);
  const [pwaEvt, setPwaEvt] = useState<any>(null);
  const [pwaDismissed, setPwaDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('hx_pwa_dismissed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    setReply(ui.welcome);
    setCta(null);
  }, [locale]);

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
          prompt: `Respond in language "${locale}". You are the assistant for HORIZONXPERT (registered in Togo since 2025, RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, Lomé). Answer in 3 concise, factual sentences: ${query}`,
        },
      });
      txt = r?.data?.text || '';
    } catch {}
    setBusy(false);
    const low = query.toLowerCase();
    if (/invest|capital|nda|data room|finance|dossier|invers/.test(low)) {
      setCta({ label: ui.ctaInvest, to: '/invest' });
    } else if (/projet|project|proyect|nenyo/.test(low)) {
      setCta({ label: ui.ctaProjects, to: '/projects' });
    } else if (/equipmall|acheter|prix|solaire|machine|produit/.test(low)) {
      setCta({ label: ui.ctaEquipmall, to: 'https://equipmall-superapp.phattah6.workers.dev/', external: true });
    } else {
      setCta({ label: ui.ctaContact, to: `/contact?topic=${encodeURIComponent(query.slice(0, 120))}` });
    }
    setReply(txt || ui.fallbackReply(query));
    setQ('');
  }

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
        <div className="hx-pwa-install-pill" role="region" aria-label={ui.installApp}>
          <button
            type="button"
            onClick={() => {
              pwaEvt.prompt();
              setPwaEvt(null);
            }}
            className="hx-pwa-install-btn"
          >
            <Download size={14} />
            {ui.installApp}
          </button>
          <button type="button" onClick={dismissPwa} aria-label={ui.close} className="hx-pwa-dismiss-btn">
            <X size={13} />
          </button>
        </div>
      )}

      <button
        type="button"
        aria-label={ui.assistantTitle}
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
              {ui.assistantTitle}
            </strong>
            <button type="button" onClick={() => setOpen(false)} style={{ background: 'transparent', border: 0, color: '#fff', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>
          <div style={{ padding: '10px 12px 0', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {ui.intents.map((intent) => (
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
            <div>{busy ? ui.thinking : reply}</div>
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
              placeholder={ui.placeholder}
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

      <nav aria-label={ui.quickNav} className="hx-bottom-dock">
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
