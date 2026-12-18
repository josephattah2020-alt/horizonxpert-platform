BEGIN;
SET LOCAL lock_timeout='5s';

DO $preflight$
DECLARE v_missing text;
BEGIN
 IF to_regclass('public.hx_module_registry') IS NULL THEN RAISE EXCEPTION 'hx_module_registry is missing'; END IF;
 IF to_regclass('public.hx_admin_audit_logs') IS NULL THEN RAISE EXCEPTION 'hx_admin_audit_logs is missing'; END IF;
 IF to_regclass('storage.buckets') IS NULL OR to_regclass('storage.objects') IS NULL THEN RAISE EXCEPTION 'Supabase Storage schema is missing'; END IF;
 IF EXISTS(SELECT 1 FROM storage.buckets WHERE id='hx-module-media' AND (public IS DISTINCT FROM true OR (allowed_mime_types IS NOT NULL AND NOT (allowed_mime_types @> ARRAY['image/jpeg','image/png','image/webp','image/avif','application/pdf']::text[])))) THEN RAISE EXCEPTION 'Existing hx-module-media bucket settings do not match the public CMS media requirements; inspect it manually before applying this migration'; END IF;
 IF to_regprocedure('public.hx_has_admin_role(text[])') IS NULL THEN RAISE EXCEPTION 'hx_has_admin_role(text[]) is missing'; END IF;
 IF to_regprocedure('public.hx_has_permission(text,text,text)') IS NULL THEN RAISE EXCEPTION 'hx_has_permission(text,text,text) is missing'; END IF;
 IF (SELECT count(*) FROM public.hx_module_registry)<>19 THEN RAISE EXCEPTION 'Expected 19 modules; found %',(SELECT count(*) FROM public.hx_module_registry); END IF;
 SELECT string_agg(expected.code, ', ' ORDER BY expected.code) INTO v_missing
 FROM (VALUES
  ('corporate'),('cms_media_center'),('ecosystem_hub'),('identity_organizations'),('control_center'),
  ('group_crm'),('requests_service_desk'),('partner_expert_network'),('horizonxpert_projects'),
  ('horizonxpert_invest'),('procurement_sourcing'),('operations_assets'),('finance_bi'),
  ('media_growth_ads'),('ai_intelligence'),('innovation_academy'),('funding_impact'),
  ('api_integrations'),('commercial_distribution_networks')
 ) AS expected(code)
 LEFT JOIN public.hx_module_registry actual ON actual.code=expected.code
 WHERE actual.code IS NULL;
 IF v_missing IS NOT NULL THEN RAISE EXCEPTION 'Missing required module registry codes: %',v_missing; END IF;
END;
$preflight$;

CREATE TABLE IF NOT EXISTS public.hx_module_pages(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 module_code text NOT NULL UNIQUE REFERENCES public.hx_module_registry(code) ON UPDATE CASCADE ON DELETE CASCADE,
 module_number text NOT NULL,module_name text NOT NULL,pole_code text,operational_status text NOT NULL DEFAULT 'planned',
 slug text NOT NULL UNIQUE,hero_title text NOT NULL DEFAULT '',hero_subtitle text NOT NULL DEFAULT '',
 hero_image_url text NOT NULL DEFAULT '',hero_image_alt text NOT NULL DEFAULT '',intro text NOT NULL DEFAULT '',
 strategic_summary text NOT NULL DEFAULT '',investor_summary text NOT NULL DEFAULT '',seo_title text NOT NULL DEFAULT '',
 seo_description text NOT NULL DEFAULT '',status text NOT NULL DEFAULT 'draft' CHECK(status IN('draft','review','published','archived')),
 is_published boolean NOT NULL DEFAULT false,translations jsonb NOT NULL DEFAULT '{}'::jsonb,
 created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid(),
 updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,published_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hx_module_sections(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),page_id uuid NOT NULL REFERENCES public.hx_module_pages(id) ON DELETE CASCADE,
 section_key text NOT NULL,section_type text NOT NULL DEFAULT 'rich_text'
 CHECK(section_type IN('rich_text','feature_grid','process','timeline','callout','impact','investor','risk','gallery','faq')),
 title text NOT NULL DEFAULT '',subtitle text NOT NULL DEFAULT '',body jsonb NOT NULL DEFAULT '{}'::jsonb,
 translations jsonb NOT NULL DEFAULT '{}'::jsonb,display_order integer NOT NULL DEFAULT 0,is_visible boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),UNIQUE(page_id,section_key)
);

CREATE TABLE IF NOT EXISTS public.hx_module_kpis(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),page_id uuid NOT NULL REFERENCES public.hx_module_pages(id) ON DELETE CASCADE,
 metric_key text NOT NULL,label text NOT NULL,value_label text NOT NULL DEFAULT 'À documenter',unit text NOT NULL DEFAULT '',
 metric_status text NOT NULL DEFAULT 'to_define' CHECK(metric_status IN('verified','target','illustrative','to_define')),
 source_note text NOT NULL DEFAULT '',translations jsonb NOT NULL DEFAULT '{}'::jsonb,as_of_date date,
 display_order integer NOT NULL DEFAULT 0,is_visible boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),UNIQUE(page_id,metric_key)
);

CREATE TABLE IF NOT EXISTS public.hx_module_media(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),page_id uuid NOT NULL REFERENCES public.hx_module_pages(id) ON DELETE CASCADE,
 media_type text NOT NULL DEFAULT 'image' CHECK(media_type IN('image','video','document','diagram')),
 title text NOT NULL DEFAULT '',asset_url text NOT NULL,alt_text text NOT NULL DEFAULT '',caption text NOT NULL DEFAULT '',
 source_type text NOT NULL DEFAULT 'uploaded' CHECK(source_type IN('uploaded','illustrative','external')),
 rights_note text NOT NULL DEFAULT '',is_featured boolean NOT NULL DEFAULT false,is_public boolean NOT NULL DEFAULT true,
 display_order integer NOT NULL DEFAULT 0,created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(page_id,asset_url)
);

CREATE TABLE IF NOT EXISTS public.hx_module_faqs(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),page_id uuid NOT NULL REFERENCES public.hx_module_pages(id) ON DELETE CASCADE,
 question text NOT NULL,answer text NOT NULL,translations jsonb NOT NULL DEFAULT '{}'::jsonb,
 display_order integer NOT NULL DEFAULT 0,is_visible boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.hx_module_charts(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),page_id uuid NOT NULL REFERENCES public.hx_module_pages(id) ON DELETE CASCADE,
 chart_key text NOT NULL,title text NOT NULL,subtitle text NOT NULL DEFAULT '',
 chart_type text NOT NULL DEFAULT 'roadmap' CHECK(chart_type IN('bar','line','donut','roadmap','process')),
 data jsonb NOT NULL DEFAULT '[]'::jsonb,data_status text NOT NULL DEFAULT 'illustrative'
 CHECK(data_status IN('verified','target','illustrative','to_define')),
 source_note text NOT NULL DEFAULT '',unit text NOT NULL DEFAULT '',translations jsonb NOT NULL DEFAULT '{}'::jsonb,
 display_order integer NOT NULL DEFAULT 0,is_visible boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),UNIQUE(page_id,chart_key)
);

CREATE TABLE IF NOT EXISTS public.hx_module_page_revisions(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),page_id uuid NOT NULL REFERENCES public.hx_module_pages(id) ON DELETE CASCADE,
 version_no integer NOT NULL,snapshot jsonb NOT NULL,change_summary text NOT NULL DEFAULT '',
 created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid(),created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(page_id,version_no)
);

CREATE INDEX IF NOT EXISTS hx_module_pages_public_idx ON public.hx_module_pages(is_published,module_code);
CREATE INDEX IF NOT EXISTS hx_module_sections_page_order_idx ON public.hx_module_sections(page_id,display_order);
CREATE INDEX IF NOT EXISTS hx_module_kpis_page_order_idx ON public.hx_module_kpis(page_id,display_order);
CREATE INDEX IF NOT EXISTS hx_module_media_page_order_idx ON public.hx_module_media(page_id,display_order);
CREATE INDEX IF NOT EXISTS hx_module_faqs_page_order_idx ON public.hx_module_faqs(page_id,display_order);
CREATE INDEX IF NOT EXISTS hx_module_charts_page_order_idx ON public.hx_module_charts(page_id,display_order);

