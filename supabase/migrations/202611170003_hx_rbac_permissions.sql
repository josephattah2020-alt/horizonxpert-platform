begin;

-- HORIZONXPERT RBAC V2
-- Additive role/permission layer. Legacy hx_admin_profiles.role remains supported.

create table if not exists public.hx_admin_roles (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  name text not null,
  description text not null default '',
  translations jsonb not null default '{}'::jsonb,
  is_system boolean not null default false,
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hx_permissions (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  module text not null,
  name text not null,
  description text not null default '',
  is_system boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.hx_role_permissions (
  role_id uuid not null references public.hx_admin_roles(id) on delete cascade,
  permission_id uuid not null references public.hx_permissions(id) on delete cascade,
  granted_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (role_id, permission_id)
);

create table if not exists public.hx_admin_role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role_id uuid not null references public.hx_admin_roles(id) on delete cascade,
  scope_type text not null default 'global',
  scope_id text not null default '',
  status text not null default 'active',
  assigned_by uuid references auth.users(id) on delete set null,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists hx_admin_roles_code_uidx
  on public.hx_admin_roles(code);
create unique index if not exists hx_permissions_code_uidx
  on public.hx_permissions(code);
create index if not exists hx_role_permissions_permission_idx
  on public.hx_role_permissions(permission_id);
create index if not exists hx_admin_role_assignments_user_status_idx
  on public.hx_admin_role_assignments(user_id, status);
create index if not exists hx_admin_role_assignments_role_scope_idx
  on public.hx_admin_role_assignments(role_id, scope_type, scope_id);

-- Timestamp management. Existing trigger names are replaced safely.
drop trigger if exists hx_admin_roles_touch_updated_at on public.hx_admin_roles;
create trigger hx_admin_roles_touch_updated_at
before update on public.hx_admin_roles
for each row execute function public.hx_touch_updated_at();

drop trigger if exists hx_admin_role_assignments_touch_updated_at on public.hx_admin_role_assignments;
create trigger hx_admin_role_assignments_touch_updated_at
before update on public.hx_admin_role_assignments
for each row execute function public.hx_touch_updated_at();

alter table public.hx_admin_roles enable row level security;
alter table public.hx_permissions enable row level security;
alter table public.hx_role_permissions enable row level security;
alter table public.hx_admin_role_assignments enable row level security;

drop policy if exists hx_admin_roles_select on public.hx_admin_roles;
create policy hx_admin_roles_select on public.hx_admin_roles
for select to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_admin_roles_manage on public.hx_admin_roles;
create policy hx_admin_roles_manage on public.hx_admin_roles
for all to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]))
with check (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_permissions_select on public.hx_permissions;
create policy hx_permissions_select on public.hx_permissions
for select to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_permissions_manage on public.hx_permissions;
create policy hx_permissions_manage on public.hx_permissions
for all to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]))
with check (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_role_permissions_select on public.hx_role_permissions;
create policy hx_role_permissions_select on public.hx_role_permissions
for select to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_role_permissions_manage on public.hx_role_permissions;
create policy hx_role_permissions_manage on public.hx_role_permissions
for all to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]))
with check (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_admin_role_assignments_select on public.hx_admin_role_assignments;
create policy hx_admin_role_assignments_select on public.hx_admin_role_assignments
for select to authenticated
using (
  user_id = (select auth.uid())
  or public.hx_has_admin_role(array['super_admin']::text[])
);

drop policy if exists hx_admin_role_assignments_manage on public.hx_admin_role_assignments;
create policy hx_admin_role_assignments_manage on public.hx_admin_role_assignments
for all to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]))
with check (public.hx_has_admin_role(array['super_admin']::text[]));

revoke all on public.hx_admin_roles, public.hx_permissions,
  public.hx_role_permissions, public.hx_admin_role_assignments
  from anon, authenticated;
