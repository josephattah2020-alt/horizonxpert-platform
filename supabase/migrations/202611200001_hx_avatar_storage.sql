-- HORIZONXPERT V2.3A — private profile avatar storage
-- Review and run manually in Supabase SQL Editor after confirming the project.
-- No roles, admin tables or existing business policies are changed.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'hx-avatars',
  'hx-avatars',
  false,
  3145728,
  array['image/jpeg','image/png','image/webp']
)
on conflict (id) do update
set
  name = excluded.name,
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "hx_avatars_read_authenticated" on storage.objects;
create policy "hx_avatars_read_authenticated"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'hx-avatars'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists "hx_avatars_insert_own_folder" on storage.objects;
create policy "hx_avatars_insert_own_folder"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'hx-avatars'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists "hx_avatars_update_own_folder" on storage.objects;
create policy "hx_avatars_update_own_folder"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'hx-avatars'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'hx-avatars'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists "hx_avatars_delete_own_folder" on storage.objects;
create policy "hx_avatars_delete_own_folder"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'hx-avatars'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
