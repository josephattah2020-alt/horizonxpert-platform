-- HORIZONXPERT ADMIN V2.3B — read-only verification
-- Run after the two migrations in the intended Supabase project.

select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'hx-avatars';

select policyname, cmd, roles, qual, with_check
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
  and policyname like 'hx_avatars_%'
order by policyname;

select p.code as permission_code, r.code as role_code
from public.hx_permissions p
join public.hx_role_permissions rp on rp.permission_id = p.id
join public.hx_admin_roles r on r.id = rp.role_id
where p.code = 'admin.security.read'
order by r.code;
