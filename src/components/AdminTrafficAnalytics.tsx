import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Eye,
  Globe2,
  Monitor,
  RefreshCw,
  Smartphone,
  Users,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface VisitRow {
  id: string;
  path: string;
  page_title: string;
  referrer: string;
  locale: string;
  device_type: 'mobile' | 'tablet' | 'desktop';
  session_hash: string;
  visited_at: string;
}

const ACTIVATION_SQL = `CREATE TABLE IF NOT EXISTS public.hx_page_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  page_title text NOT NULL DEFAULT '',
  referrer text NOT NULL DEFAULT 'direct',
  locale text NOT NULL DEFAULT 'fr',
  device_type text NOT NULL DEFAULT 'mobile',
  session_hash text NOT NULL DEFAULT '',
  visited_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS hx_page_visits_visited_at_idx ON public.hx_page_visits (visited_at DESC);
ALTER TABLE public.hx_page_visits ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS hx_page_visits_public_insert ON public.hx_page_visits;
CREATE POLICY hx_page_visits_public_insert ON public.hx_page_visits FOR INSERT TO anon, authenticated WITH CHECK (length(path) > 0);
DROP POLICY IF EXISTS hx_page_visits_admin_read ON public.hx_page_visits;
CREATE POLICY hx_page_visits_admin_read ON public.hx_page_visits FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.hx_admin_profiles p WHERE p.user_id = auth.uid() AND p.status = 'active'));
GRANT INSERT ON public.hx_page_visits TO anon, authenticated;
GRANT SELECT ON public.hx_page_visits TO authenticated;`;

