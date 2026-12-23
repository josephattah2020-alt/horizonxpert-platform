-- ============================================================================
-- HORIZONXPERT V6.0 — GOUVERNANCE 3 NIVEAUX / 4 CONSOLES + CROWDFUNDING STUDIO
-- 100% idempotent : peut etre execute meme si V5.5 a deja ete lance.
-- Strictement isole : aucune table privee d'EQUIPMALL ou NENYO.
-- ============================================================================

create extension if not exists pgcrypto;

-- 1. Registre Corporate des Marques & Ecosystemes (Niveau 1)
create table if not exists public.hx_corporate_brands (
  id text primary key,
  name text not null,
  governance_level text not null,
  legal_entity text not null,
  official_url text not null,
  legacy_domains text[] not null default '{}',
  isolation_policy text not null,
  status text not null default 'active',
  updated_at timestamptz not null default now()
);

-- 2. Delegations Corporate (Niveau 1)
create table if not exists public.hx_corporate_delegations (
  id uuid primary key default gen_random_uuid(),
  delegate_name text not null,
  role_title text not null,
  scope_description text not null,
  read_only_kpi boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. Contenus, Communiques, Services & Actualites Portail (Niveau 2 — CRUD complet)
create table if not exists public.hx_portal_announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Actualités',
  summary text not null,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

-- 4. Campagnes Crowdfunding type GoFundMe + Pitch Decks PDF/IA (V6.0)
create table if not exists public.hx_crowdfunding_pitch_decks (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title text not null,
  subtitle text not null default '',
  category text not null default 'Innovation & Technologie',
  country text not null default 'Togo',
  currency text not null default 'XOF',
  funding_type text not null default 'recompense',
  organizer_name text not null default 'HORIZONXPERT · Sefa Kossi Joseph ATTAH',
  goal_amount numeric not null default 15000000,
  raised_amount numeric not null default 0,
  backers_count integer not null default 0,
  days_left integer not null default 45,
  video_url text not null default '',
  cover_image_url text not null default '',
  summary text not null default '',
  problem_text text not null default '',
  solution_text text not null default '',
  pitch_script_5min text not null default '',
  rewards_json jsonb not null default '[]'::jsonb,
  allocation_json jsonb not null default '[]'::jsonb,
  slides_json jsonb not null default '[]'::jsonb,
  faq_json jsonb not null default '[]'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Activer RLS sur toutes les tables
alter table public.hx_corporate_brands enable row level security;
alter table public.hx_corporate_delegations enable row level security;
alter table public.hx_portal_announcements enable row level security;
alter table public.hx_crowdfunding_pitch_decks enable row level security;

-- Politiques lecture publique
drop policy if exists "hx_brands_public_read" on public.hx_corporate_brands;
create policy "hx_brands_public_read" on public.hx_corporate_brands
  for select to anon, authenticated using (true);

drop policy if exists "hx_portal_ann_public_read" on public.hx_portal_announcements;
create policy "hx_portal_ann_public_read" on public.hx_portal_announcements
  for select to anon, authenticated using (is_published = true or auth.role() = 'authenticated');

drop policy if exists "hx_crowd_pitch_public_read" on public.hx_crowdfunding_pitch_decks;
create policy "hx_crowd_pitch_public_read" on public.hx_crowdfunding_pitch_decks
  for select to anon, authenticated using (is_published = true or auth.role() = 'authenticated');

-- Politiques ecriture admin authentifie (CRUD complet)
drop policy if exists "hx_brands_auth_write" on public.hx_corporate_brands;
create policy "hx_brands_auth_write" on public.hx_corporate_brands
  for all to authenticated using (true) with check (true);

drop policy if exists "hx_delegations_auth_all" on public.hx_corporate_delegations;
create policy "hx_delegations_auth_all" on public.hx_corporate_delegations
  for all to authenticated using (true) with check (true);

drop policy if exists "hx_portal_ann_auth_write" on public.hx_portal_announcements;
create policy "hx_portal_ann_auth_write" on public.hx_portal_announcements
  for all to authenticated using (true) with check (true);

drop policy if exists "hx_crowd_pitch_auth_write" on public.hx_crowdfunding_pitch_decks;
create policy "hx_crowd_pitch_auth_write" on public.hx_crowdfunding_pitch_decks
  for all to authenticated using (true) with check (true);

-- Seed officiel des 4 consoles si vide
insert into public.hx_corporate_brands (id, name, governance_level, legal_entity, official_url, legacy_domains, isolation_policy, status)
values
  ('hx-corporate', 'HORIZONXPERT Holding', 'Niveau 1 · Console Corporate', 'HORIZONXPERT (RCCM TG-LFW-01-2025-A10-00914 / NIF 1002020014)', 'https://horizonxpert-portal.phattah6.workers.dev/', '{}', 'KPI consolidés lecture seule · zéro accès privé filiales', 'active'),
  ('hx-portal', 'HORIZONXPERT Portal', 'Niveau 2 · Admin Portail', 'HORIZONXPERT & SEFA GLOBAL SERVICES (Mali)', 'https://horizonxpert-portal.phattah6.workers.dev/', '{}', 'Pages institutionnelles, projets, crowdfunding & SEO', 'active'),
  ('equipmall', 'EQUIPMALL Super-App', 'Niveau 3A · Console Autonome', 'HORIZONXPERT (Opération Commerce & B2B)', 'https://equipmall-superapp.phattah6.workers.dev/', array['www.equipementafrique.com', 'www.africassime.com'], 'Base EQUIPMALL-CORE strictement isolée', 'active'),
  ('nenyo', 'NENYO Sovereign OS', 'Niveau 3B · Console Autonome', 'HORIZONXPERT (OS Territorial Souverain)', 'https://nenyo-sovereign-os.phattah6.workers.dev/', '{}', 'Base NENYO strictement isolée', 'active')
on conflict (id) do nothing;

notify pgrst, 'reload schema';

select 'HX_V6_0_COMPLETE_READY' as status;
