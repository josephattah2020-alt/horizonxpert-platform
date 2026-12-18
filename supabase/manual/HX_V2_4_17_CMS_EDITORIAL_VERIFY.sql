-- HORIZONXPERT V2.4.17 — read-only editorial refresh verification
-- Run after HX_V2_4_17_CMS_EDITORIAL_REFRESH.sql in the HORIZONXPERT project.

SELECT
  (SELECT count(*) FROM public.hx_module_registry) AS registered_modules,
  (SELECT count(*) FROM public.hx_module_pages) AS cms_pages,
  (SELECT count(*) FROM public.hx_module_sections) AS sections,
  (SELECT count(*) FROM public.hx_module_kpis) AS kpis,
  (SELECT count(*) FROM public.hx_module_media) AS media,
  (SELECT count(*) FROM public.hx_module_faqs) AS faqs,
  (SELECT count(*) FROM public.hx_module_charts) AS charts;

SELECT
  p.module_code,
  p.hero_title,
  p.operational_status AS registry_status,
  p.status AS editorial_status,
  p.is_published,
  (SELECT count(*) FROM public.hx_module_sections s WHERE s.page_id=p.id AND s.is_visible) AS visible_sections,
  (SELECT count(*) FROM public.hx_module_kpis k WHERE k.page_id=p.id AND k.is_visible) AS visible_kpis,
  (SELECT count(*) FROM public.hx_module_faqs f WHERE f.page_id=p.id AND f.is_visible) AS visible_faqs,
  (SELECT count(*) FROM public.hx_module_charts c WHERE c.page_id=p.id AND c.is_visible) AS visible_charts
FROM public.hx_module_pages p
ORDER BY p.module_number;

SELECT
  count(*) FILTER (WHERE value_label='À documenter') AS remaining_generic_kpi_values,
  count(*) FILTER (WHERE metric_status='verified') AS verified_kpis,
  count(*) FILTER (WHERE metric_status='to_define') AS indicators_to_consolidate
FROM public.hx_module_kpis;

SELECT
  count(*) AS illustrative_roadmaps,
  count(DISTINCT title) AS distinct_roadmap_titles
FROM public.hx_module_charts
WHERE chart_key='deployment_roadmap';

-- R3 boundary check: the public dossier must continue to state preparation only.
SELECT
  p.module_code,
  p.hero_title,
  p.investor_summary,
  c.data_status,
  c.source_note
FROM public.hx_module_pages p
LEFT JOIN public.hx_module_charts c ON c.page_id=p.id AND c.chart_key='deployment_roadmap'
WHERE p.module_code='funding_impact';
