begin;

-- HORIZONXPERT ADMIN V2.3B
-- Add the read permission for the security workspace.
-- Existing RLS and business permissions are intentionally unchanged.

insert into public.hx_permissions(code,module,name,description,is_system,is_active)
values (
  'admin.security.read',
  'control_center',
  'Consulter le centre de sécurité',
  'Accéder aux réglages et à l’état de sécurité de son propre compte administrateur.',
  true,
  true
)
on conflict (code) do update
set module = excluded.module,
    name = excluded.name,
    description = excluded.description,
    is_system = true,
    is_active = true;

-- Super administrators and technical administrators may open the security workspace.
-- This does not grant access to another user's MFA factors or personal sessions.
insert into public.hx_role_permissions(role_id,permission_id)
select r.id,p.id
from public.hx_admin_roles r
join public.hx_permissions p on p.code = 'admin.security.read' and p.is_active = true
where r.code in ('super_admin','admin_technical')
on conflict do nothing;

commit;
