import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { FileText, Package, Printer, Plus, RefreshCw, Truck, Briefcase, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { HORIZONXPERT_CONTACT } from '../lib/contact';

type SubTab = 'quotes' | 'suppliers' | 'shipments' | 'tenders';

interface QuoteRow {
  id?: string;
  quote_number: string;
  client_name: string;
  client_contact: string;
  item_label: string;
  quantity: number;
  unit_price_xof: number;
  status: string;
  created_at?: string;
}

interface SupplierRow {
  id?: string;
  name: string;
  country: string;
  category: string;
  contact: string;
  lead_time: string;
  rating: string;
}

interface ShipmentRow {
  id?: string;
  tracking_code: string;
  client_name: string;
  item_summary: string;
  origin: string;
  destination: string;
  stage: string;
}

interface TenderRow {
  id?: string;
  reference: string;
  authority: string;
  title: string;
  deadline: string;
  budget_xof: number;
  status: string;
}

const STAGES = [
  '1. Cahier des charges',
  '2. Sourcing fournisseurs',
  '3. Proforma validée',
  '4. Expédition en cours',
  '5. Dédouanement Lomé',
  '6. Livré & réceptionné'
];

export default function AdminCommercialOpsSuite({ locale }: { locale: string }) {
  const fr = locale === 'fr';
  const [sub, setSub] = useState<SubTab>('quotes');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const [quotes, setQuotes] = useState<QuoteRow[]>([]);
  const [suppliers, setSuppliers] = useState<SupplierRow[]>([]);
  const [shipments, setShipments] = useState<ShipmentRow[]>([]);
  const [tenders, setTenders] = useState<TenderRow[]>([]);

  const [qForm, setQForm] = useState<QuoteRow>({
    quote_number: `HX-PRO-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`,
    client_name: '',
    client_contact: '',
    item_label: '',
    quantity: 1,
    unit_price_xof: 0,
    status: 'draft'
  });

  const [sForm, setSForm] = useState<SupplierRow>({
    name: '',
    country: 'Togo',
    category: 'Équipements & BTP',
    contact: '',
    lead_time: '7-14 jours',
    rating: 'Vérifié'
  });

  const [trForm, setTrForm] = useState<ShipmentRow>({
    tracking_code: `HX-TRK-${String(Math.floor(1000 + Math.random() * 8999))}`,
    client_name: '',
    item_summary: '',
    origin: 'Lomé / Chine',
    destination: 'Lomé, Togo',
    stage: STAGES[0]
  });

  const [tForm, setTForm] = useState<TenderRow>({
    reference: `AO-${new Date().getFullYear()}-01`,
    authority: '',
    title: '',
    deadline: '',
    budget_xof: 0,
    status: 'en_preparation'
  });

  const loadAll = useCallback(async () => {
    if (!supabase) return;
    setBusy(true);
    setNotice('');
    try {
      const [qRes, sRes, trRes, tRes] = await Promise.all([
        supabase.from('hx_v5_quotes').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('hx_v5_suppliers').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('hx_v5_shipments').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('hx_v5_tenders').select('*').order('created_at', { ascending: false }).limit(50)
      ]);
      if (qRes.error || sRes.error || trRes.error || tRes.error) {
        setNotice(
          fr
            ? 'Exécutez HORIZONXPERT_V5_ENTERPRISE_OS_MIGRATION.sql dans Supabase → SQL Editor pour activer la sauvegarde permanente des tables V5.'
            : 'Run HORIZONXPERT_V5_ENTERPRISE_OS_MIGRATION.sql in Supabase → SQL Editor to enable persistent V5 tables.'
        );
      }
      if (qRes.data) setQuotes(qRes.data as QuoteRow[]);
      if (sRes.data) setSuppliers(sRes.data as SupplierRow[]);
      if (trRes.data) setShipments(trRes.data as ShipmentRow[]);
      if (tRes.data) setTenders(tRes.data as TenderRow[]);
    } finally {
      setBusy(false);
    }
  }, [fr]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function saveQuote(e: FormEvent) {
    e.preventDefault();
    if (!qForm.client_name.trim() || !qForm.item_label.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_quotes').insert({
        ...qForm,
        total_xof: Number(qForm.quantity) * Number(qForm.unit_price_xof)
      });
      if (!error) {
        setNotice(fr ? 'Proforma enregistrée dans Supabase.' : 'Proforma saved to Supabase.');
        void loadAll();
      } else {
        setQuotes((old) => [qForm, ...old]);
        setNotice(error.message);
      }
    }
    setQForm({
      ...qForm,
      quote_number: `HX-PRO-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`,
      client_name: '',
      item_label: ''
    });
  }

  function printProforma(q: QuoteRow) {
    const total = Number(q.quantity || 1) * Number(q.unit_price_xof || 0);
    const w = window.open('', '_blank', 'width=860,height=920');
    if (!w) return;
    w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"/><title>${q.quote_number}</title>
      <style>body{font-family:Arial,sans-serif;color:#071B3A;padding:36px;max-width:780px;margin:auto}
      .head{display:flex;justify-content:space-between;border-bottom:3px solid #071B3A;padding-bottom:14px;margin-bottom:22px}
      table{width:100%;border-collapse:collapse;margin:20px 0}th,td{border:1px solid #cbd5e1;padding:10px;text-align:left}
      th{background:#071B3A;color:#fff}.tot{font-size:18px;font-weight:800;color:#087A5B;text-align:right}
      .clause{margin-top:26px;padding:12px;background:#F7F5EF;border-left:4px solid #C8943E;font-size:12.5px}</style></head>
      <body><div class="head"><div><h1 style="margin:0">HORIZONXPERT</h1><p style="margin:4px 0;font-size:12.5px">${HORIZONXPERT_CONTACT.address}<br/>RCCM : ${HORIZONXPERT_CONTACT.rccm} · NIF : ${HORIZONXPERT_CONTACT.nif}<br/>${HORIZONXPERT_CONTACT.email} · ${HORIZONXPERT_CONTACT.phones[0].label}</p></div>
      <div style="text-align:right"><strong>FACTURE PROFORMA / DEVIS</strong><br/>N° ${q.quote_number}<br/>Date : ${new Date().toLocaleDateString('fr-FR')}</div></div>
      <p><strong>Client :</strong> ${q.client_name} ${q.client_contact ? `(${q.client_contact})` : ''}</p>
      <table><thead><tr><th>Désignation</th><th>Qté</th><th>Prix Unitaire (FCFA)</th><th>Total (FCFA)</th></tr></thead>
      <tbody><tr><td>${q.item_label}</td><td>${q.quantity}</td><td>${Number(q.unit_price_xof).toLocaleString('fr-FR')}</td><td>${total.toLocaleString('fr-FR')}</td></tr></tbody></table>
      <p class="tot">TOTAL NET À PAYER : ${total.toLocaleString('fr-FR')} FCFA</p>
      <div class="clause"><strong>Clause commerciale :</strong> Une demande de prix ou de devis ne constitue pas une commande ; toute commande n’est ferme qu’après confirmation écrite signée par HORIZONXPERT.</div>
      <script>window.onload=()=>window.print()</script></body></html>`);
    w.document.close();
  }

  async function saveSupplier(e: FormEvent) {
    e.preventDefault();
    if (!sForm.name.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_suppliers').insert(sForm);
      if (!error) void loadAll();
      else setSuppliers((old) => [sForm, ...old]);
    }
    setSForm({ name: '', country: 'Togo', category: 'Équipements & BTP', contact: '', lead_time: '7-14 jours', rating: 'Vérifié' });
  }

  async function saveShipment(e: FormEvent) {
    e.preventDefault();
    if (!trForm.client_name.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_shipments').insert(trForm);
      if (!error) void loadAll();
      else setShipments((old) => [trForm, ...old]);
    }
    setTrForm({
      tracking_code: `HX-TRK-${String(Math.floor(1000 + Math.random() * 8999))}`,
      client_name: '',
      item_summary: '',
      origin: 'Lomé / Chine',
      destination: 'Lomé, Togo',
      stage: STAGES[0]
    });
  }

  async function advanceStage(row: ShipmentRow) {
    const idx = STAGES.indexOf(row.stage);
    const next = STAGES[(idx + 1) % STAGES.length];
    if (supabase && row.id) {
      await supabase.from('hx_v5_shipments').update({ stage: next }).eq('id', row.id);
      void loadAll();
    } else {
      setShipments((old) => old.map((x) => (x.tracking_code === row.tracking_code ? { ...x, stage: next } : x)));
    }
  }

  async function saveTender(e: FormEvent) {
    e.preventDefault();
    if (!tForm.title.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_tenders').insert(tForm);
      if (!error) void loadAll();
      else setTenders((old) => [tForm, ...old]);
    }
    setTForm({ reference: `AO-${new Date().getFullYear()}-02`, authority: '', title: '', deadline: '', budget_xof: 0, status: 'en_preparation' });
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 18 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT V5 · OPÉRATIONS COMMERCIALES</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0' }}>
            {fr ? 'Devis PDF, Sourcing Fournisseurs, Logistique & Appels d’offres' : 'PDF Quotes, Suppliers, Logistics & Tenders'}
          </h2>
        </div>
        <button type="button" className="button button-small" onClick={() => void loadAll()} disabled={busy}>
          <RefreshCw size={14} /> {fr ? 'Actualiser' : 'Refresh'}
        </button>
      </div>

      {notice && <p style={{ background: '#F7F5EF', borderLeft: '4px solid #C8943E', padding: '10px 14px', borderRadius: 8, fontSize: 13 }}>{notice}</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" className={sub === 'quotes' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('quotes')}>
          <FileText size={14} /> {fr ? `Devis & Proformas PDF (${quotes.length})` : `PDF Quotes (${quotes.length})`}
        </button>
        <button type="button" className={sub === 'suppliers' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('suppliers')}>
          <Package size={14} /> {fr ? `Base Fournisseurs (${suppliers.length})` : `Suppliers (${suppliers.length})`}
        </button>
        <button type="button" className={sub === 'shipments' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('shipments')}>
          <Truck size={14} /> {fr ? `Suivi Logistique (${shipments.length})` : `Logistics (${shipments.length})`}
        </button>
        <button type="button" className={sub === 'tenders' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('tenders')}>
          <Briefcase size={14} /> {fr ? `Appels d’offres (${tenders.length})` : `Tenders (${tenders.length})`}
        </button>
      </div>

      {sub === 'quotes' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveQuote} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={qForm.quote_number} onChange={(e) => setQForm({ ...qForm, quote_number: e.target.value })} placeholder="N° Proforma" required />
            <input value={qForm.client_name} onChange={(e) => setQForm({ ...qForm, client_name: e.target.value })} placeholder={fr ? 'Client / Entreprise' : 'Client'} required />
            <input value={qForm.client_contact} onChange={(e) => setQForm({ ...qForm, client_contact: e.target.value })} placeholder={fr ? 'Téléphone / Email' : 'Phone / Email'} />
            <input value={qForm.item_label} onChange={(e) => setQForm({ ...qForm, item_label: e.target.value })} placeholder={fr ? 'Désignation produit / service' : 'Item description'} required />
            <input type="number" min={1} value={qForm.quantity} onChange={(e) => setQForm({ ...qForm, quantity: Number(e.target.value) })} placeholder="Qté" />
            <input type="number" min={0} value={qForm.unit_price_xof} onChange={(e) => setQForm({ ...qForm, unit_price_xof: Number(e.target.value) })} placeholder="PU (FCFA)" />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Créer Proforma' : 'Create Quote'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {quotes.map((q) => {
              const total = Number(q.quantity || 1) * Number(q.unit_price_xof || 0);
              return (
                <article key={q.id || q.quote_number} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12 }}>
                  <div>
                    <strong style={{ color: '#071B3A' }}>{q.quote_number} — {q.client_name}</strong>
                    <div style={{ fontSize: 13, color: '#34445A' }}>{q.item_label} × {q.quantity} · <strong style={{ color: '#087A5B' }}>{total.toLocaleString('fr-FR')} FCFA</strong></div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button type="button" className="button button-small" onClick={() => printProforma(q)}><Printer size={14} /> PDF</button>
                    <a className="button button-small button-ghost" href={`https://wa.me/?text=${encodeURIComponent(`HORIZONXPERT Proforma ${q.quote_number} (${q.item_label}) : ${total.toLocaleString('fr-FR')} FCFA`)}`} target="_blank" rel="noreferrer"><MessageCircle size={14} /> WhatsApp</a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {sub === 'suppliers' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveSupplier} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={sForm.name} onChange={(e) => setSForm({ ...sForm, name: e.target.value })} placeholder={fr ? 'Nom fournisseur' : 'Supplier name'} required />
            <input value={sForm.country} onChange={(e) => setSForm({ ...sForm, country: e.target.value })} placeholder={fr ? 'Pays (Togo, Chine, UE…)' : 'Country'} />
            <input value={sForm.category} onChange={(e) => setSForm({ ...sForm, category: e.target.value })} placeholder={fr ? 'Catégorie' : 'Category'} />
            <input value={sForm.contact} onChange={(e) => setSForm({ ...sForm, contact: e.target.value })} placeholder="WhatsApp / Email" />
            <input value={sForm.lead_time} onChange={(e) => setSForm({ ...sForm, lead_time: e.target.value })} placeholder={fr ? 'Délai moyen' : 'Lead time'} />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Ajouter' : 'Add'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {suppliers.map((s, idx) => (
              <article key={s.id || idx} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{s.name}</strong> <span style={{ fontSize: 12, color: '#087A5B', fontWeight: 700 }}>· {s.country}</span>
                  <div style={{ fontSize: 13, color: '#34445A' }}>{s.category} · Délai : {s.lead_time} · {s.contact}</div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: '#F7F5EF', color: '#071B3A' }}>{s.rating}</span>
              </article>
            ))}
          </div>
        </div>
      )}

      {sub === 'shipments' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveShipment} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={trForm.tracking_code} onChange={(e) => setTrForm({ ...trForm, tracking_code: e.target.value })} placeholder="Code Tracking" required />
            <input value={trForm.client_name} onChange={(e) => setTrForm({ ...trForm, client_name: e.target.value })} placeholder={fr ? 'Client' : 'Client'} required />
            <input value={trForm.item_summary} onChange={(e) => setTrForm({ ...trForm, item_summary: e.target.value })} placeholder={fr ? 'Marchandise / Équipement' : 'Cargo'} required />
            <input value={trForm.origin} onChange={(e) => setTrForm({ ...trForm, origin: e.target.value })} placeholder="Origine" />
            <input value={trForm.destination} onChange={(e) => setTrForm({ ...trForm, destination: e.target.value })} placeholder="Destination" />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Ouvrir suivi' : 'Create tracking'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {shipments.map((tr) => (
              <article key={tr.id || tr.tracking_code} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{tr.tracking_code} · {tr.client_name}</strong>
                  <div style={{ fontSize: 13, color: '#34445A' }}>{tr.item_summary} ({tr.origin} → {tr.destination})</div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: '#087A5B', marginTop: 4 }}>{tr.stage}</div>
                </div>
                <button type="button" className="button button-small button-ghost" onClick={() => void advanceStage(tr)}>
                  {fr ? 'Étape suivante →' : 'Next stage →'}
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {sub === 'tenders' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveTender} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={tForm.reference} onChange={(e) => setTForm({ ...tForm, reference: e.target.value })} placeholder="Référence AO" required />
            <input value={tForm.authority} onChange={(e) => setTForm({ ...tForm, authority: e.target.value })} placeholder={fr ? 'Autorité / Donneur d’ordre' : 'Authority'} required />
            <input value={tForm.title} onChange={(e) => setTForm({ ...tForm, title: e.target.value })} placeholder={fr ? 'Objet du marché' : 'Tender title'} required />
            <input type="date" value={tForm.deadline} onChange={(e) => setTForm({ ...tForm, deadline: e.target.value })} />
            <input type="number" value={tForm.budget_xof} onChange={(e) => setTForm({ ...tForm, budget_xof: Number(e.target.value) })} placeholder="Estimation FCFA" />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Ajouter AO' : 'Add Tender'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {tenders.map((t, idx) => (
              <article key={t.id || idx} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{t.reference} — {t.title}</strong>
                  <div style={{ fontSize: 13, color: '#34445A' }}>{t.authority} · Limite : {t.deadline || '—'} · {Number(t.budget_xof || 0).toLocaleString('fr-FR')} FCFA</div>
                  <div style={{ fontSize: 12, color: '#087A5B', marginTop: 4 }}>Pièces OHADA : RCCM · NIF · Quitus fiscal · Caution</div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 999, background: '#F7F5EF', color: '#071B3A' }}>{t.status}</span>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
