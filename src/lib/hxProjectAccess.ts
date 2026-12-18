export type HxPermissionScope = {
  code: string;
  scope_type: string;
  scope_id: string;
};

export type HxProjectTerritory = {
  scope_type: string;
  scope_id: string;
};

export type HxProjectScope = {
  id: string;
  country_code?: string | null;
  pole_code?: string | null;
  ecosystem_slug?: string | null;
  territories?: HxProjectTerritory[];
};

export type HxProjectAccess = {
  canRead: boolean;
  canReadTerritories: boolean;
  canManageTerritories: boolean;
  canManage: boolean;
  canDelete: boolean;
  canManageMilestones: boolean;
  canManageRisks: boolean;
  canReadFinance: boolean;
  canManageFinance: boolean;
};

const clean = (value: string | null | undefined) => (value ?? '').trim();
const upper = (value: string | null | undefined) => clean(value).toUpperCase();
const lower = (value: string | null | undefined) => clean(value).toLowerCase();

export function hasAnyScopedPermission(scopes: HxPermissionScope[], permissionCode: string): boolean {
  return scopes.some(scope => scope.code === permissionCode);
}

function matchesProjectScope(scope: HxPermissionScope, project: HxProjectScope): boolean {
  if (scope.scope_type === 'global') return true;

  const scopeId = clean(scope.scope_id);
  if (!scopeId) return false;

  if (scope.scope_type === 'project') return lower(scopeId) === lower(project.id);
  if (scope.scope_type === 'country' && upper(scopeId) === upper(project.country_code)) return true;
  if (scope.scope_type === 'pole' && upper(scopeId) === upper(project.pole_code)) return true;
  if (scope.scope_type === 'ecosystem' && lower(scopeId) === lower(project.ecosystem_slug)) return true;

  // Regional and continental project access is derived from the normalized
  // hx_project_territories records returned under the caller's RLS permissions.
  return (project.territories ?? []).some(territory => {
    if (territory.scope_type !== scope.scope_type) return false;
    if (scope.scope_type === 'ecosystem') return lower(territory.scope_id) === lower(scopeId);
    if (scope.scope_type === 'project') return lower(territory.scope_id) === lower(scopeId);
    return upper(territory.scope_id) === upper(scopeId);
  });
}

export function hasProjectPermission(
  scopes: HxPermissionScope[],
  permissionCode: string,
  project: HxProjectScope
): boolean {
  return scopes.some(scope => scope.code === permissionCode && matchesProjectScope(scope, project));
}

export function canCreateProjectInScope(
  scopes: HxPermissionScope[],
  project: Pick<HxProjectScope, 'country_code' | 'pole_code' | 'ecosystem_slug'>
): boolean {
  return scopes.some(scope => {
    if (scope.code !== 'projects.manage') return false;
    if (scope.scope_type === 'global') return true;
    const scopeId = clean(scope.scope_id);
    if (!scopeId) return false;
    if (scope.scope_type === 'country') return !!clean(project.country_code) && upper(scopeId) === upper(project.country_code);
    if (scope.scope_type === 'pole') return !!clean(project.pole_code) && upper(scopeId) === upper(project.pole_code);
    if (scope.scope_type === 'ecosystem') return !!clean(project.ecosystem_slug) && lower(scopeId) === lower(project.ecosystem_slug);
    // Region and continent assignments cannot create a new project until the
    // project-creation form can atomically create its initial territory rows.
    return false;
  });
}

export function getProjectAccess(scopes: HxPermissionScope[], project: HxProjectScope): HxProjectAccess {
  return {
    canRead: hasProjectPermission(scopes, 'projects.view', project)
      || hasProjectPermission(scopes, 'finance.view', project),
    canReadTerritories: hasProjectPermission(scopes, 'projects.view', project)
      || hasProjectPermission(scopes, 'projects.manage', project),
    canManageTerritories: hasProjectPermission(scopes, 'projects.manage', project),
    canManage: hasProjectPermission(scopes, 'projects.manage', project),
    canDelete: hasProjectPermission(scopes, 'projects.delete', project),
    canManageMilestones: hasProjectPermission(scopes, 'projects.milestones.manage', project),
    canManageRisks: hasProjectPermission(scopes, 'projects.risks.manage', project),
    canReadFinance: hasProjectPermission(scopes, 'finance.view', project),
    canManageFinance: hasProjectPermission(scopes, 'finance.manage', project)
  };
}
