import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
const getSb = () => { if (!supabase) throw new Error('offline'); return supabase; };

interface Props {
  locale: string;
  onOpenPortalTab?: (nextTab: string) => void;
}

interface Delegation {
  id: string;
  delegate_name: string;
  role_title: string;
  scope_description: string;
  read_only_kpi: boolean;
  is_active: boolean;
}

const OFFICIAL_ENTITIES = [
  {
    name: 'HORIZONXPERT',
    country: 'Togo',
    ids: 'RCCM : TG-LFW-01-2025-A10-00914 · NIF : 1002020014',
    address: 'Adidogomé Wessomé, Carrefour 4e Zone, Lomé, Togo',
    contact: 'horizonxpert1@gmail.com · +228 92 36 67 89 / +228 98 67 59 20',
  },
  {
    name: 'SEFA GLOBAL SERVICES',
    country: 'Mali',
    ids: 'NINA : 31909194223055R · RCCM : MA.BKO.2019.A.13910 (13/11/2019)',
    address: 'Hamdallaye, Rue 385, Porte 312, Commune IV, Bamako, Mali',
    contact: '+223 70 07 75 81',
  },
];

const LS_DELEGATIONS = 'hx_v6_corporate_delegations';

export default function HxCorporateConsoleLevel1({ locale, onOpenPortalTab }: Props) {
  const fr = locale !== 'en';
  const [delegations, setDelegations] = useState<Delegation[]>([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [scope, setScope] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { data, error } = await getSb()
          .from('hx_corporate_delegations')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data && active) {
          setDelegations(data as Delegation[]);
          return;
        }
      } catch {
        // fallback localStorage
      }
      try {
        const raw = localStorage.getItem(LS_DELEGATIONS);
        if (raw && active) setDelegations(JSON.parse(raw));
      } catch {
        // ignore
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const persistLocal = (next: Delegation[]) => {
    setDelegations(next);
    try {
      localStorage.setItem(LS_DELEGATIONS, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addDelegation = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim()) return;
    const payload = {
      delegate_name: name.trim(),
      role_title: role.trim(),
      scope_description: scope.trim() || 'Suivi institutionnel lecture seule',
      read_only_kpi: true,
      is_active: true,
    };
    try {
      const { data, error } = await getSb()
        .from('hx_corporate_delegations')
        .insert(payload)
        .select('*')
        .single();
      if (!error && data) {
        persistLocal([data as Delegation, ...delegations]);
        setName('');
        setRole('');
        setScope('');
        setStatusMsg(fr ? 'Délégation enregistrée dans Supabase.' : 'Delegation saved to Supabase.');
        return;
      }
    } catch {
      // fallback
    }
    const localItem: Delegation = { id: `local-${Date.now()}`, ...payload };
    persistLocal([localItem, ...delegations]);
    setName('');
    setRole('');
    setScope('');
    setStatusMsg(fr ? 'Délégation enregistrée (mode local — exécutez le SQL V6.0 pour synchroniser).' : 'Saved locally.');
  };

  const removeDelegation = async (id: string) => {
    try {
      if (!id.startsWith('local-')) {
        await getSb().from('hx_corporate_delegations').delete().eq('id', id);
      }
    } catch {
      // ignore
    }
    persistLocal(delegations.filter((d) => d.id !== id));
    setStatusMsg(fr ? 'Délégation supprimée.' : 'Delegation removed.');
  };

  const scrollToEntities = () => {
    document.getElementById('hx-corporate-entities')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #312e81 100%)',
          color: '#ffffff',
          borderRadius: 18,
          padding: 20,
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', color: '#93c5fd', textTransform: 'uppercase' }}>
          <ShieldCheck size={16} /> {fr ? 'Gouvernance 3 Niveaux · 4 Consoles Isolées' : '3-Level Governance · 4 Isolated Consoles'}
        </div>
        <h2 style={{ margin: '8px 0 6px', fontSize: 22, fontWeight: 800 }}>
          {fr ? 'Console Corporate HORIZONXPERT (Niveau 1)' : 'HORIZONXPERT Corporate Console (Level 1)'}
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: 'rgba(255,255,255,0.86)', lineHeight: 1.5 }}>
          {fr
            ? 'Cliquez sur une console ci-dessous pour basculer directement vers le Portail Niveau 2 ou ouvrir les consoles autonomes EQUIPMALL et NENYO (aucune donnée opérationnelle privée n’est mélangée).'
            : 'Click any console card below to switch to Portal Admin Level 2 or open autonomous EQUIPMALL and NENYO consoles.'}
        </p>
      </div>

      {/* 4 Cartes Consoles 100% Cliquables */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
        <button
          type="button"
          onClick={scrollToEntities}
          style={{
            textAlign: 'left',
            background: '#ffffff',
            border: '2px solid #1d4ed8',
            borderTop: '5px solid #1d4ed8',
            borderRadius: 16,
            padding: 16,
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(15,23,42,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#1d4ed8', letterSpacing: '0.06em' }}>NIVEAU 1 · ACTIF</span>
            <CheckCircle2 size={16} color="#1d4ed8" />
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '6px 0 4px' }}>Console Corporate HX</div>
          <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.45 }}>
            Registre entités, marques, domaines, délégations & KPI lecture seule.
          </div>
          <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: '#1d4ed8' }}>
            Voir le registre officiel ↓
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenPortalTab?.('portal-l2')}
          style={{
            textAlign: 'left',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderTop: '5px solid #047857',
            borderRadius: 16,
            padding: 16,
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(15,23,42,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#047857', letterSpacing: '0.06em' }}>NIVEAU 2</span>
            <ArrowUpRight size={16} color="#047857" />
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '6px 0 4px' }}>Admin Portail HX</div>
          <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.45 }}>
            Pages institutionnelles, services, projets, crowdfunding, investissements & SEO.
          </div>
          <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: '#047857' }}>
            Ouvrir l’Admin Portail →
          </div>
        </button>

        <a
          href="https://equipmall-superapp.phattah6.workers.dev/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: 'none',
            textAlign: 'left',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderTop: '5px solid #5422A5',
            borderRadius: 16,
            padding: 16,
            display: 'block',
            boxShadow: '0 4px 14px rgba(15,23,42,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#5422A5', letterSpacing: '0.06em' }}>NIVEAU 3A</span>
            <ExternalLink size={16} color="#5422A5" />
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '6px 0 4px' }}>EQUIPMALL Control Center</div>
          <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.45 }}>
            Console autonome · Base EQUIPMALL-CORE isolée (www.equipementafrique.com, www.africassime.com).
          </div>
          <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: '#5422A5' }}>
            Ouvrir EQUIPMALL (Cloudflare) ↗
          </div>
        </a>

        <a
          href="https://nenyo-sovereign-os.phattah6.workers.dev/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            textDecoration: 'none',
            textAlign: 'left',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderTop: '5px solid #b45309',
            borderRadius: 16,
            padding: 16,
            display: 'block',
            boxShadow: '0 4px 14px rgba(15,23,42,0.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#b45309', letterSpacing: '0.06em' }}>NIVEAU 3B</span>
            <ExternalLink size={16} color="#b45309" />
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '6px 0 4px' }}>NENYO Admin Center</div>
          <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.45 }}>
            Console autonome · OS Territorial Souverain isolé.
          </div>
          <div style={{ marginTop: 10, fontSize: 12, fontWeight: 700, color: '#b45309' }}>
            Ouvrir NENYO (Cloudflare) ↗
          </div>
        </a>
      </div>

      {/* Registre Officiel des Entités */}
      <div
        id="hx-corporate-entities"
        style={{
          background: '#ffffff',
          borderRadius: 16,
          padding: 18,
          border: '1px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Building2 size={18} color="#1e293b" />
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
            {fr ? 'Registre Officiel des Entités Juridiques' : 'Official Legal Entities Registry'}
          </h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
          {OFFICIAL_ENTITIES.map((ent) => (
            <div key={ent.name} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 15, color: '#0f172a' }}>{ent.name}</strong>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: '#dbeafe', color: '#1e40af' }}>
                  {ent.country}
                </span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#334155', marginTop: 6 }}>{ent.ids}</div>
              <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>{ent.address}</div>
              <div style={{ fontSize: 12, color: '#0f766e', marginTop: 4, fontWeight: 600 }}>{ent.contact}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Délégations & Accès Lecture Seule */}
      <div style={{ background: '#ffffff', borderRadius: 16, padding: 18, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Users size={18} color="#1e293b" />
            <h3 style={{ margin: 0, fontSize: 17, fontWeight: 800, color: '#0f172a' }}>
              {fr ? 'Délégations Corporate (KPI Lecture Seule)' : 'Corporate Delegations (Read-Only KPI)'}
            </h3>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#0f766e', background: '#ecfdf5', padding: '4px 10px', borderRadius: 999 }}>
            <Lock size={13} /> Isolation stricte active
          </span>
        </div>

        <form onSubmit={addDelegation} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10, marginBottom: 14 }}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nom du délégué / partenaire"
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
          />
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Fonction (ex: Auditeur, Conseiller)"
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
          />
          <input
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            placeholder="Périmètre (lecture seule)"
            style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: 14 }}
          />
          <button
            type="submit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              background: '#1e3a8a',
              color: '#ffffff',
              border: 'none',
              borderRadius: 10,
              padding: '10px 14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Plus size={16} /> Ajouter
          </button>
        </form>

        {statusMsg && (
          <div style={{ marginBottom: 10, padding: '8px 12px', borderRadius: 10, background: '#ecfdf5', color: '#065f46', fontSize: 13, fontWeight: 600 }}>
            {statusMsg}
          </div>
        )}

        {delegations.length === 0 ? (
          <div style={{ fontSize: 13, color: '#64748b', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Globe2 size={15} /> Aucune délégation externe active. Seul le fondateur administre le niveau Corporate.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 8 }}>
            {delegations.map((d) => (
              <div
                key={d.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: '#0f172a', fontSize: 14 }}>
                    {d.delegate_name} · <span style={{ color: '#1d4ed8' }}>{d.role_title}</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#475569' }}>{d.scope_description} (KPI lecture seule)</div>
                </div>
                <button
                  type="button"
                  onClick={() => removeDelegation(d.id)}
                  style={{
                    background: '#fef2f2',
                    color: '#b91c1c',
                    border: '1px solid #fecaca',
                    borderRadius: 8,
                    padding: '6px 10px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  <Trash2 size={14} /> Retirer
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
