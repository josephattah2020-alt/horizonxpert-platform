import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { LoaderCircle, RefreshCw, ShieldCheck, UserMinus, UserPlus } from 'lucide-react';
import { supabase } from '../lib/supabase';

type RoleRecord = {
  id: string;
  code: string;
  name: string;
  is_active: boolean;
};

type RoleAssignment = {
  id: string;
  user_id: string;
  role_id: string;
  scope_type: 'global' | 'continent' | 'country' | 'region' | 'pole' | 'ecosystem' | 'project';
  scope_id: string;
  status: string;
  expires_at: string | null;
  created_at: string;
};

type ScopeType = RoleAssignment['scope_type'];

const copy = {
  fr: {
    title: 'Habilitations multi-rôles',
    description: 'Attribuez plusieurs rôles à un même compte, avec un périmètre et une date d’expiration facultative. Les contrôles finaux restent appliqués par Supabase.',
    role: 'Rôle complémentaire',
    chooseRole: 'Sélectionner un rôle',
    scope: 'Périmètre',
    global: 'Global',
    continent: 'Continent',
    country: 'Pays',
    region: 'Région / préfecture',
    pole: 'Pôle stratégique',
    ecosystem: 'Écosystème',
    project: 'Projet',
    scopeId: 'Identifiant du périmètre',
    scopeHint: 'Ex. : TG, P2, equipmall ou identifiant du projet',
    expires: 'Expiration (facultative)',
    assign: 'Attribuer le rôle',
    assigning: 'Attribution...',
    assignments: 'Rôles attribués',
    none: 'Aucun rôle complémentaire attribué.',
    refresh: 'Actualiser',
    revoke: 'Révoquer',
    revoking: 'Révocation...',
    active: 'Actif',
    expired: 'Expiré',
    revoked: 'Révoqué',
    assigned: 'Rôle attribué.',
    revokedNotice: 'Affectation révoquée.',
    loadError: 'Impossible de charger les rôles et affectations. Vérifiez les migrations RBAC V2 et les droits Super Admin.',
    scopeRequired: 'Un identifiant est requis pour ce périmètre.',
    invalidContinent: 'Le code du continent doit être valide (ex. AFR).',
    invalidCountry: 'Le code pays doit être au format ISO alpha-2 (ex. TG).',
    invalidRegion: 'Le code de la région ou préfecture doit être valide (ex. DANYI).',
    invalidPole: 'Le code du pôle doit être valide (ex. P1).',
    invalidEcosystem: 'Utilisez un identifiant d’écosystème en minuscules, sans espace (ex. equipmall).',
    invalidProject: 'L’identifiant du projet doit être un UUID valide.',
    confirmRevoke: 'Révoquer cette affectation de rôle ?',
    noRoles: 'Aucun rôle complémentaire actif disponible. Vérifiez le registre RBAC.',
    superAdminNote: 'Le rôle Super Administrateur n’est pas proposé ici. Sa gestion reste réservée au mécanisme d’administration principal.',
    profileRequired: 'Attribuez d’abord un profil administrateur principal actif dans le formulaire ci-dessus. Les rôles complémentaires ne remplacent pas le profil d’accès initial.'
  },
  en: {
    title: 'Multi-role access control',
    description: 'Assign multiple roles to one account, with a scope and optional expiry. Supabase remains the final authorization layer.',
    role: 'Additional role',
    chooseRole: 'Select a role',
    scope: 'Scope',
    global: 'Global',
    continent: 'Continent',
    country: 'Country',
    region: 'Region / prefecture',
    pole: 'Strategic pole',
    ecosystem: 'Ecosystem',
    project: 'Project',
    scopeId: 'Scope identifier',
    scopeHint: 'E.g. TG, P2, equipmall or project ID',
    expires: 'Expiry (optional)',
    assign: 'Assign role',
    assigning: 'Assigning...',
    assignments: 'Assigned roles',
    none: 'No additional role assigned.',
    refresh: 'Refresh',
    revoke: 'Revoke',
    revoking: 'Revoking...',
    active: 'Active',
    expired: 'Expired',
    revoked: 'Revoked',
    assigned: 'Role assigned.',
    revokedNotice: 'Assignment revoked.',
    loadError: 'Unable to load roles and assignments. Check RBAC V2 migrations and Super Admin access.',
    scopeRequired: 'An identifier is required for this scope.',
    invalidContinent: 'Enter a valid continent code (e.g. AFR).',
    invalidCountry: 'Country code must use ISO alpha-2 format (e.g. TG).',
    invalidRegion: 'Enter a valid region or prefecture code (e.g. DANYI).',
    invalidPole: 'Enter a valid strategic pole code (e.g. P1).',
    invalidEcosystem: 'Use a lowercase ecosystem identifier without spaces (e.g. equipmall).',
    invalidProject: 'Project identifier must be a valid UUID.',
    confirmRevoke: 'Revoke this role assignment?',
    noRoles: 'No active additional role is available. Check the RBAC registry.',
    superAdminNote: 'The Super Administrator role is not offered here. Its management remains in the primary administrator workflow.',
    profileRequired: 'First assign an active primary administrator profile using the form above. Additional roles do not replace the initial access profile.'
  }
};

