-- HORIZONXPERT V5.1.0 — ENTERPRISE OS & STRICT ADMIN RLS MIGRATION
-- Exécuter dans Supabase → SQL Editor (idempotent : sans risque si relancé)

-- 1. Fonction RLS stricte vérifiant un rôle administrateur actif dans hx_admin_profiles
create or replace function public.hx_is_verified_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.hx_admin_profiles
    where user_id = auth.uid()
      and status = 'active'
      and role in (
        'super_admin','admin_general','admin_finance',
        'admin_projects','admin_investors','admin_marketing',
        'admin_communication','admin_technical'
      )
  );
$$;

-- 2. Colonnes comptables strictes et vidéo pitch sur hx_crowdfunding_campaigns
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'public' and table_name = 'hx_crowdfunding_campaigns') then
    alter table public.hx_crowdfunding_campaigns add column if not exists funding_type text not null default 'don';
    alter table public.hx_crowdfunding_campaigns add column if not exists is_template_preset boolean not null default false;
    alter table public.hx_crowdfunding_campaigns add column if not exists preset_amount_xof bigint not null default 0;
    alter table public.hx_crowdfunding_campaigns add column if not exists pledged_xof bigint not null default 0;
    alter table public.hx_crowdfunding_campaigns add column if not exists collected_confirmed_xof bigint not null default 0;
    alter table public.hx_crowdfunding_campaigns add column if not exists refunded_xof bigint not null default 0;
    alter table public.hx_crowdfunding_campaigns add column if not exists video_pitch_url text default '';
  end if;
end $$;

-- 3. Tables V5 Enterprise OS
create table if not exists public.hx_v5_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_number text not null,
  client_name text not null,
  client_contact text default '',
  item_label text not null,
  quantity integer not null default 1,
  unit_price_xof bigint not null default 0,
  total_xof bigint not null default 0,
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  country text default 'Togo',
  category text default '',
  contact text default '',
  lead_time text default '',
  rating text default 'Vérifié',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_shipments (
  id uuid primary key default gen_random_uuid(),
  tracking_code text not null,
  client_name text not null,
  item_summary text not null,
  origin text default '',
  destination text default '',
  stage text not null default '1. Cahier des charges',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_tenders (
  id uuid primary key default gen_random_uuid(),
  reference text not null,
  authority text default '',
  title text not null,
  deadline text default '',
  budget_xof bigint not null default 0,
  status text not null default 'en_preparation',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_dataroom_files (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Business Plan',
  file_url text not null,
  access_level text default 'Investisseurs validés',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_agreements (
  id uuid primary key default gen_random_uuid(),
  doc_type text not null,
  party_name text not null,
  project_ref text default '',
  signed_at text default '',
  status text not null default 'signe',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_payments (
  id uuid primary key default gen_random_uuid(),
  reference text not null,
  payer_name text not null,
  channel text not null,
  amount_xof bigint not null default 0,
  purpose text default '',
  status text not null default 'verified',
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_alert_rules (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  channel text not null,
  target text not null,
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.hx_v5_partners (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  organization text default '',
  partner_type text default 'Apporteur d''affaires',
  country text default 'Togo',
  email text default '',
  phone text default '',
  commission_rate numeric(5,2) not null default 5,
  deals_value_xof bigint not null default 0,
  message text default '',
  status text not null default 'en_attente',
  created_at timestamptz not null default now()
);

-- 4. Table des engagements crowdfunding (séparée des encaissements confirmés)
create table if not exists public.hx_v5_funding_pledges (
  id uuid primary key default gen_random_uuid(),
  campaign_id text not null,
  campaign_title text default '',
  contributor_name text not null,
  contributor_email text not null,
  contributor_phone text default '',
  funding_type text not null default 'don',
  payment_channel text not null default 'Engagement / Promesse',
  amount_xof bigint not null default 0,
  pledge_status text not null default 'engagement_en_attente',
  note text default '',
  created_at timestamptz not null default now()
);

-- 5. Table Project Monitoring & Redevabilité (Espace E)
create table if not exists public.hx_v5_monitoring_records (
  id uuid primary key default gen_random_uuid(),
  project_code text not null,
  milestone_title text not null,
  budget_allocated_xof bigint not null default 0,
  spent_xof bigint not null default 0,
  proof_url text default '',
  progress_pct integer not null default 0,
  status text not null default 'en_cours',
  report_note text default '',
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Verrouillage RLS STRICT par rôle administrateur vérifié
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'hx_v5_quotes','hx_v5_suppliers','hx_v5_shipments','hx_v5_tenders',
    'hx_v5_dataroom_files','hx_v5_agreements','hx_v5_payments',
    'hx_v5_alert_rules','hx_v5_partners','hx_v5_funding_pledges',
    'hx_v5_monitoring_records'
  ]
  loop
    execute format('alter table public.%I enable row level security;', tbl);
    execute format('drop policy if exists "hx_v5_auth_all" on public.%I;', tbl);
    execute format('drop policy if exists "hx_v5_admin_only" on public.%I;', tbl);
    execute format(
      'create policy "hx_v5_admin_only" on public.%I for all to authenticated using (public.hx_is_verified_admin()) with check (public.hx_is_verified_admin());',
      tbl
    );
  end loop;
end $$;

-- 7. Politiques publiques minimales et contrôlées (dépôt de candidature partenaire et promesse uniquement)
drop policy if exists "hx_v5_partners_public_insert" on public.hx_v5_partners;
create policy "hx_v5_partners_public_insert"
  on public.hx_v5_partners
  for insert
  to anon, authenticated
  with check (status = 'en_attente');

drop policy if exists "hx_v5_pledges_public_insert" on public.hx_v5_funding_pledges;
create policy "hx_v5_pledges_public_insert"
  on public.hx_v5_funding_pledges
  for insert
  to anon, authenticated
  with check (pledge_status = 'engagement_en_attente');

drop policy if exists "hx_v5_monitoring_public_read" on public.hx_v5_monitoring_records;
create policy "hx_v5_monitoring_public_read"
  on public.hx_v5_monitoring_records
  for select
  to anon, authenticated
  using (is_public = true);
