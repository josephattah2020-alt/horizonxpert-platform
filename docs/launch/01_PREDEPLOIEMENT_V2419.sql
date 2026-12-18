-- HORIZONXPERT V2.4.19 : diagnostic en lecture seule.
-- A executer uniquement dans le projet HORIZONXPERT.
BEGIN READ ONLY;
SELECT v.object_name, to_regclass(v.object_name) IS NOT NULL AS present
FROM (VALUES ('public.hx_public_content_items'),('public.hx_module_registry'),
 ('public.hx_module_pages'),('public.hx_module_sections'),('public.hx_module_kpis'),
 ('public.hx_module_media'),('public.hx_module_faqs'),('public.hx_module_charts'),
 ('public.hx_module_page_revisions'),('storage.buckets'),('storage.objects')) v(object_name);
SELECT to_regprocedure('public.hx_has_admin_role(text[])') IS NOT NULL AS role_helper,
       to_regprocedure('public.hx_has_permission(text,text,text)') IS NOT NULL AS permission_helper;
SELECT c.relname AS table_name,c.relrowsecurity AS rls_enabled,
       has_table_privilege('anon',c.oid,'SELECT') AS anon_table_select,
       has_any_column_privilege('anon',c.oid,'SELECT') AS anon_any_column_select
FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
WHERE n.nspname='public' AND c.relname IN ('hx_public_content_items','hx_module_registry','hx_module_pages','hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts','hx_module_page_revisions')
ORDER BY c.relname;
SELECT tablename,policyname,roles,cmd,qual,with_check FROM pg_policies
WHERE schemaname='public' AND tablename IN ('hx_public_content_items','hx_module_registry','hx_module_pages','hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts','hx_module_page_revisions')
ORDER BY tablename,policyname;
SELECT id,public,file_size_limit,allowed_mime_types FROM storage.buckets WHERE id IN ('hx-module-media','hx-public-media') ORDER BY id;
ROLLBACK;