export default function AdminTrafficAnalytics({
  locale,
  compact = false,
  onOpenFull,
}: {
  locale: string;
  compact?: boolean;
  onOpenFull?: () => void;
}) {
  const fr = locale !== 'en';
  const [rows, setRows] = useState<VisitRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [needsSql, setNeedsSql] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  const loadVisits = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data, error } = await supabase
      .from('hx_page_visits')
      .select('id,path,page_title,referrer,locale,device_type,session_hash,visited_at')
      .gte('visited_at', since)
      .order('visited_at', { ascending: false })
      .limit(1000);

    if (error) {
      setNeedsSql(true);
      setRows([]);
    } else {
      setNeedsSql(false);
      setRows((data || []) as VisitRow[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadVisits();
  }, []);

  const stats = useMemo(() => {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const todayRows = rows.filter((r) => now - new Date(r.visited_at).getTime() <= dayMs);
    const weekRows = rows.filter((r) => now - new Date(r.visited_at).getTime() <= 7 * dayMs);
    const uniqueSessions = new Set(rows.map((r) => r.session_hash || r.id)).size;
    const mobileCount = rows.filter((r) => r.device_type === 'mobile').length;
    const mobilePct = rows.length ? Math.round((mobileCount / rows.length) * 100) : 0;

    // Top pages
    const pageMap = new Map<string, number>();
    for (const r of rows) {
      pageMap.set(r.path, (pageMap.get(r.path) || 0) + 1);
    }
    const topPages = [...pageMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    // Top referrers
    const refMap = new Map<string, number>();
    for (const r of rows) {
      const ref = r.referrer && r.referrer !== 'internal' ? r.referrer : 'direct';
      refMap.set(ref, (refMap.get(ref) || 0) + 1);
    }
    const topReferrers = [...refMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    // Last 7 days daily counts
    const days: { label: string; iso: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now - i * dayMs);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString(fr ? 'fr-FR' : 'en-GB', { day: '2-digit', month: '2-digit' });
      const count = rows.filter((r) => r.visited_at.slice(0, 10) === iso).length;
      days.push({ label, iso, count });
    }
    const maxDay = Math.max(1, ...days.map((d) => d.count));

    return {
      today: todayRows.length,
      week: weekRows.length,
      month: rows.length,
      uniqueSessions,
      mobilePct,
      topPages,
      topReferrers,
      days,
      maxDay,
    };
  }, [rows, fr]);

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(ACTIVATION_SQL);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 3000);
    } catch {
      // ignore
    }
  };

  if (needsSql) {
    return (
      <section
        style={{
          background: '#ffffff',
          border: '1px solid #fed7aa',
          borderLeft: '4px solid #ea580c',
          borderRadius: 16,
          padding: 18,
          display: 'grid',
          gap: 10,
          marginBottom: compact ? 18 : 0,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={18} color="#ea580c" />
            <strong style={{ color: '#0a2c58', fontSize: 15 }}>
              {fr ? 'Suivi des visites en direct — 1 étape SQL à activer' : 'Live Visitor Analytics — 1 SQL Step to Activate'}
            </strong>
          </div>
          <button
            type="button"
            onClick={() => void copySql()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: '#0a315f',
              color: '#fff',
              border: 0,
              borderRadius: 9,
              padding: '8px 13px',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {copiedSql ? <Check size={14} /> : <Copy size={14} />}
            {copiedSql
              ? fr
                ? 'SQL copié ! Collez dans Supabase'
                : 'SQL copied! Paste in Supabase'
              : fr
                ? 'Copier le script SQL (10 sec)'
                : 'Copy SQL Script (10 sec)'}
          </button>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: '#475569', lineHeight: 1.55 }}>
          {fr
            ? 'Le capteur de visites est déjà actif dans le code du portail. Pour enregistrer et afficher vos statistiques réelles (visites/jour, pages les plus lues, sources Google/Facebook/WhatsApp), exécutez le fichier HORIZONXPERT_V7_5_0_ANALYTICS_AND_API.sql (ou collez le SQL ci-dessus) dans Supabase → SQL Editor.'
            : 'The visitor tracker is already active in the portal. Run HORIZONXPERT_V7_5_0_ANALYTICS_AND_API.sql in Supabase SQL Editor to start storing and viewing real traffic stats.'}
        </p>
      </section>
    );
  }

  return (
    <section
      style={{
        background: '#ffffff',
        border: '1px solid #dce5ef',
        borderRadius: 16,
        padding: compact ? 16 : 20,
        display: 'grid',
        gap: 16,
        marginBottom: compact ? 18 : 0,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div>
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.12em', color: '#1766ad', textTransform: 'uppercase' }}>
            {fr ? 'AUDIENCE & VISITES EN DIRECT (30 JOURS)' : 'LIVE TRAFFIC & AUDIENCE (30 DAYS)'}
          </span>
          <h3 style={{ margin: '4px 0 0', fontSize: compact ? 17 : 21, color: '#0a2c58' }}>
            {fr ? 'Suivi réel des visites du portail public' : 'Real Public Portal Visitor Analytics'}
          </h3>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => void loadVisits()}
            disabled={loading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 12px',
              borderRadius: 9,
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              color: '#0f172a',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={14} /> {fr ? 'Actualiser' : 'Refresh'}
          </button>
          {compact && onOpenFull && (
            <button
              type="button"
              onClick={onOpenFull}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 9,
                border: 0,
                background: '#0a315f',
                color: '#ffffff',
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {fr ? 'Rapport complet' : 'Full report'} <ArrowUpRight size={14} />
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: 10 }}>
        {[
          { label: fr ? 'Visites (24h)' : 'Visits (24h)', value: stats.today, icon: Eye, color: '#0a315f', bg: '#eff6ff' },
          { label: fr ? '7 derniers jours' : 'Last 7 days', value: stats.week, icon: Activity, color: '#0f766e', bg: '#f0fdfa' },
          { label: fr ? '30 derniers jours' : 'Last 30 days', value: stats.month, icon: BarChart3, color: '#ea580c', bg: '#fff7ed' },
          { label: fr ? 'Sessions uniques' : 'Unique sessions', value: stats.uniqueSessions, icon: Users, color: '#4338ca', bg: '#eef2ff' },
          { label: fr ? 'Part Mobile' : 'Mobile share', value: `${stats.mobilePct}%`, icon: Smartphone, color: '#15803d', bg: '#f0fdf4' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              style={{
                background: kpi.bg,
                borderRadius: 12,
                padding: '12px 14px',
                display: 'grid',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: kpi.color }}>
                <span style={{ fontSize: 11, fontWeight: 700 }}>{kpi.label}</span>
                <Icon size={15} />
              </div>
              <strong style={{ fontSize: 22, color: '#0f172a', lineHeight: 1 }}>{loading ? '…' : kpi.value}</strong>
            </div>
          );
        })}
      </div>

      {!compact && (
        <>
          {/* 7-day bar chart */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 14 }}>
            <strong style={{ display: 'block', fontSize: 13.5, color: '#0a2c58', marginBottom: 12 }}>
              {fr ? 'Évolution des visites (7 derniers jours)' : 'Daily Visits (Last 7 Days)'}
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, alignItems: 'end', height: 110 }}>
              {stats.days.map((d) => {
                const pct = Math.max(8, Math.round((d.count / stats.maxDay) * 100));
                return (
                  <div key={d.iso} style={{ display: 'grid', justifyItems: 'center', gap: 5, height: '100%', alignContent: 'end' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#0a2c58' }}>{d.count}</span>
                    <div
                      style={{
                        width: '100%',
                        maxWidth: 34,
                        height: `${Math.max(10, Math.round(pct * 0.65))}px`,
                        borderRadius: '6px 6px 2px 2px',
                        background: d.count > 0 ? 'linear-gradient(180deg, #1766ad, #0a315f)' : '#e2e8f0',
                      }}
                    />
                    <span style={{ fontSize: 10.5, color: '#64748b' }}>{d.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Pages & Referrers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 14, display: 'grid', gap: 10 }}>
              <strong style={{ fontSize: 13.5, color: '#0a2c58' }}>
                {fr ? 'Pages & publications les plus consultées' : 'Most Visited Pages & Publications'}
              </strong>
              {stats.topPages.length === 0 ? (
                <p style={{ margin: 0, fontSize: 12.5, color: '#64748b' }}>
                  {fr ? 'Aucune visite enregistrée pour le moment. Ouvrez le site public pour voir les premières données apparaître en direct.' : 'No visits recorded yet.'}
                </p>
              ) : (
                stats.topPages.map(([path, count]) => {
                  const widthPct = Math.max(8, Math.round((count / stats.topPages[0][1]) * 100));
                  return (
                    <div key={path} style={{ display: 'grid', gap: 4 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, gap: 8 }}>
                        <code style={{ color: '#0f172a', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis' }}>{path}</code>
                        <strong style={{ color: '#1766ad', flexShrink: 0 }}>{count}</strong>
                      </div>
                      <div style={{ height: 6, background: '#f1f5f9', borderRadius: 999, overflow: 'hidden' }}>
                        <div style={{ width: `${widthPct}%`, height: '100%', background: '#ea580c', borderRadius: 999 }} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 14, display: 'grid', gap: 10, alignContent: 'start' }}>
              <strong style={{ fontSize: 13.5, color: '#0a2c58' }}>
                {fr ? 'Sources de trafic (d’où viennent les visiteurs)' : 'Traffic Sources (Referrers)'}
              </strong>
              {stats.topReferrers.length === 0 ? (
                <p style={{ margin: 0, fontSize: 12.5, color: '#64748b' }}>
                  {fr ? 'En attente de données.' : 'Waiting for data.'}
                </p>
              ) : (
                stats.topReferrers.map(([ref, count]) => (
                  <div key={ref} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 10px', borderRadius: 8, background: '#f8fafc', fontSize: 12.5 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#1e293b', fontWeight: 600 }}>
                      <Globe2 size={13} color="#1766ad" /> {ref === 'direct' ? (fr ? 'Accès direct / Lien partagé' : 'Direct / Shared link') : ref}
                    </span>
                    <strong style={{ color: '#0a2c58' }}>{count}</strong>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent live visits feed */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 14, display: 'grid', gap: 8 }}>
            <strong style={{ fontSize: 13.5, color: '#0a2c58' }}>
              {fr ? 'Dernières visites en direct' : 'Recent Live Visits'}
            </strong>
            {rows.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12.5, color: '#64748b' }}>
                {fr ? 'Visitez une page publique (ex. /projects/agro-industrie-plateaux) puis cliquez sur Actualiser.' : 'Visit any public page then click Refresh.'}
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 6 }}>
                {rows.slice(0, 12).map((v) => (
                  <div
                    key={v.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: '#f8fafc',
                      fontSize: 12,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                      {v.device_type === 'mobile' ? <Smartphone size={14} color="#0f766e" /> : <Monitor size={14} color="#1766ad" />}
                      <code style={{ fontWeight: 700, color: '#0f172a' }}>{v.path}</code>
                      <span style={{ color: '#64748b' }}>· {v.referrer}</span>
                    </div>
                    <span style={{ color: '#64748b', fontSize: 11.5 }}>
                      {new Date(v.visited_at).toLocaleString(fr ? 'fr-FR' : 'en-GB', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}