CREATE OR REPLACE FUNCTION public.hx_module_cms_touch_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path='' AS $$
BEGIN NEW.updated_at:=pg_catalog.now(); RETURN NEW; END; $$;

DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['hx_module_pages','hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts'] LOOP
  EXECUTE format('DROP TRIGGER IF EXISTS %I ON public.%I',t || '_touch',t);
  EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.hx_module_cms_touch_updated_at()',t || '_touch',t);
 END LOOP;
END $$;

ALTER TABLE public.hx_module_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_module_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_module_kpis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_module_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_module_faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_module_charts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_module_page_revisions ENABLE ROW LEVEL SECURITY;

-- Content publication is deliberately independent of operational module activation.
-- A public overview may describe a planned module without enabling its runtime or dependencies.
DROP POLICY IF EXISTS hx_module_pages_public_read ON public.hx_module_pages;
CREATE POLICY hx_module_pages_public_read ON public.hx_module_pages FOR SELECT TO anon,authenticated
USING(is_published=true AND status='published');

DROP POLICY IF EXISTS hx_module_pages_admin_read ON public.hx_module_pages;
CREATE POLICY hx_module_pages_admin_read ON public.hx_module_pages FOR SELECT TO authenticated
USING(
 public.hx_has_admin_role(ARRAY['super_admin','auditor']::text[])
 OR public.hx_has_permission('content.manage','global','')

);

DROP POLICY IF EXISTS hx_module_pages_insert ON public.hx_module_pages;
CREATE POLICY hx_module_pages_insert ON public.hx_module_pages FOR INSERT TO authenticated
WITH CHECK((
 public.hx_has_admin_role(ARRAY['super_admin']::text[])
 OR public.hx_has_permission('content.manage','global','')

) AND created_by=(SELECT auth.uid()) AND updated_by=(SELECT auth.uid()));
DROP POLICY IF EXISTS hx_module_pages_update ON public.hx_module_pages;
CREATE POLICY hx_module_pages_update ON public.hx_module_pages FOR UPDATE TO authenticated
USING(
 public.hx_has_admin_role(ARRAY['super_admin']::text[])
 OR public.hx_has_permission('content.manage','global','')

)
WITH CHECK((
 public.hx_has_admin_role(ARRAY['super_admin']::text[])
 OR public.hx_has_permission('content.manage','global','')

) AND updated_by=(SELECT auth.uid()));
DROP POLICY IF EXISTS hx_module_pages_delete ON public.hx_module_pages;
CREATE POLICY hx_module_pages_delete ON public.hx_module_pages FOR DELETE TO authenticated
USING(public.hx_has_admin_role(ARRAY['super_admin']::text[]));

DO $$
DECLARE t text; v_read text; v_write text;
BEGIN
 v_read := '(public.hx_has_admin_role(ARRAY[''super_admin'',''auditor'']::text[]) OR public.hx_has_permission(''content.manage'',''global'',''''))';
 v_write := '(public.hx_has_admin_role(ARRAY[''super_admin'']::text[]) OR public.hx_has_permission(''content.manage'',''global'',''''))';
 FOREACH t IN ARRAY ARRAY['hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts'] LOOP
  EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_public_read',t);
  IF t='hx_module_media' THEN
   EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO anon,authenticated USING (is_public=true AND EXISTS(SELECT 1 FROM public.hx_module_pages p WHERE p.id=page_id AND p.is_published=true AND p.status=''published''))',t || '_public_read',t);
  ELSE
   EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO anon,authenticated USING (EXISTS(SELECT 1 FROM public.hx_module_pages p WHERE p.id=page_id AND p.is_published=true AND p.status=''published''))',t || '_public_read',t);
  END IF;
  EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_admin_read',t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING (%s)',t || '_admin_read',t,v_read);
  EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_insert',t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK (%s)',t || '_insert',t,v_write);
  EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_update',t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING (%s) WITH CHECK (%s)',t || '_update',t,v_write,v_write);
  EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_delete',t);
  EXECUTE format('CREATE POLICY %I ON public.%I FOR DELETE TO authenticated USING (%s)',t || '_delete',t,v_write);
 END LOOP;
END $$;

DROP POLICY IF EXISTS hx_module_revisions_read ON public.hx_module_page_revisions;
CREATE POLICY hx_module_revisions_read ON public.hx_module_page_revisions FOR SELECT TO authenticated
USING(
 public.hx_has_admin_role(ARRAY['super_admin','auditor']::text[])
 OR public.hx_has_permission('content.manage','global','')

);
DROP POLICY IF EXISTS hx_module_revisions_insert ON public.hx_module_page_revisions;
CREATE POLICY hx_module_revisions_insert ON public.hx_module_page_revisions FOR INSERT TO authenticated
WITH CHECK((
 public.hx_has_admin_role(ARRAY['super_admin']::text[])
 OR public.hx_has_permission('content.manage','global','')

) AND created_by=(SELECT auth.uid()));

REVOKE ALL ON public.hx_module_pages,public.hx_module_sections,public.hx_module_kpis,public.hx_module_media,public.hx_module_faqs,public.hx_module_charts,public.hx_module_page_revisions FROM anon,authenticated;
GRANT SELECT (
 id,module_code,module_number,module_name,pole_code,operational_status,slug,hero_title,hero_subtitle,
 hero_image_url,hero_image_alt,intro,strategic_summary,investor_summary,seo_title,seo_description,
 status,is_published,translations,published_at,created_at,updated_at
) ON public.hx_module_pages TO anon;
GRANT SELECT ON public.hx_module_pages,public.hx_module_sections,public.hx_module_kpis,public.hx_module_media,public.hx_module_faqs,public.hx_module_charts TO authenticated;
GRANT SELECT ON public.hx_module_sections,public.hx_module_kpis,public.hx_module_media,public.hx_module_faqs,public.hx_module_charts TO anon;
GRANT INSERT,UPDATE,DELETE ON public.hx_module_pages,public.hx_module_sections,public.hx_module_kpis,public.hx_module_media,public.hx_module_faqs,public.hx_module_charts TO authenticated;
GRANT SELECT,INSERT ON public.hx_module_page_revisions TO authenticated;

