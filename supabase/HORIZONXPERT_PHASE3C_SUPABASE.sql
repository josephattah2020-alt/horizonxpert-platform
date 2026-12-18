-- HORIZONXPERT Phase 3C database script
-- Run this complete file only in the dedicated HORIZONXPERT Supabase project.
-- Prerequisites: Phase 1 portfolio/control-centre schema and Phase 3A P6/M19 alignment.
-- This script is additive/idempotent. It does not activate modules or enable R3 transactions.
-- It contains the Phase 3B project-delivery migration followed by the Phase 3C M09 dependency refinement.

begin;

-- HORIZONXPERT Phase 3B: project delivery, risk and financial controls.
-- Additive and idempotent; it does not activate fundraising or payment collection.

-- Fail early with a useful message if the earlier portfolio migrations are missing.
do $$
begin
  if to_regclass('public.hx_projects') is null
     or to_regclass('public.hx_project_milestones') is null
     or to_regclass('public.hx_admin_audit_logs') is null then
    raise exception 'Phase 3B prerequisites missing: apply the HORIZONXPERT portfolio and control-centre migrations first.';
  end if;
  if to_regprocedure('public.hx_touch_updated_at()') is null
     or to_regprocedure('public.hx_audit_portfolio_change()') is null
     or to_regprocedure('public.hx_has_admin_role(text[])') is null then
    raise exception 'Phase 3B prerequisites missing: required HORIZONXPERT security and audit functions are not installed.';
  end if;
end;
$$;

alter table public.hx_projects
  add column if not exists priority text not null default 'normal'
    check (priority in ('low','normal','high','critical')),
  add column if not exists start_date date,
  add column if not exists target_date date,
  add column if not exists project_manager_name text not null default '',
  add column if not exists currency_code text not null default 'XOF'
    check (currency_code ~ '^[A-Z]{3}$'),
  add column if not exists last_reviewed_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.hx_projects'::regclass
      and conname = 'hx_projects_dates_ordered'
  ) then
    alter table public.hx_projects
      add constraint hx_projects_dates_ordered
      check (start_date is null or target_date is null or start_date <= target_date);
  end if;
end;
$$;

alter table public.hx_project_milestones
  add column if not exists start_date date,
  add column if not exists completed_at timestamptz,
  add column if not exists progress_percent smallint not null default 0
    check (progress_percent between 0 and 100),
  add column if not exists acceptance_criteria text not null default '',
  add column if not exists responsible_name text not null default '';

-- Keep milestone scheduling coherent at the database boundary as well.
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.hx_project_milestones'::regclass
      and conname = 'hx_project_milestones_dates_ordered'
  ) then
    alter table public.hx_project_milestones
      add constraint hx_project_milestones_dates_ordered
      check (start_date is null or due_date is null or start_date <= due_date);
  end if;
end;
$$;

create table if not exists public.hx_project_risks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.hx_projects(id) on delete cascade,
  title text not null,
  description text not null default '',
  category text not null default 'operational'
    check (category in ('strategic','operational','financial','legal','regulatory','technical','environmental','social','reputational','other')),
  likelihood smallint not null default 3 check (likelihood between 1 and 5),
  impact smallint not null default 3 check (impact between 1 and 5),
  mitigation text not null default '',
  owner_name text not null default '',
  status text not null default 'open'
    check (status in ('open','mitigating','accepted','closed')),
  review_date date,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hx_project_financials (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null unique references public.hx_projects(id) on delete cascade,
  currency_code text not null default 'XOF'
    check (currency_code ~ '^[A-Z]{3}$'),
  estimated_total numeric(20,2) not null default 0 check (estimated_total >= 0),
  approved_budget numeric(20,2) not null default 0 check (approved_budget >= 0),
  committed_funding numeric(20,2) not null default 0 check (committed_funding >= 0),
  disbursed_funding numeric(20,2) not null default 0 check (disbursed_funding >= 0),
  expenditure_to_date numeric(20,2) not null default 0 check (expenditure_to_date >= 0),
  funding_status text not null default 'not_assessed'
    check (funding_status in ('not_assessed','preparation','expression_of_interest','pending_validation','approved','partially_secured','fully_secured','closed')),
  assumptions text not null default '',
  notes text not null default '',
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hx_project_financials_disbursed_not_over_committed
    check (disbursed_funding <= committed_funding),
  constraint hx_project_financials_expenditure_not_over_approved
    check (approved_budget = 0 or expenditure_to_date <= approved_budget)
);

create index if not exists hx_project_risks_project_status_idx
  on public.hx_project_risks(project_id,status);
create index if not exists hx_project_risks_review_date_idx
  on public.hx_project_risks(review_date);
create index if not exists hx_project_financials_project_idx
  on public.hx_project_financials(project_id);

-- Ensure the timestamp trigger is present for new tables.
drop trigger if exists hx_project_risks_touch_updated_at on public.hx_project_risks;
create trigger hx_project_risks_touch_updated_at
before update on public.hx_project_risks
for each row execute function public.hx_touch_updated_at();

drop trigger if exists hx_project_financials_touch_updated_at on public.hx_project_financials;
create trigger hx_project_financials_touch_updated_at
before update on public.hx_project_financials
for each row execute function public.hx_touch_updated_at();

-- The existing audit trigger intentionally records only metadata, not financial amounts.
drop trigger if exists hx_project_risks_audit on public.hx_project_risks;
create trigger hx_project_risks_audit
after insert or update or delete on public.hx_project_risks
for each row execute function public.hx_audit_portfolio_change();

drop trigger if exists hx_project_financials_audit on public.hx_project_financials;
create trigger hx_project_financials_audit
after insert or update or delete on public.hx_project_financials
for each row execute function public.hx_audit_portfolio_change();