function dateLabel(value: string | null, locale: string) {
  if (!value) return '—';
  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function AdminRoleAssignmentManager({
  userId,
  locale,
  hasAdminProfile
}: {
  userId: string;
  locale: string;
  hasAdminProfile: boolean;
}) {
  const t = copy[locale === 'en' ? 'en' : 'fr'];
  const [roles, setRoles] = useState<RoleRecord[]>([]);
  const [assignments, setAssignments] = useState<RoleAssignment[]>([]);
  const [roleId, setRoleId] = useState('');
  const [scopeType, setScopeType] = useState<ScopeType>('global');
  const [scopeId, setScopeId] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    const client = supabase;
    if (!client || !userId || !hasAdminProfile) {
      setRoles([]);
      setAssignments([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const [roleResult, assignmentResult] = await Promise.all([
        client
          .from('hx_admin_roles')
          .select('id,code,name,is_active')
          .eq('is_active', true)
          .neq('code', 'super_admin')
          .order('name', { ascending: true }),
        client
          .from('hx_admin_role_assignments')
          .select('id,user_id,role_id,scope_type,scope_id,status,expires_at,created_at')
          .eq('user_id', userId)
          .eq('status', 'active')
          .order('created_at', { ascending: false })
      ]);

      if (roleResult.error) throw roleResult.error;
      if (assignmentResult.error) throw assignmentResult.error;

      const nextRoles = (roleResult.data ?? []) as RoleRecord[];
      setRoles(nextRoles);
      setAssignments((assignmentResult.data ?? []) as RoleAssignment[]);
      setRoleId(current => nextRoles.some(item => item.id === current) ? current : (nextRoles[0]?.id || ''));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.loadError);
      setRoles([]);
      setAssignments([]);
      setRoleId('');
    } finally {
      setLoading(false);
    }
  }, [userId, hasAdminProfile, t.loadError]);

  useEffect(() => {
    void load();
  }, [load]);

  async function assignRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const client = supabase;
    if (!client || !userId || !roleId || saving) return;

    const rawScopeId = scopeId.trim();
    const normalizedScopeId = scopeType === 'global'
      ? ''
      : ['continent','country','region','pole'].includes(scopeType)
        ? rawScopeId.toUpperCase()
        : rawScopeId.toLowerCase();
    if (scopeType !== 'global' && !normalizedScopeId) {
      setError(t.scopeRequired);
      return;
    }
    if (scopeType === 'continent' && !/^[A-Z][A-Z0-9_-]{1,15}$/.test(normalizedScopeId)) {
      setError(t.invalidContinent);
      return;
    }
    if (scopeType === 'country' && !/^[A-Z]{2}$/.test(normalizedScopeId)) {
      setError(t.invalidCountry);
      return;
    }
    if (scopeType === 'region' && !/^[A-Z][A-Z0-9_-]{1,31}$/.test(normalizedScopeId)) {
      setError(t.invalidRegion);
      return;
    }
    if (scopeType === 'pole' && !/^[A-Z][A-Z0-9_-]{0,15}$/.test(normalizedScopeId)) {
      setError(t.invalidPole);
      return;
    }
    if (scopeType === 'ecosystem' && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedScopeId)) {
      setError(t.invalidEcosystem);
      return;
    }
    if (scopeType === 'project' && !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(normalizedScopeId)) {
      setError(t.invalidProject);
      return;
    }

    setSaving(true);
    setError('');
    setNotice('');
    try {
      const { error: rpcError } = await client.rpc('hx_assign_admin_role', {
        _target_user_id: userId,
        _role_id: roleId,
        _scope_type: scopeType,
        _scope_id: normalizedScopeId,
        _expires_at: expiresAt ? new Date(expiresAt).toISOString() : null
      });
      if (rpcError) throw rpcError;

      setScopeType('global');
      setScopeId('');
      setExpiresAt('');
      setNotice(t.assigned);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.loadError);
    } finally {
      setSaving(false);
    }
  }

  async function revokeRole(assignmentId: string) {
    const client = supabase;
    if (!client || saving || !window.confirm(t.confirmRevoke)) return;

    setSaving(true);
    setError('');
    setNotice('');
    try {
      const { data, error: rpcError } = await client.rpc('hx_revoke_admin_role', {
        _assignment_id: assignmentId
      });
      if (rpcError) throw rpcError;
      if (data === false) throw new Error(t.loadError);
      setNotice(t.revokedNotice);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.loadError);
    } finally {
      setSaving(false);
    }
  }

  if (!userId) return null;

  return (
    <section className="hx-rbac-panel" aria-labelledby="hx-rbac-title">
      <div className="hx-rbac-heading">
        <div>
          <span className="hx-admin-kicker">RBAC V2 · SUPER ADMIN</span>
          <h3 id="hx-rbac-title">{t.title}</h3>
          <p>{t.description}</p>
        </div>
        <ShieldCheck size={23} aria-hidden="true" />
      </div>

      {error && <p className="hx-admin-error" role="alert">{error}</p>}
      {notice && <p className="hx-admin-success" role="status">{notice}</p>}

      {!hasAdminProfile ? (
        <p className="hx-rbac-warning" role="note">{t.profileRequired}</p>
      ) : (
      <>
      <form className="hx-rbac-form" onSubmit={assignRole}>
        <div className="hx-rbac-field">
          <label htmlFor="hx-rbac-role">{t.role}</label>
          <select
            id="hx-rbac-role"
            value={roleId}
            onChange={event => setRoleId(event.target.value)}
            disabled={loading || saving || roles.length === 0}
            required
          >
            <option value="">{t.chooseRole}</option>
            {roles.map(item => (
              <option key={item.id} value={item.id}>{item.name} ({item.code})</option>
            ))}
          </select>
        </div>

        <div className="hx-rbac-field">
          <label htmlFor="hx-rbac-scope">{t.scope}</label>
          <select
            id="hx-rbac-scope"
            value={scopeType}
            onChange={event => {
              const next = event.target.value as ScopeType;
              setScopeType(next);
              if (next === 'global') setScopeId('');
            }}
            disabled={saving}
          >
            <option value="global">{t.global}</option>
            <option value="continent">{t.continent}</option>
            <option value="country">{t.country}</option>
            <option value="region">{t.region}</option>
            <option value="pole">{t.pole}</option>
            <option value="ecosystem">{t.ecosystem}</option>
            <option value="project">{t.project}</option>
          </select>
        </div>

        {scopeType !== 'global' && (
          <div className="hx-rbac-field">
            <label htmlFor="hx-rbac-scope-id">{t.scopeId}</label>
            <input
              id="hx-rbac-scope-id"
              value={scopeId}
              onChange={event => setScopeId(event.target.value)}
              placeholder={t.scopeHint}
              maxLength={160}
              required
              disabled={saving}
            />
          </div>
        )}

        <div className="hx-rbac-field">
          <label htmlFor="hx-rbac-expiry">{t.expires}</label>
          <input
            id="hx-rbac-expiry"
            type="datetime-local"
            value={expiresAt}
            onChange={event => setExpiresAt(event.target.value)}
            disabled={saving}
          />
        </div>

        <button className="hx-admin-primary" type="submit" disabled={loading || saving || !roleId}>
          {saving ? <LoaderCircle className="hx-spin" size={16} /> : <UserPlus size={16} />}
          {saving ? t.assigning : t.assign}
        </button>
        <button className="hx-admin-secondary" type="button" onClick={() => void load()} disabled={loading || saving}>
          {loading ? <LoaderCircle className="hx-spin" size={16} /> : <RefreshCw size={16} />}
          {t.refresh}
        </button>
      </form>

      <p className="hx-rbac-note">{t.superAdminNote}</p>

      <div className="hx-rbac-list-heading">
        <strong>{t.assignments}</strong>
        <span>{assignments.length}</span>
      </div>

      {loading ? (
        <p className="hx-admin-muted">{t.assigning}</p>
      ) : roles.length === 0 ? (
        <p className="hx-admin-empty">{t.noRoles}</p>
      ) : assignments.length === 0 ? (
        <p className="hx-admin-empty">{t.none}</p>
      ) : (
        <div className="hx-rbac-assignment-list">
          {assignments.map(assignment => {
            const assignedRole = roles.find(item => item.id === assignment.role_id);
            const expired = !!assignment.expires_at && new Date(assignment.expires_at).getTime() <= Date.now();
            const scopeLabel = assignment.scope_type === 'global'
              ? t.global
              : `${assignment.scope_type}: ${assignment.scope_id}`;
            return (
              <article className="hx-rbac-assignment" key={assignment.id}>
                <div className="hx-rbac-assignment-main">
                  <strong>{assignedRole?.name ?? assignment.role_id}</strong>
                  <span>{scopeLabel}</span>
                  <small>{t.expires}: {dateLabel(assignment.expires_at, locale)}</small>
                </div>
                <div className="hx-rbac-assignment-actions">
                  <span className={expired ? 'hx-rbac-expired' : 'hx-rbac-active'}>
                    {expired ? t.expired : t.active}
                  </span>
                  <button type="button" className="hx-rbac-revoke" onClick={() => void revokeRole(assignment.id)} disabled={saving}>
                    {saving ? <LoaderCircle className="hx-spin" size={14} /> : <UserMinus size={14} />}
                    {saving ? t.revoking : t.revoke}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
      </>
      )}
    </section>
  );
}