CREATE OR REPLACE FUNCTION public.hx_save_module_page(
 p_module_code text,p_page jsonb,p_sections jsonb DEFAULT '[]'::jsonb,p_kpis jsonb DEFAULT '[]'::jsonb,
 p_media jsonb DEFAULT '[]'::jsonb,p_faqs jsonb DEFAULT '[]'::jsonb,p_charts jsonb DEFAULT '[]'::jsonb,
 p_change_summary text DEFAULT NULL
) RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path='' AS $$
DECLARE r public.hx_module_registry%ROWTYPE; v_id uuid; v_snapshot jsonb; v_pub boolean; v_status text; v_old_pub timestamptz;
BEGIN
 IF NOT (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')) THEN
  RAISE EXCEPTION 'Not authorized to edit module content';
 END IF;
 SELECT * INTO r FROM public.hx_module_registry WHERE code=p_module_code;
 IF NOT FOUND THEN RAISE EXCEPTION 'Unknown module code: %',p_module_code; END IF;
 SELECT id,published_at INTO v_id,v_old_pub FROM public.hx_module_pages WHERE module_code=p_module_code FOR UPDATE;
 IF v_id IS NOT NULL THEN
  SELECT jsonb_build_object('page',to_jsonb(p),'sections',COALESCE((SELECT jsonb_agg(to_jsonb(x)) FROM public.hx_module_sections x WHERE x.page_id=p.id),'[]'::jsonb),
   'kpis',COALESCE((SELECT jsonb_agg(to_jsonb(x)) FROM public.hx_module_kpis x WHERE x.page_id=p.id),'[]'::jsonb),
   'media',COALESCE((SELECT jsonb_agg(to_jsonb(x)) FROM public.hx_module_media x WHERE x.page_id=p.id),'[]'::jsonb),
   'faqs',COALESCE((SELECT jsonb_agg(to_jsonb(x)) FROM public.hx_module_faqs x WHERE x.page_id=p.id),'[]'::jsonb),
   'charts',COALESCE((SELECT jsonb_agg(to_jsonb(x)) FROM public.hx_module_charts x WHERE x.page_id=p.id),'[]'::jsonb))
  INTO v_snapshot FROM public.hx_module_pages p WHERE p.id=v_id;
  INSERT INTO public.hx_module_page_revisions(page_id,version_no,snapshot,change_summary,created_by)
  VALUES(v_id,(SELECT COALESCE(MAX(version_no),0)+1 FROM public.hx_module_page_revisions WHERE page_id=v_id),COALESCE(v_snapshot,'{}'::jsonb),COALESCE(p_change_summary,'Mise à jour éditoriale'),auth.uid());
 END IF;
 v_pub:=COALESCE((p_page->>'is_published')::boolean,false);
 v_status:=CASE WHEN v_pub THEN 'published' ELSE COALESCE(NULLIF(p_page->>'status',''),'draft') END;
 INSERT INTO public.hx_module_pages(module_code,module_number,module_name,pole_code,operational_status,slug,hero_title,hero_subtitle,hero_image_url,hero_image_alt,intro,strategic_summary,investor_summary,seo_title,seo_description,status,is_published,translations,updated_by,published_at)
 VALUES(r.code,r.module_number,r.name,r.pole_code,r.status,COALESCE(NULLIF(p_page->>'slug',''),r.code),COALESCE(NULLIF(p_page->>'hero_title',''),r.name),
 COALESCE(p_page->>'hero_subtitle',''),COALESCE(p_page->>'hero_image_url',''),COALESCE(p_page->>'hero_image_alt',''),COALESCE(p_page->>'intro',''),
 COALESCE(p_page->>'strategic_summary',''),COALESCE(p_page->>'investor_summary',''),COALESCE(p_page->>'seo_title',''),COALESCE(p_page->>'seo_description',''),
 v_status,v_pub,COALESCE(p_page->'translations','{}'::jsonb),auth.uid(),CASE WHEN v_pub THEN COALESCE(v_old_pub,now()) ELSE NULL END)
 ON CONFLICT(module_code) DO UPDATE SET module_number=EXCLUDED.module_number,module_name=EXCLUDED.module_name,pole_code=EXCLUDED.pole_code,
 operational_status=EXCLUDED.operational_status,slug=EXCLUDED.slug,hero_title=EXCLUDED.hero_title,hero_subtitle=EXCLUDED.hero_subtitle,
 hero_image_url=EXCLUDED.hero_image_url,hero_image_alt=EXCLUDED.hero_image_alt,intro=EXCLUDED.intro,strategic_summary=EXCLUDED.strategic_summary,
 investor_summary=EXCLUDED.investor_summary,seo_title=EXCLUDED.seo_title,seo_description=EXCLUDED.seo_description,status=EXCLUDED.status,
 is_published=EXCLUDED.is_published,translations=EXCLUDED.translations,updated_by=auth.uid(),
 published_at=CASE WHEN EXCLUDED.is_published THEN COALESCE(public.hx_module_pages.published_at,now()) ELSE NULL END
 RETURNING id INTO v_id;

 DELETE FROM public.hx_module_sections WHERE page_id=v_id;
 INSERT INTO public.hx_module_sections(page_id,section_key,section_type,title,subtitle,body,translations,display_order,is_visible)
 SELECT v_id,x.section_key,COALESCE(x.section_type,'rich_text'),COALESCE(x.title,''),COALESCE(x.subtitle,''),COALESCE(x.body,'{}'::jsonb),COALESCE(x.translations,'{}'::jsonb),COALESCE(x.display_order,0),COALESCE(x.is_visible,true)
 FROM jsonb_to_recordset(COALESCE(p_sections,'[]'::jsonb)) x(section_key text,section_type text,title text,subtitle text,body jsonb,translations jsonb,display_order int,is_visible boolean);

 DELETE FROM public.hx_module_kpis WHERE page_id=v_id;
 INSERT INTO public.hx_module_kpis(page_id,metric_key,label,value_label,unit,metric_status,source_note,translations,as_of_date,display_order,is_visible)
 SELECT v_id,x.metric_key,COALESCE(x.label,''),COALESCE(x.value_label,'À documenter'),COALESCE(x.unit,''),COALESCE(x.metric_status,'to_define'),COALESCE(x.source_note,''),COALESCE(x.translations,'{}'::jsonb),x.as_of_date,COALESCE(x.display_order,0),COALESCE(x.is_visible,true)
 FROM jsonb_to_recordset(COALESCE(p_kpis,'[]'::jsonb)) x(metric_key text,label text,value_label text,unit text,metric_status text,source_note text,translations jsonb,as_of_date date,display_order int,is_visible boolean);

 DELETE FROM public.hx_module_media WHERE page_id=v_id;
 INSERT INTO public.hx_module_media(page_id,media_type,title,asset_url,alt_text,caption,source_type,rights_note,is_featured,is_public,display_order)
 SELECT v_id,COALESCE(x.media_type,'image'),COALESCE(x.title,''),x.asset_url,COALESCE(x.alt_text,''),COALESCE(x.caption,''),COALESCE(x.source_type,'uploaded'),COALESCE(x.rights_note,''),COALESCE(x.is_featured,false),COALESCE(x.is_public,true),COALESCE(x.display_order,0)
 FROM jsonb_to_recordset(COALESCE(p_media,'[]'::jsonb)) x(media_type text,title text,asset_url text,alt_text text,caption text,source_type text,rights_note text,is_featured boolean,is_public boolean,display_order int)
 WHERE NULLIF(x.asset_url,'') IS NOT NULL;

 DELETE FROM public.hx_module_faqs WHERE page_id=v_id;
 INSERT INTO public.hx_module_faqs(page_id,question,answer,translations,display_order,is_visible)
 SELECT v_id,x.question,x.answer,COALESCE(x.translations,'{}'::jsonb),COALESCE(x.display_order,0),COALESCE(x.is_visible,true)
 FROM jsonb_to_recordset(COALESCE(p_faqs,'[]'::jsonb)) x(question text,answer text,translations jsonb,display_order int,is_visible boolean)
 WHERE NULLIF(x.question,'') IS NOT NULL AND NULLIF(x.answer,'') IS NOT NULL;

 DELETE FROM public.hx_module_charts WHERE page_id=v_id;
 INSERT INTO public.hx_module_charts(page_id,chart_key,title,subtitle,chart_type,data,data_status,source_note,unit,translations,display_order,is_visible)
 SELECT v_id,x.chart_key,x.title,COALESCE(x.subtitle,''),COALESCE(x.chart_type,'roadmap'),COALESCE(x.data,'[]'::jsonb),COALESCE(x.data_status,'illustrative'),COALESCE(x.source_note,''),COALESCE(x.unit,''),COALESCE(x.translations,'{}'::jsonb),COALESCE(x.display_order,0),COALESCE(x.is_visible,true)
 FROM jsonb_to_recordset(COALESCE(p_charts,'[]'::jsonb)) x(chart_key text,title text,subtitle text,chart_type text,data jsonb,data_status text,source_note text,unit text,translations jsonb,display_order int,is_visible boolean);
 RETURN v_id;
END $$;

REVOKE ALL ON FUNCTION public.hx_save_module_page(text,jsonb,jsonb,jsonb,jsonb,jsonb,jsonb,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.hx_save_module_page(text,jsonb,jsonb,jsonb,jsonb,jsonb,jsonb,text) TO authenticated;

INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
VALUES('hx-module-media','hx-module-media',true,10485760,ARRAY['image/jpeg','image/png','image/webp','image/avif','application/pdf'])
ON CONFLICT(id) DO NOTHING;

DROP POLICY IF EXISTS hx_module_media_storage_read_admin ON storage.objects;
CREATE POLICY hx_module_media_storage_read_admin ON storage.objects FOR SELECT TO authenticated
USING(bucket_id='hx-module-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')));
DROP POLICY IF EXISTS hx_module_media_storage_insert_admin ON storage.objects;
CREATE POLICY hx_module_media_storage_insert_admin ON storage.objects FOR INSERT TO authenticated
WITH CHECK(bucket_id='hx-module-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')));
DROP POLICY IF EXISTS hx_module_media_storage_update_admin ON storage.objects;
CREATE POLICY hx_module_media_storage_update_admin ON storage.objects FOR UPDATE TO authenticated
USING(bucket_id='hx-module-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')))
WITH CHECK(bucket_id='hx-module-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')));
DROP POLICY IF EXISTS hx_module_media_storage_delete_admin ON storage.objects;
CREATE POLICY hx_module_media_storage_delete_admin ON storage.objects FOR DELETE TO authenticated
USING(bucket_id='hx-module-media' AND public.hx_has_admin_role(ARRAY['super_admin']::text[]));

