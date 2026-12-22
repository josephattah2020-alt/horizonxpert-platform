-- HORIZONXPERT V5.0.0 — ENTERPRISE OS MIGRATION
-- Exécuter une seule fois dans Supabase → SQL Editor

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
  country text default 'Togo',
  phone text default '',
  commission_rate numeric(5,2) not null default 5,
  deals_value_xof bigint not null default 0,
  status text not null default 'actif',
  created_at timestamptz not null default now()
);

-- RLS activée (accès authentifié admin)
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'hx_v5_quotes','hx_v5_suppliers','hx_v5_shipments','hx_v5_tenders',
    'hx_v5_dataroom_files','hx_v5_agreements','hx_v5_payments',
    'hx_v5_alert_rules','hx_v5_partners'
  ]
  loop
    execute format('alter table public.%I enable row level security;', tbl);
    execute format('drop policy if exists "hx_v5_auth_all" on public.%I;', tbl);
    execute format(
      'create policy "hx_v5_auth_all" on public.%I for all to authenticated using (true) with check (true);',
      tbl
    );
  end loop;
end $$;
