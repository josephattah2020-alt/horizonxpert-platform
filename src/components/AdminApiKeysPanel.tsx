import { useEffect, useState } from 'react';
import { Check, KeyRound, LoaderCircle, Save, ShieldCheck, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { PublicAnalyticsTags } from '../lib/visitTracker';

interface ApiVaultState {
  ga4_id: string;
  gtm_id: string;
  gsc_verification: string;
  meta_pixel_id: string;
  cf_analytics_token: string;
  fedapay_public_key: string;
  stripe_public_key: string;
  webhook_url: string;
  whatsapp_api_token: string;
  ai_api_key: string;
}

const EMPTY_VAULT: ApiVaultState = {
  ga4_id: '',
  gtm_id: '',
  gsc_verification: '',
  meta_pixel_id: '',
  cf_analytics_token: '',
  fedapay_public_key: '',
  stripe_public_key: '',
  webhook_url: '',
  whatsapp_api_token: '',
  ai_api_key: '',
};

export default function AdminApiKeysPanel({
  locale,
  userId,
  canManage,
}: {
  locale: string;
  userId: string;
  canManage: boolean;
}) {
  const fr = locale !== 'en';
  const [vault, setVault] = useState<ApiVaultState>(EMPTY_VAULT);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!supabase) {
        setLoading(false);
        return;
      }
      try {
        const [publicRes, privateRes] = await Promise.all([
          supabase
            .from('hx_public_content_items')
            .select('metadata')
            .eq('slug', 'cms-site-analytics-tags')
            .maybeSingle(),
          supabase
            .from('hx_integrations')
            .select('account_label,base_url,provider_code')
            .in('provider_code', ['fedapay_key', 'stripe_key', 'webhook_main', 'whatsapp_api', 'ai_gateway']),
        ]);

        if (!alive) return;
        const next: ApiVaultState = { ...EMPTY_VAULT };
        const tags = (publicRes.data?.metadata as { analytics_tags?: PublicAnalyticsTags } | null)?.analytics_tags;
        if (tags) {
          next.ga4_id = tags.ga4_id || '';
          next.gtm_id = tags.gtm_id || '';
          next.gsc_verification = tags.gsc_verification || '';
          next.meta_pixel_id = tags.meta_pixel_id || '';
          next.cf_analytics_token = tags.cf_analytics_token || '';
        }
        for (const row of (privateRes.data || []) as { provider_code: string; account_label?: string | null; base_url?: string | null }[]) {
          if (row.provider_code === 'fedapay_key') next.fedapay_public_key = row.account_label || '';
          if (row.provider_code === 'stripe_key') next.stripe_public_key = row.account_label || '';
          if (row.provider_code === 'webhook_main') next.webhook_url = row.base_url || '';
          if (row.provider_code === 'whatsapp_api') next.whatsapp_api_token = row.account_label || '';
          if (row.provider_code === 'ai_gateway') next.ai_api_key = row.account_label || '';
        }
        setVault(next);
      } catch {
        // ignore
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const setField = (k: keyof ApiVaultState, v: string) => setVault((cur) => ({ ...cur, [k]: v }));

  const saveAll = async () => {
    if (!supabase || !canManage) return;
    setSaving(true);
    setError('');
    setNotice('');

    try {
      // 1. Save public tracking tags (non-secret IDs) so the public portal activates them immediately
      const analyticsTags: PublicAnalyticsTags = {
        ga4_id: vault.ga4_id.trim(),
        gtm_id: vault.gtm_id.trim(),
        gsc_verification: vault.gsc_verification.trim(),
        meta_pixel_id: vault.meta_pixel_id.trim(),
        cf_analytics_token: vault.cf_analytics_token.trim(),
      };

      const { data: existingTagRow } = await supabase
        .from('hx_public_content_items')
        .select('id')
        .eq('slug', 'cms-site-analytics-tags')
        .maybeSingle();

      const tagPayload = {
        content_type: 'banner',
        slug: 'cms-site-analytics-tags',
        title: 'Balises Analytics & Vérification (System)',
        excerpt: 'Configuration active GA4, GTM, Search Console, Meta Pixel & Cloudflare Analytics',
        body: '',
        status: 'published',
        is_featured: false,
        sort_order: 999,
        metadata: { cms_block: true, analytics_tags: analyticsTags },
        updated_by: userId,
        published_at: new Date().toISOString(),
      };

      const tagRes = existingTagRow?.id
        ? await supabase.from('hx_public_content_items').update(tagPayload).eq('id', existingTagRow.id)
        : await supabase.from('hx_public_content_items').insert({ ...tagPayload, created_by: userId });

      if (tagRes.error) throw new Error(tagRes.error.message);

      // 2. Save private API keys / webhooks strictly in admin-only hx_integrations table
      const privateEntries = [
        { code: 'fedapay_key', name: 'FedaPay / Mobile Money', label: vault.fedapay_public_key.trim(), url: 'https://api.fedapay.com' },
        { code: 'stripe_key', name: 'Stripe Payments', label: vault.stripe_public_key.trim(), url: 'https://api.stripe.com' },
        { code: 'webhook_main', name: 'Webhook Automatisation (n8n / Make / CRM)', label: 'Webhook actif', url: vault.webhook_url.trim() },
        { code: 'whatsapp_api', name: 'WhatsApp Business Cloud API', label: vault.whatsapp_api_token.trim(), url: 'https://graph.facebook.com' },
        { code: 'ai_gateway', name: 'Passerelle IA (Gemini / OpenAI)', label: vault.ai_api_key.trim(), url: 'https://generativelanguage.googleapis.com' },
      ];

      for (const entry of privateEntries) {
        if (!entry.label && !entry.url) continue;
        const { data: existing } = await supabase
          .from('hx_integrations')
          .select('id')
          .eq('provider_code', entry.code)
          .maybeSingle();

        const payload = {
          provider_code: entry.code,
          display_name: entry.name,
          account_label: entry.label || null,
          base_url: entry.url || null,
          environment: 'production',
          access_mode: 'read_write',
          status: 'connected',
          scope_type: 'global',
          scope_id: '',
          permission_mode: 'explicit',
          updated_by: userId,
          last_checked_at: new Date().toISOString(),
          last_success_at: new Date().toISOString(),
        };

        if (existing?.id) {
          await supabase.from('hx_integrations').update(payload).eq('id', existing.id);
        } else {
          await supabase.from('hx_integrations').insert({ ...payload, created_by: userId });
        }
      }

      setNotice(
        fr
          ? 'Clés API et balises enregistrées ! GA4, GTM, Search Console, Meta Pixel et Cloudflare Analytics sont désormais actifs en direct sur le portail.'
          : 'API keys & tracking tags saved! GA4, GTM, Search Console, Meta Pixel, and Cloudflare Analytics are now live on the portal.'
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      style={{
        background: '#ffffff',
        border: '1px solid #cbd5e1',
        borderTop: '4px solid #0a315f',
        borderRadius: 16,
        padding: 18,
        display: 'grid',
        gap: 16,
        marginBottom: 18,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 10.5, fontWeight: 800, letterSpacing: '0.1em', color: '#ea580c', textTransform: 'uppercase' }}>
            <KeyRound size={13} /> {fr ? 'COFFRE-FORT API & BALISES ACTIVES (V7.5)' : 'LIVE API KEYS & TRACKING VAULT (V7.5)'}
          </span>
          <h3 style={{ margin: '4px 0 6px', fontSize: 19, color: '#0a2c58' }}>
            {fr ? 'Connecter vos clés API, Analytics & Paiements sans coder' : 'Connect API Keys, Analytics & Payments Without Coding'}
          </h3>
          <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.55, maxWidth: 740 }}>
            {fr
              ? 'Collez vos identifiants ci-dessous : les balises publiques (Google Analytics 4, Tag Manager, Search Console, Meta Pixel, Cloudflare) sont injectées automatiquement sur tout le site dès l’enregistrement. Vos clés API privées restent strictement protégées dans l’espace administrateur.'
              : 'Paste your keys below: public tracking IDs (GA4, GTM, Search Console, Meta Pixel, Cloudflare) activate live across the portal immediately. Private API keys remain strictly locked to admin RLS.'}
          </p>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '6px 10px', borderRadius: 999, background: '#ecfdf5', color: '#166534', fontSize: 11.5, fontWeight: 700 }}>
          <ShieldCheck size={14} /> {fr ? 'Prêt pour production' : 'Production ready'}
        </span>
      </div>

      {error && (
        <div style={{ padding: '10px 12px', borderRadius: 10, background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca', fontSize: 13 }}>
          {error}
        </div>
      )}
      {notice && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderRadius: 10, background: '#ecfdf5', color: '#166534', border: '1px solid #bbf7d0', fontSize: 13, fontWeight: 600 }}>
          <Check size={16} /> {notice}
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b', fontSize: 13 }}>
          <LoaderCircle size={16} className="hx-spin" /> {fr ? 'Chargement des clés…' : 'Loading keys…'}
        </div>
      ) : (
        <>
          {/* Block A: Tracking & SEO (Auto-injected live) */}
          <div style={{ display: 'grid', gap: 10 }}>
            <strong style={{ fontSize: 13.5, color: '#0a2c58', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={14} color="#ea580c" />
              {fr ? '1. Audience, SEO & Publicité (injection automatique en direct)' : '1. Analytics, SEO & Ads (auto-injected live)'}
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Google Analytics 4 (Measurement ID)
                <input
                  value={vault.ga4_id}
                  onChange={(e) => setField('ga4_id', e.target.value)}
                  disabled={!canManage}
                  placeholder="G-XXXXXXXXXX"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Google Tag Manager (Container ID)
                <input
                  value={vault.gtm_id}
                  onChange={(e) => setField('gtm_id', e.target.value)}
                  disabled={!canManage}
                  placeholder="GTM-XXXXXXX"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Google Search Console (Code meta)
                <input
                  value={vault.gsc_verification}
                  onChange={(e) => setField('gsc_verification', e.target.value)}
                  disabled={!canManage}
                  placeholder="google-site-verification token"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Meta Pixel ID (Facebook / Instagram)
                <input
                  value={vault.meta_pixel_id}
                  onChange={(e) => setField('meta_pixel_id', e.target.value)}
                  disabled={!canManage}
                  placeholder="123456789012345"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Cloudflare Web Analytics Token
                <input
                  value={vault.cf_analytics_token}
                  onChange={(e) => setField('cf_analytics_token', e.target.value)}
                  disabled={!canManage}
                  placeholder="32-char hex token"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
            </div>
          </div>

          {/* Block B: Payments, Messaging & AI Keys */}
          <div style={{ display: 'grid', gap: 10 }}>
            <strong style={{ fontSize: 13.5, color: '#0a2c58', display: 'flex', alignItems: 'center', gap: 6 }}>
              <KeyRound size={14} color="#0a315f" />
              {fr ? '2. Paiements, Messagerie, Webhooks & IA (coffre privé Admin)' : '2. Payments, Messaging, Webhooks & AI (Private Admin Vault)'}
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                FedaPay / Mobile Money (Clé API)
                <input
                  type="password"
                  value={vault.fedapay_public_key}
                  onChange={(e) => setField('fedapay_public_key', e.target.value)}
                  disabled={!canManage}
                  placeholder="pk_live_…"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Stripe (Clé publique / API)
                <input
                  type="password"
                  value={vault.stripe_public_key}
                  onChange={(e) => setField('stripe_public_key', e.target.value)}
                  disabled={!canManage}
                  placeholder="pk_live_…"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                WhatsApp Business Cloud Token
                <input
                  type="password"
                  value={vault.whatsapp_api_token}
                  onChange={(e) => setField('whatsapp_api_token', e.target.value)}
                  disabled={!canManage}
                  placeholder="EAAG…"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Clé API IA (Gemini / OpenAI)
                <input
                  type="password"
                  value={vault.ai_api_key}
                  onChange={(e) => setField('ai_api_key', e.target.value)}
                  disabled={!canManage}
                  placeholder="AIza… / sk-…"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
              <label style={{ display: 'grid', gap: 5, fontSize: 12, fontWeight: 700, color: '#334155' }}>
                Webhook CRM / Automatisation (URL)
                <input
                  value={vault.webhook_url}
                  onChange={(e) => setField('webhook_url', e.target.value)}
                  disabled={!canManage}
                  placeholder="https://hook.make.com/…"
                  style={{ padding: '10px 11px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
                />
              </label>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => void saveAll()}
              disabled={!canManage || saving}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                background: '#0a315f',
                color: '#ffffff',
                border: 0,
                borderRadius: 10,
                padding: '11px 18px',
                fontSize: 13.5,
                fontWeight: 700,
                cursor: canManage ? 'pointer' : 'not-allowed',
              }}
            >
              {saving ? <LoaderCircle size={15} className="hx-spin" /> : <Save size={15} />}
              {fr ? 'Enregistrer & Activer les Clés API' : 'Save & Activate API Keys'}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
