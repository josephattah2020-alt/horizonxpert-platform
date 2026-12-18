-- HORIZONXPERT V2.4.19
-- Public commercial catalogue + private internal module CMS.
-- Additive migration: preserves module records, statuses, dependencies, RBAC and integrations.
-- Apply only in the dedicated HORIZONXPERT Supabase project.

BEGIN;
SET LOCAL lock_timeout='5s';

DO $preflight$
BEGIN
  IF to_regprocedure('public.hx_has_admin_role(text[])') IS NULL THEN
    RAISE EXCEPTION 'Required helper public.hx_has_admin_role(text[]) is missing. No changes applied.';
  END IF;
  IF to_regprocedure('public.hx_has_permission(text,text,text)') IS NULL THEN
    RAISE EXCEPTION 'Required helper public.hx_has_permission(text,text,text) is missing. No changes applied.';
  END IF;
  IF to_regclass('storage.buckets') IS NULL OR to_regclass('storage.objects') IS NULL THEN
    RAISE EXCEPTION 'Supabase Storage schema is missing. No changes applied.';
  END IF;
  IF to_regclass('public.hx_module_pages') IS NULL
     OR to_regclass('public.hx_module_sections') IS NULL
     OR to_regclass('public.hx_module_kpis') IS NULL
     OR to_regclass('public.hx_module_media') IS NULL
     OR to_regclass('public.hx_module_faqs') IS NULL
     OR to_regclass('public.hx_module_charts') IS NULL
     OR to_regclass('public.hx_module_page_revisions') IS NULL THEN
    RAISE EXCEPTION 'The V2.4.16 module CMS schema is incomplete. Inspect the existing schema before applying this migration.';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id='hx-module-media') THEN
    RAISE EXCEPTION 'The dedicated hx-module-media bucket is missing. No changes applied.';
  END IF;
  IF EXISTS (SELECT 1 FROM storage.buckets WHERE id='hx-public-media' AND (public IS DISTINCT FROM true OR (allowed_mime_types IS NOT NULL AND NOT (allowed_mime_types @> ARRAY['image/jpeg','image/png','image/webp','image/avif']::text[])))) THEN
    RAISE EXCEPTION 'Existing hx-public-media bucket settings are incompatible. Inspect the bucket manually before applying this migration.';
  END IF;
END;
$preflight$;

-- Public-facing editorial and commercial catalogue. This table contains only
-- content intentionally approved for public display; private module data stays separate.
CREATE TABLE IF NOT EXISTS public.hx_public_content_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type text NOT NULL CHECK (content_type IN ('service','banner','announcement','partner','campaign')),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+([a-z0-9-]*[a-z0-9])?$'),
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  target_url text NOT NULL DEFAULT '',
  target_label text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  is_featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 100,
  translations jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(translations)='object'),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata)='object'),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL DEFAULT auth.uid(),
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT hx_public_content_target_url_check CHECK (target_url='' OR (target_url LIKE '/%' AND left(target_url,2)<>'//') OR target_url ~ '^https?://'),
  CONSTRAINT hx_public_content_image_url_check CHECK (image_url='' OR image_url ~ '^https?://')
);

CREATE INDEX IF NOT EXISTS hx_public_content_type_status_order_idx
  ON public.hx_public_content_items(content_type,status,sort_order,created_at DESC);
CREATE INDEX IF NOT EXISTS hx_public_content_featured_idx
  ON public.hx_public_content_items(content_type,is_featured,sort_order)
  WHERE status='published';

CREATE OR REPLACE FUNCTION public.hx_public_content_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path=''
AS $$
BEGIN
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.hx_public_content_touch_updated_at() FROM PUBLIC,anon,authenticated;

DROP TRIGGER IF EXISTS hx_public_content_items_touch ON public.hx_public_content_items;
CREATE TRIGGER hx_public_content_items_touch
BEFORE UPDATE ON public.hx_public_content_items
FOR EACH ROW EXECUTE FUNCTION public.hx_public_content_touch_updated_at();

ALTER TABLE public.hx_public_content_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS hx_public_content_public_read ON public.hx_public_content_items;
CREATE POLICY hx_public_content_public_read
ON public.hx_public_content_items FOR SELECT TO anon,authenticated
USING (status='published');

DROP POLICY IF EXISTS hx_public_content_admin_read ON public.hx_public_content_items;
CREATE POLICY hx_public_content_admin_read
ON public.hx_public_content_items FOR SELECT TO authenticated
USING (
  public.hx_has_admin_role(ARRAY['super_admin','admin_general','auditor']::text[])
  OR public.hx_has_permission('content.manage','global','')
);

