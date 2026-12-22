import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, ClipboardList, Download, ExternalLink, Plus, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface MonitoringRow {
  id?: string;
  project_code: string;
  milestone_title: string;
  budget_allocated_xof: number;
  spent_xof: number;
  proof_url: string;
  progress_pct: number;
  status: string;
  report_note: string;
  is_public: boolean;
  created_at?: string;
}

export default function AdminProjectMonitoringPanel({ locale }: { locale: string }) {
  const fr = locale === 'fr';
  const [rows, setRows] = useState<MonitoringRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState<MonitoringRow>({
    project_code: 'EQUIPMALL',
    milestone_title: '',
    budget_allocated_xof: 0,
    spent_xof: 0,
    proof_url: '',
    progress_pct: 0,
    status: 'en_cours',
    report_note: '',
    is_public: true
  });

  const load = useCallback(async () => {
    if (!supabase) return;
    setBusy(true);
    setNotice('');
    try {
      const { data, error } = await supabase
        .from('hx_v5_monitoring_records')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(80);
      if (error) {
        setNotice(
          fr
            ? 'Exécutez HORIZONXPERT_V5_1_ENTERPRISE_OS_MIGRATION.sql dans Supabase pour activer la table de suivi et redevabilité.'
            : 'Run HORIZONXPERT_V5_1_ENTERPRISE_OS_MIGRATION.sql in Supabase to enable the monitoring table.'
        );
      } else if (data) {
        setRows(data as MonitoringRow[]);
      }
    } finally {
      setBusy(false);
    }
  }, [fr]);

  useEffect(() => {
    void load();
  }, [load]);

  const totals = useMemo(() => {
    const allocated = rows.reduce((s, r) => s + Number(r.budget_allocated_xof || 0), 0);
    const spent = rows.reduce((s, r) => s + Number(r.spent_xof || 0), 0);
    const remaining = Math.max(0, allocated - spent);
    const avgPct = rows.length ? Math.round(rows.reduce((s, r) => s + Number(r.progress_pct || 0), 0) / rows.length) : 0;
    return { allocated, spent, remaining, avgPct };
  }, [rows]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!form.milestone_title.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_monitoring_records').insert(form);
      if (!error) {
        setNotice(fr ? 'Jalon de redevabilité enregistré.' : 'Monitoring record saved.');
        void load();
      } else {
        setRows((old) => [form, ...old]);
        setNotice(error.message);
      }
    }
    setForm({
      project_code: form.project_code,
      milestone_title: '',
      budget_allocated_xof: 0,
      spent_xof: 0,
      proof_url: '',
      progress_pct: 0,
      status: 'en_cours',
      report_note: '',
      is_public: true
    });
  }

  function exportCsv() {
    const header = ['Project', 'Milestone', 'Budget Allocated XOF', 'Spent XOF', 'Progress %', 'Status', 'Proof URL', 'Public', 'Note'];
    const lines = [
      header.join(','),
      ...rows.map((r) =>
        [r.project_code, r.milestone_title, r.budget_allocated_xof, r.spent_xof, r.progress_pct, r.status, r.proof_url, r.is_public ? 'yes' : 'no', r.report_note]
          .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
          .join(',')
      )
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horizonxpert-monitoring-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 18 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">ESPACE E · PROJECT MONITORING &amp; REDEVABILITÉ</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ClipboardList size={20} color="#087A5B" />
            {fr ? 'Suivi des décaissements, dépenses, justificatifs & jalons' : 'Disbursements, Expenses, Proofs & Milestones'}
          </h2>
          <p style={{ color: '#34445A', fontSize: 13.5, margin: 0 }}>
            {fr
              ? 'Montrez de manière transparente ce qui a été financé, ce qui a été réalisé avec justificatifs et ce qui reste à exécuter.'
              : 'Transparently track what was funded, what was delivered with proofs, and what remains to execute.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="button button-small button-ghost" onClick={exportCsv} disabled={rows.length === 0}>
            <Download size={14} /> CSV
          </button>
          <button type="button" className="button button-small" onClick={() => void load()} disabled={busy}>
            <RefreshCw size={14} /> {fr ? 'Actualiser' : 'Refresh'}
          </button>
        </div>
      </div>

      {notice && <p style={{ background: '#F7F5EF', borderLeft: '4px solid #C8943E', padding: '10px 14px', borderRadius: 8, fontSize: 13 }}>{notice}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        {[
          { label: fr ? 'Budget alloué (FCFA)' : 'Allocated (XOF)', value: totals.allocated.toLocaleString('fr-FR'), color: '#071B3A' },
          { label: fr ? 'Dépenses justifiées (FCFA)' : 'Verified spent (XOF)', value: totals.spent.toLocaleString('fr-FR'), color: '#087A5B' },
          { label: fr ? 'Solde disponible (FCFA)' : 'Remaining (XOF)', value: totals.remaining.toLocaleString('fr-FR'), color: '#C8943E' },
          { label: fr ? 'Avancement moyen' : 'Avg progress', value: `${totals.avgPct}%`, color: '#34445A' }
        ].map((k) => (
          <div key={k.label} style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 12, padding: 14 }}>
            <div style={{ fontSize: 12, color: '#34445A', fontWeight: 700 }}>{k.label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: k.color, marginTop: 4 }}>{k.value}</div>
          </div>
        ))}
      </div>

      <form onSubmit={save} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
        <input value={form.project_code} onChange={(e) => setForm({ ...form, project_code: e.target.value })} placeholder="Projet (EQUIPMALL, NENYO…)" required />
        <input value={form.milestone_title} onChange={(e) => setForm({ ...form, milestone_title: e.target.value })} placeholder={fr ? 'Jalon / Poste de dépense' : 'Milestone / Expense'} required />
        <input type="number" min={0} value={form.budget_allocated_xof} onChange={(e) => setForm({ ...form, budget_allocated_xof: Number(e.target.value) })} placeholder="Budget alloué FCFA" />
        <input type="number" min={0} value={form.spent_xof} onChange={(e) => setForm({ ...form, spent_xof: Number(e.target.value) })} placeholder="Dépensé FCFA" />
        <input type="number" min={0} max={100} value={form.progress_pct} onChange={(e) => setForm({ ...form, progress_pct: Number(e.target.value) })} placeholder="Avancement (%)" />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="en_cours">{fr ? 'En cours' : 'In progress'}</option>
          <option value="realise">{fr ? 'Réalisé' : 'Completed'}</option>
          <option value="retard_signale">{fr ? 'Retard signalé' : 'Delayed'}</option>
        </select>
        <input value={form.proof_url} onChange={(e) => setForm({ ...form, proof_url: e.target.value })} placeholder={fr ? 'Lien facture / preuve (URL)' : 'Proof / invoice URL'} />
        <input value={form.report_note} onChange={(e) => setForm({ ...form, report_note: e.target.value })} placeholder={fr ? 'Note rapport contributeurs' : 'Backer report note'} />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <input type="checkbox" checked={form.is_public} onChange={(e) => setForm({ ...form, is_public: e.target.checked })} />
          {fr ? 'Rapport visible publiquement' : 'Publicly visible'}
        </label>
        <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Enregistrer jalon' : 'Save milestone'}</button>
      </form>

      <div style={{ display: 'grid', gap: 10 }}>
        {rows.map((r, i) => (
          <article key={r.id || i} style={{ background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, padding: 14, display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <strong style={{ color: '#071B3A' }}>[{r.project_code}] {r.milestone_title}</strong>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#087A5B', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <CheckCircle2 size={14} /> {r.status} · {r.progress_pct}%
              </span>
            </div>
            <div style={{ height: 8, background: '#E4E8ED', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(100, Math.max(0, r.progress_pct))}%`, height: '100%', background: '#087A5B' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, fontSize: 12.5, color: '#34445A' }}>
              <span>{fr ? 'Dépensé' : 'Spent'} : {Number(r.spent_xof).toLocaleString('fr-FR')} / {Number(r.budget_allocated_xof).toLocaleString('fr-FR')} FCFA</span>
              {r.proof_url && (
                <a href={r.proof_url} target="_blank" rel="noreferrer" style={{ color: '#087A5B', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {fr ? 'Justificatif' : 'Proof'} <ExternalLink size={12} />
                </a>
              )}
            </div>
            {r.report_note && <p style={{ margin: 0, fontSize: 13, color: '#34445A' }}>{r.report_note}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
