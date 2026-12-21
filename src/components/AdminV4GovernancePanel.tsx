import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { FolderLock, Layers3, Mail, Plus, RefreshCw, ShieldCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { V4_INVESTOR_INSTRUMENTS, V4_PROJECT_STATUSES, type V4ProjectStatus } from '../lib/v4Portfolio';

type ProjectRow = {
  id: string;
  slug: string;
  title_fr: string;
  pillar_fr: string;
  pillar_slug: string;
  status: V4ProjectStatus;
  geography: string;
  summary_fr: string;
  is_public: boolean;
  display_order: number;
};

type DataRoomRequestRow = {
  id: string;
  full_name: string;
  organization: string;
  email: string;
  phone: string | null;
  country: string | null;
  financing_instrument: string;
  requested_documents: string[];
  project_slug: string | null;
  message: string;
  nda_signed: boolean;
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'revoked';
  created_at: string;
};

type ContactRow = {
  id: string;
  full_name: string;
  email: string;
  topic: string;
  message: string;
  status: 'new' | 'in_progress' | 'answered' | 'archived';
  created_at: string;
};

export default function AdminV4GovernancePanel({ locale }: { locale: string }) {
  const fr = locale === 'fr';
  const [subTab, setSubTab] = useState<'projects' | 'dataroom' | 'contacts'>('projects');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [requests, setRequests] = useState<DataRoomRequestRow[]>([]);
  const [contacts, setContacts] = useState<ContactRow[]>([]);

  // New project quick form
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newPillar, setNewPillar] = useState('Commerce & marchés');
  const [newStatus, setNewStatus] = useState<V4ProjectStatus>('study');
  const [newGeo, setNewGeo] = useState('Lomé, Togo');
  const [newSummary, setNewSummary] = useState('');

  const loadAll = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setFeedback('');
    try {
      const [pRes, rRes, cRes] = await Promise.all([
        supabase
          .from('hx_v4_projects')
          .select('id,slug,title_fr,pillar_fr,pillar_slug,status,geography,summary_fr,is_public,display_order')
          .order('display_order', { ascending: true }),
        supabase
          .from('hx_v4_dataroom_requests')
          .select('id,full_name,organization,email,phone,country,financing_instrument,requested_documents,project_slug,message,nda_signed,status,created_at')
          .order('created_at', { ascending: false }),
        supabase
          .from('hx_v4_contact_messages')
          .select('id,full_name,email,topic,message,status,created_at')
          .order('created_at', { ascending: false }),
      ]);
      if (pRes.data) setProjects(pRes.data as ProjectRow[]);
      if (rRes.data) setRequests(rRes.data as DataRoomRequestRow[]);
      if (cRes.data) setContacts(cRes.data as ContactRow[]);
    } catch {
      setFeedback(fr ? 'Erreur lors du chargement des tables V4.' : 'Failed to load V4 tables.');
    } finally {
      setLoading(false);
    }
  }, [fr]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  async function updateProjectStatus(id: string, status: V4ProjectStatus) {
    if (!supabase) return;
    const { error } = await supabase.from('hx_v4_projects').update({ status, updated_at: new Date().toISOString() }).eq('id', id);
    if (!error) {
      setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
      setFeedback(fr ? 'Statut du projet mis à jour.' : 'Project status updated.');
    }
  }

  async function toggleProjectPublic(id: string, current: boolean) {
    if (!supabase) return;
    const { error } = await supabase.from('hx_v4_projects').update({ is_public: !current, updated_at: new Date().toISOString() }).eq('id', id);
    if (!error) {
      setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, is_public: !current } : p)));
    }
  }

  async function createProject(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !newTitle.trim() || !newSummary.trim()) return;
    const slug = (newSlug.trim() || newTitle.trim())
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const { error } = await supabase.from('hx_v4_projects').insert({
      slug,
      title_fr: newTitle.trim(),
      title_en: newTitle.trim(),
      pillar_slug: 'global-trade',
      pillar_fr: newPillar,
      pillar_en: newPillar,
      status: newStatus,
      geography: newGeo.trim() || 'Lomé, Togo',
      summary_fr: newSummary.trim(),
      summary_en: newSummary.trim(),
      is_public: true,
      display_order: (projects.length + 1) * 10,
    });
    if (error) {
      setFeedback(error.message);
      return;
    }
    setNewTitle('');
    setNewSlug('');
    setNewSummary('');
    setFeedback(fr ? 'Projet ajouté au portefeuille V4.' : 'Project added to V4 portfolio.');
    void loadAll();
  }

  async function updateDataRoomRequest(id: string, patch: Partial<Pick<DataRoomRequestRow, 'status' | 'nda_signed'>>) {
    if (!supabase) return;
    const { error } = await supabase
      .from('hx_v4_dataroom_requests')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('id', id);
    if (!error) {
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
      setFeedback(fr ? 'Demande Data Room mise à jour.' : 'Data Room request updated.');
    }
  }

  async function updateContactStatus(id: string, status: ContactRow['status']) {
    if (!supabase) return;
    const { error } = await supabase.from('hx_v4_contact_messages').update({ status }).eq('id', id);
    if (!error) {
      setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    }
  }

  function instrumentLabel(code: string) {
    const found = V4_INVESTOR_INSTRUMENTS.find((i) => i.code === code);
    return found ? (fr ? found.titleFr : found.titleEn) : code;
  }

  return (
    <section className="hx-admin-data-panel" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="hx-admin-section-heading" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div>
          <span className="hx-admin-kicker">HORIZONXPERT V4 · GOUVERNANCE & DATA ROOM</span>
          <h2>{fr ? 'Pilotage Projets V4, Investisseurs & Contacts' : 'V4 Projects, Investors & Contacts Control'}</h2>
        </div>
        <button type="button" className="hx-admin-secondary" onClick={() => void loadAll()} disabled={loading}>
          <RefreshCw size={15} className={loading ? 'hx-spin' : ''} /> {fr ? 'Actualiser' : 'Refresh'}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        <button
          type="button"
          className={subTab === 'projects' ? 'hx-admin-primary' : 'hx-admin-secondary'}
          onClick={() => setSubTab('projects')}
        >
          <Layers3 size={15} /> {fr ? 'Projets V4' : 'V4 Projects'} ({projects.length})
        </button>
        <button
          type="button"
          className={subTab === 'dataroom' ? 'hx-admin-primary' : 'hx-admin-secondary'}
          onClick={() => setSubTab('dataroom')}
        >
          <FolderLock size={15} /> {fr ? 'Demandes Data Room' : 'Data Room Requests'} ({requests.length})
        </button>
        <button
          type="button"
          className={subTab === 'contacts' ? 'hx-admin-primary' : 'hx-admin-secondary'}
          onClick={() => setSubTab('contacts')}
        >
          <Mail size={15} /> {fr ? 'Messages Contact' : 'Contact Messages'} ({contacts.length})
        </button>
      </div>

      {feedback && (
        <p className="hx-admin-success" role="status" style={{ margin: 0 }}>
          <ShieldCheck size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {feedback}
        </p>
      )}

      {subTab === 'projects' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <form
            onSubmit={createProject}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
              gap: 10,
              padding: 16,
              borderRadius: 12,
              background: '#F6F4EF',
              border: '1px solid #DCE2E9',
            }}
          >
            <input
              required
              placeholder={fr ? 'Titre du nouveau projet *' : 'New project title *'}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <input
              placeholder={fr ? 'Slug (optionnel)' : 'Slug (optional)'}
              value={newSlug}
              onChange={(e) => setNewSlug(e.target.value)}
            />
            <input
              placeholder={fr ? 'Pôle stratégique' : 'Strategic pillar'}
              value={newPillar}
              onChange={(e) => setNewPillar(e.target.value)}
            />
            <select value={newStatus} onChange={(e) => setNewStatus(e.target.value as V4ProjectStatus)}>
              {V4_PROJECT_STATUSES.map((st) => (
                <option key={st.code} value={st.code}>
                  {st.order}. {fr ? st.labelFr : st.labelEn}
                </option>
              ))}
            </select>
            <input placeholder={fr ? 'Zone géographique' : 'Geography'} value={newGeo} onChange={(e) => setNewGeo(e.target.value)} />
            <input
              required
              placeholder={fr ? 'Résumé factuel court *' : 'Short factual summary *'}
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
            />
            <button type="submit" className="hx-admin-primary">
              <Plus size={15} /> {fr ? 'Ajouter au portefeuille' : 'Add project'}
            </button>
          </form>

          <div style={{ display: 'grid', gap: 12 }}>
            {projects.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: 14,
                  borderRadius: 12,
                  border: '1px solid #DCE2E9',
                  background: '#FFFFFF',
                }}
              >
                <div style={{ flex: '1 1 280px' }}>
                  <strong style={{ color: '#071B3A' }}>{p.title_fr}</strong>
                  <div style={{ fontSize: 12.5, color: '#667386', marginTop: 2 }}>
                    {p.pillar_fr} · {p.geography} · <code>{p.slug}</code>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <select
                    aria-label={fr ? 'Statut officiel V4' : 'Official V4 status'}
                    value={p.status}
                    onChange={(e) => void updateProjectStatus(p.id, e.target.value as V4ProjectStatus)}
                  >
                    {V4_PROJECT_STATUSES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.order}. {fr ? st.labelFr : st.labelEn}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="hx-admin-secondary" onClick={() => void toggleProjectPublic(p.id, p.is_public)}>
                    {p.is_public ? (fr ? 'Public ✓' : 'Public ✓') : fr ? 'Masqué' : 'Hidden'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'dataroom' && (
        <div style={{ display: 'grid', gap: 12 }}>
          {requests.length === 0 ? (
            <p className="hx-admin-empty">
              {fr ? 'Aucune demande investisseur ou Data Room enregistrée pour le moment.' : 'No investor or Data Room requests yet.'}
            </p>
          ) : (
            requests.map((r) => (
              <div
                key={r.id}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  border: '1px solid #DCE2E9',
                  background: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
                  <div>
                    <strong style={{ color: '#071B3A' }}>
                      {r.full_name} — {r.organization}
                    </strong>
                    <div style={{ fontSize: 12.5, color: '#667386' }}>
                      {r.email} {r.phone ? `· ${r.phone}` : ''} {r.country ? `· ${r.country}` : ''}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                    <button
                      type="button"
                      className={r.nda_signed ? 'hx-admin-primary' : 'hx-admin-secondary'}
                      onClick={() => void updateDataRoomRequest(r.id, { nda_signed: !r.nda_signed })}
                    >
                      {r.nda_signed ? 'NDA ✓' : 'NDA en attente'}
                    </button>
                    <select
                      value={r.status}
                      onChange={(e) =>
                        void updateDataRoomRequest(r.id, { status: e.target.value as DataRoomRequestRow['status'] })
                      }
                    >
                      <option value="pending">{fr ? 'En attente' : 'Pending'}</option>
                      <option value="under_review">{fr ? 'En étude' : 'Under review'}</option>
                      <option value="approved">{fr ? 'Accès approuvé' : 'Approved'}</option>
                      <option value="rejected">{fr ? 'Refusé' : 'Rejected'}</option>
                      <option value="revoked">{fr ? 'Révoqué' : 'Revoked'}</option>
                    </select>
                  </div>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#087C68' }}>
                  {instrumentLabel(r.financing_instrument)}
                  {r.project_slug ? ` · Projet : ${r.project_slug}` : ''}
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: '#293647' }}>{r.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === 'contacts' && (
        <div style={{ display: 'grid', gap: 12 }}>
          {contacts.length === 0 ? (
            <p className="hx-admin-empty">
              {fr ? 'Aucun message de contact institutionnel reçu pour le moment.' : 'No institutional contact messages yet.'}
            </p>
          ) : (
            contacts.map((c) => (
              <div
                key={c.id}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  border: '1px solid #DCE2E9',
                  background: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
                  <div>
                    <strong style={{ color: '#071B3A' }}>{c.topic}</strong>
                    <div style={{ fontSize: 12.5, color: '#667386' }}>
                      {c.full_name} · {c.email}
                    </div>
                  </div>
                  <select
                    value={c.status}
                    onChange={(e) => void updateContactStatus(c.id, e.target.value as ContactRow['status'])}
                  >
                    <option value="new">{fr ? 'Nouveau' : 'New'}</option>
                    <option value="in_progress">{fr ? 'En cours' : 'In progress'}</option>
                    <option value="answered">{fr ? 'Répondu' : 'Answered'}</option>
                    <option value="archived">{fr ? 'Archivé' : 'Archived'}</option>
                  </select>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: '#293647' }}>{c.message}</p>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
