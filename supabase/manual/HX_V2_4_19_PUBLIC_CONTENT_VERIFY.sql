-- Read-only verification for HORIZONXPERT V2.4.19.
-- Run in the dedicated HORIZONXPERT Supabase SQL Editor after the migration.

SELECT to_regclass('public.hx_public_content_items') AS public_content_table,
       to_regclass('public.hx_module_pages') AS internal_module_pages,
       to_regclass('public.hx_module_sections') AS internal_module_sections;

SELECT content_type,status,count(*) AS records
FROM public.hx_public_content_items
GROUP BY content_type,status
ORDER BY content_type,status;

SELECT
  has_table_privilege('anon','public.hx_module_pages','SELECT') AS anon_can_select_module_pages,
  has_column_privilege('anon','public.hx_module_pages','hero_title','SELECT') AS anon_can_select_module_page_title,
  has_table_privilege('anon','public.hx_module_sections','SELECT') AS anon_can_select_module_sections,
  has_table_privilege('anon','public.hx_module_kpis','SELECT') AS anon_can_select_module_kpis,
  has_table_privilege('anon','public.hx_module_media','SELECT') AS anon_can_select_module_media,
  has_table_privilege('anon','public.hx_public_content_items','SELECT') AS anon_can_select_public_content;

SELECT policyname,tablename,roles,cmd
FROM pg_policies
WHERE schemaname='public'
  AND tablename IN ('hx_public_content_items','hx_module_pages','hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts')
ORDER BY tablename,policyname;

SELECT id,name,public
FROM storage.buckets
WHERE id IN ('hx-module-media','hx-public-media');

-- Expected: anon_can_select_module_* and anon_can_select_module_page_title = false; anon_can_select_public_content = true;
-- hx-module-media public = false; hx-public-media public = true; published public content rows remain readable.
