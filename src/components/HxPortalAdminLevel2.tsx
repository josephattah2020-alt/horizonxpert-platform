import { useState } from 'react';
import { Briefcase, Download, FileText, Globe, Handshake, Megaphone } from 'lucide-react';

interface PortalAnnouncement {
  id: string;
  title: string;
  category: 'Institutionnel' | 'Services' | 'Investissements' | 'Partenariats' | 'Actualités';
  summary: string;
  published: boolean;
  updatedAt: string;
}

const PORTAL_STORAGE_KEY = 'hx_l2_portal_announcements_v5_5';

function loadAnnouncements(): PortalAnnouncement[] {
  try {
    const raw = localStorage.getItem(PORTAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [
    {
      id: 'ann-hx-1',
      title: 'HORIZONXPERT — Portail Institutionnel & Services (Togo & Mali)',
      category: 'Institutionnel',
      summary: 'Présentation officielle de la maison mère HORIZONXPERT (Lomé) et de SEFA GLOBAL SERVICES (Bamako), reliant les écosystèmes autonomes EQUIPMALL et NENYO.',
      published: true,
      updatedAt: '2026-12-23',
    },
  ];
}

export default function HxPortalAdminLevel2({
  locale = 'fr',
  onOpenPortalTab,
}: {
  locale?: string;
  onOpenPortalTab?: (tab: string) => void;
}) {
  const isFr = locale !== 'en';
  const [items, setItems] = useState<PortalAnnouncement[]>(loadAnnouncements);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PortalAnnouncement['category']>('Actualités');
  const [summary, setSummary] = useState('');
  const [toast, setToast] = useState('');

  const persist = (next: PortalAnnouncement[]) => {
    setItems(next);
    try {
      localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = () => {
    if (!title.trim() || !summary.trim()) {
      setToast(isFr ? 'Renseignez le titre et le résumé avant de publier.' : 'Fill title and summary first.');
      return;
    }
    const next: PortalAnnouncement[] = [
      {
        id: `ann-${Date.now()}`,
        title: title.trim(),
        category,
        summary: summary.trim(),
        published: true,
        updatedAt: new Date().toISOString().slice(0, 10),
      },
      ...items,
    ];
    persist(next);
    setTitle('');
    setSummary('');
    setToast(isFr ? 'Contenu Portail Niveau 2 enregistré.' : 'Level 2 Portal content saved.');
  };

  const togglePublish = (id: string) => {
    persist(items.map((it) => (it.id === id ? { ...it, published: !it.published } : it)));
  };

  const downloadPortalSitemap = () => {
    const origin = 'https://horizonxpert-portal.phattah6.workers.dev';
    const today = new Date().toISOString().slice(0, 10);
    const urls = ['/', '/about', '/divisions', '/solutions', '/projects', '/ecosystems', '/invest', '/partners', '/news', '/contact', '/mentions-legales', '/confidentialite'];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map((u) => `  <url><loc>${origin}${u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq></url>`),
      '</urlset>',
    ].join('\n');
    const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'horizonxpert-portal-sitemap.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setToast(isFr ? 'Sitemap XML institutionnel HORIZONXPERT téléchargé.' : 'HORIZONXPERT Sitemap XML downloaded.');
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #0f766e 60%, #0e7490 100%)',
          color: '#ffffff',
          borderRadius: 16,
          padding: 20,
          borderBottom: '3px solid #f59e0b',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 800, letterSpacing: 0.8, opacity: 0.9 }}>
          <Globe size={16} />
          {isFr ? 'NIVEAU 2 · ADMIN PORTAIL INSTITUTIONNEL HORIZONXPERT' : 'LEVEL 2 · HORIZONXPERT PORTAL ADMIN'}
        </div>
        <h2 style={{ margin: '8px 0 6px', fontSize: 22, fontWeight: 900 }}>
          {isFr ? 'Pages Institutionnelles, Services, Projets, Investissements & Actualités' : 'Institutional Pages, Services, Projects, Investments & News'}
        </h2>
        <p style={{ margin: 0, fontSize: 13.5, opacity: 0.92, lineHeight: 1.5 }}>
          {isFr
            ? 'Pilotage éditorial et opérationnel du portail public horizonxpert-portal.phattah6.workers.dev, strictement séparé de la Console Corporate (N1) et des consoles autonomes EQUIPMALL (N3A) et NENYO (N3B).'
            : 'Editorial and operational management of the public HorizonXpert portal, strictly separated from Corporate Console (L1) and autonomous EQUIPMALL/NENYO consoles.'}
        </p>
      </div>

      {/* Accès rapides aux modules éditoriaux du Portail */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
        {[
          { tab: 'public-content', label: 'Pages & Contenus Publics', icon: FileText },
          { tab: 'projects', label: 'Projets & Divisions', icon: Briefcase },
          { tab: 'crowdfunding', label: 'Investissements & Financement', icon: Handshake },
          { tab: 'commercial-requests', label: 'Partenariats & Demandes', icon: Megaphone },
        ].map((btn) => {
          const Icon = btn.icon;
          return (
            <button
              key={btn.tab}
              type="button"
              onClick={() => onOpenPortalTab?.(btn.tab)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 14px',
                borderRadius: 12,
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#0f172a',
                fontWeight: 800,
                fontSize: 13,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Icon size={17} color="#0f766e" />
              <span>{btn.label}</span>
            </button>
          );
        })}
      </div>

      {/* Publication rapide Actualités / Communiqués / Partenariats */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 14, padding: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: '#0f172a' }}>
            {isFr ? 'Gestion des Communiqués, Services & Actualités Portail' : 'Portal Announcements, Services & News'}
          </h3>
          <button
            type="button"
            onClick={downloadPortalSitemap}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: '#0f766e',
              color: '#ffffff',
              border: 'none',
              borderRadius: 8,
              padding: '7px 12px',
              fontSize: 12,
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            <Download size={14} /> Sitemap XML (SEO Google)
          </button>
        </div>

        {toast && (
          <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#065f46', padding: '8px 12px', borderRadius: 10, fontSize: 12.5, fontWeight: 700, marginBottom: 10 }}>
            {toast}
          </div>
        )}

        <div style={{ display: 'grid', gap: 10, marginBottom: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 8 }}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre de la page, service, partenariat ou actualité"
              style={{ padding: 9, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as PortalAnnouncement['category'])}
              style={{ padding: 9, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
            >
              <option value="Institutionnel">Institutionnel</option>
              <option value="Services">Services</option>
              <option value="Investissements">Investissements</option>
              <option value="Partenariats">Partenariats</option>
              <option value="Actualités">Actualités</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Résumé éditorial officiel (sans données privées des filiales)"
            style={{ padding: 9, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
          />
          <div>
            <button
              type="button"
              onClick={addItem}
              style={{
                background: '#0f766e',
                color: '#ffffff',
                border: 'none',
                borderRadius: 8,
                padding: '9px 16px',
                fontWeight: 800,
                fontSize: 12.5,
                cursor: 'pointer',
              }}
            >
              + Enregistrer dans le Portail Niveau 2
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          {items.map((it) => (
            <div
              key={it.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 10,
                padding: 12,
                background: '#f8fafc',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 10,
                alignItems: 'center',
              }}
            >
              <div style={{ flex: 1, minWidth: 220 }}>
                <div style={{ fontWeight: 800, fontSize: 13.5, color: '#0f172a' }}>
                  {it.title}{' '}
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#0f766e', background: '#ccfbf1', padding: '2px 7px', borderRadius: 999 }}>
                    {it.category}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, color: '#475569', marginTop: 4 }}>{it.summary}</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 3 }}>Mis à jour le {it.updatedAt}</div>
              </div>
              <button
                type="button"
                onClick={() => togglePublish(it.id)}
                style={{
                  background: it.published ? '#dcfce7' : '#f1f5f9',
                  color: it.published ? '#166534' : '#475569',
                  border: '1px solid #cbd5e1',
                  borderRadius: 999,
                  padding: '5px 12px',
                  fontSize: 11.5,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {it.published ? 'Publié' : 'Brouillon'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
