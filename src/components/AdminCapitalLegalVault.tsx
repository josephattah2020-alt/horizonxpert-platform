import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Bell, CreditCard, FileSignature, FolderLock, Plus, Printer, RefreshCw, Copy } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { HORIZONXPERT_CONTACT } from '../lib/contact';

type SubTab = 'dataroom' | 'agreements' | 'payments' | 'alerts';

interface VaultFile {
  id?: string;
  title: string;
  category: string;
  file_url: string;
  access_level: string;
}

interface AgreementRow {
  id?: string;
  doc_type: string;
  party_name: string;
  project_ref: string;
  signed_at: string;
  status: string;
}

interface PaymentRow {
  id?: string;
  reference: string;
  payer_name: string;
  channel: string;
  amount_xof: number;
  purpose: string;
  status: string;
}

interface AlertRule {
  id?: string;
  event_type: string;
  channel: string;
  target: string;
  enabled: boolean;
}

export default function AdminCapitalLegalVault({ locale }: { locale: string }) {
  const fr = locale === 'fr';
  const [sub, setSub] = useState<SubTab>('dataroom');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const [files, setFiles] = useState<VaultFile[]>([]);
  const [agreements, setAgreements] = useState<AgreementRow[]>([]);
  const [payments, setPayments] = useState<PaymentRow[]>([]);
  const [alerts, setAlerts] = useState<AlertRule[]>([]);

  const [fForm, setFForm] = useState<VaultFile>({ title: '', category: 'Business Plan', file_url: '', access_level: 'Investisseurs validés' });
  const [aForm, setAForm] = useState<AgreementRow>({ doc_type: 'NDA Investisseur', party_name: '', project_ref: 'HORIZONXPERT / EQUIPMALL', signed_at: new Date().toISOString().slice(0, 10), status: 'signe' });
  const [pForm, setPForm] = useState<PaymentRow>({ reference: `PAY-${Date.now().toString().slice(-6)}`, payer_name: '', channel: 'TMoney / Flooz (FedaPay)', amount_xof: 0, purpose: 'Contribution Crowdfunding', status: 'verified' });
  const [alForm, setAlForm] = useState<AlertRule>({ event_type: 'Nouvelle demande Data Room / Devis', channel: 'WhatsApp + Email', target: HORIZONXPERT_CONTACT.email, enabled: true });

  const loadAll = useCallback(async () => {
    if (!supabase) return;
    setBusy(true);
    try {
      const [fRes, aRes, pRes, alRes] = await Promise.all([
        supabase.from('hx_v5_dataroom_files').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('hx_v5_agreements').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('hx_v5_payments').select('*').order('created_at', { ascending: false }).limit(50),
        supabase.from('hx_v5_alert_rules').select('*').order('created_at', { ascending: false }).limit(30)
      ]);
      if (fRes.data) setFiles(fRes.data as VaultFile[]);
      if (aRes.data) setAgreements(aRes.data as AgreementRow[]);
      if (pRes.data) setPayments(pRes.data as PaymentRow[]);
      if (alRes.data) setAlerts(alRes.data as AlertRule[]);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function saveFile(e: FormEvent) {
    e.preventDefault();
    if (!fForm.title.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_dataroom_files').insert(fForm);
      if (!error) void loadAll();
      else setFiles((old) => [fForm, ...old]);
    }
    setFForm({ title: '', category: 'Business Plan', file_url: '', access_level: 'Investisseurs validés' });
  }

  async function saveAgreement(e: FormEvent) {
    e.preventDefault();
    if (!aForm.party_name.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_agreements').insert(aForm);
      if (!error) void loadAll();
      else setAgreements((old) => [aForm, ...old]);
    }
    setNotice(fr ? 'Acte enregistré et prêt à imprimer/signer.' : 'Agreement logged.');
  }

  function printAgreement(a: AgreementRow) {
    const w = window.open('', '_blank', 'width=840,height=900');
    if (!w) return;
    w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"/><title>${a.doc_type}</title>
      <style>body{font-family:Georgia,serif;color:#071B3A;padding:42px;max-width:740px;margin:auto;line-height:1.6}
      h1{border-bottom:2px solid #C8943E;padding-bottom:10px}.sig{display:flex;justify-content:space-between;margin-top:48px}</style></head>
      <body><h1>${a.doc_type.toUpperCase()} — HORIZONXPERT</h1>
      <p><strong>Entre :</strong> HORIZONXPERT (RCCM ${HORIZONXPERT_CONTACT.rccm} · NIF ${HORIZONXPERT_CONTACT.nif}, ${HORIZONXPERT_CONTACT.address}), représentée par Sefa Kossi Joseph ATTAH.</p>
      <p><strong>Et :</strong> ${a.party_name}</p>
      <p><strong>Objet / Projet concerné :</strong> ${a.project_ref}</p>
      <p>Les parties s’engagent à préserver la stricte confidentialité des informations stratégiques, financières et techniques échangées dans le cadre de la Data Room HORIZONXPERT conformément au droit togolais et aux Actes uniformes de l’OHADA.</p>
      <p><strong>Date d’effet :</strong> ${a.signed_at} · <strong>Statut :</strong> ${a.status}</p>
      <div class="sig"><div><strong>Pour HORIZONXPERT</strong><br/><br/>Sefa Kossi Joseph ATTAH</div><div><strong>Pour la Contrepartie</strong><br/><br/>${a.party_name}</div></div>
      <script>window.onload=()=>window.print()</script></body></html>`);
    w.document.close();
  }

  async function savePayment(e: FormEvent) {
    e.preventDefault();
    if (!pForm.payer_name.trim()) return;
    if (supabase) {
      const { error } = await supabase.from('hx_v5_payments').insert(pForm);
      if (!error) void loadAll();
      else setPayments((old) => [pForm, ...old]);
    }
    setPForm({ reference: `PAY-${Date.now().toString().slice(-6)}`, payer_name: '', channel: 'TMoney / Flooz (FedaPay)', amount_xof: 0, purpose: 'Contribution Crowdfunding', status: 'verified' });
  }

  function printReceipt(p: PaymentRow) {
    const w = window.open('', '_blank', 'width=760,height=700');
    if (!w) return;
    w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"/><title>Reçu ${p.reference}</title>
      <style>body{font-family:Arial,sans-serif;color:#071B3A;padding:36px;max-width:680px;margin:auto}.box{border:2px solid #087A5B;border-radius:12px;padding:24px}</style></head>
      <body><div class="box"><h2 style="margin-top:0;color:#087A5B">REÇU D’ENCAISSEMENT — HORIZONXPERT</h2>
      <p><strong>Référence :</strong> ${p.reference}<br/><strong>Payeur :</strong> ${p.payer_name}<br/><strong>Canal :</strong> ${p.channel}<br/><strong>Motif :</strong> ${p.purpose}</p>
      <h1 style="color:#071B3A">${Number(p.amount_xof).toLocaleString('fr-FR')} FCFA</h1>
      <p style="font-size:12px;color:#475569">HORIZONXPERT · RCCM ${HORIZONXPERT_CONTACT.rccm} · NIF ${HORIZONXPERT_CONTACT.nif} · Lomé, Togo</p></div>
      <script>window.onload=()=>window.print()</script></body></html>`);
    w.document.close();
  }

  async function saveAlert(e: FormEvent) {
    e.preventDefault();
    if (supabase) {
      const { error } = await supabase.from('hx_v5_alert_rules').insert(alForm);
      if (!error) void loadAll();
      else setAlerts((old) => [alForm, ...old]);
    }
    setNotice(fr ? 'Règle d’alerte enregistrée.' : 'Alert rule saved.');
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 18 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT V5 · CAPITAL, JURIDIQUE &amp; ENCAISSEMENTS</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0' }}>
            {fr ? 'Coffre-fort Data Room, NDA / Contrats, Paiements & Alertes' : 'Data Room Vault, NDA / Contracts, Payments & Alerts'}
          </h2>
        </div>
        <button type="button" className="button button-small" onClick={() => void loadAll()} disabled={busy}>
          <RefreshCw size={14} /> {fr ? 'Actualiser' : 'Refresh'}
        </button>
      </div>

      {notice && <p style={{ background: '#F7F5EF', borderLeft: '4px solid #087A5B', padding: '10px 14px', borderRadius: 8, fontSize: 13 }}>{notice}</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" className={sub === 'dataroom' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('dataroom')}>
          <FolderLock size={14} /> {fr ? `Coffre Data Room (${files.length})` : `Data Room (${files.length})`}
        </button>
        <button type="button" className={sub === 'agreements' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('agreements')}>
          <FileSignature size={14} /> {fr ? `NDA & Contrats (${agreements.length})` : `NDA & Contracts (${agreements.length})`}
        </button>
        <button type="button" className={sub === 'payments' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('payments')}>
          <CreditCard size={14} /> {fr ? `Paiements Mobile Money (${payments.length})` : `Payments (${payments.length})`}
        </button>
        <button type="button" className={sub === 'alerts' ? 'button button-small' : 'button button-small button-ghost'} onClick={() => setSub('alerts')}>
          <Bell size={14} /> {fr ? `Alertes Temps Réel (${alerts.length})` : `Alerts (${alerts.length})`}
        </button>
      </div>

      {sub === 'dataroom' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveFile} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={fForm.title} onChange={(e) => setFForm({ ...fForm, title: e.target.value })} placeholder={fr ? 'Titre du document' : 'Document title'} required />
            <input value={fForm.category} onChange={(e) => setFForm({ ...fForm, category: e.target.value })} placeholder="Catégorie (BP, Pitch, Statuts)" />
            <input value={fForm.file_url} onChange={(e) => setFForm({ ...fForm, file_url: e.target.value })} placeholder="URL sécurisée / Supabase Storage" required />
            <input value={fForm.access_level} onChange={(e) => setFForm({ ...fForm, access_level: e.target.value })} placeholder="Niveau d'accès" />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Déposer' : 'Add file'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {files.map((f, i) => (
              <article key={f.id || i} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{f.title}</strong> <span style={{ fontSize: 12, color: '#C8943E', fontWeight: 700 }}>· {f.category}</span>
                  <div style={{ fontSize: 12.5, color: '#34445A' }}>{f.access_level}</div>
                </div>
                <button type="button" className="button button-small button-ghost" onClick={() => void navigator.clipboard?.writeText(f.file_url)}>
                  <Copy size={13} /> {fr ? 'Copier lien' : 'Copy link'}
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {sub === 'agreements' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveAgreement} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <select value={aForm.doc_type} onChange={(e) => setAForm({ ...aForm, doc_type: e.target.value })}>
              <option value="NDA Investisseur">NDA Investisseur</option>
              <option value="Bon de Commande Ferme">Bon de Commande Ferme</option>
              <option value="Convention de Partenariat">Convention de Partenariat</option>
            </select>
            <input value={aForm.party_name} onChange={(e) => setAForm({ ...aForm, party_name: e.target.value })} placeholder={fr ? 'Nom contrepartie / investisseur' : 'Counterparty'} required />
            <input value={aForm.project_ref} onChange={(e) => setAForm({ ...aForm, project_ref: e.target.value })} placeholder="Projet concerné" />
            <input type="date" value={aForm.signed_at} onChange={(e) => setAForm({ ...aForm, signed_at: e.target.value })} />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Générer acte' : 'Generate'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {agreements.map((a, i) => (
              <article key={a.id || i} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{a.doc_type} — {a.party_name}</strong>
                  <div style={{ fontSize: 12.5, color: '#34445A' }}>{a.project_ref} · {a.signed_at} · {a.status}</div>
                </div>
                <button type="button" className="button button-small" onClick={() => printAgreement(a)}><Printer size={14} /> PDF / Signer</button>
              </article>
            ))}
          </div>
        </div>
      )}

      {sub === 'payments' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={savePayment} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={pForm.reference} onChange={(e) => setPForm({ ...pForm, reference: e.target.value })} placeholder="Référence" required />
            <input value={pForm.payer_name} onChange={(e) => setPForm({ ...pForm, payer_name: e.target.value })} placeholder={fr ? 'Nom payeur / contributeur' : 'Payer'} required />
            <select value={pForm.channel} onChange={(e) => setPForm({ ...pForm, channel: e.target.value })}>
              <option value="TMoney / Flooz (FedaPay)">TMoney / Flooz (FedaPay)</option>
              <option value="CinetPay Mobile Money">CinetPay Mobile Money</option>
              <option value="Carte Visa / Mastercard">Carte Visa / Mastercard</option>
              <option value="Virement bancaire">Virement bancaire</option>
            </select>
            <input type="number" value={pForm.amount_xof} onChange={(e) => setPForm({ ...pForm, amount_xof: Number(e.target.value) })} placeholder="Montant FCFA" required />
            <input value={pForm.purpose} onChange={(e) => setPForm({ ...pForm, purpose: e.target.value })} placeholder="Motif (Crowdfunding / Proforma)" />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Enregistrer' : 'Log payment'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {payments.map((p, i) => (
              <article key={p.id || i} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{p.reference} — {p.payer_name}</strong>
                  <div style={{ fontSize: 13, color: '#087A5B', fontWeight: 700 }}>{Number(p.amount_xof).toLocaleString('fr-FR')} FCFA · {p.channel}</div>
                  <div style={{ fontSize: 12, color: '#34445A' }}>{p.purpose}</div>
                </div>
                <button type="button" className="button button-small" onClick={() => printReceipt(p)}><Printer size={14} /> {fr ? 'Reçu PDF' : 'Receipt'}</button>
              </article>
            ))}
          </div>
        </div>
      )}

      {sub === 'alerts' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <form onSubmit={saveAlert} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, background: '#F7F5EF', padding: 16, borderRadius: 12 }}>
            <input value={alForm.event_type} onChange={(e) => setAlForm({ ...alForm, event_type: e.target.value })} placeholder="Événement déclencheur" required />
            <select value={alForm.channel} onChange={(e) => setAlForm({ ...alForm, channel: e.target.value })}>
              <option value="WhatsApp + Email">WhatsApp + Email</option>
              <option value="Email uniquement">Email uniquement</option>
              <option value="Webhook Edge Function">Webhook Edge Function</option>
            </select>
            <input value={alForm.target} onChange={(e) => setAlForm({ ...alForm, target: e.target.value })} placeholder="Destinataire" required />
            <button type="submit" className="button button-small"><Plus size={14} /> {fr ? 'Activer règle' : 'Enable rule'}</button>
          </form>
          <div style={{ display: 'grid', gap: 10 }}>
            {alerts.map((al, i) => (
              <article key={al.id || i} style={{ padding: 14, background: '#fff', border: '1px solid #E4E8ED', borderRadius: 12, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <strong style={{ color: '#071B3A' }}>{al.event_type}</strong>
                  <div style={{ fontSize: 12.5, color: '#34445A' }}>{al.channel} → {al.target}</div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#087A5B' }}>{al.enabled ? 'ACTIF' : 'PAUSE'}</span>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
