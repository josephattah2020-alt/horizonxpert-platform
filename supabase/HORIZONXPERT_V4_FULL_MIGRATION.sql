-- ============================================================================
-- HORIZONXPERT V4.0.0 — FULL INSTITUTIONAL MIGRATION & RLS POLICIES
-- Target Supabase Project: wcwpvfizxzrbsydmqhhc.supabase.co
-- Idempotent: safe to run multiple times in Supabase SQL Editor.
-- ============================================================================

-- 1. PORTEFEUILLE PROJETS V4 (Référentiel officiel à 9 statuts)
CREATE TABLE IF NOT EXISTS public.hx_v4_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_fr TEXT NOT NULL,
  title_en TEXT,
  pillar_slug TEXT NOT NULL,
  pillar_fr TEXT NOT NULL,
  pillar_en TEXT,
  status TEXT NOT NULL DEFAULT 'structuring' CHECK (
    status IN (
      'concept',
      'study',
      'structuring',
      'partner_search',
      'funding_search',
      'ready',
      'execution',
      'operational',
      'suspended'
    )
  ),
  geography TEXT NOT NULL DEFAULT 'Lomé, Togo',
  summary_fr TEXT NOT NULL,
  summary_en TEXT,
  need_fr TEXT,
  need_en TEXT,
  external_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_hx_v4_projects_status ON public.hx_v4_projects(status);
CREATE INDEX IF NOT EXISTS idx_hx_v4_projects_pillar ON public.hx_v4_projects(pillar_slug);

-- 2. CATALOGUE DATA ROOM CONTRÔLÉE V4
CREATE TABLE IF NOT EXISTS public.hx_v4_dataroom_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title_fr TEXT NOT NULL,
  title_en TEXT,
  category_fr TEXT NOT NULL,
  category_en TEXT,
  description_fr TEXT NOT NULL,
  description_en TEXT,
  access_level TEXT NOT NULL DEFAULT 'registered' CHECK (
    access_level IN ('public', 'registered', 'nda_required', 'confidential')
  ),
  storage_path TEXT,
  version_label TEXT NOT NULL DEFAULT 'v1.0',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. DEMANDES D'ACCÈS DATA ROOM & INVESTISSEURS (5 instruments V4)
CREATE TABLE IF NOT EXISTS public.hx_v4_dataroom_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  organization TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT,
  financing_instrument TEXT NOT NULL CHECK (
    financing_instrument IN (
      'equity',
      'project_finance',
      'equipment_finance',
      'industrial_partnership',
      'grant_program'
    )
  ),
  requested_documents TEXT[] NOT NULL DEFAULT '{}',
  project_slug TEXT,
  message TEXT NOT NULL,
  nda_signed BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'under_review', 'approved', 'rejected', 'revoked')
  ),
  reviewer_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_hx_v4_dr_requests_status ON public.hx_v4_dataroom_requests(status);
CREATE INDEX IF NOT EXISTS idx_hx_v4_dr_requests_created ON public.hx_v4_dataroom_requests(created_at DESC);

-- 4. MESSAGES DE CONTACT INSTITUTIONNELS (Remplace Netlify Forms)
CREATE TABLE IF NOT EXISTS public.hx_v4_contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'in_progress', 'answered', 'archived')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_hx_v4_contact_created ON public.hx_v4_contact_messages(created_at DESC);

-- 5. ROW LEVEL SECURITY (RLS) STRICTE
ALTER TABLE public.hx_v4_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_v4_dataroom_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_v4_dataroom_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hx_v4_contact_messages ENABLE ROW LEVEL SECURITY;

-- Lecture publique uniquement sur les projets publiés
DROP POLICY IF EXISTS "Public read published v4 projects" ON public.hx_v4_projects;
CREATE POLICY "Public read published v4 projects"
  ON public.hx_v4_projects
  FOR SELECT
  USING (is_public = true);

-- Gestion complète projets pour utilisateurs authentifiés (admins back-office)
DROP POLICY IF EXISTS "Authenticated manage v4 projects" ON public.hx_v4_projects;
CREATE POLICY "Authenticated manage v4 projects"
  ON public.hx_v4_projects
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Lecture publique sur le catalogue Data Room actif (métadonnées uniquement, pas les fichiers privés)
DROP POLICY IF EXISTS "Public read active dataroom catalog" ON public.hx_v4_dataroom_documents;
CREATE POLICY "Public read active dataroom catalog"
  ON public.hx_v4_dataroom_documents
  FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Authenticated manage dataroom catalog" ON public.hx_v4_dataroom_documents;
CREATE POLICY "Authenticated manage dataroom catalog"
  ON public.hx_v4_dataroom_documents
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insertion publique contrôlée des demandes Data Room / Investisseurs (aucune lecture publique des leads)
DROP POLICY IF EXISTS "Public submit dataroom request" ON public.hx_v4_dataroom_requests;
CREATE POLICY "Public submit dataroom request"
  ON public.hx_v4_dataroom_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(trim(full_name)) >= 2
    AND length(trim(organization)) >= 2
    AND position('@' in email) > 1
    AND length(trim(message)) >= 10
  );

DROP POLICY IF EXISTS "Authenticated review dataroom requests" ON public.hx_v4_dataroom_requests;
CREATE POLICY "Authenticated review dataroom requests"
  ON public.hx_v4_dataroom_requests
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated update dataroom requests" ON public.hx_v4_dataroom_requests;
CREATE POLICY "Authenticated update dataroom requests"
  ON public.hx_v4_dataroom_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insertion publique contrôlée des messages de contact (aucune lecture publique)
