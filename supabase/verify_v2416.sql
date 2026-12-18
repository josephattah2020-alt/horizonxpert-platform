-- HORIZONXPERT V2.4.16 CMS — read-only verification.
-- Run only in the dedicated HORIZONXPERT Supabase project.
SELECT
  (SELECT count(*) FROM public.hx_module_registry) AS registry_modules,
  (SELECT count(*) FROM public.hx_module_pages) AS cms_pages,
  (SELECT count(*) FROM public.hx_module_pages WHERE is_published=true) AS published_pages,
  (SELECT count(*) FROM public.hx_module_sections) AS sections,
  (SELECT count(*) FROM public.hx_module_kpis) AS kpis,
  (SELECT count(*) FROM public.hx_module_media) AS media_items,
  (SELECT count(*) FROM public.hx_module_faqs) AS faqs,
  (SELECT count(*) FROM public.hx_module_charts) AS charts,
  (SELECT count(*) FROM public.hx_module_page_revisions) AS revisions;

SELECT
 r.module_number,r.code,r.name,r.status AS operational_status,r.is_enabled,r.is_public,
 p.status AS content_status,p.is_published,p.slug,
 (SELECT count(*) FROM public.hx_module_sections s WHERE s.page_id=p.id) AS sections,
 (SELECT count(*) FROM public.hx_module_kpis k WHERE k.page_id=p.id) AS kpis,
 (SELECT count(*) FROM public.hx_module_media m WHERE m.page_id=p.id) AS media,
 (SELECT count(*) FROM public.hx_module_faqs f WHERE f.page_id=p.id) AS faqs,
 (SELECT count(*) FROM public.hx_module_charts c WHERE c.page_id=p.id) AS charts
FROM public.hx_module_registry r
LEFT JOIN public.hx_module_pages p ON p.module_code=r.code
ORDER BY r.module_number;

-- Expected initial seed before editorial customization: 19 published pages,
-- 95 sections, 57 KPI placeholders, 19 cover illustrations, 38 FAQs and 19 charts.
-- Module operational flags remain unchanged.
