-- HORIZONXPERT V5.5 — Gouvernance 3 Niveaux / 4 Consoles (Niveau 1 Corporate + Niveau 2 Portail)
-- Strictement isolé : aucune référence aux tables privées d'EQUIPMALL ou NENYO.

create extension if not exists pgcrypto;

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

create table if not exists public.hx_corporate_delegations (
  id uuid primary key default gen_random_uuid(),
  delegate_name text not null,
  role_title text not null,
  scope_description text not null,
  read_only_kpi boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.hx_portal_announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  summary text not null,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.hx_corporate_brands enable row level security;
alter table public.hx_corporate_delegations enable row level security;
alter table public.hx_portal_announcements enable row level security;

drop policy if exists "hx_brands_public_read" on public.hx_corporate_brands;
create policy "hx_brands_public_read" on public.hx_corporate_brands for select to anon, authenticated using (true);

drop policy if exists "hx_portal_ann_public_read" on public.hx_portal_announcements;
create policy "hx_portal_ann_public_read" on public.hx_portal_announcements for select to anon, authenticated using (is_published = true);

select 'HX_V5_5_GOVERNANCE_READY' as status;
