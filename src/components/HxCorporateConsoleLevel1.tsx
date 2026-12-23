import { useState } from 'react';
import { Building2, ExternalLink, Globe2, Lock, ShieldCheck, UserCheck } from 'lucide-react';

interface BrandEcosystem {
  id: string;
  name: string;
  level: string;
  entity: string;
  officialUrl: string;
  legacyDomains?: string[];
  governance: string;
  dataBoundary: string;
  status: 'Actif Production' | 'Entité Légale';
}

interface CorporateDelegation {
  id: string;
  delegateName: string;
  role: string;
  scope: string;
  readOnlyKpi: boolean;
  createdAt: string;
}

const OFFICIAL_ECOSYSTEMS: BrandEcosystem[] = [
  {
    id: 'hx-corporate',
    name: 'HORIZONXPERT (Maison Mère & Portail)',
    level: 'Niveau 1 & Niveau 2',
    entity: 'HORIZONXPERT · RCCM TG-LFW-01-2025-A10-00914 · NIF 1002020014 (Lomé, Togo)',
    officialUrl: 'https://horizonxpert-portal.phattah6.workers.dev/',
    governance: 'Console Corporate (N1) + Admin Portail Institutionnel (N2)',
    dataBoundary: 'Données institutionnelles groupe, registre marques/domaines, projets & partenariats.',
    status: 'Actif Production',
  },
  {
    id: 'sefa-mali',
    name: 'SEFA GLOBAL SERVICES (Entité Mali)',
    level: 'Entité Opérationnelle Affiliée',
    entity: 'NINA 31909194223055R · RCCM MA.BKO.2019.A.13910 · Hamdallaye, Bamako, Mali (+223 70 07 75 81)',
    officialUrl: 'https://horizonxpert-portal.phattah6.workers.dev/',
    governance: 'Rattachement institutionnel & commerce régional Mali',
    dataBoundary: 'Périmètre comptable et commercial propre au Mali.',
    status: 'Entité Légale',
  },
  {
    id: 'equipmall',
    name: 'EQUIPMALL (Écosystème Commerce & Industrie)',
    level: 'Niveau 3A — Console Indépendante',
    entity: 'Base isolée EQUIPMALL-CORE · 10 Marketplaces · 45 Modules Admin',
    officialUrl: 'https://equipmall-superapp.phattah6.workers.dev/',
    legacyDomains: ['www.equipementafrique.com', 'www.africassime.com'],
    governance: 'EQUIPMALL Control Center (administration totalement autonome)',
    dataBoundary: 'Isolation stricte : aucun accès automatique aux commandes, vendeurs, stocks ou clients privés depuis HorizonXpert.',
    status: 'Actif Production',
  },
  {
    id: 'nenyo',
    name: 'NENYO (OS Territorial Souverain)',
    level: 'Niveau 3B — Console Indépendante',
    entity: 'Plateforme Souveraine Territoriale (ex-DanyiConnect)',
    officialUrl: 'https://nenyo-sovereign-os.phattah6.workers.dev/',
    governance: 'NENYO Administration Center (administration totalement autonome)',
    dataBoundary: 'Isolation stricte : aucun accès automatique aux données citoyennes ou territoriales privées depuis HorizonXpert.',
    status: 'Actif Production',
  },
];

const DELEGATIONS_STORAGE_KEY = 'hx_l1_corporate_delegations_v5_5';

