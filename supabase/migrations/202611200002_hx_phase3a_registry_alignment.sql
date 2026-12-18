-- HORIZONXPERT Phase 3A
-- Align the versioned source repository with the six-pole / nineteen-module
-- strategic registry already approved for the live HORIZONXPERT database.
-- Idempotent: safe to apply when P6 and M19 already exist.

begin;

insert into public.hx_strategic_poles
  (code, name, description, display_order, translations, is_active)
values
  (
    'P6',
    'Distribution, représentation commerciale & services multisectoriels',
    'Déployer des réseaux de distribution, représenter des marques et des entreprises, structurer des agences commerciales et des franchises, développer les circuits de vente et fournir des services multisectoriels.',
    6,
    jsonb_build_object(
      'fr', jsonb_build_object(
        'name', 'Distribution, représentation commerciale & services multisectoriels',
        'description', 'Réseaux de distribution, représentation de marques et d’entreprises, agences commerciales, franchises, canaux de vente et services multisectoriels.'
      ),
      'en', jsonb_build_object(
        'name', 'Distribution, commercial representation & multisectoral services',
        'description', 'Distribution networks, brand and company representation, commercial agencies, franchises, sales channels and multisectoral services.'
      )
    ),
    true
  )
on conflict (code) do update
set name = excluded.name,
    description = excluded.description,
    display_order = excluded.display_order,
    translations = excluded.translations,
    is_active = true,
    updated_at = now();

insert into public.hx_module_registry
  (module_number, code, name, description, pole_code, is_transversal,
   status, is_enabled, is_public, dependencies, translations)
values
  (
    'M19',
    'commercial_distribution_networks',
    'Distribution & Commercial Networks',
    'Management of distribution networks, brand and company representation, commercial agencies, franchises, wholesale and retail, sales channels, territorial prospecting and outsourced commercial services.',
    'P6',
    false,
    'planned',
    false,
    false,
    array[
      'identity_organizations',
      'group_crm',
      'partner_expert_network',
      'requests_service_desk'
    ]::text[],
    jsonb_build_object(
      'fr', jsonb_build_object(
        'name', 'Distribution & réseaux commerciaux',
        'description', 'Gestion des réseaux de distribution, représentation de marques et d’entreprises, agences commerciales, franchises, commerce de gros et de détail, canaux de vente, prospection territoriale et services commerciaux externalisés.'
      ),
      'en', jsonb_build_object(
        'name', 'Distribution & Commercial Networks',
        'description', 'Management of distribution networks, brand and company representation, commercial agencies, franchises, wholesale and retail, sales channels, territorial prospecting and outsourced commercial services.'
      )
    )
  )
on conflict (code) do update
set module_number = excluded.module_number,
    name = excluded.name,
    description = excluded.description,
    pole_code = excluded.pole_code,
    is_transversal = excluded.is_transversal,
    dependencies = excluded.dependencies,
    translations = excluded.translations,
    updated_at = now();

-- Enforce module dependency rules in PostgreSQL, not only in the browser.
-- A module can be enabled only when all its dependencies are active and enabled.
-- An enabled dependency cannot be disabled while enabled modules still depend on it.

create or replace function public.hx_guard_module_activation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_unknown text;
  v_missing text;
  v_dependents text;
begin
  select pg_catalog.string_agg(required.dep_code, ', ' order by required.dep_code)
    into v_unknown
  from pg_catalog.unnest(coalesce(new.dependencies, '{}'::text[])) as required(dep_code)
  left join public.hx_module_registry dependency
    on dependency.code = required.dep_code
  where dependency.id is null;

  if v_unknown is not null then
    raise exception 'Unknown module dependencies for %: %', new.code, v_unknown
      using errcode = '23514';
  end if;

  if new.is_enabled then
    select pg_catalog.string_agg(required.dep_code, ', ' order by required.dep_code)
      into v_missing
    from pg_catalog.unnest(coalesce(new.dependencies, '{}'::text[])) as required(dep_code)
    left join public.hx_module_registry dependency
      on dependency.code = required.dep_code
     and dependency.status = 'active'
     and dependency.is_enabled = true
    where dependency.id is null;

    if v_missing is not null then
      raise exception 'Cannot enable module %. Dependencies are not active and enabled: %',
        new.code, v_missing
        using errcode = '23514';
    end if;
  end if;

  if tg_op = 'UPDATE' then
    if old.is_enabled = true
       and (new.is_enabled = false or new.status <> 'active') then
      select pg_catalog.string_agg(dependent.code, ', ' order by dependent.code)
        into v_dependents
      from public.hx_module_registry dependent
      where dependent.id <> old.id
        and dependent.is_enabled = true
        and old.code = any(coalesce(dependent.dependencies, '{}'::text[]));

      if v_dependents is not null then
        raise exception 'Cannot disable module %. Enabled modules depend on it: %',
          old.code, v_dependents
          using errcode = '23514';
      end if;
    end if;
  end if;

  return new;
end;
$function$;

revoke all on function public.hx_guard_module_activation() from public;

drop trigger if exists hx_module_registry_guard_activation
  on public.hx_module_registry;

create trigger hx_module_registry_guard_activation
before insert or update of status, is_enabled, dependencies
on public.hx_module_registry
for each row
execute function public.hx_guard_module_activation();

commit;

-- Verification: expected counts after the migration are 6 strategic poles
-- and 19 registered modules, including P6 and M19.
select jsonb_build_object(
  'strategic_poles_count',
  (select count(*) from public.hx_strategic_poles where is_active = true),
  'module_count',
  (select count(*) from public.hx_module_registry),
  'P6',
  (select jsonb_build_object('code',code,'name',name,'display_order',display_order)
   from public.hx_strategic_poles where code = 'P6'),
  'M19',
  (select jsonb_build_object('module_number',module_number,'code',code,'name',name,
      'pole_code',pole_code,'status',status,'is_enabled',is_enabled,
      'dependencies',dependencies)
   from public.hx_module_registry where code = 'commercial_distribution_networks')
) as phase3a_verification;
