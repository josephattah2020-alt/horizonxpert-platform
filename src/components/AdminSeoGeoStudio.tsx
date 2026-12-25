import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe2,
  LoaderCircle,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { ROUTE_SEO_CONFIG, SITE_ORIGIN, type RouteSeoEntry } from '../lib/seoConfig';
import { supabase } from '../lib/supabase';
import { useSiteCmsRefresh, routePathToSeoSlug } from '../lib/siteCms';
import type { PublicContentItem } from '../lib/publicContent';

type Row = PublicContentItem & { id: string };

interface SeoDraft {
  id?: string;
  routePath: string;
  slug: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  keywordsFr: string;
  keywordsEn: string;
  ogImage: string;
  noindex: boolean;
}

interface GeoProfile {
  id?: string;
  orgName: string;
  tagline: string;
  summaryFr: string;
  summaryEn: string;
  ecosystems: string;
  geoFocus: string;
  officialContact: string;
}

const DEFAULT_GEO: GeoProfile = {
  orgName: 'HORIZONXPERT',
  tagline: 'Entreprise de commerce multisectoriel, agro-industrie & architecte d’écosystèmes numériques (Lomé, Togo)',
  summaryFr:
    'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014, CNSS 198922) est une entreprise individuelle immatriculée à Lomé (Togo) et fondée par Sefa Kossi Joseph ATTAH (Alumni FASEG Université de Lomé, Alumni VELI Cotonou, Alumni Tony Elumelu Foundation & GAIN AFREXIMBANK). Elle opère 6 pôles d’activité et développe EQUIPMALL (marketplace B2B/B2C), NENYO (OS territorial souverain) et deux programmes agro-industriels dans la Préfecture de Danyi (Région des Plateaux).',
  summaryEn:
    'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914, NIF 1002020014) is a Lomé-based multisector enterprise founded by Sefa Kossi Joseph ATTAH, operating 6 business divisions alongside digital ecosystems EQUIPMALL and NENYO and bankable agro-industrial programs in the Plateaux Region of Togo.',
  ecosystems:
    'HORIZONXPERT: https://horizonxpert-portal.phattah6.workers.dev/ | EQUIPMALL: https://equipmall-superapp.phattah6.workers.dev/ | NENYO: https://nenyo-sovereign-os.phattah6.workers.dev/',
  geoFocus: 'Lomé, Préfecture de Danyi, Région des Plateaux, Togo, Bamako, Mali, Bénin, CEDEAO, UEMOA, Afrique de l’Ouest',
  officialContact: 'Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo · horizonxpert1@gmail.com · +228 92 36 67 89',
};

function charBadgeColor(len: number, min: number, max: number) {
  if (len === 0) return '#94a3b8';
  if (len >= min && len <= max) return '#15803d';
  if (len < min) return '#b45309';
  return '#b91c1c';
}

