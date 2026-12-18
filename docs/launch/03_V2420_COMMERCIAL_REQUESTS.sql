-- Apply only after the V2.4.19 public-content migration on a backed-up HX staging project.
BEGIN;
SET LOCAL lock_timeout='5s';
DO $$ BEGIN
 IF to_regprocedure('public.hx_has_admin_role(text[])') IS NULL OR to_regclass('public.hx_public_content_items') IS NULL THEN RAISE EXCEPTION 'Required HX baseline missing'; END IF;
END $$;
CREATE TABLE IF NOT EXISTS public.hx_commercial_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 topic text NOT NULL CHECK (char_length(btrim(topic)) BETWEEN 3 AND 160),
 message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 20 AND 5000),
 status text NOT NULL DEFAULT 'received' CHECK(status IN ('received','reviewing','answered','closed')),
 response text NOT NULL DEFAULT '' CHECK(char_length(response)<=5000),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS hx_commercial_requests_owner_idx ON public.hx_commercial_requests(user_id,created_at DESC);
ALTER TABLE public.hx_commercial_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.hx_commercial_requests FROM PUBLIC,anon,authenticated;
GRANT SELECT ON public.hx_commercial_requests TO authenticated;
GRANT INSERT(user_id,topic,message) ON public.hx_commercial_requests TO authenticated;
GRANT UPDATE(status,response) ON public.hx_commercial_requests TO authenticated;
DROP POLICY IF EXISTS hx_requests_read ON public.hx_commercial_requests;
CREATE POLICY hx_requests_read ON public.hx_commercial_requests FOR SELECT TO authenticated USING (user_id=(SELECT auth.uid()) OR public.hx_has_admin_role(ARRAY['super_admin']::text[]));
DROP POLICY IF EXISTS hx_requests_insert ON public.hx_commercial_requests;
CREATE POLICY hx_requests_insert ON public.hx_commercial_requests FOR INSERT TO authenticated WITH CHECK(user_id=(SELECT auth.uid()) AND status='received' AND response='');
DROP POLICY IF EXISTS hx_requests_update ON public.hx_commercial_requests;
CREATE POLICY hx_requests_update ON public.hx_commercial_requests FOR UPDATE TO authenticated USING(public.hx_has_admin_role(ARRAY['super_admin']::text[])) WITH CHECK(public.hx_has_admin_role(ARRAY['super_admin']::text[]));
CREATE OR REPLACE FUNCTION public.hx_requests_touch() RETURNS trigger LANGUAGE plpgsql SET search_path='' AS $$ BEGIN NEW.updated_at=pg_catalog.clock_timestamp(); RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.hx_requests_touch() FROM PUBLIC,anon,authenticated;
DROP TRIGGER IF EXISTS hx_requests_touch ON public.hx_commercial_requests;
CREATE TRIGGER hx_requests_touch BEFORE UPDATE ON public.hx_commercial_requests FOR EACH ROW EXECUTE FUNCTION public.hx_requests_touch();
-- Editorial drafts for owner review. No automatic publication or fictitious partnership.
INSERT INTO public.hx_public_content_items(content_type,slug,title,excerpt,body,target_url,target_label,status,sort_order,translations) VALUES
('announcement','hx-launch-editorial','HORIZONXPERT : préparer le lancement','Commerce et services multisectoriels, avec une approche progressive.','Enregistrée en 2025, HORIZONXPERT prépare le démarrage de ses activités. Le lancement dépend de la mobilisation des ressources, des compétences et des partenaires nécessaires. Les offres sont qualifiées individuellement. Ce programme distingue les activités en préparation des services effectivement disponibles.','/about','En savoir plus','draft',110,'{"fr": {"title": "HORIZONXPERT : préparer le lancement", "excerpt": "Commerce et services multisectoriels, avec une approche progressive.", "body": "Enregistrée en 2025, HORIZONXPERT prépare le démarrage de ses activités. Le lancement dépend de la mobilisation des ressources, des compétences et des partenaires nécessaires. Les offres sont qualifiées individuellement. Ce programme distingue les activités en préparation des services effectivement disponibles.", "target_label": "En savoir plus"}, "en": {"title": "HORIZONXPERT: preparing for launch", "excerpt": "Multisector commerce and services with a phased approach.", "body": "Registered in 2025, HORIZONXPERT is preparing to launch its activities. Launch depends on mobilizing the necessary resources, expertise and partners. Enquiries are qualified individually. The programme distinguishes planned activities from available services.", "target_label": "Read more"}}'::jsonb),
('announcement','hx-equipmall-editorial','EQUIPMALL : rapprocher les besoins et les fournisseurs','Un projet de marketplace professionnelle indépendante.','Le projet vise à faciliter la découverte des équipements, machines et fournitures, la qualification des besoins, le sourcing et la mise en relation avec des fournisseurs et prestataires. Son développement est progressif. EQUIPMALL conserve une infrastructure, une administration et des finances distinctes de HORIZONXPERT.','/equipmall','En savoir plus','draft',111,'{"fr": {"title": "EQUIPMALL : rapprocher les besoins et les fournisseurs", "excerpt": "Un projet de marketplace professionnelle indépendante.", "body": "Le projet vise à faciliter la découverte des équipements, machines et fournitures, la qualification des besoins, le sourcing et la mise en relation avec des fournisseurs et prestataires. Son développement est progressif. EQUIPMALL conserve une infrastructure, une administration et des finances distinctes de HORIZONXPERT.", "target_label": "En savoir plus"}, "en": {"title": "EQUIPMALL: connecting buyers and suppliers", "excerpt": "An independent professional marketplace project.", "body": "The project aims to facilitate discovery of equipment, machinery and supplies, requirement qualification, sourcing and matching buyers with suppliers and service providers. Development is phased. EQUIPMALL retains separate infrastructure, administration and finances.", "target_label": "Read more"}}'::jsonb),
('announcement','hx-partnership-editorial','Appel à collaboration : préparer des projets solides','Un espace de dialogue avec les partenaires techniques et financiers.','HORIZONXPERT souhaite engager des échanges sur des besoins de financement, des études, des capacités techniques et des réseaux commerciaux. Les conditions de collaboration, dossiers et hypothèses doivent être examinés et validés avant engagement. Cette présentation ne constitue ni une offre de titres ni un appel à souscrire.','/invest','En savoir plus','draft',112,'{"fr": {"title": "Appel à collaboration : préparer des projets solides", "excerpt": "Un espace de dialogue avec les partenaires techniques et financiers.", "body": "HORIZONXPERT souhaite engager des échanges sur des besoins de financement, des études, des capacités techniques et des réseaux commerciaux. Les conditions de collaboration, dossiers et hypothèses doivent être examinés et validés avant engagement. Cette présentation ne constitue ni une offre de titres ni un appel à souscrire.", "target_label": "En savoir plus"}, "en": {"title": "Collaboration invitation: preparing robust projects", "excerpt": "A dialogue with technical and financial partners.", "body": "HORIZONXPERT seeks discussions on funding requirements, studies, technical capabilities and commercial networks. Collaboration terms, dossiers and assumptions require review and validation before commitment. This presentation is not a securities offering or subscription invitation.", "target_label": "Read more"}}'::jsonb)
ON CONFLICT(slug) DO NOTHING;
NOTIFY pgrst,'reload schema';
COMMIT;