DROP POLICY IF EXISTS "Public submit contact message" ON public.hx_v4_contact_messages;
CREATE POLICY "Public submit contact message"
  ON public.hx_v4_contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(trim(full_name)) >= 2
    AND position('@' in email) > 1
    AND length(trim(message)) >= 10
  );

DROP POLICY IF EXISTS "Authenticated read contact messages" ON public.hx_v4_contact_messages;
CREATE POLICY "Authenticated read contact messages"
  ON public.hx_v4_contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated update contact messages" ON public.hx_v4_contact_messages;
CREATE POLICY "Authenticated update contact messages"
  ON public.hx_v4_contact_messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 6. SEED FACTUEL INITIAL (Zéro donnée inventée)
INSERT INTO public.hx_v4_projects (
  slug, title_fr, title_en, pillar_slug, pillar_fr, pillar_en,
  status, geography, summary_fr, summary_en, need_fr, need_en, external_url, display_order
) VALUES
(
  'equipmall-marketplace',
  'EQUIPMALL — Plateforme B2B/B2C d’équipements & sourcing',
  'EQUIPMALL — B2B/B2C Equipment & Sourcing Platform',
  'global-trade', 'Commerce & marchés', 'Trade & markets',
  'execution', 'Togo · Afrique de l’Ouest',
  'Marketplace numérique dédiée aux équipements professionnels, matériaux, solaire et sourcing international. Plateforme autonome en déploiement progressif.',
  'Digital marketplace dedicated to professional equipment, materials, solar and international sourcing. Autonomous platform in phased rollout.',
  'Partenaires fournisseurs, logistique et financement de croissance',
  'Supplier partners, logistics and growth financing',
  'https://equipmall-superapp.phattah6.workers.dev/', 10
),
(
  'nenyo-ecosysteme-territorial',
  'NENYO — Écosystème numérique territorial autonome',
  'NENYO — Autonomous Territorial Digital Ecosystem',
  'digital', 'Ingénierie & solutions numériques', 'Engineering & digital solutions',
  'structuring', 'Togo · Déploiement territorial',
  'Plateforme indépendante de services numériques et de visibilité territoriale. Architecture technique en cours de déploiement avec gouvernance dédiée.',
  'Independent platform for digital services and territorial visibility. Technical architecture in rollout with dedicated governance.',
  'Partenaires techniques, institutionnels et programmes d’appui',
  'Technical and institutional partners and support programmes',
  NULL, 20
),
(
  'sourcing-equipements-industriels',
  'Centrale de sourcing équipements & approvisionnement B2B',
  'B2B Equipment Sourcing & Procurement Hub',
  'equipment', 'Industrie & infrastructures', 'Industry & infrastructure',
  'partner_search', 'Lomé, Togo · Corridor CEDEAO',
  'Structuration de chaînes d’approvisionnement sur cahier des charges pour PME, chantiers BTP, ateliers techniques et équipements énergétiques.',
  'Structuring specification-based supply chains for SMEs, construction sites, technical workshops and energy equipment.',
  'Fournisseurs industriels, transitaires et lignes de crédit fournisseurs',
  'Industrial suppliers, freight forwarders and vendor credit lines',
  NULL, 30
),
(
  'chaine-valeur-agro-industrie',
  'Structuration agro-industrielle & économie verte',
  'Agro-Industrial & Green Economy Structuring',
  'agriculture', 'Agriculture & économie verte', 'Agriculture & green economy',
  'study', 'Togo · Régions agricoles',
  'Étude d’opportunités pour l’équipement agricole, la transformation locale, le conditionnement et la distribution vers les marchés urbains et régionaux.',
  'Opportunity study for agricultural equipment, local processing, packaging and distribution to urban and regional markets.',
  'Études techniques, partenaires agronomiques et programmes verts',
  'Technical studies, agronomic partners and green programmes',
  NULL, 40
),
(
  'distribution-representation-commerciale',
  'Représentation commerciale & distribution multisectorielle',
  'Commercial Representation & Multisector Distribution',
  'logistics', 'Logistique & distribution', 'Logistics & distribution',
  'partner_search', 'Togo · UEMOA / CEDEAO',
  'Développement de mandats de représentation commerciale pour fabricants internationaux souhaitant structurer leur présence en Afrique de l’Ouest.',
  'Developing commercial representation mandates for international manufacturers seeking structured West African market entry.',
  'Fabricants partenaires et accords de distribution exclusive ou sélective',
  'Partner manufacturers and exclusive or selective distribution agreements',
  NULL, 50
),
(
  'structuration-projets-conseil',
  'Ingénierie de projets & mobilisation de partenariats',
  'Project Structuring & Partnership Mobilization',
  'services', 'Services professionnels & projets', 'Professional services & projects',
  'funding_search', 'Lomé, Togo · International',
  'Montage de dossiers économiques, bancabilité de projets entrepreneuriaux et mise en relation avec des partenaires techniques et financiers.',
  'Preparation of business dossiers, project bankability and matchmaking with technical and financial partners.',
  'Cabinets partenaires, banques de développement et co-investisseurs',
  'Partner advisory firms, development banks and co-investors',
  NULL, 60
)
ON CONFLICT (slug) DO NOTHING;