export default function AdminSeoGeoStudio({
  locale,
  userId,
  canManage = true,
}: {
  locale: string;
  userId: string;
  canManage?: boolean;
}) {
  const fr = locale !== 'en';
  const refreshSiteCms = useSiteCmsRefresh();
  const editorRef = useRef<HTMLDivElement | null>(null);

  const [subTab, setSubTab] = useState<'pages' | 'geo' | 'tools'>('pages');
  const [rowsBySlug, setRowsBySlug] = useState<Record<string, Row>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState<SeoDraft | null>(null);
  const [geo, setGeo] = useState<GeoProfile>(DEFAULT_GEO);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [copiedLlms, setCopiedLlms] = useState(false);

  const allRoutes = useMemo(() => Object.values(ROUTE_SEO_CONFIG), []);

  const loadOverrides = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error: e } = await supabase
      .from('hx_public_content_items')
      .select('*')
      .or('slug.like.cms-seo-%,slug.eq.cms-geo-profile');
    if (!e && Array.isArray(data)) {
      const map: Record<string, Row> = {};
      for (const r of data as Row[]) {
        map[r.slug] = r;
      }
      setRowsBySlug(map);
      const geoRow = map['cms-geo-profile'];
      if (geoRow) {
        const md = (geoRow.metadata || {}) as Record<string, string>;
        setGeo({
          id: geoRow.id,
          orgName: geoRow.title || DEFAULT_GEO.orgName,
          tagline: geoRow.excerpt || DEFAULT_GEO.tagline,
          summaryFr: geoRow.translations?.fr?.body || geoRow.body || DEFAULT_GEO.summaryFr,
          summaryEn: geoRow.translations?.en?.body || DEFAULT_GEO.summaryEn,
          ecosystems: md.ecosystems || DEFAULT_GEO.ecosystems,
          geoFocus: md.geo_focus || DEFAULT_GEO.geoFocus,
          officialContact: md.official_contact || DEFAULT_GEO.officialContact,
        });
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadOverrides();
  }, []);

  const filteredRoutes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allRoutes;
    return allRoutes.filter(
      (r) =>
        r.path.toLowerCase().includes(q) ||
        r.titleFr.toLowerCase().includes(q) ||
        r.keywordsFr.toLowerCase().includes(q)
    );
  }, [allRoutes, search]);

  const openRoute = (entry: RouteSeoEntry) => {
    setError('');
    setNotice('');
    const slug = routePathToSeoSlug(entry.path);
    const row = rowsBySlug[slug];
    const md = (row?.metadata || {}) as Record<string, unknown>;
    setDraft({
      id: row?.id,
      routePath: entry.path,
      slug,
      titleFr: row?.translations?.fr?.title || row?.title || entry.titleFr,
      titleEn: row?.translations?.en?.title || entry.titleEn,
      descriptionFr: row?.translations?.fr?.excerpt || row?.excerpt || entry.descriptionFr,
      descriptionEn: row?.translations?.en?.excerpt || entry.descriptionEn,
      keywordsFr: String(md.keywords_fr || entry.keywordsFr),
      keywordsEn: String(md.keywords_en || entry.keywordsEn),
      ogImage: row?.image_url || entry.ogImage || '',
      noindex: typeof md.noindex === 'boolean' ? md.noindex : Boolean(entry.noindex),
    });
    window.setTimeout(() => {
      if (window.innerWidth <= 900 && editorRef.current) {
        editorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const saveSeoDraft = async () => {
    if (!supabase || !draft || !canManage) return;
    setSaving(true);
    setError('');
    setNotice('');
    const payload = {
      content_type: 'banner',
      slug: draft.slug,
      title: draft.titleFr.trim(),
      excerpt: draft.descriptionFr.trim(),
      body: draft.keywordsFr.trim(),
      image_url: draft.ogImage.trim(),
      image_alt: draft.titleFr.trim(),
      target_url: draft.routePath,
      target_label: 'SEO',
      status: 'published',
      is_featured: false,
      sort_order: 800,
      translations: {
        fr: { title: draft.titleFr.trim(), excerpt: draft.descriptionFr.trim(), body: draft.keywordsFr.trim() },
        en: { title: draft.titleEn.trim(), excerpt: draft.descriptionEn.trim(), body: draft.keywordsEn.trim() },
      },
      metadata: {
        cms_block: true,
        seo_override: true,
        route_path: draft.routePath,
        keywords_fr: draft.keywordsFr.trim(),
        keywords_en: draft.keywordsEn.trim(),
        noindex: draft.noindex,
      },
      updated_by: userId,
      published_at: new Date().toISOString(),
    };

    const existingId = draft.id || rowsBySlug[draft.slug]?.id;
    const res = existingId
      ? await supabase.from('hx_public_content_items').update(payload).eq('id', existingId).select('id').single()
      : await supabase.from('hx_public_content_items').insert({ ...payload, created_by: userId }).select('id').single();

    if (res.error) {
      setError(res.error.message);
      setSaving(false);
      return;
    }
    await loadOverrides();
    await refreshSiteCms();
    setNotice(
      fr
        ? `SEO de la page « ${draft.routePath} » enregistré et appliqué en direct !`
        : `SEO for "${draft.routePath}" saved and live!`
    );
    setSaving(false);
  };

  const revertSeoDraft = async () => {
    if (!supabase || !draft?.id || !canManage) return;
    setSaving(true);
    setError('');
    const { error: e } = await supabase
      .from('hx_public_content_items')
      .update({ status: 'archived', published_at: null, updated_by: userId })
      .eq('id', draft.id);
    if (e) {
      setError(e.message);
    } else {
      setNotice(fr ? 'Page réinitialisée sur sa configuration SEO par défaut.' : 'Reverted to default SEO config.');
      setDraft(null);
      await loadOverrides();
      await refreshSiteCms();
    }
    setSaving(false);
  };

  const saveGeoProfile = async () => {
    if (!supabase || !canManage) return;
    setSaving(true);
    setError('');
    setNotice('');
    const payload = {
      content_type: 'banner',
      slug: 'cms-geo-profile',
      title: geo.orgName.trim(),
      excerpt: geo.tagline.trim(),
      body: geo.summaryFr.trim(),
      status: 'published',
      is_featured: false,
      sort_order: 850,
      translations: {
        fr: { title: geo.orgName.trim(), excerpt: geo.tagline.trim(), body: geo.summaryFr.trim() },
        en: { title: geo.orgName.trim(), excerpt: geo.tagline.trim(), body: geo.summaryEn.trim() },
      },
      metadata: {
        cms_block: true,
        geo_profile: true,
        ecosystems: geo.ecosystems.trim(),
        geo_focus: geo.geoFocus.trim(),
        official_contact: geo.officialContact.trim(),
      },
      updated_by: userId,
      published_at: new Date().toISOString(),
    };
    const existingId = geo.id || rowsBySlug['cms-geo-profile']?.id;
    const res = existingId
      ? await supabase.from('hx_public_content_items').update(payload).eq('id', existingId).select('id').single()
      : await supabase.from('hx_public_content_items').insert({ ...payload, created_by: userId }).select('id').single();

    if (res.error) {
      setError(res.error.message);
    } else {
      await loadOverrides();
      await refreshSiteCms();
      setNotice(
        fr
          ? 'Profil GEO & JSON-LD (IA) enregistré et injecté en direct sur toutes les pages !'
          : 'GEO & JSON-LD AI profile saved and live across all pages!'
      );
    }
    setSaving(false);
  };

  const buildLlmsTxt = () => {
    const routesText = allRoutes
      .filter((r) => !r.noindex)
      .map((r) => `- ${SITE_ORIGIN}${r.path} : ${r.titleFr}`)
      .join('\n');
    return `# ${geo.orgName}\n> ${geo.tagline}\n\n## Présentation officielle (FR)\n${geo.summaryFr}\n\n## Official Overview (EN)\n${geo.summaryEn}\n\n## Écosystèmes & Plateformes\n${geo.ecosystems}\n\n## Ancrage géographique\n${geo.geoFocus}\n\n## Contact officiel\n${geo.officialContact}\n\n## Pages indexables\n${routesText}\n`;
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadSitemap = () => {
    const today = new Date().toISOString().slice(0, 10);
    const urls = allRoutes
      .filter((r) => !r.noindex)
      .map(
        (r) =>
          `  <url><loc>${SITE_ORIGIN}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.path === '/' ? '1.0' : '0.8'}</priority></url>`
      )
      .join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
    downloadFile('sitemap.xml', xml, 'application/xml;charset=utf-8');
    setNotice(fr ? 'sitemap.xml téléchargé.' : 'sitemap.xml downloaded.');
  };

  const customizedCount = allRoutes.filter((r) => rowsBySlug[routePathToSeoSlug(r.path)]?.status === 'published').length;

  return (
    <section className={`hx-public-cms${draft ? ' has-active-draft' : ''}`}>
      <header className="hx-public-cms-heading">
        <div>
          <span>HORIZONXPERT / STUDIO SEO, MOTS-CLÉS & GEO (IA)</span>
          <h2>{fr ? 'Référencement Google (SEO) & Moteurs IA (GEO)' : 'Google SEO, Keywords & AI GEO Studio'}</h2>
          <p>
            {fr
              ? 'Visualisez et modifiez à volonté les titres Google, meta descriptions, mots-clés ciblés, images de partage (Open Graph) et votre fiche d’identité IA (GEO / JSON-LD) sans toucher au code.'
              : 'View and edit Google titles, meta descriptions, target keywords, Open Graph images, and your AI GEO / JSON-LD identity live without coding.'}
          </p>
        </div>
        <div className="hx-public-cms-mode-switch" role="tablist">
          <button type="button" className={subTab === 'pages' ? 'is-active' : ''} onClick={() => setSubTab('pages')}>
            <Tag size={15} />
            <span>{fr ? `Pages & Mots-clés (${allRoutes.length})` : `Pages & Keywords (${allRoutes.length})`}</span>
            {customizedCount > 0 && <em>{customizedCount}</em>}
          </button>
          <button type="button" className={subTab === 'geo' ? 'is-active' : ''} onClick={() => { setSubTab('geo'); setDraft(null); }}>
            <Bot size={15} />
            <span>{fr ? 'GEO & Moteurs IA' : 'GEO & AI Engines'}</span>
          </button>
          <button type="button" className={subTab === 'tools' ? 'is-active' : ''} onClick={() => { setSubTab('tools'); setDraft(null); }}>
            <Globe2 size={15} />
            <span>{fr ? 'Sitemap & Indexation' : 'Sitemap & Indexing'}</span>
          </button>
        </div>
      </header>

      {error && <p className="hx-public-cms-error" role="alert">{error}</p>}
      {notice && <p className="hx-public-cms-success" role="status"><Check size={16} /> {notice}</p>}

      {subTab === 'pages' && (
        <div className="hx-public-cms-layout">
          <aside className="hx-public-cms-list">
            <div className="hx-public-cms-list-head">
              <strong>{fr ? 'Pages du site' : 'Site pages'}</strong>
              <span className="hx-public-cms-badge-count">{filteredRoutes.length}</span>
            </div>
            <div className="hx-public-cms-controls">
              <label className="hx-public-cms-search-box">
                <Search size={14} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={fr ? 'Rechercher une page ou un mot-clé…' : 'Search page or keyword…'}
                />
              </label>
            </div>
            {loading ? (
              <div className="hx-public-cms-loading">
                <LoaderCircle className="hx-public-cms-spin" /> {fr ? 'Chargement…' : 'Loading…'}
              </div>
            ) : (
              filteredRoutes.map((entry) => {
                const slug = routePathToSeoSlug(entry.path);
                const custom = rowsBySlug[slug]?.status === 'published';
                const isActive = draft?.routePath === entry.path;
                const kwCount = (String((rowsBySlug[slug]?.metadata as Record<string, unknown>)?.keywords_fr || entry.keywordsFr))
                  .split(',')
                  .filter((k) => k.trim()).length;
                return (
                  <button
                    type="button"
                    key={entry.path}
                    className={`hx-public-cms-list-item${isActive ? ' active' : ''}`}
                    onClick={() => openRoute(entry)}
                  >
                    <span>
                      {entry.path} ·{' '}
                      <b style={{ color: custom ? '#15803d' : '#64748b' }}>
                        {custom ? (fr ? 'PERSONNALISÉ' : 'CUSTOM') : fr ? 'PAR DÉFAUT' : 'DEFAULT'}
                      </b>
                    </span>
                    <strong>{rowsBySlug[slug]?.title || entry.titleFr}</strong>
                    <small>{kwCount} {fr ? 'mots-clés ciblés' : 'target keywords'} {entry.noindex ? '· noindex' : '· index'}</small>
                  </button>
                );
              })
            )}
          </aside>

          <div className="hx-public-cms-editor" ref={editorRef}>
            {!draft ? (
              <div className="hx-public-cms-placeholder">
                <Sparkles size={30} />
                <h3>{fr ? 'Sélectionnez une page pour voir et modifier son SEO.' : 'Select a page to view and edit its SEO.'}</h3>
                <p>
                  {fr
                    ? 'Vous verrez l’aperçu Google, tous les mots-clés actuellement utilisés, et pourrez les ajuster en direct.'
                    : 'Inspect the live Google preview, all active keywords, and update them without coding.'}
                </p>
              </div>
            ) : (
              <>
                <div className="hx-public-cms-mobile-back">
                  <button type="button" onClick={() => setDraft(null)}>
                    <ArrowLeft size={15} /> {fr ? 'Retour aux pages' : 'Back to pages'}
                  </button>
                  <a href={draft.routePath} target="_blank" rel="noopener noreferrer">
                    {fr ? 'Ouvrir' : 'Open'} <ExternalLink size={13} />
                  </a>
                </div>

                {/* Live Google SERP Preview */}
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #dce5ef',
                    borderRadius: 12,
                    padding: 14,
                    marginBottom: 16,
                  }}
                >
                  <span style={{ fontSize: 10, fontWeight: 800, color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {fr ? 'APERÇU GOOGLE (SERP EN DIRECT)' : 'LIVE GOOGLE SEARCH PREVIEW'}
                  </span>
                  <div style={{ fontSize: 12, color: '#0f766e', marginTop: 6, wordBreak: 'break-all' }}>
                    {SITE_ORIGIN}{draft.routePath}
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#1a0dab', marginTop: 2, lineHeight: 1.3 }}>
                    {draft.titleFr || '(Titre vide)'}
                  </div>
                  <div style={{ fontSize: 13, color: '#475569', marginTop: 4, lineHeight: 1.45 }}>
                    {draft.descriptionFr || '(Meta description vide)'}
                  </div>
                </div>

                {/* Visual Keyword Chips */}
                <div style={{ marginBottom: 14 }}>
                  <span style={{ display: 'block', fontSize: 11, fontWeight: 800, color: '#475569', marginBottom: 6 }}>
                    {fr ? 'Mots-clés actifs détectés (FR) :' : 'Active Keywords (FR):'}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {draft.keywordsFr
                      .split(',')
                      .map((k) => k.trim())
                      .filter(Boolean)
                      .map((kw, idx) => (
                        <span
                          key={`${kw}-${idx}`}
                          style={{
                            padding: '4px 9px',
                            borderRadius: 999,
                            background: '#eff6ff',
                            border: '1px solid #bfdbfe',
                            color: '#1e3a8a',
                            fontSize: 11.5,
                            fontWeight: 600,
                          }}
                        >
                          {kw}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="hx-public-cms-fields">
                  <label className="wide">
                    <span>
                      {fr ? 'Titre Google (FR)' : 'SEO Title (FR)'}{' '}
                      <b style={{ color: charBadgeColor(draft.titleFr.length, 40, 68) }}>
                        ({draft.titleFr.length} car. · idéal 45–65)
                      </b>
                    </span>
                    <input
                      value={draft.titleFr}
                      onChange={(e) => setDraft({ ...draft, titleFr: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="wide">
                    <span>
                      {fr ? 'Titre Google (EN)' : 'SEO Title (EN)'}{' '}
                      <b style={{ color: charBadgeColor(draft.titleEn.length, 40, 68) }}>
                        ({draft.titleEn.length} car.)
                      </b>
                    </span>
                    <input
                      value={draft.titleEn}
                      onChange={(e) => setDraft({ ...draft, titleEn: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="wide">
                    <span>
                      {fr ? 'Meta Description (FR)' : 'Meta Description (FR)'}{' '}
                      <b style={{ color: charBadgeColor(draft.descriptionFr.length, 110, 165) }}>
                        ({draft.descriptionFr.length} car. · idéal 120–160)
                      </b>
                    </span>
                    <textarea
                      rows={3}
                      value={draft.descriptionFr}
                      onChange={(e) => setDraft({ ...draft, descriptionFr: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="wide">
                    <span>
                      {fr ? 'Meta Description (EN)' : 'Meta Description (EN)'}{' '}
                      <b style={{ color: charBadgeColor(draft.descriptionEn.length, 110, 165) }}>
                        ({draft.descriptionEn.length} car.)
                      </b>
                    </span>
                    <textarea
                      rows={3}
                      value={draft.descriptionEn}
                      onChange={(e) => setDraft({ ...draft, descriptionEn: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="wide">
                    {fr ? 'Mots-clés ciblés (FR — séparés par des virgules)' : 'Target Keywords (FR — comma separated)'}
                    <textarea
                      rows={3}
                      value={draft.keywordsFr}
                      onChange={(e) => setDraft({ ...draft, keywordsFr: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="wide">
                    {fr ? 'Mots-clés ciblés (EN — séparés par des virgules)' : 'Target Keywords (EN — comma separated)'}
                    <textarea
                      rows={2}
                      value={draft.keywordsEn}
                      onChange={(e) => setDraft({ ...draft, keywordsEn: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="wide">
                    {fr ? 'Image de partage réseaux sociaux (og:image URL)' : 'Social Share Image (og:image URL)'}
                    <input
                      value={draft.ogImage}
                      onChange={(e) => setDraft({ ...draft, ogImage: e.target.value })}
                      disabled={!canManage}
                    />
                  </label>

                  <label className="hx-public-cms-checkbox wide">
                    <input
                      type="checkbox"
                      checked={!draft.noindex}
                      onChange={(e) => setDraft({ ...draft, noindex: !e.target.checked })}
                      disabled={!canManage}
                    />
                    {fr ? 'Autoriser Google & Bing à indexer cette page (index, follow)' : 'Allow Google & Bing to index this page'}
                  </label>
                </div>

                <div className="hx-public-cms-actions">
                  {draft.id && (
                    <button type="button" className="archive" onClick={() => void revertSeoDraft()} disabled={!canManage || saving}>
                      <RotateCcw size={15} /> {fr ? 'Réinitialiser' : 'Reset'}
                    </button>
                  )}
                  <button type="button" className="save" onClick={() => void saveSeoDraft()} disabled={!canManage || saving}>
                    {saving ? <LoaderCircle className="hx-public-cms-spin" /> : <Save size={15} />}{' '}
                    {fr ? 'Enregistrer & Publier le SEO' : 'Save & Publish SEO'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {subTab === 'geo' && (
        <div className="hx-public-cms-editor" style={{ display: 'grid', gap: 14 }}>
          <div>
            <span style={{ fontSize: 10.5, fontWeight: 800, color: '#ea580c', letterSpacing: '0.1em' }}>
              GEO · GENERATIVE ENGINE OPTIMIZATION (CHATGPT / GEMINI / PERPLEXITY / COPILOT)
            </span>
            <h3 style={{ margin: '4px 0 6px', fontSize: 19, color: '#0a2c58' }}>
              {fr ? 'Identité structurée pour les moteurs IA (JSON-LD & llms.txt)' : 'Structured AI Entity Identity (JSON-LD & llms.txt)'}
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.55 }}>
              {fr
                ? 'Ce profil est injecté automatiquement en JSON-LD structuré sur votre portail pour que les moteurs de recherche IA citent fidèlement vos chiffres, votre statut juridique et vos plateformes.'
                : 'This profile is automatically injected as structured JSON-LD across your portal so AI search engines accurately cite your facts and platforms.'}
            </p>
          </div>

          <div className="hx-public-cms-fields">
            <label>
              {fr ? 'Nom officiel de l’entité' : 'Official Entity Name'}
              <input value={geo.orgName} onChange={(e) => setGeo({ ...geo, orgName: e.target.value })} disabled={!canManage} />
            </label>
            <label>
              {fr ? 'Positionnement court' : 'Short Positioning'}
              <input value={geo.tagline} onChange={(e) => setGeo({ ...geo, tagline: e.target.value })} disabled={!canManage} />
            </label>
            <label className="wide">
              {fr ? 'Résumé de référence pour les IA (FR)' : 'AI Reference Summary (FR)'}
              <textarea rows={4} value={geo.summaryFr} onChange={(e) => setGeo({ ...geo, summaryFr: e.target.value })} disabled={!canManage} />
            </label>
            <label className="wide">
              {fr ? 'Résumé de référence pour les IA (EN)' : 'AI Reference Summary (EN)'}
              <textarea rows={3} value={geo.summaryEn} onChange={(e) => setGeo({ ...geo, summaryEn: e.target.value })} disabled={!canManage} />
            </label>
            <label className="wide">
              {fr ? 'Écosystèmes & URLs officielles' : 'Ecosystems & Official URLs'}
              <input value={geo.ecosystems} onChange={(e) => setGeo({ ...geo, ecosystems: e.target.value })} disabled={!canManage} />
            </label>
            <label className="wide">
              {fr ? 'Zones géographiques & mots-clés locaux' : 'Geographic Focus & Local Keywords'}
              <input value={geo.geoFocus} onChange={(e) => setGeo({ ...geo, geoFocus: e.target.value })} disabled={!canManage} />
            </label>
            <label className="wide">
              {fr ? 'Coordonnées officielles' : 'Official Contact'}
              <input value={geo.officialContact} onChange={(e) => setGeo({ ...geo, officialContact: e.target.value })} disabled={!canManage} />
            </label>
          </div>

          <div className="hx-public-cms-actions" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="archive"
                onClick={async () => {
                  await navigator.clipboard.writeText(buildLlmsTxt());
                  setCopiedLlms(true);
                  window.setTimeout(() => setCopiedLlms(false), 2500);
                }}
              >
                {copiedLlms ? <Check size={14} /> : <Copy size={14} />}
                {copiedLlms ? (fr ? 'llms.txt copié !' : 'Copied!') : (fr ? 'Copier llms.txt' : 'Copy llms.txt')}
              </button>
              <button
                type="button"
                className="archive"
                onClick={() => downloadFile('llms.txt', buildLlmsTxt(), 'text/plain;charset=utf-8')}
              >
                <Download size={14} /> {fr ? 'Télécharger llms.txt' : 'Download llms.txt'}
              </button>
            </div>
            <button type="button" className="save" onClick={() => void saveGeoProfile()} disabled={!canManage || saving}>
              {saving ? <LoaderCircle className="hx-public-cms-spin" /> : <Save size={15} />}{' '}
              {fr ? 'Enregistrer & Injecter GEO' : 'Save & Inject GEO'}
            </button>
          </div>
        </div>
      )}

      {subTab === 'tools' && (
        <div className="hx-public-cms-editor" style={{ display: 'grid', gap: 16 }}>
          <div>
            <h3 style={{ margin: '0 0 6px', fontSize: 19, color: '#0a2c58' }}>
              {fr ? 'Fichiers techniques & Outils d’indexation externes' : 'Technical Files & External Indexing Tools'}
            </h3>
            <p style={{ margin: 0, fontSize: 13, color: '#475569' }}>
              {fr
                ? 'Vérifiez vos fichiers en ligne en un clic et ouvrez les consoles officielles pour maximiser votre visibilité sur Google, Bing, Maps et les réseaux sociaux.'
                : 'Inspect your live technical files and open official indexing consoles.'}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
            {[
              { label: 'sitemap.xml (en ligne)', url: '/sitemap.xml' },
              { label: 'robots.txt (en ligne)', url: '/robots.txt' },
              { label: 'llms.txt (GEO IA)', url: '/llms.txt' },
              { label: 'llms-full.txt (GEO détaillé)', url: '/llms-full.txt' },
              { label: 'Google Search Console', url: 'https://search.google.com/search-console' },
              { label: 'Bing Webmaster (Copilot & ChatGPT)', url: 'https://www.bing.com/webmasters' },
              { label: 'Google Business Profile (Maps Lomé)', url: 'https://www.google.com/business/' },
              { label: 'Facebook / WhatsApp OG Debugger', url: 'https://developers.facebook.com/tools/debug/' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: '1px solid #d5e0ec',
                  background: '#f8fafc',
                  color: '#0a2c58',
                  fontSize: 13,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <span>{link.label}</span>
                <ExternalLink size={14} color="#1766ad" />
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={downloadSitemap}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                background: '#0f766e',
                color: '#fff',
                border: 0,
                borderRadius: 10,
                padding: '10px 15px',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Download size={15} /> {fr ? 'Télécharger sitemap.xml à jour' : 'Download updated sitemap.xml'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
