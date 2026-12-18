-- Optional pgTAP smoke test for HORIZONXPERT V2.4.16.
-- Run in a local Supabase test database after applying the migration.
BEGIN;
SELECT plan(6);

SELECT ok(has_any_column_privilege('anon','public.hx_module_pages','module_code'),
  'anon can read the public module pages');
SELECT ok(NOT has_table_privilege('anon','public.hx_module_pages','INSERT'),
  'anon cannot insert module pages');
SELECT ok(NOT has_table_privilege('anon','public.hx_module_page_revisions','SELECT'),
  'anon cannot read private revision history');

SET LOCAL ROLE anon;
SELECT is((SELECT count(module_code)::integer FROM public.hx_module_pages WHERE is_published=true),
  19, 'anon sees the 19 published module pages');
SELECT is((SELECT count(page_id)::integer FROM public.hx_module_sections),
  95, 'anon sees the 5 public sections for each module');
SELECT throws_ok(
  $$INSERT INTO public.hx_module_pages(module_code,module_number,module_name,slug)
    VALUES ('test_anon','T99','Unauthorized','test-anon')$$,
  '42501', NULL, 'anon cannot create a module page'
);

RESET ROLE;
SELECT * FROM finish();
ROLLBACK;
