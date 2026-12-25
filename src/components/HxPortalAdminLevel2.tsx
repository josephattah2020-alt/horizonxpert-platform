import { useEffect, useState, type FormEvent } from 'react';
import {
  Briefcase,
  Check,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Flame,
  Handshake,
  Megaphone,
  Plug,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
const getSb = () => { if (!supabase) throw new Error('offline'); return supabase; };

interface Props {
  locale: string;
  onOpenPortalTab?: (nextTab: string) => void;
}

interface AnnouncementItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  is_published: boolean;
  updated_at: string;
}

const LS_KEY = 'hx_v6_portal_announcements';

const DEFAULT_SEED: AnnouncementItem[] = [
  {
    id: 'seed-hx-portal-1',
    title: 'HORIZONXPERT — Portail Institutionnel & Services (Togo & Mali)',
    category: 'Institutionnel',
    summary:
      'Présentation officielle de la maison mère HORIZONXPERT (Lomé) et de SEFA GLOBAL SERVICES (Bamako), reliant les écosystèmes autonomes EQUIPMALL et NENYO.',
    is_published: true,
    updated_at: '2026-12-23',
  },
];

export default function HxPortalAdminLevel2({ locale, onOpenPortalTab }: Props) {
  const fr = locale !== 'en';
  const [items, setItems] = useState<AnnouncementItem[]>(DEFAULT_SEED);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Actualités');
  const [summary, setSummary] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Actualités');
  const [editSummary, setEditSummary] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data, error } = await getSb()
          .from('hx_portal_announcements')
          .select('*')
          .order('updated_at', { ascending: false });
        if (!error && data && data.length > 0 && mounted) {
          setItems(data as AnnouncementItem[]);
          return;
        }
      } catch {
        // fallback localStorage
      }
      try {
        const saved = localStorage.getItem(LS_KEY);
        if (saved && mounted) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) setItems(parsed);
        }
      } catch {
        // ignore
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const syncLocal = (next: AnnouncementItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    const nowIso = new Date().toISOString();
    const payload = {
      title: title.trim(),
      category,
      summary: summary.trim(),
      is_published: true,
      updated_at: nowIso,
    };
    try {
      const { data, error } = await getSb()
        .from('hx_portal_announcements')
        .insert(payload)
        .select('*')
        .single();
      if (!error && data) {
        try {
          const slug = `actu-${Date.now()}-${title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 36)}`;
          await getSb().from('hx_public_content_items').insert({
            content_type: 'announcement',
            slug,
            title: title.trim(),
            excerpt: summary.trim(),
            body: summary.trim(),
            status: 'published',
            is_featured: true,
            sort_order: 10,
            target_url: '/news',
            target_label: 'Lire l’actualité',
            translations: { fr: { title: title.trim(), excerpt: summary.trim(), body: summary.trim(), target_label: 'Lire l’actualité' }, en: { title: title.trim(), excerpt: summary.trim(), body: summary.trim(), target_label: 'Read news' } },
            metadata: { category, source: 'portal-l2' },
            published_at: nowIso,
          });
        } catch {
          // non-blocking mirror
        }
        syncLocal([data as AnnouncementItem, ...items]);
        setTitle('');
        setSummary('');
        setFeedback('Contenu publié et synchronisé en direct sur le portail public (/news).');
        return;
      }
    } catch {
      // fallback
    }
    const localItem: AnnouncementItem = {
      id: `local-${Date.now()}`,
      ...payload,
      updated_at: nowIso.slice(0, 10),
    };
    syncLocal([localItem, ...items]);
    setTitle('');
    setSummary('');
    setFeedback('Contenu enregistré (local — exécutez le SQL V6.0 pour activer la sync Supabase).');
  };

  const startEdit = (item: AnnouncementItem) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditCategory(item.category);
    setEditSummary(item.summary);
  };

  const saveEdit = async (id: string) => {
    if (!editTitle.trim() || !editSummary.trim()) return;
    const nowIso = new Date().toISOString();
    try {
      if (!id.startsWith('local-') && !id.startsWith('seed-')) {
        await getSb()
          .from('hx_portal_announcements')
          .update({
            title: editTitle.trim(),
            category: editCategory,
            summary: editSummary.trim(),
            updated_at: nowIso,
          })
          .eq('id', id);
      }
    } catch {
      // ignore
    }
    syncLocal(
      items.map((it) =>
        it.id === id
          ? { ...it, title: editTitle.trim(), category: editCategory, summary: editSummary.trim(), updated_at: nowIso.slice(0, 10) }
          : it
      )
    );
    setEditingId(null);
    setFeedback('Publication modifiée avec succès.');
  };

  const togglePublish = async (item: AnnouncementItem) => {
    const nextState = !item.is_published;
    try {
      if (!item.id.startsWith('local-') && !item.id.startsWith('seed-')) {
        await getSb()
          .from('hx_portal_announcements')
          .update({ is_published: nextState, updated_at: new Date().toISOString() })
          .eq('id', item.id);
      }
    } catch {
      // ignore
    }
    syncLocal(items.map((it) => (it.id === item.id ? { ...it, is_published: nextState } : it)));
    setFeedback(nextState ? 'Contenu repassé en Publié.' : 'Contenu mis en Brouillon (masqué du public).');
  };

  const deleteItem = async (id: string) => {
    try {
      if (!id.startsWith('local-') && !id.startsWith('seed-')) {
        await getSb().from('hx_portal_announcements').delete().eq('id', id);
      }
    } catch {
      // ignore
    }
    syncLocal(items.filter((it) => it.id !== id));
    setFeedback('Publication supprimée.');
  };

  const downloadSitemap = () => {
    const urls = [
      '/',
      '/about',
      '/services',
      '/projects',
      '/crowdfunding',
      '/investment',
      '/partners',
      '/news',
      '/ecosystem',
      '/contact',
      '/legal',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url><loc>https://horizonxpert-portal.phattah6.workers.dev${u}</loc><lastmod>${new Date()
            .toISOString()
            .slice(0, 10)}</lastmod><priority>${u === '/' ? '1.0' : '0.8'}</priority></url>`
      )
      .join('\n')}\n</urlset>`;
    const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap-horizonxpert-portal.xml';
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Sitemap XML institutionnel HORIZONXPERT téléchargé.');
  };

  const shortcuts = [
    { id: 'public-content', label: 'Éditeur Pages Publiques (Sans Code)', icon: FileText },
    { id: 'projects', label: 'Projets & Divisions', icon: Briefcase },
    { id: 'crowdfunding-studio', label: 'Studio Crowdfunding, PDF & Pitch IA (V6.0)', icon: Flame },
    { id: 'crowdfunding', label: 'Campagnes Crowdfunding Live', icon: Handshake },
    { id: 'partners-hub', label: 'Partenariats & Demandes', icon: Megaphone },
    { id: 'integrations', label: 'Intégrations & API (Google / Analytics / Paiements)', icon: Plug },
  ];

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {/* Raccourcis de contrôle direct vers tous les modules publiés */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
        {shortcuts.map((sc) => {
          const Icon = sc.icon;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => onOpenPortalTab?.(sc.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 14,
                background: sc.id === 'crowdfunding-studio' ? '#fff7ed' : '#ffffff',
                border: sc.id === 'crowdfunding-studio' ? '2px solid #ea580c' : '1px solid #e2e8f0',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: 12.5,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <Icon size={18} color={sc.id === 'crowdfunding-studio' ? '#ea580c' : '#0f766e'} />
              <span>{sc.label}</span>
            </button>
          );
        })}
      </div>

      {/* Gestion CRUD complète des communiqués, services & actualités */}
      <div style={{ background: '#ffffff', borderRadius: 18, padding: 18, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: '#0f172a' }}>
            {fr ? 'Contrôle Complet des Publications Portail (Niveau 2)' : 'Full Portal Publishing Control (Level 2)'}
          </h3>
          <button
            type="button"
            onClick={downloadSitemap}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#0f766e',
              color: '#ffffff',
              border: 'none',
              borderRadius: 10,
              padding: '9px 14px',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            <Download size={15} /> Sitemap XML (SEO Google)
          </button>
        </div>

        {feedback && (
          <div style={{ marginBottom: 12, padding: '10px 12px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13, fontWeight: 600 }}>
            {feedback}
          </div>
        )}

        <form onSubmit={handleAdd} style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre de la page, service, communiqué ou actualité"
              style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14, background: '#ffffff' }}
            >
              <option value="Actualités">Actualités</option>
              <option value="Institutionnel">Institutionnel</option>
              <option value="Services">Services</option>
              <option value="Projets">Projets</option>
              <option value="Partenariats">Partenariats</option>
            </select>
          </div>
          <textarea
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={3}
            placeholder="Résumé éditorial officiel (sans données privées des filiales)"
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14, fontFamily: 'inherit' }}
          />
          <button
            type="submit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              background: '#0f766e',
              color: '#ffffff',
              border: 'none',
              borderRadius: 10,
              padding: '11px 16px',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              justifySelf: 'start',
            }}
          >
            <Plus size={16} /> Enregistrer & Publier dans le Portail Niveau 2
          </button>
        </form>

        <div style={{ display: 'grid', gap: 12 }}>
          {items.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: 14,
                  padding: 14,
                  background: item.is_published ? '#ffffff' : '#f8fafc',
                }}
              >
                {isEditing ? (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
                      <input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #94a3b8', fontSize: 14, fontWeight: 700 }}
                      />
                      <select
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #94a3b8', fontSize: 13 }}
                      >
                        <option value="Actualités">Actualités</option>
                        <option value="Institutionnel">Institutionnel</option>
                        <option value="Services">Services</option>
                        <option value="Projets">Projets</option>
                        <option value="Partenariats">Partenariats</option>
                      </select>
                    </div>
                    <textarea
                      value={editSummary}
                      onChange={(e) => setEditSummary(e.target.value)}
                      rows={3}
                      style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #94a3b8', fontSize: 13, fontFamily: 'inherit' }}
                    />
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => saveEdit(item.id)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#0f766e', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                      >
                        <Check size={14} /> Enregistrer
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#e2e8f0', color: '#0f172a', border: 'none', borderRadius: 8, padding: '7px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                      >
                        <X size={14} /> Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap' }}>
                      <div style={{ fontWeight: 800, fontSize: 15, color: '#0f172a' }}>
                        {item.title}{' '}
                        <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: '#ccfbf1', color: '#0f766e', marginLeft: 4 }}>
                          {item.category}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: item.is_published ? '#dcfce7' : '#e2e8f0',
                          color: item.is_published ? '#166534' : '#475569',
                        }}
                      >
                        {item.is_published ? 'Publié' : 'Brouillon'}
                      </span>
                    </div>
                    <p style={{ margin: '8px 0', fontSize: 13.5, color: '#475569', lineHeight: 1.5 }}>{item.summary}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                      <span style={{ fontSize: 12, color: '#64748b' }}>Mis à jour le {String(item.updated_at).slice(0, 10)}</span>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: 8, padding: '5px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          <Edit3 size={13} /> Modifier
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePublish(item)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: 8, padding: '5px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          {item.is_published ? <EyeOff size={13} /> : <Eye size={13} />}
                          {item.is_published ? 'Dépublier' : 'Publier'}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteItem(item.id)}
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca', borderRadius: 8, padding: '5px 10px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
                        >
                          <Trash2 size={13} /> Supprimer
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