DROP POLICY IF EXISTS hx_public_content_insert ON public.hx_public_content_items;
CREATE POLICY hx_public_content_insert
ON public.hx_public_content_items FOR INSERT TO authenticated
WITH CHECK (
  (public.hx_has_admin_role(ARRAY['super_admin']::text[])
   OR public.hx_has_permission('content.manage','global',''))
  AND created_by=(SELECT auth.uid())
  AND updated_by=(SELECT auth.uid())
);

DROP POLICY IF EXISTS hx_public_content_update ON public.hx_public_content_items;
CREATE POLICY hx_public_content_update
ON public.hx_public_content_items FOR UPDATE TO authenticated
USING (
  public.hx_has_admin_role(ARRAY['super_admin']::text[])
  OR public.hx_has_permission('content.manage','global','')
)
WITH CHECK (
  (public.hx_has_admin_role(ARRAY['super_admin']::text[])
   OR public.hx_has_permission('content.manage','global',''))
  AND updated_by=(SELECT auth.uid())
);

DROP POLICY IF EXISTS hx_public_content_delete ON public.hx_public_content_items;
CREATE POLICY hx_public_content_delete
ON public.hx_public_content_items FOR DELETE TO authenticated
USING (public.hx_has_admin_role(ARRAY['super_admin']::text[]));

REVOKE ALL ON public.hx_public_content_items FROM PUBLIC,anon,authenticated;
GRANT SELECT (id,content_type,slug,title,excerpt,body,image_url,image_alt,target_url,target_label,status,is_featured,sort_order,translations,metadata,published_at,created_at,updated_at) ON public.hx_public_content_items TO anon;
GRANT SELECT ON public.hx_public_content_items TO authenticated;
GRANT INSERT,UPDATE,DELETE ON public.hx_public_content_items TO authenticated;

-- Dedicated public image bucket for approved site assets only. Private module
-- media stays in hx-module-media and is not exposed through this bucket.
INSERT INTO storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
VALUES('hx-public-media','hx-public-media',true,8388608,ARRAY['image/jpeg','image/png','image/webp','image/avif'])
ON CONFLICT(id) DO UPDATE SET
  public=EXCLUDED.public,
  file_size_limit=EXCLUDED.file_size_limit,
  allowed_mime_types=EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS hx_public_media_storage_insert_admin ON storage.objects;
CREATE POLICY hx_public_media_storage_insert_admin ON storage.objects FOR INSERT TO authenticated
WITH CHECK(bucket_id='hx-public-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')));
DROP POLICY IF EXISTS hx_public_media_storage_update_admin ON storage.objects;
CREATE POLICY hx_public_media_storage_update_admin ON storage.objects FOR UPDATE TO authenticated
USING(bucket_id='hx-public-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')))
WITH CHECK(bucket_id='hx-public-media' AND (public.hx_has_admin_role(ARRAY['super_admin']::text[]) OR public.hx_has_permission('content.manage','global','')));
DROP POLICY IF EXISTS hx_public_media_storage_delete_admin ON storage.objects;
CREATE POLICY hx_public_media_storage_delete_admin ON storage.objects FOR DELETE TO authenticated
USING(bucket_id='hx-public-media' AND public.hx_has_admin_role(ARRAY['super_admin']::text[]));

