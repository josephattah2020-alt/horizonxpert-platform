import { useCallback, useEffect, useMemo, useState } from 'react';
import { Building2, Download, Mail, MessageCircle, RefreshCw, Search, Users } from 'lucide-react';
import { supabase } from '../lib/supabase';

type SourceType = 'all' | 'contact' | 'commercial' | 'investor' | 'newsletter';

interface CrmLead {
  id: string;
  source: Exclude<SourceType, 'all'>;
  name: string;
  organization: string;
  email: string;
  phone: string;
  subject: string;
  status: string;
  createdAt: string;
}

const COPY: Record<
  string,
  {
    kicker: string;
    title: string;
    subtitle: string;
    refresh: string;
    exportCsv: string;
    searchPlaceholder: string;
    totalLeads: string;
    investors: string;
    commercial: string;
    newsletter: string;
    all: string;
    contact: string;
    devis: string;
    empty: string;
    emailBtn: string;
    waBtn: string;
  }
> = {
  fr: {
    kicker: 'CRM GROUPE UNIFIÉ · SUPABASE LIVE',
    title: 'Pipeline Contacts, Clients & Investisseurs',
    subtitle: 'Vue consolidée en temps réel des messages contact, devis commerciaux, intentions investisseurs/crowdfunding et abonnés newsletter.',
    refresh: 'Actualiser',
    exportCsv: 'Exporter CSV',
    searchPlaceholder: 'Rechercher par nom, email, organisation ou objet…',
    totalLeads: 'Contacts & leads',
    investors: 'Investisseurs / Crowdfunding',
    commercial: 'Demandes commerciales',
    newsletter: 'Abonnés newsletter',
    all: 'Tous',
    contact: 'Contact',
    devis: 'Devis',
    empty: 'Aucun contact ne correspond à ce filtre pour le moment.',
    emailBtn: 'Email',
    waBtn: 'WhatsApp'
  },
  en: {
    kicker: 'UNIFIED GROUP CRM · LIVE SUPABASE',
    title: 'Contacts, Clients & Investors Pipeline',
    subtitle: 'Real-time consolidated view of contact messages, commercial quotes, investor/crowdfunding intents, and newsletter subscribers.',
    refresh: 'Refresh',
    exportCsv: 'Export CSV',
    searchPlaceholder: 'Search by name, email, organization or subject…',
    totalLeads: 'Total leads',
    investors: 'Investors / Crowdfunding',
    commercial: 'Commercial requests',
    newsletter: 'Newsletter subscribers',
    all: 'All',
    contact: 'Contact',
    devis: 'Quotes',
    empty: 'No contacts match this filter yet.',
    emailBtn: 'Email',
    waBtn: 'WhatsApp'
  },
  es: {
    kicker: 'CRM DEL GRUPO · SUPABASE EN VIVO',
    title: 'Pipeline de Contactos, Clientes e Inversores',
    subtitle: 'Vista consolidada en tiempo real de mensajes, presupuestos, inversores/crowdfunding y suscriptores del boletín.',
    refresh: 'Actualizar',
    exportCsv: 'Exportar CSV',
    searchPlaceholder: 'Buscar por nombre, correo, organización o asunto…',
    totalLeads: 'Contactos totales',
    investors: 'Inversores / Crowdfunding',
    commercial: 'Solicitudes comerciales',
    newsletter: 'Suscriptores boletín',
    all: 'Todos',
    contact: 'Contacto',
    devis: 'Presupuestos',
    empty: 'Ningún contacto coincide con este filtro.',
    emailBtn: 'Correo',
    waBtn: 'WhatsApp'
  },
  pt: {
    kicker: 'CRM DO GRUPO · SUPABASE AO VIVO',
    title: 'Pipeline de Contatos, Clientes e Investidores',
    subtitle: 'Visão consolidada em tempo real de mensagens, orçamentos, investidores/crowdfunding e assinantes da newsletter.',
    refresh: 'Atualizar',
    exportCsv: 'Exportar CSV',
    searchPlaceholder: 'Pesquisar por nome, e-mail, organização ou assunto…',
    totalLeads: 'Contatos totais',
    investors: 'Investidores / Crowdfunding',
    commercial: 'Pedidos comerciais',
    newsletter: 'Assinantes newsletter',
    all: 'Todos',
    contact: 'Contato',
    devis: 'Orçamentos',
    empty: 'Nenhum contato corresponde a este filtro.',
    emailBtn: 'E-mail',
    waBtn: 'WhatsApp'
  }
};

