-- Read only. Run after BOTH targeted migrations. Does not test actual identities.
BEGIN READ ONLY;
SELECT content_type,status,count(*) FROM public.hx_public_content_items GROUP BY content_type,status ORDER BY content_type,status;
SELECT c.relname,c.relrowsecurity,has_any_column_privilege('anon',c.oid,'SELECT') AS anon_select_any,has_any_column_privilege('anon',c.oid,'INSERT') AS anon_insert_any,has_any_column_privilege('authenticated',c.oid,'UPDATE') AS authenticated_update_any FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relname IN ('hx_public_content_items','hx_commercial_requests','hx_module_registry','hx_module_pages','hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts','hx_module_page_revisions') ORDER BY c.relname;
SELECT tablename,policyname,roles,cmd,qual,with_check FROM pg_policies WHERE schemaname='public' AND tablename IN ('hx_commercial_requests','hx_public_content_items') ORDER BY tablename,policyname;
SELECT id,public FROM storage.buckets WHERE id IN ('hx-module-media','hx-public-media');
SELECT count(*) AS total_modules FROM public.hx_module_registry;
ROLLBACK;