alter table public.hx_project_risks enable row level security;
alter table public.hx_project_financials enable row level security;

drop policy if exists hx_project_risks_select on public.hx_project_risks;
create policy hx_project_risks_select on public.hx_project_risks
for select to authenticated
using (public.hx_has_admin_role(array[
  'super_admin','admin_general','admin_projects','admin_finance','admin_investors','auditor'
]::text[]));

drop policy if exists hx_project_risks_insert on public.hx_project_risks;
create policy hx_project_risks_insert on public.hx_project_risks
for insert to authenticated
with check (
  public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[])
  and (created_by is null or created_by = auth.uid())
  and (updated_by is null or updated_by = auth.uid())
);

drop policy if exists hx_project_risks_update on public.hx_project_risks;
create policy hx_project_risks_update on public.hx_project_risks
for update to authenticated
using (public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[]))
with check (
  public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[])
  and (updated_by is null or updated_by = auth.uid())
);

drop policy if exists hx_project_risks_delete on public.hx_project_risks;
create policy hx_project_risks_delete on public.hx_project_risks
for delete to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_project_financials_select on public.hx_project_financials;
create policy hx_project_financials_select on public.hx_project_financials
for select to authenticated
using (public.hx_has_admin_role(array[
  'super_admin','admin_general','admin_projects','admin_finance','admin_investors','auditor'
]::text[]));

drop policy if exists hx_project_financials_insert on public.hx_project_financials;
create policy hx_project_financials_insert on public.hx_project_financials
for insert to authenticated
with check (
  public.hx_has_admin_role(array['super_admin','admin_general','admin_finance']::text[])
  and (created_by is null or created_by = auth.uid())
  and (updated_by is null or updated_by = auth.uid())
);

drop policy if exists hx_project_financials_update on public.hx_project_financials;
create policy hx_project_financials_update on public.hx_project_financials
for update to authenticated
using (public.hx_has_admin_role(array['super_admin','admin_general','admin_finance']::text[]))
with check (
  public.hx_has_admin_role(array['super_admin','admin_general','admin_finance']::text[])
  and (updated_by is null or updated_by = auth.uid())
);

drop policy if exists hx_project_financials_delete on public.hx_project_financials;
create policy hx_project_financials_delete on public.hx_project_financials
for delete to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

revoke all on public.hx_project_risks, public.hx_project_financials from anon, authenticated;
grant select, insert, update, delete on public.hx_project_risks,
  public.hx_project_financials to authenticated;

commit;

select jsonb_build_object(
  'project_columns', (
    select pg_catalog.jsonb_agg(column_name order by column_name)
    from information_schema.columns
    where table_schema='public' and table_name='hx_projects'
      and column_name in ('priority','start_date','target_date','project_manager_name','currency_code','last_reviewed_at')
  ),
  'milestone_columns', (
    select pg_catalog.jsonb_agg(column_name order by column_name)
    from information_schema.columns
    where table_schema='public' and table_name='hx_project_milestones'
      and column_name in ('progress_percent','acceptance_criteria','responsible_name','start_date','completed_at')
  ),
  'risk_table_exists', to_regclass('public.hx_project_risks') is not null,
  'financial_table_exists', to_regclass('public.hx_project_financials') is not null,
  'risk_rls_enabled', (select relrowsecurity from pg_class where oid = to_regclass('public.hx_project_risks')),
  'financial_rls_enabled', (select relrowsecurity from pg_class where oid = to_regclass('public.hx_project_financials'))
) as phase3b_verification;


-- ===== PHASE 3C: M09 dependency refinement =====

begin;

-- HORIZONXPERT Phase 3C: refine hard dependencies for the project portfolio.
-- Group CRM remains a future integration, not a prerequisite for the core project workspace.
-- This migration does not change module status or activation state.

do $$
begin
  if to_regclass('public.hx_module_registry') is null then
    raise exception 'Phase 3C prerequisite missing: hx_module_registry does not exist. Apply the HORIZONXPERT portfolio migration first.';
  end if;

  if not exists (
    select 1 from public.hx_module_registry where code = 'horizonxpert_projects'
  ) then
    raise exception 'Phase 3C prerequisite missing: module horizonxpert_projects is not registered.';
  end if;

  if not exists (
    select 1 from public.hx_module_registry where code = 'control_center'
  ) then
    raise exception 'Phase 3C prerequisite missing: module control_center is not registered.';
  end if;
end;
$$;

update public.hx_module_registry
set dependencies = array_remove(coalesce(dependencies, '{}'::text[]), 'group_crm'),
    updated_at = now()
where code = 'horizonxpert_projects'
  and 'group_crm' = any(coalesce(dependencies, '{}'::text[]));

commit;

select jsonb_build_object(
  'project_module', (
    select jsonb_build_object(
      'code', code,
      'status', status,
      'is_enabled', is_enabled,
      'hard_dependencies', dependencies
    )
    from public.hx_module_registry
    where code = 'horizonxpert_projects'
  ),
  'phase3b_project_columns_ready', (
    select count(*) = 6
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'hx_projects'
      and column_name in ('priority','start_date','target_date','project_manager_name','currency_code','last_reviewed_at')
  ),
  'phase3b_milestone_columns_ready', (
    select count(*) = 5
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'hx_project_milestones'
      and column_name in ('progress_percent','acceptance_criteria','responsible_name','start_date','completed_at')
  ),
  'risk_table_exists', to_regclass('public.hx_project_risks') is not null,
  'financial_table_exists', to_regclass('public.hx_project_financials') is not null
) as phase3c_verification;