export default function AdminGroupCrmPanel({ locale }: { locale: string }) {
  const c = COPY[locale] || COPY.en;
  const [leads, setLeads] = useState<CrmLead[]>([]);
  const [source, setSource] = useState<SourceType>('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError('');
    try {
      const [contactsRes, commercialRes, investorRes, newsRes] = await Promise.all([
        supabase.from('hx_v4_contact_messages').select('id,full_name,organization,email,phone,subject,status,created_at').order('created_at', { ascending: false }).limit(80),
        supabase.from('hx_commercial_requests').select('id,topic,status,message,created_at').order('created_at', { ascending: false }).limit(80),
        supabase.from('hx_v4_dataroom_requests').select('id,full_name,organization,email,phone,interest_type,status,created_at').order('created_at', { ascending: false }).limit(80),
        supabase.from('hx_newsletter_subscribers').select('id,email,created_at').order('created_at', { ascending: false }).limit(100)
      ]);

      const merged: CrmLead[] = [];
      for (const r of contactsRes.data || []) {
        merged.push({
          id: `c-${r.id}`,
          source: 'contact',
          name: r.full_name || r.email || 'Contact',
          organization: r.organization || '',
          email: r.email || '',
          phone: r.phone || '',
          subject: r.subject || 'Contact',
          status: r.status || 'new',
          createdAt: r.created_at || ''
        });
      }
      for (const r of commercialRes.data || []) {
        merged.push({
          id: `q-${r.id}`,
          source: 'commercial',
          name: r.topic || 'Commercial request',
          organization: 'Business Desk',
          email: '',
          phone: '',
          subject: (r.message || '').slice(0, 90),
          status: r.status || 'submitted',
          createdAt: r.created_at || ''
        });
      }
      for (const r of investorRes.data || []) {
        merged.push({
          id: `i-${r.id}`,
          source: 'investor',
          name: r.full_name || r.email || 'Investor',
          organization: r.organization || '',
          email: r.email || '',
          phone: r.phone || '',
          subject: r.interest_type || 'Data Room / Crowdfunding',
          status: r.status || 'pending',
          createdAt: r.created_at || ''
        });
      }
      for (const r of newsRes.data || []) {
        merged.push({
          id: `n-${r.id}`,
          source: 'newsletter',
          name: r.email || 'Subscriber',
          organization: 'Newsletter',
          email: r.email || '',
          phone: '',
          subject: 'Newsletter HORIZONXPERT',
          status: 'subscribed',
          createdAt: r.created_at || ''
        });
      }
      merged.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
      setLeads(merged);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Load error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      if (source !== 'all' && l.source !== source) return false;
      if (!q) return true;
      return `${l.name} ${l.organization} ${l.email} ${l.phone} ${l.subject} ${l.status}`.toLowerCase().includes(q);
    });
  }, [leads, source, query]);

  const counts = useMemo(
    () => ({
      total: leads.length,
      investor: leads.filter((l) => l.source === 'investor').length,
      commercial: leads.filter((l) => l.source === 'commercial' || l.source === 'contact').length,
      newsletter: leads.filter((l) => l.source === 'newsletter').length
    }),
    [leads]
  );

  function exportCsv() {
    const header = ['Source', 'Name', 'Organization', 'Email', 'Phone', 'Subject', 'Status', 'Date'];
    const lines = [
      header.join(','),
      ...filtered.map((l) =>
        [l.source, l.name, l.organization, l.email, l.phone, l.subject, l.status, l.createdAt]
          .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
          .join(',')
      )
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horizonxpert-crm-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'grid', gap: 18 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">{c.kicker}</span>
          <h2 style={{ color: '#071B3A', margin: '4px 0' }}>{c.title}</h2>
          <p style={{ color: '#34445A', fontSize: 13.5, margin: 0 }}>{c.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="button button-small button-ghost" onClick={exportCsv} disabled={filtered.length === 0}>
            <Download size={14} /> {c.exportCsv}
          </button>
          <button type="button" className="button button-small" onClick={() => void load()} disabled={loading}>
            <RefreshCw size={14} /> {c.refresh}
          </button>
        </div>
      </div>

      {error && <p style={{ color: '#b91c1c', background: '#fef2f2', padding: 10, borderRadius: 8 }}>{error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 12 }}>
        {[
          { label: c.totalLeads, value: counts.total, accent: '#071B3A', icon: Users },
          { label: c.investors, value: counts.investor, accent: '#C8943E', icon: Building2 },
          { label: c.commercial, value: counts.commercial, accent: '#087A5B', icon: MessageCircle },
          { label: c.newsletter, value: counts.newsletter, accent: '#34445A', icon: Mail }
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} style={{ background: '#F7F5EF', border: '1px solid #E4E8ED', borderRadius: 12, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#34445A', fontSize: 12.5, fontWeight: 700 }}>
                <span>{kpi.label}</span>
                <Icon size={16} color={kpi.accent} />
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: kpi.accent, marginTop: 6 }}>{kpi.value}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(
            [
              ['all', c.all],
              ['investor', c.investors],
              ['contact', c.contact],
              ['commercial', c.devis],
              ['newsletter', c.newsletter]
            ] as Array<[SourceType, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={source === key ? 'button button-small' : 'button button-small button-ghost'}
              onClick={() => setSource(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ position: 'relative', minWidth: 240, flex: '1 1 240px', maxWidth: 360 }}>
          <Search size={15} style={{ position: 'absolute', left: 11, top: 11, color: '#64748b' }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.searchPlaceholder}
            style={{ width: '100%', padding: '9px 12px 9px 34px', borderRadius: 9, border: '1px solid #E4E8ED', fontSize: 13.5 }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gap: 10 }}>
        {filtered.length === 0 ? (
          <p style={{ color: '#64748b', padding: 16, background: '#F7F5EF', borderRadius: 10 }}>{c.empty}</p>
        ) : (
          filtered.map((lead) => {
            const cleanPhone = lead.phone.replace(/[^\d+]/g, '');
            return (
              <article
                key={lead.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                  padding: 14,
                  background: '#fff',
                  border: '1px solid #E4E8ED',
                  borderRadius: 12
                }}
              >
                <div style={{ minWidth: 220, flex: '1 1 280px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        padding: '2px 8px',
                        borderRadius: 999,
                        background: lead.source === 'investor' ? '#fef3c7' : lead.source === 'newsletter' ? '#e2e8f0' : '#d1fae5',
                        color: '#071B3A'
                      }}
                    >
                      {lead.source}
                    </span>
                    <strong style={{ color: '#071B3A' }}>{lead.name}</strong>
                    {lead.organization && <span style={{ fontSize: 12.5, color: '#64748b' }}>· {lead.organization}</span>}
                  </div>
                  <div style={{ fontSize: 13, color: '#34445A', marginTop: 4 }}>{lead.subject}</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>
                    {lead.email || '—'} {lead.phone ? `· ${lead.phone}` : ''} · {lead.status}{' '}
                    {lead.createdAt ? `· ${new Date(lead.createdAt).toLocaleDateString(locale)}` : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {lead.email && (
                    <a className="button button-small button-ghost" href={`mailto:${lead.email}?subject=HORIZONXPERT`}>
                      <Mail size={13} /> {c.emailBtn}
                    </a>
                  )}
                  {cleanPhone && (
                    <a
                      className="button button-small"
                      href={`https://wa.me/${cleanPhone.replace(/^\+/, '')}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={13} /> {c.waBtn}
                    </a>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
