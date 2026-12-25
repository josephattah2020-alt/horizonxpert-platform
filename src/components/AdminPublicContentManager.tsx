import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  Archive,
  ArrowLeft,
  Check,
  ExternalLink,
  Globe2,
  Image as ImageIcon,
  Layers,
  LoaderCircle,
  Plus,
  Save,
  Search,
  Send,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { PublicContentItem, PublicContentStatus, PublicContentType } from '../lib/publicContent';
import { CMS_PAGE_BLOCKS, useSiteCmsRefresh, type CmsPageBlockDef } from '../lib/siteCms';
import '../admin-public-content.css';

type Row = PublicContentItem & { id: string; created_at?: string; updated_at?: string };

const typeLabels: Record<PublicContentType, { fr: string; en: string }> = {
  service: { fr: 'Offre / service', en: 'Service offering' },
  banner: { fr: 'Bannière / mise en avant', en: 'Banner / spotlight' },
  announcement: { fr: 'Actualité', en: 'Announcement' },
  partner: { fr: 'Partenaire confirmé', en: 'Confirmed partner' },
  campaign: { fr: 'Campagne publicitaire', en: 'Advertising campaign' },
};

const emptyDraft = (type: PublicContentType = 'service'): Omit<Row, 'id'> => ({
  content_type: type,
  slug: '',
  title: '',
  excerpt: '',
  body: '',
  image_url: '',
  image_alt: '',
  target_url: '/contact',
  target_label: 'Contacter HORIZONXPERT',
  status: 'published',
  is_featured: false,
  sort_order: 100,
  translations: {
    fr: { title: '', excerpt: '', body: '', image_alt: '', target_label: 'Contacter HORIZONXPERT' },
    en: { title: '', excerpt: '', body: '', image_alt: '', target_label: 'Contact HORIZONXPERT' },
  },
  metadata: {},
});

function cmsBlockToDraft(block: CmsPageBlockDef, existing?: Row): Omit<Row, 'id'> & { id?: string } {
  if (existing) {
    return {
      ...existing,
      translations: {
        fr: {
          title: existing.translations?.fr?.title || existing.title || block.defaultFr.title,
          excerpt: existing.translations?.fr?.excerpt || existing.excerpt || block.defaultFr.excerpt,
          body: existing.translations?.fr?.body || existing.body || block.defaultFr.body,
          image_alt: existing.translations?.fr?.image_alt || existing.image_alt || '',
          target_label: existing.translations?.fr?.target_label || existing.target_label || block.defaultFr.target_label || '',
        },
        en: {
          title: existing.translations?.en?.title || block.defaultEn.title,
          excerpt: existing.translations?.en?.excerpt || block.defaultEn.excerpt,
          body: existing.translations?.en?.body || block.defaultEn.body,
          image_alt: existing.translations?.en?.image_alt || '',
          target_label: existing.translations?.en?.target_label || block.defaultEn.target_label || '',
        },
      },
      metadata: {
        ...(existing.metadata || {}),
        cms_block: true,
        page_key: block.pageKey,
        page_route: block.pageRoute,
      },
    };
  }
  return {
    content_type: 'banner',
    slug: block.slug,
    title: block.defaultFr.title,
    excerpt: block.defaultFr.excerpt,
    body: block.defaultFr.body,
    image_url: block.defaultImageUrl || '',
    image_alt: block.defaultFr.title,
    target_url: block.defaultTargetUrl || block.pageRoute,
    target_label: block.defaultFr.target_label || '',
    status: 'published',
    is_featured: false,
    sort_order: 500,
    translations: {
      fr: {
        title: block.defaultFr.title,
        excerpt: block.defaultFr.excerpt,
        body: block.defaultFr.body,
        image_alt: block.defaultFr.title,
        target_label: block.defaultFr.target_label || '',
      },
      en: {
        title: block.defaultEn.title,
        excerpt: block.defaultEn.excerpt,
        body: block.defaultEn.body,
        image_alt: block.defaultEn.title,
        target_label: block.defaultEn.target_label || '',
      },
    },
    metadata: {
      cms_block: true,
      page_key: block.pageKey,
      page_route: block.pageRoute,
    },
  };
}