function loadDelegations(): CorporateDelegation[] {
  try {
    const raw = localStorage.getItem(DELEGATIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [
    {
      id: 'del-founder',
      delegateName: 'Sefa Kossi Joseph ATTAH',
      role: 'Fondateur · Gouvernance Corporate N1',
      scope: 'HORIZONXPERT Groupe (Registre Marques, Domaines & KPI Lecture Seule)',
      readOnlyKpi: true,
      createdAt: '2026-12-23',
    },
  ];
}

export default function HxCorporateConsoleLevel1({ locale = 'fr' }: { locale?: string }) {
  const isFr = locale !== 'en';
  const [delegations, setDelegations] = useState<CorporateDelegation[]>(loadDelegations);
  const [delegateName, setDelegateName] = useState('');
  const [delegateRole, setDelegateRole] = useState('Directeur Gouvernance / Auditeur');
  const [delegateScope, setDelegateScope] = useState('HORIZONXPERT Corporate (KPI Lecture Seule)');
  const [notice, setNotice] = useState('');

  const addDelegation = () => {
    if (!delegateName.trim()) {
      setNotice(isFr ? 'Indiquez le nom complet du délégataire.' : 'Enter the delegate full name.');
      return;
    }
    const next: CorporateDelegation[] = [
      {
        id: `del-${Date.now()}`,
        delegateName: delegateName.trim(),
        role: delegateRole.trim() || 'Auditeur Corporate',
        scope: delegateScope.trim() || 'KPI Lecture Seule',
        readOnlyKpi: true,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...delegations,
    ];
    setDelegations(next);
    try {
      localStorage.setItem(DELEGATIONS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setDelegateName('');
    setNotice(isFr ? 'Délégation Corporate enregistrée (périmètre lecture seule garanti).' : 'Corporate delegation recorded (read-only boundary enforced).');
  };

  const revokeDelegation = (id: string) => {
    const next = delegations.filter((d) => d.id !== id);
    setDelegations(next);
    try {
      localStorage.setItem(DELEGATIONS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setNotice(isFr ? 'Délégation révoquée.' : 'Delegation revoked.');
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {/* En-tête Niveau 1 */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 58%, #312e81 100%)',
          color: '#ffffff',
          borderRadius: 16,
          padding: 20,
          borderBottom: '3px solid #f59e0b',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 800, letterSpacing: 0.8, opacity: 0.9 }}>
          <ShieldCheck size={16} />
          {isFr ? 'NIVEAU 1 · CONSOLE CORPORATE GROUPE HORIZONXPERT' : 'LEVEL 1 · HORIZONXPERT CORPORATE CONSOLE'}
        </div>
        <h2 style={{ margin: '8px 0 6px', fontSize: 22, fontWeight: 900 }}>
          {isFr ? 'Gouvernance Groupe, Registre des Marques & Isolation 4 Consoles' : 'Group Governance, Brand Registry & 4-Console Isolation'}
        </h2>
        <p style={{ margin: 0, fontSize: 13.5, opacity: 0.92, lineHeight: 1.5 }}>
          {isFr
            ? 'Supervision institutionnelle des entités, domaines officiels, délégations et indicateurs consolidés en lecture seule. Aucun accès automatique aux données opérationnelles privées des écosystèmes autonomes EQUIPMALL et NENYO.'
            : 'Institutional supervision of legal entities, official domains, delegations, and read-only consolidated KPIs. Zero automatic access to private operational data of autonomous EQUIPMALL and NENYO ecosystems.'}
        </p>
      </div>

      {/* Synthèse Architecture 3 Niveaux / 4 Consoles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
        {[
          { k: 'Niveau 1', t: 'Console Corporate HX', d: 'Registre marques, domaines, délégations & KPI lecture seule', c: '#1e3a8a' },
          { k: 'Niveau 2', t: 'Admin Portail HX', d: 'Pages institutionnelles, services, projets, investissements & actus', c: '#0f766e' },
          { k: 'Niveau 3A', t: 'EQUIPMALL Control Center', d: 'Console autonome · Base EQUIPMALL-CORE isolée', c: '#30106b' },
          { k: 'Niveau 3B', t: 'NENYO Admin Center', d: 'Console autonome · OS Territorial Souverain isolé', c: '#7c2d12' },
        ].map((item) => (
          <div
            key={item.k}
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderTop: `3px solid ${item.c}`,
              borderRadius: 12,
              padding: 14,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: item.c, textTransform: 'uppercase' }}>{item.k}</div>
            <div style={{ fontSize: 14.5, fontWeight: 900, color: '#0f172a', marginTop: 4 }}>{item.t}</div>
            <div style={{ fontSize: 12, color: '#475569', marginTop: 4, lineHeight: 1.4 }}>{item.d}</div>
          </div>
        ))}
      </div>

      {/* Registre Officiel des Entités, Marques & Domaines */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 14, padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Building2 size={18} color="#1e3a8a" />
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: '#0f172a' }}>
            {isFr ? 'Registre Officiel des Entités, Marques & Domaines' : 'Official Entities, Brands & Domains Registry'}
          </h3>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {OFFICIAL_ECOSYSTEMS.map((eco) => (
            <div
              key={eco.id}
              style={{
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                padding: 14,
                background: '#f8fafc',
                display: 'grid',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: 900, fontSize: 14.5, color: '#0f172a' }}>{eco.name}</span>
                  <span
                    style={{
                      marginLeft: 8,
                      fontSize: 11,
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: 999,
                      background: '#dbeafe',
                      color: '#1e40af',
                    }}
                  >
                    {eco.level}
                  </span>
                </div>
                <a
                  href={eco.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 12,
                    fontWeight: 800,
                    color: '#1e3a8a',
                    textDecoration: 'none',
                  }}
                >
                  <Globe2 size={14} /> Ouvrir la plateforme <ExternalLink size={12} />
                </a>
              </div>
              <div style={{ fontSize: 12.5, color: '#334155' }}>{eco.entity}</div>
              {eco.legacyDomains && eco.legacyDomains.length > 0 && (
                <div style={{ fontSize: 12, color: '#475569' }}>
                  <strong>Domaines historiques rattachés :</strong> {eco.legacyDomains.join(' · ')}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#0f766e', fontWeight: 700 }}>
                <Lock size={13} /> {eco.dataBoundary}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registre des Délégations Corporate */}
      <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: 14, padding: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <UserCheck size={18} color="#1e3a8a" />
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 900, color: '#0f172a' }}>
            {isFr ? 'Délégations & Mandats Corporate (Périmètre Lecture Seule KPI)' : 'Corporate Delegations (Read-Only KPI Scope)'}
          </h3>
        </div>
        {notice && (
          <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1e40af', padding: '8px 12px', borderRadius: 10, fontSize: 12.5, fontWeight: 700, marginBottom: 10 }}>
            {notice}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8, marginBottom: 12 }}>
          <input
            value={delegateName}
            onChange={(e) => setDelegateName(e.target.value)}
            placeholder="Nom complet du délégataire"
            style={{ padding: 9, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
          />
          <input
            value={delegateRole}
            onChange={(e) => setDelegateRole(e.target.value)}
            placeholder="Fonction / Mandat"
            style={{ padding: 9, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
          />
          <input
            value={delegateScope}
            onChange={(e) => setDelegateScope(e.target.value)}
            placeholder="Périmètre autorisé"
            style={{ padding: 9, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 13 }}
          />
          <button
            type="button"
            onClick={addDelegation}
            style={{
              background: '#1e3a8a',
              color: '#ffffff',
              border: 'none',
              borderRadius: 8,
              padding: '9px 14px',
              fontWeight: 800,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            + Accorder mandat N1
          </button>
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          {delegations.map((d) => (
            <div
              key={d.id}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                padding: 10,
                borderRadius: 10,
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: 13.5, color: '#0f172a' }}>
                  {d.delegateName} <span style={{ fontWeight: 600, color: '#475569' }}>· {d.role}</span>
                </div>
                <div style={{ fontSize: 12, color: '#64748b' }}>
                  {d.scope} · Depuis {d.createdAt}
                </div>
              </div>
              {d.id !== 'del-founder' && (
                <button
                  type="button"
                  onClick={() => revokeDelegation(d.id)}
                  style={{
                    background: '#fee2e2',
                    color: '#991b1b',
                    border: '1px solid #fecaca',
                    borderRadius: 8,
                    padding: '5px 10px',
                    fontSize: 11.5,
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  Révoquer
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