grant select, insert, update, delete on public.hx_admin_roles,
  public.hx_permissions, public.hx_role_permissions,
  public.hx_admin_role_assignments to authenticated;

-- The function remains compatible with legacy role profiles and also supports
-- time-limited global role assignments. Scoped permissions are checked by hx_has_permission.
create or replace function public.hx_has_admin_role(_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.hx_admin_profiles p
    where p.user_id = (select auth.uid())
      and p.status = 'active'
      and p.role = any(_roles)
  )
  or exists (
    select 1
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    where a.user_id = (select auth.uid())
      and a.status = 'active'
      and a.scope_type = 'global'
      and (a.expires_at is null or a.expires_at > now())
      and r.is_active = true
      and r.code = any(_roles)
  );
$function$;

create or replace function public.hx_has_permission(
  _permission_code text,
  _scope_type text,
  _scope_id text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  with active_roles as (
    select p.role as code, 'global'::text as scope_type, ''::text as scope_id
    from public.hx_admin_profiles p
    where p.user_id = (select auth.uid())
      and p.status = 'active'
    union all
    select r.code, a.scope_type, a.scope_id
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    where a.user_id = (select auth.uid())
      and a.status = 'active'
      and (a.expires_at is null or a.expires_at > now())
      and r.is_active = true
  )
  select exists (
    select 1
    from active_roles ar
    join public.hx_admin_roles r on r.code = ar.code and r.is_active = true
    join public.hx_role_permissions rp on rp.role_id = r.id
    join public.hx_permissions p on p.id = rp.permission_id and p.is_active = true
    where p.code = _permission_code
      and (
        ar.scope_type = 'global'
        or (
          ar.scope_type = coalesce(_scope_type, '')
          and ar.scope_id = coalesce(_scope_id, '')
        )
      )
  );
$function$;

create or replace function public.hx_my_admin_capabilities()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $function$
  with active_roles as (
    select p.role as code, 'global'::text as scope_type, ''::text as scope_id
    from public.hx_admin_profiles p
    where p.user_id = (select auth.uid())
      and p.status = 'active'
    union all
    select r.code, a.scope_type, a.scope_id
    from public.hx_admin_role_assignments a
    join public.hx_admin_roles r on r.id = a.role_id
    where a.user_id = (select auth.uid())
      and a.status = 'active'
      and (a.expires_at is null or a.expires_at > now())
      and r.is_active = true
  ),
  effective_permissions as (
    select distinct p.code
    from active_roles ar
    join public.hx_admin_roles r on r.code = ar.code and r.is_active = true
    join public.hx_role_permissions rp on rp.role_id = r.id
    join public.hx_permissions p on p.id = rp.permission_id and p.is_active = true
    where ar.scope_type = 'global'
  )
  select pg_catalog.jsonb_build_object(
    'is_admin', exists(select 1 from active_roles),
    'roles', coalesce((select pg_catalog.jsonb_agg(distinct code) from active_roles), '[]'::jsonb),
    'permissions', coalesce((select pg_catalog.jsonb_agg(code order by code) from effective_permissions), '[]'::jsonb)
  );
$function$;

revoke all on function public.hx_has_admin_role(text[]) from public;
revoke all on function public.hx_has_permission(text,text,text) from public;
revoke all on function public.hx_my_admin_capabilities() from public;
grant execute on function public.hx_has_admin_role(text[]) to authenticated;
grant execute on function public.hx_has_permission(text,text,text) to authenticated;
grant execute on function public.hx_my_admin_capabilities() to authenticated;

-- System roles. Existing custom roles are retained; system role labels are synchronized.
insert into public.hx_admin_roles(code,name,description,is_system,translations)
values
('super_admin','Super Administrateur','Contrôle intégral de la plateforme et de sa gouvernance.',true,'{"fr":{"name":"Super Administrateur"},"en":{"name":"Super Administrator"}}'::jsonb),
('admin_general','Administrateur général','Coordination générale et supervision opérationnelle.',true,'{"fr":{"name":"Administrateur général"},"en":{"name":"General Administrator"}}'::jsonb),
('admin_finance','Administrateur financier','Gestion financière et contrôle budgétaire.',true,'{"fr":{"name":"Administrateur financier"},"en":{"name":"Finance Administrator"}}'::jsonb),
('admin_projects','Administrateur des projets','Gestion du portefeuille et de la livraison des projets.',true,'{"fr":{"name":"Administrateur des projets"},"en":{"name":"Project Administrator"}}'::jsonb),
('admin_investors','Relations investisseurs','Accès aux dossiers investisseurs et aux informations autorisées.',true,'{"fr":{"name":"Relations investisseurs"},"en":{"name":"Investor Relations"}}'::jsonb),
('admin_communication','Communication','Gestion des contenus et communications.',true,'{"fr":{"name":"Communication"},"en":{"name":"Communications"}}'::jsonb),
('admin_marketing','Marketing','Marketing, visibilité et acquisition.',true,'{"fr":{"name":"Marketing"},"en":{"name":"Marketing"}}'::jsonb),
('admin_translation','Traduction','Gestion des traductions et contenus multilingues.',true,'{"fr":{"name":"Traduction"},"en":{"name":"Translation"}}'::jsonb),
('admin_technical','Administrateur technique','Architecture, modules, intégrations et exploitation technique.',true,'{"fr":{"name":"Administrateur technique"},"en":{"name":"Technical Administrator"}}'::jsonb),
('auditor','Auditeur','Consultation et vérification sans modification opérationnelle.',true,'{"fr":{"name":"Auditeur"},"en":{"name":"Auditor"}}'::jsonb)
on conflict (code) do update
set name = excluded.name,
    description = excluded.description,
    is_system = true,
    translations = excluded.translations,
    updated_at = now();

insert into public.hx_permissions(code,module,name,description,is_system)
values
('admin.dashboard.read','control_center','Consulter le tableau de bord','Accéder au tableau de bord central.',true),
('admin.users.read','control_center','Consulter les utilisateurs','Consulter le répertoire des comptes.',true),
('admin.users.manage','control_center','Gérer les administrateurs','Créer, modifier et suspendre les profils administrateurs.',true),
('admin.audit.read','control_center','Consulter le journal d’audit','Lire les événements administratifs et métier.',true),
('ecosystems.read','ecosystems','Consulter les écosystèmes','Lire le registre des écosystèmes.',true),
('ecosystems.manage','ecosystems','Gérer les écosystèmes','Créer et modifier les écosystèmes.',true),
('modules.read','modules','Consulter les modules','Lire le registre des modules.',true),
('modules.manage','modules','Gérer les modules','Modifier le statut et l’activation des modules.',true),
('projects.read','projects','Consulter les projets','Lire le portefeuille de projets.',true),
('projects.manage','projects','Gérer les projets','Créer et modifier les fiches projets.',true),
('projects.delete','projects','Supprimer les projets','Supprimer définitivement une fiche projet.',true),
('projects.milestones.manage','projects','Gérer les jalons','Créer, modifier et suivre les jalons.',true),
('projects.risks.manage','projects','Gérer les risques','Créer, modifier et clôturer les risques.',true),
('projects.financials.read','projects','Consulter les finances projet','Lire les budgets et données financières projet.',true),
('projects.financials.manage','projects','Gérer les finances projet','Créer et modifier les données financières projet.',true),
('projects.documents.read','projects','Consulter les documents projet','Consulter le registre documentaire des projets.',true),
('projects.documents.manage','projects','Gérer les documents projet','Gérer les métadonnées documentaires des projets.',true),
('investors.read','investors','Consulter les dossiers investisseurs','Accéder aux informations autorisées des projets.',true),
('funding.prepare','funding','Préparer le financement','Préparer des dossiers et expressions d’intérêt sans collecte.',true),
('content.manage','media','Gérer les contenus','Créer et valider les contenus institutionnels.',true),
('translations.manage','media','Gérer les traductions','Modifier les contenus multilingues.',true),
('integrations.manage','integrations','Gérer les intégrations','Configurer les intégrations autorisées.',true)
on conflict (code) do update
set module = excluded.module,
    name = excluded.name,
    description = excluded.description,
    is_system = true;

-- Role matrix: deliberately least-privilege. Super Admin receives every system permission.
insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id
from public.hx_admin_roles r
cross join public.hx_permissions p
where r.code = 'super_admin' and p.is_active = true
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id
from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','admin.audit.read','ecosystems.read','modules.read',
  'projects.read','projects.manage','projects.delete','projects.milestones.manage',
  'projects.risks.manage','projects.financials.read','projects.financials.manage',
  'projects.documents.read','projects.documents.manage','investors.read','funding.prepare',
  'content.manage','translations.manage','integrations.manage'
]::text[])
where r.code = 'admin_general'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','projects.read','projects.financials.read','projects.financials.manage',
  'projects.documents.read','investors.read','funding.prepare'
]::text[])
where r.code = 'admin_finance'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','projects.read','projects.manage','projects.milestones.manage',
  'projects.risks.manage','projects.financials.read','projects.documents.read','projects.documents.manage'
]::text[])
where r.code = 'admin_projects'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','projects.read','projects.financials.read','projects.documents.read',
  'investors.read','funding.prepare'
]::text[])
where r.code = 'admin_investors'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','projects.read','content.manage'
]::text[])
where r.code = 'admin_communication'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','content.manage'
]::text[])
where r.code = 'admin_marketing'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','translations.manage'
]::text[])
where r.code = 'admin_translation'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','ecosystems.read','modules.read','modules.manage','integrations.manage'
]::text[])
where r.code = 'admin_technical'
on conflict do nothing;

insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id from public.hx_admin_roles r
join public.hx_permissions p on p.code = any(array[
  'admin.dashboard.read','admin.audit.read','projects.read','projects.financials.read',
  'projects.documents.read','projects.risks.manage'
]::text[])
where r.code = 'auditor'
on conflict do nothing;


create or replace function public.hx_create_admin_role(
  _code text,
  _name text,
  _description text,
  _translations jsonb
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_id uuid;
  v_code text := pg_catalog.lower(pg_catalog.btrim(_code));
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if v_code is null or v_code !~ '^[a-z][a-z0-9_]{2,63}$' then
    raise exception 'Invalid role code' using errcode = '22023';
  end if;
  if nullif(pg_catalog.btrim(_name), '') is null then
    raise exception 'Role name is required' using errcode = '22023';
  end if;

  insert into public.hx_admin_roles(code,name,description,translations,is_system,created_by)
  values(v_code,pg_catalog.btrim(_name),coalesce(_description,''),coalesce(_translations,'{}'::jsonb),false,auth.uid())
  returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'Role code already exists' using errcode = '23505';
end;
$function$;

create or replace function public.hx_update_admin_role(
  _role_id uuid,
  _name text,
  _description text,
  _translations jsonb,
  _is_active boolean
)
returns public.hx_admin_roles
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_result public.hx_admin_roles;
  v_code text;
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if _role_id is null or nullif(pg_catalog.btrim(_name),'') is null or _is_active is null then
    raise exception 'Role ID, name and active state are required' using errcode = '22023';
  end if;

  select code into v_code from public.hx_admin_roles where id = _role_id for update;
  if not found then raise exception 'Role not found' using errcode = 'P0002'; end if;
  if v_code = 'super_admin' and _is_active = false then
    raise exception 'The Super Administrator system role cannot be deactivated' using errcode = '23514';
  end if;

  update public.hx_admin_roles
  set name = pg_catalog.btrim(_name),
      description = coalesce(_description,''),
      translations = coalesce(_translations,'{}'::jsonb),
      is_active = _is_active
  where id = _role_id
  returning * into v_result;
  return v_result;
end;
$function$;

create or replace function public.hx_set_role_permissions(
  _role_id uuid,
  _permission_codes text[]
)
returns integer
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_code text;
  v_missing text;
  v_count integer;
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if _role_id is null then raise exception 'Role ID is required' using errcode = '22023'; end if;
  select code into v_code from public.hx_admin_roles where id = _role_id for update;
  if not found then raise exception 'Role not found' using errcode = 'P0002'; end if;
  if v_code = 'super_admin' then
    raise exception 'The Super Administrator permission set is immutable' using errcode = '23514';
  end if;

  select pg_catalog.string_agg(requested.code, ', ' order by requested.code)
  into v_missing
  from pg_catalog.unnest(coalesce(_permission_codes,'{}'::text[])) as requested(code)
  left join public.hx_permissions p on p.code = requested.code and p.is_active = true
  where p.id is null;
  if v_missing is not null then
    raise exception 'Unknown or inactive permissions: %', v_missing using errcode = '22023';
  end if;

  delete from public.hx_role_permissions where role_id = _role_id;
  insert into public.hx_role_permissions(role_id,permission_id,granted_by)
  select _role_id,p.id,auth.uid()
  from public.hx_permissions p
  where p.code = any(coalesce(_permission_codes,'{}'::text[]))
    and p.is_active = true
  on conflict do nothing;
  get diagnostics v_count = row_count;
  return v_count;
end;
$function$;

create or replace function public.hx_assign_admin_role(
  _target_user_id uuid,
  _role_id uuid,
  _scope_type text,
  _scope_id text,
  _expires_at timestamptz
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_role_code text;
  v_assignment_id uuid;
  v_scope_type text := coalesce(nullif(pg_catalog.lower(pg_catalog.btrim(_scope_type)),''),'global');
  v_scope_id text := coalesce(pg_catalog.btrim(_scope_id),'');
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  if _target_user_id is null or _role_id is null then
    raise exception 'Target user and role are required' using errcode = '22023';
  end if;
  if not exists(select 1 from auth.users where id = _target_user_id) then
    raise exception 'Target Auth user not found' using errcode = 'P0002';
  end if;
  if v_scope_type not in ('global','country','pole','ecosystem','project') then
    raise exception 'Unsupported assignment scope' using errcode = '22023';
  end if;
  if v_scope_type = 'global' then v_scope_id := ''; end if;
  if v_scope_type <> 'global' and v_scope_id = '' then
    raise exception 'A scope identifier is required for scoped assignments' using errcode = '22023';
  end if;

  select code into v_role_code
  from public.hx_admin_roles
  where id = _role_id and is_active = true;
  if not found then raise exception 'Active role not found' using errcode = 'P0002'; end if;
  if v_role_code = 'super_admin' and v_scope_type <> 'global' then
    raise exception 'Super Administrator assignments must be global' using errcode = '22023';
  end if;
  if _expires_at is not null and _expires_at <= now() then
    raise exception 'Assignment expiry must be in the future' using errcode = '22023';
  end if;

  select id into v_assignment_id
  from public.hx_admin_role_assignments
  where user_id = _target_user_id
    and role_id = _role_id
    and scope_type = v_scope_type
    and scope_id = v_scope_id
    and status = 'active'
    and (expires_at is null or expires_at > now())
  order by created_at desc
  limit 1
  for update;

  if v_assignment_id is not null then
    update public.hx_admin_role_assignments
    set expires_at = _expires_at, assigned_by = auth.uid(), updated_at = now()
    where id = v_assignment_id;
    return v_assignment_id;
  end if;

  insert into public.hx_admin_role_assignments(
    user_id,role_id,scope_type,scope_id,status,assigned_by,expires_at
  ) values(
    _target_user_id,_role_id,v_scope_type,v_scope_id,'active',auth.uid(),_expires_at
  ) returning id into v_assignment_id;
  return v_assignment_id;
end;
$function$;

create or replace function public.hx_revoke_admin_role(_assignment_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_assignment public.hx_admin_role_assignments;
  v_role_code text;
  v_remaining_super_admins integer;
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required' using errcode = '42501';
  end if;
  select * into v_assignment
  from public.hx_admin_role_assignments
  where id = _assignment_id
  for update;
  if not found then return false; end if;
  if v_assignment.status <> 'active' then return false; end if;

  select code into v_role_code from public.hx_admin_roles where id = v_assignment.role_id;
  if v_role_code = 'super_admin' and v_assignment.scope_type = 'global'
     and (v_assignment.expires_at is null or v_assignment.expires_at > now()) then
    select count(distinct active_admin.user_id) into v_remaining_super_admins
    from (
      select p.user_id
      from public.hx_admin_profiles p
      where p.role = 'super_admin' and p.status = 'active'
      union all
      select a.user_id
      from public.hx_admin_role_assignments a
      join public.hx_admin_roles r on r.id = a.role_id
      where r.code = 'super_admin'
        and a.status = 'active'
        and a.scope_type = 'global'
        and a.id <> _assignment_id
        and (a.expires_at is null or a.expires_at > now())
    ) active_admin;
    if v_remaining_super_admins = 0 then
      raise exception 'Cannot revoke the last active Super Administrator' using errcode = '23514';
    end if;
  end if;

  update public.hx_admin_role_assignments
  set status = 'revoked', updated_at = now()
  where id = _assignment_id;
  return true;
end;
$function$;

create or replace function public.hx_audit_admin_role_assignment_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_row jsonb;
  v_role_code text;
begin
  if tg_op = 'DELETE' then v_row := pg_catalog.to_jsonb(old);
  else v_row := pg_catalog.to_jsonb(new); end if;
  select code into v_role_code from public.hx_admin_roles where id = (v_row ->> 'role_id')::uuid;
  insert into public.hx_admin_audit_logs(actor_user_id,action,entity_type,entity_id,details)
  values(
    auth.uid(),pg_catalog.lower(tg_op),'admin_role_assignment',v_row ->> 'id',
    pg_catalog.jsonb_build_object(
      'user_id',v_row ->> 'user_id',
      'role_code',v_role_code,
      'scope_type',v_row ->> 'scope_type',
      'scope_id',v_row ->> 'scope_id',
      'status',v_row ->> 'status',
      'expires_at',v_row ->> 'expires_at'
    )
  );
  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$function$;

drop trigger if exists hx_admin_role_assignments_audit on public.hx_admin_role_assignments;
create trigger hx_admin_role_assignments_audit
after insert or update or delete on public.hx_admin_role_assignments
for each row execute function public.hx_audit_admin_role_assignment_change();

revoke all on function public.hx_create_admin_role(text,text,text,jsonb) from public;
revoke all on function public.hx_update_admin_role(uuid,text,text,jsonb,boolean) from public;
revoke all on function public.hx_set_role_permissions(uuid,text[]) from public;
revoke all on function public.hx_assign_admin_role(uuid,uuid,text,text,timestamptz) from public;
revoke all on function public.hx_revoke_admin_role(uuid) from public;
revoke all on function public.hx_audit_admin_role_assignment_change() from public;
grant execute on function public.hx_create_admin_role(text,text,text,jsonb) to authenticated;
grant execute on function public.hx_update_admin_role(uuid,text,text,jsonb,boolean) to authenticated;
grant execute on function public.hx_set_role_permissions(uuid,text[]) to authenticated;
grant execute on function public.hx_assign_admin_role(uuid,uuid,text,text,timestamptz) to authenticated;
grant execute on function public.hx_revoke_admin_role(uuid) to authenticated;

commit;

select public.hx_my_admin_capabilities() as current_admin_capabilities;