CREATE TEMP TABLE hx_v2416_seed(module_code text PRIMARY KEY,slug text NOT NULL,hero_image_url text NOT NULL,translations jsonb NOT NULL) ON COMMIT DROP;
INSERT INTO hx_v2416_seed(module_code,slug,hero_image_url,translations) VALUES
('corporate','corporate','https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Corporate — Gouvernance et portefeuille multisectoriel","hero_subtitle":"Présenter l’identité, la vision, les pôles stratégiques et les projets publics de HORIZONXPERT.","intro":"HORIZONXPERT structure et pilote un portefeuille d’initiatives multisectorielles. Ce module constitue la porte d’entrée institutionnelle et organise la présentation de la gouvernance, des pôles, des projets et des contacts.","strategic_summary":"HORIZONXPERT structure et pilote un portefeuille d’initiatives multisectorielles. Ce module constitue la porte d’entrée institutionnelle et organise la présentation de la gouvernance, des pôles, des projets et des contacts.","investor_summary":"Les partenaires et financeurs disposent d’une vue d’ensemble du portefeuille, des responsabilités et du niveau de maturité des dossiers, sans confusion entre objectifs et réalisations.","seo_title":"Corporate — Gouvernance et portefeuille multisectoriel | HORIZONXPERT","seo_description":"HORIZONXPERT structure et pilote un portefeuille d’initiatives multisectorielles. Ce module constitue la porte d’entrée institutionnelle et organise la présentation de la gouvernance, des pôles, des projets et des contacts."},"en":{"hero_title":"Corporate — Governance and multisector portfolio","hero_subtitle":"Present HORIZONXPERT identity, vision, strategic poles and public projects.","intro":"HORIZONXPERT structures and steers a portfolio of multisector initiatives. This module is the institutional entry point for governance, poles, projects and contacts.","strategic_summary":"HORIZONXPERT structures and steers a portfolio of multisector initiatives. This module is the institutional entry point for governance, poles, projects and contacts.","investor_summary":"Partners and funders receive an overview of the portfolio, responsibilities and dossier maturity, distinguishing objectives from achievements.","seo_title":"Corporate — Governance and multisector portfolio | HORIZONXPERT","seo_description":"HORIZONXPERT structures and steers a portfolio of multisector initiatives. This module is the institutional entry point for governance, poles, projects and contacts."}}$j$::jsonb),
('cms_media_center','cms-media-center','https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"CMS & Media Center — Gestion éditoriale","hero_subtitle":"Créer, traduire, illustrer, valider et publier les contenus du groupe.","intro":"Le CMS centralise les pages, sections, médias, modèles, traductions et versions. Il permet aux équipes autorisées de faire évoluer les contenus sans modifier directement le code.","strategic_summary":"Le CMS centralise les pages, sections, médias, modèles, traductions et versions. Il permet aux équipes autorisées de faire évoluer les contenus sans modifier directement le code.","investor_summary":"Le module améliore la cohérence de marque, la traçabilité des publications et la maîtrise des droits médias.","seo_title":"CMS & Media Center — Gestion éditoriale | HORIZONXPERT","seo_description":"Le CMS centralise les pages, sections, médias, modèles, traductions et versions. Il permet aux équipes autorisées de faire évoluer les contenus sans modifier directement le code."},"en":{"hero_title":"CMS & Media Center — Editorial management","hero_subtitle":"Create, translate, illustrate, review and publish group content.","intro":"The CMS centralizes pages, sections, media, templates, translations and versions. Authorized teams can update content without directly changing code.","strategic_summary":"The CMS centralizes pages, sections, media, templates, translations and versions. Authorized teams can update content without directly changing code.","investor_summary":"The module improves brand consistency, publication traceability and media-rights management.","seo_title":"CMS & Media Center — Editorial management | HORIZONXPERT","seo_description":"The CMS centralizes pages, sections, media, templates, translations and versions. Authorized teams can update content without directly changing code."}}$j$::jsonb),
('ecosystem_hub','ecosystem-hub','https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Ecosystem Hub — Cartographie des écosystèmes","hero_subtitle":"Référencer les plateformes, leurs propriétaires, leurs statuts et leurs intégrations.","intro":"Le hub décrit les écosystèmes numériques du portefeuille et leurs responsabilités, sans fusionner leurs infrastructures, leurs bases ou leurs finances.","strategic_summary":"Le hub décrit les écosystèmes numériques du portefeuille et leurs responsabilités, sans fusionner leurs infrastructures, leurs bases ou leurs finances.","investor_summary":"Les partenaires comprennent le périmètre, les dépendances et le cycle de vie de chaque plateforme. EQUIPMALL demeure un écosystème indépendant.","seo_title":"Ecosystem Hub — Cartographie des écosystèmes | HORIZONXPERT","seo_description":"Le hub décrit les écosystèmes numériques du portefeuille et leurs responsabilités, sans fusionner leurs infrastructures, leurs bases ou leurs finances."},"en":{"hero_title":"Ecosystem Hub — Ecosystem directory","hero_subtitle":"Catalog platforms, owners, statuses and integrations.","intro":"The hub describes digital ecosystems and their responsibilities without merging infrastructure, databases or finances.","strategic_summary":"The hub describes digital ecosystems and their responsibilities without merging infrastructure, databases or finances.","investor_summary":"Partners understand each platform’s scope, dependencies and lifecycle. EQUIPMALL remains an independent ecosystem.","seo_title":"Ecosystem Hub — Ecosystem directory | HORIZONXPERT","seo_description":"The hub describes digital ecosystems and their responsibilities without merging infrastructure, databases or finances."}}$j$::jsonb),
('identity_organizations','identity-organizations','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Identité & organisations — Référentiels de confiance","hero_subtitle":"Gérer les profils, organisations, membres, représentants, mandats et consentements.","intro":"Ce module structure les identités et relations organisationnelles afin de fiabiliser les responsabilités, les appartenances et les autorisations dans les processus du groupe.","strategic_summary":"Ce module structure les identités et relations organisationnelles afin de fiabiliser les responsabilités, les appartenances et les autorisations dans les processus du groupe.","investor_summary":"Une identité maîtrisée renforce la conformité, la qualité des relations et la traçabilité des responsabilités.","seo_title":"Identité & organisations — Référentiels de confiance | HORIZONXPERT","seo_description":"Ce module structure les identités et relations organisationnelles afin de fiabiliser les responsabilités, les appartenances et les autorisations dans les processus du groupe."},"en":{"hero_title":"Identity & Organizations — Trusted records","hero_subtitle":"Manage profiles, organizations, members, representatives, mandates and consent.","intro":"This module structures identities and organizational relationships to improve accountability, memberships and permissions across group processes.","strategic_summary":"This module structures identities and organizational relationships to improve accountability, memberships and permissions across group processes.","investor_summary":"Controlled identity management strengthens compliance, relationship quality and accountability.","seo_title":"Identity & Organizations — Trusted records | HORIZONXPERT","seo_description":"This module structures identities and organizational relationships to improve accountability, memberships and permissions across group processes."}}$j$::jsonb),
('control_center','control-center','https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Control Center — Administration et gouvernance","hero_subtitle":"Administrer les utilisateurs, rôles, permissions, paramètres, modules et audits.","intro":"Le Control Center est l’espace privé de pilotage HORIZONXPERT. Il applique les droits par rôle et périmètre, avec journalisation des opérations sensibles.","strategic_summary":"Le Control Center est l’espace privé de pilotage HORIZONXPERT. Il applique les droits par rôle et périmètre, avec journalisation des opérations sensibles.","investor_summary":"Une gouvernance documentée permet d’évaluer les responsabilités, les contrôles internes et la traçabilité des décisions.","seo_title":"Control Center — Administration et gouvernance | HORIZONXPERT","seo_description":"Le Control Center est l’espace privé de pilotage HORIZONXPERT. Il applique les droits par rôle et périmètre, avec journalisation des opérations sensibles."},"en":{"hero_title":"Control Center — Administration and governance","hero_subtitle":"Administer users, roles, permissions, settings, modules and audits.","intro":"Control Center is the private HORIZONXPERT steering workspace. It applies role- and scope-based permissions and logs sensitive operations.","strategic_summary":"Control Center is the private HORIZONXPERT steering workspace. It applies role- and scope-based permissions and logs sensitive operations.","investor_summary":"Documented governance helps assess responsibilities, internal controls and decision traceability.","seo_title":"Control Center — Administration and governance | HORIZONXPERT","seo_description":"Control Center is the private HORIZONXPERT steering workspace. It applies role- and scope-based permissions and logs sensitive operations."}}$j$::jsonb),
('group_crm','group-crm','https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"CRM Groupe — Relations et opportunités","hero_subtitle":"Centraliser prospects, clients, fournisseurs, investisseurs, institutions et interactions.","intro":"Le CRM organise les contacts, organisations, interactions, tâches et opportunités des six pôles, en évitant les doublons et en respectant les autorisations.","strategic_summary":"Le CRM organise les contacts, organisations, interactions, tâches et opportunités des six pôles, en évitant les doublons et en respectant les autorisations.","investor_summary":"Le pipeline relationnel et les conversions seront mesurés à partir des données réellement enregistrées, pas d’estimations présentées comme des résultats.","seo_title":"CRM Groupe — Relations et opportunités | HORIZONXPERT","seo_description":"Le CRM organise les contacts, organisations, interactions, tâches et opportunités des six pôles, en évitant les doublons et en respectant les autorisations."},"en":{"hero_title":"Group CRM — Relationships and opportunities","hero_subtitle":"Centralize prospects, clients, suppliers, investors, institutions and interactions.","intro":"CRM organizes contacts, organizations, interactions, tasks and opportunities across six poles, preventing duplicates and respecting permissions.","strategic_summary":"CRM organizes contacts, organizations, interactions, tasks and opportunities across six poles, preventing duplicates and respecting permissions.","investor_summary":"Relationship pipeline and conversions will be measured from actual records, not estimates presented as results.","seo_title":"Group CRM — Relationships and opportunities | HORIZONXPERT","seo_description":"CRM organizes contacts, organizations, interactions, tasks and opportunities across six poles, preventing duplicates and respecting permissions."}}$j$::jsonb),
('requests_service_desk','requests-service-desk','https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Requests & Service Desk — Gestion des demandes","hero_subtitle":"Traiter les demandes, RFQ, devis, partenariats, réclamations, tickets et SLA.","intro":"Le module relie chaque demande à une catégorie, une priorité, un responsable, une réponse et une clôture documentée.","strategic_summary":"Le module relie chaque demande à une catégorie, une priorité, un responsable, une réponse et une clôture documentée.","investor_summary":"La qualité de service pourra être mesurée par les délais et taux de résolution calculés sur les tickets réels.","seo_title":"Requests & Service Desk — Gestion des demandes | HORIZONXPERT","seo_description":"Le module relie chaque demande à une catégorie, une priorité, un responsable, une réponse et une clôture documentée."},"en":{"hero_title":"Requests & Service Desk — Request management","hero_subtitle":"Handle requests, RFQs, quotations, partnerships, complaints, tickets and SLAs.","intro":"The module links each request to a category, priority, owner, response and documented closure.","strategic_summary":"The module links each request to a category, priority, owner, response and documented closure.","investor_summary":"Service quality can be measured through response times and resolution rates calculated from actual tickets.","seo_title":"Requests & Service Desk — Request management | HORIZONXPERT","seo_description":"The module links each request to a category, priority, owner, response and documented closure."}}$j$::jsonb),
('partner_expert_network','partner-expert-network','https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Partner & Expert Network — Réseau qualifié","hero_subtitle":"Qualifier les partenaires, experts, compétences, références, certifications et missions.","intro":"Le réseau organise l’onboarding, la vérification des profils, l’affectation des missions et l’évaluation des prestations.","strategic_summary":"Le réseau organise l’onboarding, la vérification des profils, l’affectation des missions et l’évaluation des prestations.","investor_summary":"Un réseau qualifié peut faciliter l’accès à des compétences locales et spécialisées, sous réserve de références vérifiées.","seo_title":"Partner & Expert Network — Réseau qualifié | HORIZONXPERT","seo_description":"Le réseau organise l’onboarding, la vérification des profils, l’affectation des missions et l’évaluation des prestations."},"en":{"hero_title":"Partner & Expert Network — Qualified network","hero_subtitle":"Qualify partners, experts, skills, references, certifications and assignments.","intro":"The network organizes onboarding, profile verification, assignment and service evaluation.","strategic_summary":"The network organizes onboarding, profile verification, assignment and service evaluation.","investor_summary":"A qualified network can improve access to local and specialist capabilities, subject to verified references.","seo_title":"Partner & Expert Network — Qualified network | HORIZONXPERT","seo_description":"The network organizes onboarding, profile verification, assignment and service evaluation."}}$j$::jsonb),
('horizonxpert_projects','horizonxpert-projects','https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"HorizonXpert Projects — Structuration des projets","hero_subtitle":"Organiser études, budgets, jalons, risques, livrables, preuves et reporting.","intro":"Chaque projet doit documenter son porteur, son périmètre, ses bénéficiaires, son modèle économique, ses coûts, ses risques et ses indicateurs.","strategic_summary":"Chaque projet doit documenter son porteur, son périmètre, ses bénéficiaires, son modèle économique, ses coûts, ses risques et ses indicateurs.","investor_summary":"Les bailleurs peuvent examiner des dossiers structurés, avec accès adapté à leur rôle et distinction entre hypothèses, budgets approuvés et réalisations.","seo_title":"HorizonXpert Projects — Structuration des projets | HORIZONXPERT","seo_description":"Chaque projet doit documenter son porteur, son périmètre, ses bénéficiaires, son modèle économique, ses coûts, ses risques et ses indicateurs."},"en":{"hero_title":"HorizonXpert Projects — Project structuring","hero_subtitle":"Organize studies, budgets, milestones, risks, deliverables, evidence and reporting.","intro":"Each project must document its owner, scope, beneficiaries, business model, costs, risks and indicators.","strategic_summary":"Each project must document its owner, scope, beneficiaries, business model, costs, risks and indicators.","investor_summary":"Funders can review structured dossiers with role-based access and clear distinctions between assumptions, approved budgets and actuals.","seo_title":"HorizonXpert Projects — Project structuring | HORIZONXPERT","seo_description":"Each project must document its owner, scope, beneficiaries, business model, costs, risks and indicators."}}$j$::jsonb),
('horizonxpert_invest','horizonxpert-invest','https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"HorizonXpert Invest — Relations investisseurs","hero_subtitle":"Qualifier les investisseurs, gérer les demandes d’accès et suivre les dossiers contractuels.","intro":"Le module organise les présentations, demandes d’information, accords de confidentialité et accès temporaires aux dossiers autorisés.","strategic_summary":"Le module organise les présentations, demandes d’information, accords de confidentialité et accès temporaires aux dossiers autorisés.","investor_summary":"Aucun rendement, montant, titre ou condition d’investissement ne sera présenté comme une offre sans validation juridique, financière et contractuelle.","seo_title":"HorizonXpert Invest — Relations investisseurs | HORIZONXPERT","seo_description":"Le module organise les présentations, demandes d’information, accords de confidentialité et accès temporaires aux dossiers autorisés."},"en":{"hero_title":"HorizonXpert Invest — Investor relations","hero_subtitle":"Qualify investors, manage access requests and track contractual dossiers.","intro":"The module organizes presentations, information requests, confidentiality agreements and temporary access to authorized dossiers.","strategic_summary":"The module organizes presentations, information requests, confidentiality agreements and temporary access to authorized dossiers.","investor_summary":"No return, amount, security or investment term is presented as an offer without legal, financial and contractual validation.","seo_title":"HorizonXpert Invest — Investor relations | HORIZONXPERT","seo_description":"The module organizes presentations, information requests, confidentiality agreements and temporary access to authorized dossiers."}}$j$::jsonb),
('procurement_sourcing','procurement-sourcing','https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Procurement & Sourcing — Achats et approvisionnement","hero_subtitle":"Préparer les besoins, consulter les fournisseurs, comparer les offres et calculer le coût rendu.","intro":"Le module relie spécifications, consultations, comparatifs, décisions d’achat, commandes et réceptions.","strategic_summary":"Le module relie spécifications, consultations, comparatifs, décisions d’achat, commandes et réceptions.","investor_summary":"Les délais, écarts de prix et économies ne seront publiés qu’à partir de données d’achat vérifiées.","seo_title":"Procurement & Sourcing — Achats et approvisionnement | HORIZONXPERT","seo_description":"Le module relie spécifications, consultations, comparatifs, décisions d’achat, commandes et réceptions."},"en":{"hero_title":"Procurement & Sourcing — Purchasing and supply","hero_subtitle":"Define needs, consult suppliers, compare bids and calculate landed cost.","intro":"The module links specifications, consultations, comparisons, purchasing decisions, orders and receipts.","strategic_summary":"The module links specifications, consultations, comparisons, purchasing decisions, orders and receipts.","investor_summary":"Lead times, price variances and savings will be published only from verified purchasing data.","seo_title":"Procurement & Sourcing — Purchasing and supply | HORIZONXPERT","seo_description":"The module links specifications, consultations, comparisons, purchasing decisions, orders and receipts."}}$j$::jsonb),
('operations_assets','operations-assets','https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Operations & Assets — Opérations et actifs","hero_subtitle":"Coordonner logistique, actifs, location, installation, maintenance et SAV.","intro":"Le module suit les ordres de travail, les équipements, les interventions, les garanties et les preuves de réception.","strategic_summary":"Le module suit les ordres de travail, les équipements, les interventions, les garanties et les preuves de réception.","investor_summary":"La disponibilité des actifs et les délais d’intervention seront mesurés à partir des données opérationnelles réelles.","seo_title":"Operations & Assets — Opérations et actifs | HORIZONXPERT","seo_description":"Le module suit les ordres de travail, les équipements, les interventions, les garanties et les preuves de réception."},"en":{"hero_title":"Operations & Assets — Operations and assets","hero_subtitle":"Coordinate logistics, assets, rentals, installation, maintenance and after-sales service.","intro":"The module tracks work orders, equipment, interventions, warranties and acceptance evidence.","strategic_summary":"The module tracks work orders, equipment, interventions, warranties and acceptance evidence.","investor_summary":"Asset availability and intervention times will be measured from actual operational data.","seo_title":"Operations & Assets — Operations and assets | HORIZONXPERT","seo_description":"The module tracks work orders, equipment, interventions, warranties and acceptance evidence."}}$j$::jsonb),
('finance_bi','finance-bi','https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Finance & BI — Pilotage financier et analytique","hero_subtitle":"Structurer budgets, coûts, recettes, rapprochements, KPI, rapports et consolidation.","intro":"Les chiffres doivent être reliés à une source, une période, une devise et un statut de validation avant toute consolidation.","strategic_summary":"Les chiffres doivent être reliés à une source, une période, une devise et un statut de validation avant toute consolidation.","investor_summary":"Les rapports distingueront budget, prévision, engagement et réalisé. Le module ne se présente pas comme une comptabilité certifiée avant validation dédiée.","seo_title":"Finance & BI — Pilotage financier et analytique | HORIZONXPERT","seo_description":"Les chiffres doivent être reliés à une source, une période, une devise et un statut de validation avant toute consolidation."},"en":{"hero_title":"Finance & BI — Financial and analytical steering","hero_subtitle":"Structure budgets, costs, revenue, reconciliations, KPIs, reports and consolidation.","intro":"Figures must be linked to a source, period, currency and validation status before consolidation.","strategic_summary":"Figures must be linked to a source, period, currency and validation status before consolidation.","investor_summary":"Reports will distinguish budget, forecast, commitment and actuals. The module is not presented as certified accounting before dedicated validation.","seo_title":"Finance & BI — Financial and analytical steering | HORIZONXPERT","seo_description":"Figures must be linked to a source, period, currency and validation status before consolidation."}}$j$::jsonb),
('media_growth_ads','media-growth-ads','https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Media, Growth & ADS — Visibilité et croissance","hero_subtitle":"Piloter SEO, campagnes, publications, analytics et publicité encadrée.","intro":"Le module relie calendrier éditorial, référencement, campagnes, audiences et reporting, selon les connecteurs réellement configurés.","strategic_summary":"Le module relie calendrier éditorial, référencement, campagnes, audiences et reporting, selon les connecteurs réellement configurés.","investor_summary":"Les audiences, coûts d’acquisition et conversions seront affichés uniquement lorsque les sources sont connectées et validées.","seo_title":"Media, Growth & ADS — Visibilité et croissance | HORIZONXPERT","seo_description":"Le module relie calendrier éditorial, référencement, campagnes, audiences et reporting, selon les connecteurs réellement configurés."},"en":{"hero_title":"Media, Growth & ADS — Visibility and growth","hero_subtitle":"Manage SEO, campaigns, publishing, analytics and governed advertising.","intro":"The module links editorial calendars, search visibility, campaigns, audiences and reporting according to configured connectors.","strategic_summary":"The module links editorial calendars, search visibility, campaigns, audiences and reporting according to configured connectors.","investor_summary":"Audiences, acquisition costs and conversions will be displayed only when sources are connected and validated.","seo_title":"Media, Growth & ADS — Visibility and growth | HORIZONXPERT","seo_description":"The module links editorial calendars, search visibility, campaigns, audiences and reporting according to configured connectors."}}$j$::jsonb),
('ai_intelligence','ai-intelligence','https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"AI & Intelligence — Intelligence assistée","hero_subtitle":"Mobiliser assistants, OCR, veille, traduction et analyse avec contrôle humain.","intro":"L’IA assiste la recherche, l’extraction documentaire et l’analyse. Les décisions restent sous responsabilité humaine.","strategic_summary":"L’IA assiste la recherche, l’extraction documentaire et l’analyse. Les décisions restent sous responsabilité humaine.","investor_summary":"Les gains de temps et de qualité seront évalués sur des cas d’usage mesurés, sans promesse de productivité non vérifiée.","seo_title":"AI & Intelligence — Intelligence assistée | HORIZONXPERT","seo_description":"L’IA assiste la recherche, l’extraction documentaire et l’analyse. Les décisions restent sous responsabilité humaine."},"en":{"hero_title":"AI & Intelligence — Assisted intelligence","hero_subtitle":"Use assistants, OCR, monitoring, translation and analysis with human oversight.","intro":"AI assists research, document extraction and analysis. Decisions remain under human responsibility.","strategic_summary":"AI assists research, document extraction and analysis. Decisions remain under human responsibility.","investor_summary":"Time and quality gains will be evaluated through measured use cases, without unverified productivity claims.","seo_title":"AI & Intelligence — Assisted intelligence | HORIZONXPERT","seo_description":"AI assists research, document extraction and analysis. Decisions remain under human responsibility."}}$j$::jsonb),
('innovation_academy','innovation-academy','https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Innovation & Academy — Compétences et innovation","hero_subtitle":"Organiser challenges, incubation, experts, événements, formations et ressources.","intro":"Le module relie apprentissage, expérimentation et accompagnement à des besoins économiques et territoriaux identifiés.","strategic_summary":"Le module relie apprentissage, expérimentation et accompagnement à des besoins économiques et territoriaux identifiés.","investor_summary":"Les résultats seront mesurés à partir des participants, compétences, prototypes et projets effectivement accompagnés.","seo_title":"Innovation & Academy — Compétences et innovation | HORIZONXPERT","seo_description":"Le module relie apprentissage, expérimentation et accompagnement à des besoins économiques et territoriaux identifiés."},"en":{"hero_title":"Innovation & Academy — Skills and innovation","hero_subtitle":"Organize challenges, incubation, experts, events, training and resources.","intro":"The module connects learning, experimentation and support to identified economic and territorial needs.","strategic_summary":"The module connects learning, experimentation and support to identified economic and territorial needs.","investor_summary":"Results will be measured through actual participants, skills, prototypes and supported projects.","seo_title":"Innovation & Academy — Skills and innovation | HORIZONXPERT","seo_description":"The module connects learning, experimentation and support to identified economic and territorial needs."}}$j$::jsonb),
('funding_impact','funding-impact-r3-crowdfunding','https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Funding & Impact — Financement et impact R3","hero_subtitle":"Préparer subventions, sponsoring, dons et reporting d’impact de manière responsable.","intro":"La priorité initiale concerne NENYO et EQUIPMALL. R3 reste limité à la préparation et aux expressions d’intérêt jusqu’aux validations juridiques, réglementaires et du prestataire.","strategic_summary":"La priorité initiale concerne NENYO et EQUIPMALL. R3 reste limité à la préparation et aux expressions d’intérêt jusqu’aux validations juridiques, réglementaires et du prestataire.","investor_summary":"Aucune collecte, souscription ou transaction n’est ouverte. Les bailleurs peuvent examiner le besoin, les bénéficiaires, le budget et la gouvernance documentés.","seo_title":"Funding & Impact — Financement et impact R3 | HORIZONXPERT","seo_description":"La priorité initiale concerne NENYO et EQUIPMALL. R3 reste limité à la préparation et aux expressions d’intérêt jusqu’aux validations juridiques, réglementaires et du prestataire."},"en":{"hero_title":"Funding & Impact — R3 funding and impact","hero_subtitle":"Prepare grants, sponsorship, donations and responsible impact reporting.","intro":"Initial priority is NENYO and EQUIPMALL. R3 remains limited to preparation and expressions of interest pending legal, regulatory and provider validations.","strategic_summary":"Initial priority is NENYO and EQUIPMALL. R3 remains limited to preparation and expressions of interest pending legal, regulatory and provider validations.","investor_summary":"No collection, subscription or transaction is open. Funders can review documented needs, beneficiaries, budget and governance.","seo_title":"Funding & Impact — R3 funding and impact | HORIZONXPERT","seo_description":"Initial priority is NENYO and EQUIPMALL. R3 remains limited to preparation and expressions of interest pending legal, regulatory and provider validations."}}$j$::jsonb),
('api_integrations','api-integrations','https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"API & Integrations — Connexions gouvernées","hero_subtitle":"Gérer connecteurs, webhooks, secrets serveur, quotas, supervision et révocation.","intro":"Les intégrations sont versionnées, documentées, limitées par scopes et réversibles. Les secrets restent côté serveur.","strategic_summary":"Les intégrations sont versionnées, documentées, limitées par scopes et réversibles. Les secrets restent côté serveur.","investor_summary":"Une architecture contrôlée facilite l’extension des services tout en maîtrisant les coûts, dépendances et risques fournisseurs.","seo_title":"API & Integrations — Connexions gouvernées | HORIZONXPERT","seo_description":"Les intégrations sont versionnées, documentées, limitées par scopes et réversibles. Les secrets restent côté serveur."},"en":{"hero_title":"API & Integrations — Governed connections","hero_subtitle":"Manage connectors, webhooks, server-side secrets, quotas, monitoring and revocation.","intro":"Integrations are versioned, documented, scope-limited and reversible. Secrets remain server-side.","strategic_summary":"Integrations are versioned, documented, scope-limited and reversible. Secrets remain server-side.","investor_summary":"A controlled architecture supports service expansion while managing costs, dependencies and supplier risks.","seo_title":"API & Integrations — Governed connections | HORIZONXPERT","seo_description":"Integrations are versioned, documented, scope-limited and reversible. Secrets remain server-side."}}$j$::jsonb),
('commercial_distribution_networks','commercial-distribution-networks','https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=1800&q=85',$j${"fr":{"hero_title":"Distribution & réseaux commerciaux — Accès marchés","hero_subtitle":"Déployer représentation de marques, agences, franchises, distribution et services commerciaux.","intro":"Le module structure les réseaux de vente, territoires, mandats, canaux de gros et détail et services commerciaux externalisés.","strategic_summary":"Le module structure les réseaux de vente, territoires, mandats, canaux de gros et détail et services commerciaux externalisés.","investor_summary":"Aucun mandat ni réseau n’est présumé acquis. Les territoires, contrats, coûts et résultats commerciaux seront documentés avant publication.","seo_title":"Distribution & réseaux commerciaux — Accès marchés | HORIZONXPERT","seo_description":"Le module structure les réseaux de vente, territoires, mandats, canaux de gros et détail et services commerciaux externalisés."},"en":{"hero_title":"Distribution & Commercial Networks — Market access","hero_subtitle":"Develop brand representation, agencies, franchises, distribution and commercial services.","intro":"The module structures sales networks, territories, mandates, wholesale and retail channels and outsourced commercial services.","strategic_summary":"The module structures sales networks, territories, mandates, wholesale and retail channels and outsourced commercial services.","investor_summary":"No mandate or network is assumed to exist. Territories, contracts, costs and commercial results will be documented before publication.","seo_title":"Distribution & Commercial Networks — Market access | HORIZONXPERT","seo_description":"The module structures sales networks, territories, mandates, wholesale and retail channels and outsourced commercial services."}}$j$::jsonb);

INSERT INTO public.hx_module_pages(module_code,module_number,module_name,pole_code,operational_status,slug,hero_title,hero_subtitle,hero_image_url,hero_image_alt,intro,strategic_summary,investor_summary,seo_title,seo_description,status,is_published,translations,published_at)
SELECT r.code,r.module_number,r.name,r.pole_code,r.status,s.slug,s.translations->'fr'->>'hero_title',s.translations->'fr'->>'hero_subtitle',
s.hero_image_url,s.translations->'fr'->>'hero_title',s.translations->'fr'->>'intro',s.translations->'fr'->>'strategic_summary',
s.translations->'fr'->>'investor_summary',s.translations->'fr'->>'seo_title',s.translations->'fr'->>'seo_description','published',true,s.translations,now()
FROM hx_v2416_seed s JOIN public.hx_module_registry r ON r.code=s.module_code
ON CONFLICT(module_code) DO NOTHING;

-- Five editorial sections per module, with bilingual content.
INSERT INTO public.hx_module_sections(page_id,section_key,section_type,title,body,translations,display_order,is_visible)
SELECT p.id,sec.section_key,'rich_text',sec.title_fr,jsonb_build_object('fr',sec.body_fr,'en',sec.body_en),
jsonb_build_object('fr',jsonb_build_object('title',sec.title_fr,'body',sec.body_fr,'bullets',sec.bullets_fr),
                   'en',jsonb_build_object('title',sec.title_en,'body',sec.body_en,'bullets',sec.bullets_en)),
sec.ord,true
FROM hx_v2416_seed s JOIN public.hx_module_pages p ON p.module_code=s.module_code
JOIN public.hx_module_registry r ON r.code=s.module_code
CROSS JOIN LATERAL (VALUES
 ('positioning','Positionnement stratégique','Strategic positioning',s.translations->'fr'->>'intro',s.translations->'en'->>'intro',ARRAY['Rôle dans le portefeuille','Périmètre et responsabilités'],ARRAY['Role in the portfolio','Scope and responsibilities'],1),
 ('capabilities','Périmètre et capacités','Scope and capabilities',COALESCE(r.translations->'fr'->>'description',r.description),COALESCE(r.translations->'en'->>'description',r.description),ARRAY['Processus et fonctions métier','Services et livrables à documenter'],ARRAY['Business processes and functions','Services and deliverables to document'],2),
 ('stakeholders','Valeur pour les parties prenantes','Stakeholder value',s.translations->'fr'->>'investor_summary',s.translations->'en'->>'investor_summary',ARRAY['Partenaires et bénéficiaires','Bailleurs et investisseurs selon les droits'],ARRAY['Partners and beneficiaries','Funders and investors subject to permissions'],3),
 ('governance','Gouvernance et maîtrise des risques','Governance and risk controls','Les informations, budgets, résultats et engagements sont publiés uniquement après validation et avec une source identifiable.','Information, budgets, results and commitments are published only after validation and with an identifiable source.',ARRAY['Validation métier et éditoriale','Confidentialité et traçabilité'],ARRAY['Business and editorial approval','Confidentiality and traceability'],4),
 ('roadmap','Cycle de déploiement indicatif','Indicative delivery lifecycle','Le parcours type comprend cadrage, conception, pilote, déploiement progressif et évaluation. Les dates et jalons réels doivent être définis par le responsable du module.','The typical pathway includes scoping, design, pilot, phased deployment and evaluation. Actual dates and milestones must be defined by the module owner.',ARRAY['Cadrage','Conception','Pilote et tests','Déploiement','Évaluation'],ARRAY['Scoping','Design','Pilot and testing','Deployment','Evaluation'],5)
) AS sec(section_key,title_fr,title_en,body_fr,body_en,bullets_fr,bullets_en,ord)
ON CONFLICT(page_id,section_key) DO NOTHING;

INSERT INTO public.hx_module_kpis(page_id,metric_key,label,value_label,metric_status,source_note,translations,display_order)
SELECT p.id,k.metric_key,k.label,'À documenter','to_define','Indicateur à définir à partir de données vérifiées, d’une période et d’une source documentée.',
jsonb_build_object('fr',jsonb_build_object('label',k.label,'value_label','À documenter'),'en',jsonb_build_object('label',k.label_en,'value_label','To be documented')),k.ord
FROM public.hx_module_pages p CROSS JOIN (VALUES
 ('coverage','Périmètre couvert','Coverage scope',1),('performance','Performance opérationnelle','Operational performance',2),('impact','Résultats et impact','Results and impact',3)
) AS k(metric_key,label,label_en,ord)
ON CONFLICT(page_id,metric_key) DO NOTHING;

INSERT INTO public.hx_module_media(page_id,media_type,title,asset_url,alt_text,caption,source_type,rights_note,is_featured,is_public,display_order)
SELECT p.id,'image','Visuel de couverture',s.hero_image_url,s.translations->'fr'->>'hero_title',
'Illustration générique externe — à remplacer par un visuel institutionnel validé.','illustrative',
'Vérifier les droits avant usage définitif et remplacer par un média HORIZONXPERT approuvé.',true,true,1
FROM hx_v2416_seed s JOIN public.hx_module_pages p ON p.module_code=s.module_code
ON CONFLICT(page_id,asset_url) DO NOTHING;

INSERT INTO public.hx_module_faqs(page_id,question,answer,translations,display_order)
SELECT p.id,'Le module est-il entièrement opérationnel ?',
'La publication de cette page décrit le périmètre du module et ne signifie pas que toutes ses fonctionnalités sont déjà déployées.',
jsonb_build_object('fr',jsonb_build_object('question','Le module est-il entièrement opérationnel ?','answer','La publication de cette page décrit le périmètre du module et ne signifie pas que toutes ses fonctionnalités sont déjà déployées.'),
'en',jsonb_build_object('question','Is the module fully operational?','answer','Publishing this page describes the module scope and does not mean every feature has been deployed.')),1
FROM public.hx_module_pages p
WHERE NOT EXISTS(SELECT 1 FROM public.hx_module_faqs f WHERE f.page_id=p.id AND f.display_order=1);

INSERT INTO public.hx_module_faqs(page_id,question,answer,translations,display_order)
SELECT p.id,'Comment obtenir des informations complémentaires ?',
'Contactez HORIZONXPERT en précisant le module, votre organisation et la nature de votre demande.',
jsonb_build_object('fr',jsonb_build_object('question','Comment obtenir des informations complémentaires ?','answer','Contactez HORIZONXPERT en précisant le module, votre organisation et la nature de votre demande.'),
'en',jsonb_build_object('question','How can I request further information?','answer','Contact HORIZONXPERT and specify the module, your organization and the nature of your request.')),2
FROM public.hx_module_pages p
WHERE NOT EXISTS(SELECT 1 FROM public.hx_module_faqs f WHERE f.page_id=p.id AND f.display_order=2);

INSERT INTO public.hx_module_charts(page_id,chart_key,title,subtitle,chart_type,data,data_status,source_note,translations,display_order)
SELECT p.id,'deployment_roadmap','Cycle indicatif de déploiement','Modèle de séquencement non daté, à valider par le responsable métier.',
'roadmap',jsonb_build_array(
 jsonb_build_object('label','Cadrage','description','Périmètre, besoins et responsabilités.'),
 jsonb_build_object('label','Conception','Architecture, modèle opérationnel, budget et risques.'),
 jsonb_build_object('label','Pilote','Tests et validation des processus.'),
 jsonb_build_object('label','Déploiement','Montée en charge progressive.'),
 jsonb_build_object('label','Évaluation','Mesure des résultats et amélioration continue.')
),'illustrative','Schéma indicatif non daté : ne constitue pas une preuve d’avancement.',
jsonb_build_object('fr',jsonb_build_object('title','Cycle indicatif de déploiement','subtitle','Modèle non daté à valider.'),'en',jsonb_build_object('title','Indicative deployment lifecycle','subtitle','Undated model to be validated.')),1
FROM public.hx_module_pages p
ON CONFLICT(page_id,chart_key) DO NOTHING;


-- Keep the page's operational status and registry labels synchronized without changing activation.
CREATE OR REPLACE FUNCTION public.hx_sync_module_page_registry()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 UPDATE public.hx_module_pages
 SET module_number=NEW.module_number,module_name=NEW.name,pole_code=NEW.pole_code,operational_status=NEW.status
 WHERE module_code=NEW.code;
 RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.hx_sync_module_page_registry() FROM PUBLIC,anon,authenticated;
DROP TRIGGER IF EXISTS hx_module_registry_sync_cms_page ON public.hx_module_registry;
CREATE TRIGGER hx_module_registry_sync_cms_page
AFTER UPDATE OF module_number,name,pole_code,status ON public.hx_module_registry
FOR EACH ROW EXECUTE FUNCTION public.hx_sync_module_page_registry();

-- Audit only page metadata; do not copy page body, investor text or document contents into the audit log.
CREATE OR REPLACE FUNCTION public.hx_audit_module_page_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE v_row jsonb; v_module_code text; v_entity_id text; v_action text; v_details jsonb;
BEGIN
 v_row := CASE WHEN TG_OP='DELETE' THEN pg_catalog.to_jsonb(OLD) ELSE pg_catalog.to_jsonb(NEW) END;
 v_module_code := v_row->>'module_code';
 v_entity_id := COALESCE(v_row->>'id',v_module_code);
 v_action := 'module_page.' || pg_catalog.lower(TG_OP);
 v_details := pg_catalog.jsonb_build_object(
   'module_code',v_module_code,'module_number',v_row->>'module_number','slug',v_row->>'slug',
   'operational_status',v_row->>'operational_status','content_status',v_row->>'status',
   'is_published',v_row->>'is_published'
 );
 INSERT INTO public.hx_admin_audit_logs(actor_user_id,action,entity_type,entity_id,details)
 VALUES((SELECT auth.uid()),v_action,'module_page',v_entity_id,v_details);
 IF TG_OP='DELETE' THEN RETURN OLD; END IF;
 RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.hx_audit_module_page_change() FROM PUBLIC,anon,authenticated;
DROP TRIGGER IF EXISTS hx_module_pages_audit ON public.hx_module_pages;
CREATE TRIGGER hx_module_pages_audit
AFTER INSERT OR UPDATE OR DELETE ON public.hx_module_pages
FOR EACH ROW EXECUTE FUNCTION public.hx_audit_module_page_change();

COMMIT;
NOTIFY pgrst,'reload schema';

SELECT
 (SELECT count(*) FROM public.hx_module_registry) AS total_modules,
 (SELECT count(*) FROM public.hx_module_pages) AS module_pages,
 (SELECT count(*) FROM public.hx_module_pages WHERE is_published=true) AS published_pages,
 (SELECT count(*) FROM public.hx_module_sections) AS sections,
 (SELECT count(*) FROM public.hx_module_kpis) AS kpis,
 (SELECT count(*) FROM public.hx_module_media) AS media,
 (SELECT count(*) FROM public.hx_module_faqs) AS faqs,
 (SELECT count(*) FROM public.hx_module_charts) AS charts;
