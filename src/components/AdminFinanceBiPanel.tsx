import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BarChart3, Download, RefreshCw, TrendingUp, Wallet } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CampaignRow {
  id: string;
  title_fr: string;
  title_en: string;
  goal_xof: number;
  raised_xof: number;
  backers_count: number;
  days_left: number;
  status: string;
}

interface ProjectRow {
  id: string;
  status: string;
  is_public: boolean;
}

const COPY: Record<
  string,
  {
    kicker: string;
    title: string;
    subtitle: string;
    refresh: string;
    exportCsv: string;
    goalTotal: string;
    raisedTotal: string;
    remainingTotal: string;
    backersInvestors: string;
    campaignsHeading: string;
    projectsHeading: string;
    platformsHeading: string;
    emptyCampaigns: string;
    remaining: string;
  }
> = {
  fr: {
    kicker: 'FINANCE & BI CONSOLIDÉ · DONNÉES RÉELLES SUPABASE',
    title: 'Pilotage Financier, Levées & Portefeuille Projets',
    subtitle: 'Indicateurs calculés exclusivement à partir des campagnes crowdfunding, projets V4 et intentions investisseurs enregistrés.',
    refresh: 'Actualiser',
    exportCsv: 'Exporter CSV financier',
    goalTotal: 'Objectif cumulé (FCFA)',
    raisedTotal: 'Fonds levés (FCFA)',
    remainingTotal: 'Solde restant à lever',
    backersInvestors: 'Contributeurs & Leads Inv.',
    campaignsHeading: 'Suivi en direct par campagne Crowdfunding',
    projectsHeading: 'Répartition du portefeuille projets par maturité',
    platformsHeading: 'Accès direct aux plateformes opérationnelles Cloudflare',
    emptyCampaigns: 'Aucune campagne crowdfunding enregistrée dans Supabase.',
    remaining: 'Restant'
  },
  en: {
    kicker: 'CONSOLIDATED FINANCE & BI · LIVE SUPABASE DATA',
    title: 'Financial Control, Fundraising & Project Portfolio',
    subtitle: 'Metrics computed strictly from live crowdfunding campaigns, V4 projects, and recorded investor intents.',
    refresh: 'Refresh',
    exportCsv: 'Export Finance CSV',
    goalTotal: 'Total Target (XOF)',
    raisedTotal: 'Total Raised (XOF)',
    remainingTotal: 'Remaining to Raise',
    backersInvestors: 'Backers & Investor Leads',
    campaignsHeading: 'Live Crowdfunding Campaign Breakdown',
    projectsHeading: 'Project Portfolio by Maturity Status',
    platformsHeading: 'Direct Access to Live Cloudflare Platforms',
    emptyCampaigns: 'No crowdfunding campaigns found in Supabase.',
    remaining: 'Remaining'
  },
  es: {
    kicker: 'FINANZAS Y BI · DATOS REALES SUPABASE',
    title: 'Control Financiero, Recaudación y Cartera de Proyectos',
    subtitle: 'Indicadores calculados exclusivamente con campañas crowdfunding, proyectos V4 e intenciones de inversores registradas.',
    refresh: 'Actualizar',
    exportCsv: 'Exportar CSV financiero',
    goalTotal: 'Objetivo total (FCFA)',
    raisedTotal: 'Fondos recaudados (FCFA)',
    remainingTotal: 'Saldo restante',
    backersInvestors: 'Colaboradores e Inversores',
    campaignsHeading: 'Seguimiento por campaña Crowdfunding',
    projectsHeading: 'Distribución de proyectos por madurez',
    platformsHeading: 'Acceso directo a plataformas Cloudflare',
    emptyCampaigns: 'No hay campañas registradas en Supabase.',
    remaining: 'Restante'
  },
  pt: {
    kicker: 'FINANÇAS E BI · DADOS REAIS SUPABASE',
    title: 'Gestão Financeira, Captação e Portfólio de Projetos',
    subtitle: 'Indicadores calculados exclusivamente a partir das campanhas crowdfunding, projetos V4 e intenções de investidores.',
    refresh: 'Atualizar',
    exportCsv: 'Exportar CSV financeiro',
    goalTotal: 'Meta acumulada (FCFA)',
    raisedTotal: 'Fundos captados (FCFA)',
    remainingTotal: 'Saldo restante',
    backersInvestors: 'Apoiadores e Investidores',
    campaignsHeading: 'Acompanhamento por campanha Crowdfunding',
    projectsHeading: 'Distribuição de projetos por maturidade',
    platformsHeading: 'Acesso direto às plataformas Cloudflare',
    emptyCampaigns: 'Nenhuma campanha registrada no Supabase.',
    remaining: 'Restante'
  }
};

