-- HORIZONXPERT ADMIN V2.4 — avatar storage repair/setup
-- Run manually in Supabase SQL Editor, in the HORIZONXPERT project only.
-- Creates a private bucket and restricts each user to their own UUID folder.
-- Safe to re-run. Does not use service-role credentials in the browser.

begin;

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

-- Recreate only the four policies dedicated to the hx-avatars bucket.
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

commit;

-- Verification: expect one private bucket and four policies.
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'hx-avatars';

select policyname, cmd, roles
from pg_policies
where schemaname = 'storage'
  and tablename = 'objects'
  and policyname like 'hx_avatars_%'
order by policyname;
