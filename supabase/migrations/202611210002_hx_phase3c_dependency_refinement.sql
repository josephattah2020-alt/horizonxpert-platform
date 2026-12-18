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