export default function AdminFinanceBiPanel({ locale }: { locale: string }) {
  const c = COPY[locale] || COPY.en;
  const fr = locale === 'fr';
  const [campaigns, setCampaigns] = useState<CampaignRow[]>([]);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [investorLeads, setInvestorLeads] = useState(0);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const [campRes, projRes, invRes] = await Promise.all([
        supabase.from('hx_crowdfunding_campaigns').select('id,title_fr,title_en,goal_xof,raised_xof,backers_count,days_left,status').order('created_at', { ascending: false }),
        supabase.from('hx_v4_projects').select('id,status,is_public'),
        supabase.from('hx_v4_dataroom_requests').select('id', { count: 'exact', head: true })
      ]);
      setCampaigns((campRes.data || []) as CampaignRow[]);
      setProjects((projRes.data || []) as ProjectRow[]);
      setInvestorLeads(invRes.count || 0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const totals = useMemo(() => {
    const goal = campaigns.reduce((s, r) => s + Number(r.goal_xof || 0), 0);
    const raised = campaigns.reduce((s, r) => s + Number(r.raised_xof || 0), 0);
    const backers = campaigns.reduce((s, r) => s + Number(r.backers_count || 0), 0);
    const remaining = Math.max(0, goal - raised);
    const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
    return { goal, raised, remaining, backers, pct };
  }, [campaigns]);

  const statusBreakdown = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of projects) {
      const key = p.status || 'en_etude';
      map[key] = (map[key] || 0) + 1;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [projects]);

  function exportCsv() {
    const header = ['Campaign ID', 'Title', 'Goal XOF', 'Raised XOF', 'Remaining XOF', 'Backers', 'Status'];
    const lines = [
      header.join(','),
      ...campaigns.map((r) =>
        [r.id, fr ? r.title_fr : r.title_en || r.title_fr, r.goal_xof, r.raised_xof, Math.max(0, Number(r.goal_xof) - Number(r.raised_xof)), r.backers_count, r.status]
          .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horizonxpert-finance-bi-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 20 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">{c.kicker}</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0' }}>{c.title}</h2>
          <p style={{ color: '#34445A', fontSize: 13.5, margin: 0 }}>{c.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="button button-small button-ghost" onClick={exportCsv} disabled={campaigns.length === 0}>
            <Download size={14} /> {c.exportCsv}
          </button>
          <button type="button" className="button button-small" onClick={() => void load()} disabled={loading}>
            <RefreshCw size={14} /> {c.refresh}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
        {[
          { label: c.goalTotal, value: totals.goal.toLocaleString('fr-FR'), accent: '#071B3A', icon: Wallet },
          { label: `${c.raisedTotal} (${totals.pct}%)`, value: totals.raised.toLocaleString('fr-FR'), accent: '#087A5B', icon: TrendingUp },
          { label: c.remainingTotal, value: totals.remaining.toLocaleString('fr-FR'), accent: '#C8943E', icon: BarChart3 },
          { label: c.backersInvestors, value: `${totals.backers} + ${investorLeads}`, accent: '#34445A', icon: BarChart3 }
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 12, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#34445A', fontSize: 12.5, fontWeight: 700 }}>
                <span>{kpi.label}</span>
                <Icon size={16} color={kpi.accent} />
              </div>
              <div style={{ fontSize: 23, fontWeight: 800, color: kpi.accent, marginTop: 6 }}>{kpi.value}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        <h3 style={{ color: '#071B3A', margin: 0, fontSize: 16 }}>{c.campaignsHeading}</h3>
        {campaigns.length === 0 ? (
          <p style={{ color: '#64748b', background: '#F7F5EF', padding: 14, borderRadius: 10 }}>{c.emptyCampaigns}</p>
        ) : (
          campaigns.map((camp) => {
            const goal = Number(camp.goal_xof || 0);
            const raised = Number(camp.raised_xof || 0);
            const rem = Math.max(0, goal - raised);
            const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
            return (
              <div key={camp.id} style={{ background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <strong style={{ color: '#071B3A' }}>{fr ? camp.title_fr : camp.title_en || camp.title_fr}</strong>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: '#087A5B' }}>{pct}% · {camp.status}</span>
                </div>
                <div style={{ height: 9, background: '#E4E8ED', borderRadius: 999, overflow: 'hidden', margin: '10px 0 8px' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #087A5B, #C8943E)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12.5, color: '#34445A' }}>
                  <span>{raised.toLocaleString('fr-FR')} / {goal.toLocaleString('fr-FR')} FCFA</span>
                  <span>{c.remaining}: {rem.toLocaleString('fr-FR')} FCFA · {camp.backers_count} contrib.</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {statusBreakdown.length > 0 && (
        <div style={{ display: 'grid', gap: 10 }}>
          <h3 style={{ color: '#071B3A', margin: 0, fontSize: 16 }}>{c.projectsHeading} ({projects.length})</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
            {statusBreakdown.map(([st, count]) => (
              <div key={st} style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 10, padding: 12 }}>
                <div style={{ fontSize: 12, color: '#34445A', textTransform: 'uppercase', fontWeight: 700 }}>{st.replace(/_/g, ' ')}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#071B3A', marginTop: 4 }}>{count}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ background: '#071B3A', color: '#fff', borderRadius: 14, padding: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <strong style={{ display: 'block', fontSize: 15 }}>{c.platformsHeading}</strong>
          <span style={{ fontSize: 12.5, color: '#cbd5e1' }}>EQUIPMALL Marketplace &amp; NENYO Sovereign OS</span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a className="button button-small" href="https://equipmall-superapp.phattah6.workers.dev/" target="_blank" rel="noreferrer">
            EQUIPMALL <ArrowUpRight size={14} />
          </a>
          <a className="button button-small button-champagne" href="https://nenyo-sovereign-os.phattah6.workers.dev/" target="_blank" rel="noreferrer">
            NENYO <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