export default function AdminPublicContentManager({
  locale,
  userId,
  canManage = true,
}: {
  locale: string;
  userId: string;
  canManage: boolean;
}) {
  const fr = locale === 'fr';
  const refreshSiteCms = useSiteCmsRefresh();
  const editorRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<'pages' | 'catalogue'>('pages');
  const [items, setItems] = useState<Row[]>([]);
  const [draft, setDraft] = useState<(Omit<Row, 'id'> & { id?: string }) | null>(null);
  const [newType, setNewType] = useState<PublicContentType>('service');
  const [filterType, setFilterType] = useState<'all' | PublicContentType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function load() {
    if (!supabase) {
      setError(fr ? 'Supabase n’est pas configuré.' : 'Supabase is not configured.');
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const { data, error: e } = await supabase
      .from('hx_public_content_items')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('updated_at', { ascending: false });
    if (e) {
      setError(
        fr
          ? `Table de contenus publics indisponible : ${e.message}.`
          : `Public content table unavailable: ${e.message}.`
      );
      setItems([]);
      setLoading(false);
      return;
    }
    setItems((data || []) as Row[]);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  const cmsRowsBySlug = useMemo(() => {
    const map: Record<string, Row> = {};
    for (const item of items) {
      if (item.slug.startsWith('cms-') || item.metadata?.cms_block) {
        map[item.slug] = item;
      }
    }
    return map;
  }, [items]);

  const catalogueItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (item.slug.startsWith('cms-') || item.metadata?.cms_block) return false;
      if (filterType !== 'all' && item.content_type !== filterType) return false;
      if (!q) return true;
      const titleFr = item.translations?.fr?.title || item.title || '';
      const titleEn = item.translations?.en?.title || '';
      return (
        titleFr.toLowerCase().includes(q) ||
        titleEn.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
      );
    });
  }, [items, filterType, searchQuery]);

  const isCmsBlockDraft = Boolean(draft?.slug?.startsWith('cms-') || draft?.metadata?.cms_block);
  const activeCmsDef = isCmsBlockDraft
    ? CMS_PAGE_BLOCKS.find((b) => b.slug === draft?.slug) || null
    : null;

  const scrollToEditorOnMobile = () => {
    window.setTimeout(() => {
      if (window.innerWidth <= 900 && editorRef.current) {
        editorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const chooseCatalogueItem = (item: Row) => {
    setError('');
    setNotice('');
    setDraft({ ...item, translations: item.translations || { fr: {}, en: {} } });
    scrollToEditorOnMobile();
  };

  const chooseCmsPage = (block: CmsPageBlockDef) => {
    setError('');
    setNotice('');
    setDraft(cmsBlockToDraft(block, cmsRowsBySlug[block.slug]));
    scrollToEditorOnMobile();
  };

  const update = (key: string, value: unknown) =>
    setDraft((current) => (current ? { ...current, [key]: value } : current));

  const updateLang = (language: 'fr' | 'en', key: string, value: string) =>
    setDraft((current) =>
      current
        ? {
            ...current,
            translations: {
              ...(current.translations || {}),
              [language]: { ...(current.translations?.[language] || {}), [key]: value },
            },
          }
        : current
    );

  async function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !supabase || !draft || !canManage) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(file.type)) {
      setError(fr ? 'Format accepté : JPEG, PNG, WebP ou AVIF.' : 'Accepted formats: JPEG, PNG, WebP or AVIF.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError(fr ? 'Image limitée à 8 Mo.' : 'Image limit is 8 MB.');
      return;
    }
    if (
      !window.confirm(
        fr
          ? 'Ce fichier sera immédiatement accessible publiquement. Confirmer ?'
          : 'This file will immediately be publicly accessible. Confirm?'
      )
    )
      return;
    setUploading(true);
    setError('');
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const safeSlug =
      (draft.slug || 'draft')
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'draft';
    const path = `${draft.content_type}/${safeSlug}/${Date.now()}-${safeName}`;
    const { error: e } = await supabase.storage
      .from('hx-public-media')
      .upload(path, file, { upsert: false, contentType: file.type, cacheControl: '3600' });
    if (e) {
      setError(e.message);
      setUploading(false);
      return;
    }
    const { data } = supabase.storage.from('hx-public-media').getPublicUrl(path);
    update('image_url', data.publicUrl);
    setNotice(fr ? 'Image importée. Cliquez sur Enregistrer pour publier.' : 'Image uploaded. Click Save to publish.');
    setUploading(false);
  }

  async function save() {
    if (!supabase || !draft || !canManage) return;
    const slug = draft.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const titleFr = draft.translations?.fr?.title?.trim() || draft.title.trim();
    if (!slug || !titleFr) {
      setError(fr ? 'Le slug et le titre français sont obligatoires.' : 'Slug and French title are required.');
      return;
    }
    setSaving(true);
    setError('');
    setNotice('');
    const status = draft.status as PublicContentStatus;
    const payload = {
      content_type: isCmsBlockDraft ? 'banner' : draft.content_type,
      slug,
      title: titleFr,
      excerpt: draft.translations?.fr?.excerpt ?? draft.excerpt ?? '',
      body: draft.translations?.fr?.body ?? draft.body ?? '',
      image_url: draft.image_url || '',
      image_alt: draft.translations?.fr?.image_alt || draft.image_alt || '',
      target_url: draft.target_url || '',
      target_label: draft.translations?.fr?.target_label || draft.target_label || '',
      status,
      is_featured: isCmsBlockDraft ? false : !!draft.is_featured,
      sort_order: Number(draft.sort_order) || 0,
      translations: draft.translations || {},
      metadata: isCmsBlockDraft
        ? { ...(draft.metadata || {}), cms_block: true }
        : draft.metadata || {},
      updated_by: userId,
      published_at: status === 'published' ? draft.published_at || new Date().toISOString() : null,
    };

    const existingId = draft.id || cmsRowsBySlug[slug]?.id;
    const result = existingId
      ? await supabase.from('hx_public_content_items').update(payload).eq('id', existingId).select('id').single()
      : await supabase
          .from('hx_public_content_items')
          .insert({ ...payload, created_by: userId })
          .select('id')
          .single();

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    await load();
    await refreshSiteCms();
    setNotice(
      isCmsBlockDraft
        ? fr
          ? 'Page publique mise à jour et publiée en direct sans coder !'
          : 'Public page updated and published live!'
        : fr
          ? 'Contenu enregistré avec succès.'
          : 'Content saved successfully.'
    );
    if (!isCmsBlockDraft) setDraft(null);
    setSaving(false);
  }

  async function archive() {
    if (!supabase || !draft?.id || !canManage) return;
    setSaving(true);
    setError('');
    const { error: e } = await supabase
      .from('hx_public_content_items')
      .update({ status: 'archived', published_at: null, updated_by: userId })
      .eq('id', draft.id)
      .select('id')
      .single();
    if (e) {
      setError(e.message);
    } else {
      setNotice(
        isCmsBlockDraft
          ? fr
            ? 'Surcharge désactivée (la page revient à son contenu par défaut).'
            : 'Override disabled (page reverted to default).'
          : fr
            ? 'Contenu archivé.'
            : 'Content archived.'
      );
      setDraft(null);
      await load();
      await refreshSiteCms();
    }
    setSaving(false);
  }

  const types = Object.keys(typeLabels) as PublicContentType[];
  const customizedPagesCount = CMS_PAGE_BLOCKS.filter(
    (b) => cmsRowsBySlug[b.slug]?.status === 'published'
  ).length;

  return (
    <section className={`hx-public-cms${draft ? ' has-active-draft' : ''}`}>
      <header className="hx-public-cms-heading">
        <div>
          <span>HORIZONXPERT / STUDIO CMS SANS CODE</span>
          <h2>{fr ? 'Contenus & Pages du Site Public' : 'Public Pages & Catalogue CMS'}</h2>
          <p>
            {fr
              ? 'Modifiez directement les textes, titres, boutons et visuels des pages publiques du portail (Accueil, À propos, Fondateur, Projets, Investisseurs, Contact) ainsi que le catalogue (offres, bannières, actualités, partenaires) sans coder.'
              : 'Directly edit public portal pages (Home, About, Founder, Projects, Investors, Contact) and the public catalogue (services, banners, news, partners) without writing code.'}
          </p>
        </div>
        <div className="hx-public-cms-mode-switch" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'pages'}
            className={mode === 'pages' ? 'is-active' : ''}
            onClick={() => {
              setMode('pages');
              setDraft(null);
            }}
          >
            <Globe2 size={15} />
            <span>{fr ? `Pages du site (${CMS_PAGE_BLOCKS.length})` : `Site pages (${CMS_PAGE_BLOCKS.length})`}</span>
            {customizedPagesCount > 0 && <em>{customizedPagesCount}</em>}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'catalogue'}
            className={mode === 'catalogue' ? 'is-active' : ''}
            onClick={() => {
              setMode('catalogue');
              setDraft(null);
            }}
          >
            <Layers size={15} />
            <span>{fr ? `Catalogue (${catalogueItems.length})` : `Catalogue (${catalogueItems.length})`}</span>
          </button>
        </div>
      </header>

      {error && (
        <p className="hx-public-cms-error" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="hx-public-cms-success" role="status">
          <Check size={16} /> {notice}
        </p>
      )}

      <div className="hx-public-cms-layout">
        <aside className="hx-public-cms-list">
          {mode === 'pages' ? (
            <>
              <div className="hx-public-cms-list-head">
                <strong>{fr ? 'Pages publiques éditables' : 'Editable public pages'}</strong>
                <span className="hx-public-cms-badge-count">{CMS_PAGE_BLOCKS.length}</span>
              </div>
              {loading ? (
                <div className="hx-public-cms-loading">
                  <LoaderCircle className="hx-public-cms-spin" /> {fr ? 'Chargement…' : 'Loading…'}
                </div>
              ) : (
                CMS_PAGE_BLOCKS.map((block) => {
                  const row = cmsRowsBySlug[block.slug];
                  const isLive = row?.status === 'published';
                  const isActive = draft?.slug === block.slug;
                  return (
                    <button
                      type="button"
                      key={block.slug}
                      className={`hx-public-cms-list-item${isActive ? ' active' : ''}`}
                      onClick={() => chooseCmsPage(block)}
                    >
                      <span>
                        {block.pageRoute} ·{' '}
                        <b style={{ color: isLive ? '#15803d' : '#64748b' }}>
                          {isLive ? (fr ? 'PERSONNALISÉ EN LIGNE' : 'LIVE OVERRIDE') : fr ? 'TEXTE PAR DÉFAUT' : 'DEFAULT'}
                        </b>
                      </span>
                      <strong>{fr ? block.sectionLabelFr : block.sectionLabelEn}</strong>
                      <small>{block.slug}</small>
                    </button>
                  );
                })
              )}
            </>
          ) : (
            <>
              <div className="hx-public-cms-list-head">
                <strong>{fr ? 'Catalogue public' : 'Public catalogue'}</strong>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(emptyDraft(newType));
                    scrollToEditorOnMobile();
                  }}
                  disabled={!canManage}
                >
                  <Plus size={15} /> {fr ? 'Nouveau' : 'New'}
                </button>
              </div>
              <div className="hx-public-cms-controls">
                <label className="hx-public-cms-search-box">
                  <Search size={14} />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={fr ? 'Filtrer par titre ou slug…' : 'Filter by title or slug…'}
                  />
                </label>
                <div className="hx-public-cms-type-row">
                  <select
                    aria-label={fr ? 'Filtrer par type' : 'Filter by type'}
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as 'all' | PublicContentType)}
                  >
                    <option value="all">{fr ? 'Tous les types' : 'All types'}</option>
                    {types.map((t) => (
                      <option key={t} value={t}>
                        {typeLabels[t][fr ? 'fr' : 'en']}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label={fr ? 'Type à créer' : 'New item type'}
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as PublicContentType)}
                  >
                    {types.map((t) => (
                      <option key={t} value={t}>
                        + {typeLabels[t][fr ? 'fr' : 'en']}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {loading ? (
                <div className="hx-public-cms-loading">
                  <LoaderCircle className="hx-public-cms-spin" /> {fr ? 'Chargement…' : 'Loading…'}
                </div>
              ) : (
                catalogueItems.map((item) => (
                  <button
                    type="button"
                    className={`hx-public-cms-list-item${draft?.id === item.id ? ' active' : ''}`}
                    key={item.id}
                    onClick={() => chooseCatalogueItem(item)}
                  >
                    <span>
                      {typeLabels[item.content_type]?.[fr ? 'fr' : 'en'] || item.content_type} · {item.status}
                    </span>
                    <strong>{item.translations?.[fr ? 'fr' : 'en']?.title || item.title}</strong>
                    <small>{item.slug}</small>
                  </button>
                ))
              )}
              {!loading && catalogueItems.length === 0 && !error && (
                <p className="hx-public-cms-empty">{fr ? 'Aucun contenu correspondant.' : 'No matching items.'}</p>
              )}
            </>
          )}
        </aside>

        <div className="hx-public-cms-editor" ref={editorRef}>
          {!draft ? (
            <div className="hx-public-cms-placeholder">
              <ImageIcon size={30} />
              <h3>
                {mode === 'pages'
                  ? fr
                    ? 'Choisissez une page publique à modifier.'
                    : 'Choose a public page to edit.'
                  : fr
                    ? 'Sélectionnez un contenu ou créez-en un.'
                    : 'Select an item or create a new one.'}
              </h3>
              <p>
                {mode === 'pages'
                  ? fr
                    ? 'Chaque modification enregistrée en statut « Publié » s’affiche immédiatement sur le site public sans aucune intervention technique.'
                    : 'Every change saved as Published goes live on the public portal immediately without coding.'
                  : fr
                    ? 'Les éléments publiés sont visibles sur le site public selon leur type.'
                    : 'Published items appear on the public website according to their type.'}
              </p>
            </div>
          ) : (
            <>
              <div className="hx-public-cms-mobile-back">
                <button type="button" onClick={() => setDraft(null)}>
                  <ArrowLeft size={15} /> {fr ? 'Retour à la liste' : 'Back to list'}
                </button>
                {activeCmsDef && (
                  <a href={activeCmsDef.pageRoute} target="_blank" rel="noopener noreferrer">
                    {fr ? 'Voir la page' : 'View page'} <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <div className="hx-public-cms-editor-head">
                <div>
                  <span>
                    {isCmsBlockDraft
                      ? `PAGE PUBLIQUE · ${activeCmsDef?.pageRoute || ''}`
                      : draft.id
                        ? 'MODIFICATION'
                        : 'NOUVEAU CONTENU'}
                  </span>
                  <h3>
                    {activeCmsDef
                      ? fr
                        ? activeCmsDef.sectionLabelFr
                        : activeCmsDef.sectionLabelEn
                      : fr
                        ? 'Édition du contenu'
                        : 'Edit content'}
                  </h3>
                </div>
                <span className={`hx-public-cms-status status-${draft.status}`}>{draft.status}</span>
              </div>

              {!canManage && (
                <p className="hx-public-cms-readonly">{fr ? 'Accès en lecture seule.' : 'Read-only access.'}</p>
              )}

              <div className="hx-public-cms-fields">
                {!isCmsBlockDraft && (
                  <>
                    <label>
                      {fr ? 'Type de contenu' : 'Content type'}
                      <select
                        value={draft.content_type}
                        onChange={(e) => update('content_type', e.target.value)}
                        disabled={!canManage}
                      >
                        {types.map((type) => (
                          <option key={type} value={type}>
                            {typeLabels[type][fr ? 'fr' : 'en']}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      {fr ? 'Slug' : 'Slug'}
                      <input
                        value={draft.slug}
                        onChange={(e) => update('slug', e.target.value)}
                        disabled={!canManage}
                        placeholder="service-name"
                      />
                    </label>
                  </>
                )}

                <label>
                  {fr ? 'Titre français' : 'French title'}
                  <input
                    value={draft.translations?.fr?.title ?? draft.title}
                    onChange={(e) => updateLang('fr', 'title', e.target.value)}
                    disabled={!canManage}
                  />
                </label>
                <label>
                  {fr ? 'Titre anglais' : 'English title'}
                  <input
                    value={draft.translations?.en?.title ?? ''}
                    onChange={(e) => updateLang('en', 'title', e.target.value)}
                    disabled={!canManage}
                  />
                </label>

                <label className="wide">
                  {fr ? 'Sous-titre / Accroche (FR)' : 'Subtitle / Summary (FR)'}
                  <textarea
                    rows={3}
                    value={draft.translations?.fr?.excerpt ?? draft.excerpt}
                    onChange={(e) => updateLang('fr', 'excerpt', e.target.value)}
                    disabled={!canManage}
                  />
                </label>
                <label className="wide">
                  {fr ? 'Sous-titre / Accroche (EN)' : 'Subtitle / Summary (EN)'}
                  <textarea
                    rows={3}
                    value={draft.translations?.en?.excerpt ?? ''}
                    onChange={(e) => updateLang('en', 'excerpt', e.target.value)}
                    disabled={!canManage}
                  />
                </label>

                <label className="wide">
                  {fr ? 'Contenu détaillé (FR)' : 'Detailed content (FR)'}
                  <textarea
                    rows={5}
                    value={draft.translations?.fr?.body ?? draft.body}
                    onChange={(e) => updateLang('fr', 'body', e.target.value)}
                    disabled={!canManage}
                  />
                </label>
                <label className="wide">
                  {fr ? 'Contenu détaillé (EN)' : 'Detailed content (EN)'}
                  <textarea
                    rows={5}
                    value={draft.translations?.en?.body ?? ''}
                    onChange={(e) => updateLang('en', 'body', e.target.value)}
                    disabled={!canManage}
                  />
                </label>

                <label className="wide">
                  {fr ? 'URL de l’image (optionnel)' : 'Image URL (optional)'}
                  <input
                    value={draft.image_url}
                    onChange={(e) => update('image_url', e.target.value)}
                    disabled={!canManage}
                    placeholder="https://…"
                  />
                </label>
                <label className="wide hx-public-cms-upload">
                  {fr ? 'Importer une image publique' : 'Upload a public image'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(e) => void uploadImage(e)}
                    disabled={!canManage || uploading}
                  />
                  <small>
                    {uploading
                      ? fr
                        ? 'Import en cours…'
                        : 'Uploading…'
                      : fr
                        ? 'JPEG, PNG, WebP ou AVIF · 8 Mo max.'
                        : 'JPEG, PNG, WebP or AVIF · 8 MB max.'}
                  </small>
                </label>

                <label>
                  {fr ? 'Bouton d’action (FR)' : 'CTA label (FR)'}
                  <input
                    value={draft.translations?.fr?.target_label ?? draft.target_label}
                    onChange={(e) => updateLang('fr', 'target_label', e.target.value)}
                    disabled={!canManage}
                  />
                </label>
                <label>
                  {fr ? 'Bouton d’action (EN)' : 'CTA label (EN)'}
                  <input
                    value={draft.translations?.en?.target_label ?? ''}
                    onChange={(e) => updateLang('en', 'target_label', e.target.value)}
                    disabled={!canManage}
                  />
                </label>

                <label>
                  {fr ? 'Lien du bouton' : 'Button URL'}
                  <input
                    value={draft.target_url}
                    onChange={(e) => update('target_url', e.target.value)}
                    disabled={!canManage}
                    placeholder="/contact"
                  />
                </label>
                <label>
                  {fr ? 'Statut de publication' : 'Publication status'}
                  <select
                    value={draft.status}
                    onChange={(e) => update('status', e.target.value)}
                    disabled={!canManage}
                  >
                    <option value="published">{fr ? 'Publié (en ligne)' : 'Published (live)'}</option>
                    <option value="draft">{fr ? 'Brouillon (masqué)' : 'Draft (hidden)'}</option>
                    <option value="archived">{fr ? 'Archivé' : 'Archived'}</option>
                  </select>
                </label>

                {!isCmsBlockDraft && (
                  <>
                    <label>
                      {fr ? 'Ordre d’affichage' : 'Display order'}
                      <input
                        type="number"
                        value={draft.sort_order}
                        onChange={(e) => update('sort_order', e.target.value)}
                        disabled={!canManage}
                      />
                    </label>
                    <label className="hx-public-cms-checkbox">
                      <input
                        type="checkbox"
                        checked={!!draft.is_featured}
                        onChange={(e) => update('is_featured', e.target.checked)}
                        disabled={!canManage}
                      />
                      {fr ? 'Mettre en avant' : 'Feature this item'}
                    </label>
                  </>
                )}
              </div>

              <div className="hx-public-cms-actions">
                {draft.id && (
                  <button
                    type="button"
                    className="archive"
                    onClick={() => void archive()}
                    disabled={!canManage || saving || uploading}
                  >
                    <Archive size={15} />
                    {isCmsBlockDraft
                      ? fr
                        ? 'Revenir au texte par défaut'
                        : 'Revert to default'
                      : fr
                        ? 'Archiver'
                        : 'Archive'}
                  </button>
                )}
                <button
                  type="button"
                  className="save"
                  onClick={() => void save()}
                  disabled={!canManage || saving || uploading}
                >
                  {saving ? <LoaderCircle className="hx-public-cms-spin" /> : <Save size={15} />}{' '}
                  {fr ? 'Enregistrer & Publier' : 'Save & Publish'}
                  {draft.status === 'published' && <Send size={14} />}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
