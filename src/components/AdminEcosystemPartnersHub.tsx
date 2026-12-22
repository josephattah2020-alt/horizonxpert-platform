import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Globe2, Handshake, Plus, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface PartnerRow {
  id?: string;
  full_name: string;
  country: string;
  phone: string;
  commission_rate: number;
  deals_value_xof: number;
  status: string;
}

const PLATFORMS = [
  {
    name: 'HORIZONXPERT Portal',
    role: 'Holding, Commerce, Sourcing, Crowdfunding & Investisseurs',
    url: 'https://horizonxpert-portal.phattah6.workers.dev/',
    accent: '#071B3A'
  },
  {
    name: 'EQUIPMALL Super-App',
    role: 'Marketplace Équipements Professionnels, BTP & Industrie',
    url: 'https://equipmall-superapp.phattah6.workers.dev/',
    accent: '#087A5B'
  },
  {
    name: 'NENYO Sovereign OS',
    role: 'Plateforme Territoriale & Services Souverains',
    url: 'https://nenyo-sovereign-os.phattah6.workers.dev/',
    accent: '#C8943E'
  }
];

export default function AdminEcosystemPartnersHub({ locale }: { locale: string }) {
  const fr = locale === 'fr';
  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<PartnerRow>({
    full_name: '',
    country: 'Togo',
    phone: '',
    commission_rate: 5,
    deals_value_xof: 0,
    status: 'actif'
  });

  const load = useCallback(async () => {
    if (!supabase) return;
    setBusy(true);
    try {
      const { data } = await supabase.from('hx_v5_partners').select('*').order('created_at', { ascending: false }).limit(50);
      if (data) setPartners(data as PartnerRow[]);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!form.full_name.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_partners').insert(form);
      if (!error) void load();
      else setPartners((old) => [form, ...old]);
    }
    setForm({ full_name: '', country: 'Togo', phone: '', commission_rate: 5, deals_value_xof: 0, status: 'actif' });
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 22 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT V5 · HUB HOLDING &amp; APPORTEURS D’AFFAIRES</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0' }}>
            {fr ? 'Cockpit Multi-Plateformes & Réseau Partenaires CEDEAO' : 'Multi-Platform Cockpit & Partner Network'}
          </h2>
        </div>
        <button type="button" className="button button-small" onClick={() => void load()} disabled={busy}>
          <RefreshCw size={14} /> {fr ? 'Actualiser' : 'Refresh'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
        {PLATFORMS.map((pl) => (
          <article key={pl.name} style={{ background: '#fff', border: '1px solid #E4E8ED', borderTop: `4px solid ${pl.accent}`, borderRadius: 14, padding: 16, display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe2 size={18} color={pl.accent} />
              <strong style={{ color: '#071B3A' }}>{pl.name}</strong>
            </div>
            <p style={{ fontSize: 13, color: '#34445A', margin: 0 }}>{pl.role}</p>
            <a className="button button-small" href={pl.url} target="_blank" rel="noreferrer" style={{ justifySelf: 'start' }}>
              {fr ? 'Ouvrir Cloudflare' : 'Open Cloudflare'} <ArrowUpRight size={14} />
            </a>
          </article>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        <h3 style={{ color: '#071B3A', margin: 0, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Handshake size={18} color="#087A5B" /> {fr ? 'Partenaires & Apporteurs d’affaires' : 'Partners & Business Introducers'}
        </h3>
        <form onSubmit={save} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
          <input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder={fr ? 'Nom du partenaire' : 'Partner name'} required />
          <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder={fr ? 'Pays (Togo, Mali…)' : 'Country'} />
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Téléphone / WhatsApp" />
          <input type="number" min={0} max={50} value={form.commission_rate} onChange={(e) => setForm({ ...form, commission_rate: Number(e.target.value) })} placeholder="Commission (%)" />
          <input type="number" min={0} value={form.deals_value_xof} onChange={(e) => setForm({ ...form, deals_value_xof: Number(e.target.value) })} placeholder="Volume affaires FCFA" />
          <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Ajouter' : 'Add'}</button>
        </form>

        <div style={{ display: 'grid', gap: 10 }}>
          {partners.map((pt, i) => {
            const comm = Math.round((Number(pt.deals_value_xof || 0) * Number(pt.commission_rate || 0)) / 100);
            return (
              <article key={pt.id || i} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{pt.full_name}</strong> <span style={{ fontSize: 12, color: '#087A5B', fontWeight: 700 }}>· {pt.country}</span>
                  <div style={{ fontSize: 13, color: '#34445A' }}>{pt.phone || '—'} · Volume : {Number(pt.deals_value_xof).toLocaleString('fr-FR')} FCFA · Taux : {pt.commission_rate}%</div>
                </div>
                <div style={{ fontWeight: 800, color: '#C8943E' }}>Commission : {comm.toLocaleString('fr-FR')} FCFA</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