-- Initial public service catalogue. These entries describe areas of work and
-- preparation pathways; they do not claim stock, signed contracts or live delivery.
INSERT INTO public.hx_public_content_items
(content_type,slug,title,excerpt,body,image_url,image_alt,target_url,target_label,status,is_featured,sort_order,translations,metadata,published_at)
VALUES
('service','commerce-sourcing','Commerce, sourcing & approvisionnement',
 'Recherche de fournisseurs, consultation, comparaison d’offres et coordination des achats sur les marchés locaux et internationaux.',
 'Qualification du besoin, recherche de fournisseurs, comparaison des propositions, préparation des achats et coordination des opérations d’approvisionnement. Les modalités, disponibilités, délais et conditions sont étudiés au cas par cas.',
 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1200&q=85','Port et conteneurs de commerce international','/contact?topic=Commerce%20et%20approvisionnement','Décrire mon besoin','published',true,10,
 $j${"fr":{"title":"Commerce, sourcing & approvisionnement","excerpt":"Recherche de fournisseurs, consultation, comparaison d’offres et coordination des achats sur les marchés locaux et internationaux.","body":"Qualification du besoin, recherche de fournisseurs, comparaison des propositions, préparation des achats et coordination des opérations d’approvisionnement. Les modalités, disponibilités, délais et conditions sont étudiés au cas par cas.","target_label":"Décrire mon besoin"},"en":{"title":"Trade, sourcing & procurement","excerpt":"Supplier identification, quotation reviews, offer comparisons and procurement coordination across local and international markets.","body":"Requirement qualification, supplier research, offer comparisons, purchasing preparation and procurement coordination. Availability, lead times and terms are assessed case by case.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"ShoppingCart","category":"Commerce & marchés","category_en":"Trade & markets","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('service','equipment-machinery-materials','Équipements, machines & matériaux',
 'Sourcing et distribution de matériels professionnels, industriels et d’infrastructure selon les cahiers des charges.',
 'Identification des équipements, machines, pièces, matériaux et fournitures adaptés à un besoin professionnel. Les demandes peuvent inclure la recherche de fournisseurs, la comparaison technique et commerciale et la coordination de livraison.',
 'https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=1200&q=85','Entrepôt et équipements professionnels','/contact?topic=Equipements%20machines%20et%20materiaux','Décrire mon besoin','published',true,20,
 $j${"fr":{"title":"Équipements, machines & matériaux","excerpt":"Sourcing et distribution de matériels professionnels, industriels et d’infrastructure selon les cahiers des charges.","body":"Identification des équipements, machines, pièces, matériaux et fournitures adaptés à un besoin professionnel. Les demandes peuvent inclure la recherche de fournisseurs, la comparaison technique et commerciale et la coordination de livraison.","target_label":"Décrire mon besoin"},"en":{"title":"Equipment, machinery & materials","excerpt":"Sourcing and distribution of professional, industrial and infrastructure equipment against defined specifications.","body":"Identification of equipment, machinery, parts, materials and supplies for professional requirements. Enquiries may include supplier research, technical and commercial comparisons and delivery coordination.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"Factory","category":"Industrie & infrastructures","category_en":"Industry & infrastructure","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('service','installation-maintenance','Installation, mise en service & maintenance',
 'Préparation et coordination d’interventions techniques, d’installation, de mise en service et de maintenance.',
 'Cadrage des besoins techniques, identification des compétences nécessaires, coordination des prestataires et préparation du suivi après installation. Toute intervention dépend de la qualification des intervenants, du périmètre et des conditions contractuelles.',
 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85','Intervention technique et équipement','/contact?topic=Installation%20maintenance%20et%20SAV','Décrire mon besoin','published',true,30,
 $j${"fr":{"title":"Installation, mise en service & maintenance","excerpt":"Préparation et coordination d’interventions techniques, d’installation, de mise en service et de maintenance.","body":"Cadrage des besoins techniques, identification des compétences nécessaires, coordination des prestataires et préparation du suivi après installation. Toute intervention dépend de la qualification des intervenants, du périmètre et des conditions contractuelles.","target_label":"Décrire mon besoin"},"en":{"title":"Installation, commissioning & maintenance","excerpt":"Planning and coordination of technical interventions, installation, commissioning and maintenance.","body":"Technical requirement scoping, identification of qualified expertise, service-provider coordination and after-installation follow-up planning. Each intervention depends on provider qualifications, scope and contractual terms.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"Wrench","category":"Services techniques","category_en":"Technical services","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('service','agriculture-value-chains','Agriculture & chaînes de valeur',
 'Appui aux chaînes de valeur agricoles, à l’élevage, à la transformation et à l’accès aux marchés.',
 'Structuration d’opportunités dans la production agricole, l’élevage, les intrants, la transformation et la commercialisation. Les projets sont évalués selon leur faisabilité, leurs ressources, leurs débouchés et leurs exigences réglementaires.',
 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85','Parcelle agricole et cultures','/contact?topic=Agriculture%20et%20chaines%20de%20valeur','Décrire mon besoin','published',true,40,
 $j${"fr":{"title":"Agriculture & chaînes de valeur","excerpt":"Appui aux chaînes de valeur agricoles, à l’élevage, à la transformation et à l’accès aux marchés.","body":"Structuration d’opportunités dans la production agricole, l’élevage, les intrants, la transformation et la commercialisation. Les projets sont évalués selon leur faisabilité, leurs ressources, leurs débouchés et leurs exigences réglementaires.","target_label":"Décrire mon besoin"},"en":{"title":"Agriculture & value chains","excerpt":"Support for agricultural value chains, livestock, processing and market access.","body":"Structuring opportunities in crop production, livestock, inputs, processing and marketing. Projects are assessed against feasibility, resources, market access and regulatory requirements.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"Sprout","category":"Agriculture & économie verte","category_en":"Agriculture & green economy","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('service','engineering-digital-solutions','Ingénierie, conseil & solutions numériques',
 'Conseil, études, ingénierie, accompagnement professionnel et préparation de solutions numériques.',
 'Analyse des besoins, cadrage fonctionnel, études, appui à la transformation numérique et préparation de plateformes ou d’outils adaptés. Les prestations sont définies selon les compétences mobilisables et le périmètre validé.',
 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85','Interface numérique et analyse de données','/contact?topic=Ingenierie%20conseil%20et%20numerique','Décrire mon besoin','published',true,50,
 $j${"fr":{"title":"Ingénierie, conseil & solutions numériques","excerpt":"Conseil, études, ingénierie, accompagnement professionnel et préparation de solutions numériques.","body":"Analyse des besoins, cadrage fonctionnel, études, appui à la transformation numérique et préparation de plateformes ou d’outils adaptés. Les prestations sont définies selon les compétences mobilisables et le périmètre validé.","target_label":"Décrire mon besoin"},"en":{"title":"Engineering, consulting & digital solutions","excerpt":"Consulting, studies, engineering, professional support and digital-solution development.","body":"Needs analysis, functional scoping, studies, digital-transformation support and preparation of platforms or tools. Services are defined according to available expertise and the agreed scope.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"Lightbulb","category":"Ingénierie & numérique","category_en":"Engineering & digital","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('service','commercial-representation-distribution','Représentation commerciale & distribution',
 'Représentation de marques et d’entreprises, développement de réseaux et coordination de distribution.',
 'Étude de marché, représentation commerciale, développement de réseaux de distribution, recherche de relais locaux et préparation de partenariats de commercialisation ou de franchise. Toute représentation est soumise à un mandat et à un accord formalisés.',
 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85','Centre logistique et distribution','/contact?topic=Representation%20commerciale%20et%20distribution','Décrire mon besoin','published',true,60,
 $j${"fr":{"title":"Représentation commerciale & distribution","excerpt":"Représentation de marques et d’entreprises, développement de réseaux et coordination de distribution.","body":"Étude de marché, représentation commerciale, développement de réseaux de distribution, recherche de relais locaux et préparation de partenariats de commercialisation ou de franchise. Toute représentation est soumise à un mandat et à un accord formalisés.","target_label":"Décrire mon besoin"},"en":{"title":"Commercial representation & distribution","excerpt":"Brand and company representation, network development and distribution coordination.","body":"Market assessment, commercial representation, distribution-network development, local partner identification and preparation of commercialization or franchise partnerships. Representation requires a formal mandate and agreement.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"Truck","category":"Distribution & réseaux commerciaux","category_en":"Distribution & commercial networks","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('service','project-studies-structuring','Études & structuration de projets',
 'Cadrage, études de faisabilité, structuration de dossiers et mobilisation de partenaires.',
 'Préparation de dossiers de projets : périmètre, bénéficiaires, modèle économique, besoins, risques, calendrier, budget prévisionnel et indicateurs. Les hypothèses financières et les demandes de financement doivent être documentées et validées avant toute sollicitation.',
 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85','Équipe professionnelle en réunion','/contact?topic=Etudes%20et%20structuration%20de%20projets','Décrire mon besoin','published',true,70,
 $j${"fr":{"title":"Études & structuration de projets","excerpt":"Cadrage, études de faisabilité, structuration de dossiers et mobilisation de partenaires.","body":"Préparation de dossiers de projets : périmètre, bénéficiaires, modèle économique, besoins, risques, calendrier, budget prévisionnel et indicateurs. Les hypothèses financières et les demandes de financement doivent être documentées et validées avant toute sollicitation.","target_label":"Décrire mon besoin"},"en":{"title":"Project studies & structuring","excerpt":"Scoping, feasibility studies, project-dossier preparation and partner mobilization.","body":"Preparation of project dossiers covering scope, beneficiaries, business model, requirements, risks, timelines, estimated budgets and indicators. Financial assumptions and funding requests must be documented and validated before solicitation.","target_label":"Describe my requirement"}}$j$::jsonb,
 $j${"icon":"Building2","category":"Développement territorial & projets","category_en":"Territorial development & projects","availability":"preparation","status_label_fr":"En préparation","status_label_en":"In preparation"}$j$::jsonb,now()),
('banner','hx-multisector-commerce','Commerce multisectoriel. Services intégrés.',
 'Une entreprise togolaise qui structure ses activités de négoce, d’approvisionnement, de distribution et de services professionnels.',
 'HORIZONXPERT prépare le déploiement progressif de ses activités commerciales et de services.',
 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1800&q=85','Port et conteneurs de commerce international','/divisions','Découvrir nos activités','published',true,1,
 $j${"fr":{"title":"Commerce multisectoriel. Services intégrés.","excerpt":"Une entreprise togolaise qui structure ses activités de négoce, d’approvisionnement, de distribution et de services professionnels.","target_label":"Découvrir nos activités"},"en":{"title":"Multisector commerce. Integrated services.","excerpt":"A Togo-based business structuring trading, procurement, distribution and professional services activities.","target_label":"Explore our activities"}}$j$::jsonb,
 $j${"status_label_fr":"Entreprise enregistrée au Togo en 2025","status_label_en":"Business registered in Togo in 2025"}$j$::jsonb,now()),
('banner','equipmall-platform','EQUIPMALL — Un marché professionnel en construction.',
 'Un écosystème numérique indépendant destiné à connecter acheteurs, fournisseurs et prestataires.',
 'EQUIPMALL conserve sa propre identité, son administration, son infrastructure et sa gestion financière.',
 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85','Entrepôt et chaîne logistique','/ecosystems','Découvrir EQUIPMALL','published',true,2,
 $j${"fr":{"title":"EQUIPMALL — Un marché professionnel en construction.","excerpt":"Un écosystème numérique indépendant destiné à connecter acheteurs, fournisseurs et prestataires.","target_label":"Découvrir EQUIPMALL"},"en":{"title":"EQUIPMALL — A professional marketplace in development.","excerpt":"An independent digital ecosystem designed to connect buyers, suppliers and service providers.","target_label":"Explore EQUIPMALL"}}$j$::jsonb,
 $j${"status_label_fr":"En développement","status_label_en":"In development"}$j$::jsonb,now()),
('banner','partnerships-launch','Préparer le lancement avec les bons partenaires.',
 'HORIZONXPERT ouvre des échanges structurés avec investisseurs, institutions, fournisseurs et partenaires techniques.',
 'Les besoins, hypothèses et conditions de chaque projet sont présentés selon leur niveau réel de validation.',
 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85','Équipe professionnelle en réunion','/partners','Explorer les partenariats','published',true,3,
 $j${"fr":{"title":"Préparer le lancement avec les bons partenaires.","excerpt":"HORIZONXPERT ouvre des échanges structurés avec investisseurs, institutions, fournisseurs et partenaires techniques.","target_label":"Explorer les partenariats"},"en":{"title":"Prepare the launch with the right partners.","excerpt":"HORIZONXPERT is opening structured discussions with investors, institutions, suppliers and technical partners.","target_label":"Explore partnerships"}}$j$::jsonb,
 $j${"status_label_fr":"Partenariats recherchés","status_label_en":"Partnerships sought"}$j$::jsonb,now())
ON CONFLICT (slug) DO NOTHING;

-- Remove public read access from the 19-module administration CMS.
-- Authenticated administrator policies and grants are retained.
DROP POLICY IF EXISTS hx_module_pages_public_read ON public.hx_module_pages;
DO $private_modules$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['hx_module_sections','hx_module_kpis','hx_module_media','hx_module_faqs','hx_module_charts'] LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I',t || '_public_read',t);
    EXECUTE format('REVOKE ALL ON TABLE public.%I FROM anon',t);
  END LOOP;
  EXECUTE 'REVOKE ALL ON TABLE public.hx_module_pages FROM anon';
  EXECUTE 'REVOKE SELECT (id,module_code,module_number,module_name,pole_code,operational_status,slug,hero_title,hero_subtitle,hero_image_url,hero_image_alt,intro,strategic_summary,investor_summary,seo_title,seo_description,status,is_published,translations,published_at,created_at,updated_at) ON public.hx_module_pages FROM anon';
  EXECUTE 'REVOKE ALL ON TABLE public.hx_module_page_revisions FROM anon';
END;
$private_modules$;

-- Convert old public bucket URLs into storage references before making the
-- dedicated module-media bucket private. No media objects are deleted.
UPDATE public.hx_module_pages
SET hero_image_url='storage://hx-module-media/' || substring(hero_image_url from '/storage/v1/object/public/hx-module-media/(.*)$')
WHERE hero_image_url LIKE '%/storage/v1/object/public/hx-module-media/%';

UPDATE public.hx_module_media
SET asset_url='storage://hx-module-media/' || substring(asset_url from '/storage/v1/object/public/hx-module-media/(.*)$')
WHERE asset_url LIKE '%/storage/v1/object/public/hx-module-media/%';

UPDATE public.hx_module_media SET is_public=false WHERE is_public IS DISTINCT FROM false;

UPDATE storage.buckets SET public=false WHERE id='hx-module-media';

COMMIT;
NOTIFY pgrst,'reload schema';
