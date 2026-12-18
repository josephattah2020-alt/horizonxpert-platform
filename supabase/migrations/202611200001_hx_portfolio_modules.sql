begin;

-- HORIZONXPERT Phase 1: strategic poles, module registry and project portfolio.
-- Additive migration: existing control-centre tables and policies remain untouched.

create table if not exists public.hx_strategic_poles (
  code text primary key,
  name text not null,
  description text not null default '',
  display_order integer not null default 0,
  translations jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hx_module_registry (
  id uuid primary key default gen_random_uuid(),
  module_number text not null unique,
  code text not null unique,
  name text not null,
  description text not null default '',
  pole_code text references public.hx_strategic_poles(code) on update cascade on delete set null,
  is_transversal boolean not null default false,
  status text not null default 'planned'
    check (status in ('planned','in_development','testing','active','paused','archived')),
  is_enabled boolean not null default false,
  is_public boolean not null default false,
  dependencies text[] not null default '{}'::text[],
  translations jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hx_module_enabled_only_when_active check (not is_enabled or status = 'active'),
  constraint hx_module_public_only_when_enabled check (not is_public or is_enabled)
);

create table if not exists public.hx_projects (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  slug text not null unique,
  name text not null,
  owner_entity text not null default 'HORIZONXPERT',
  ecosystem_slug text,
  pole_code text references public.hx_strategic_poles(code) on update cascade on delete set null,
  project_type text not null default 'business_project',
  description text not null default '',
  objective text not null default '',
  status text not null default 'scoping'
    check (status in ('idea','scoping','prequalification','study','structuring','validation','preparation','in_development','execution','operation','paused','closed')),
  visibility text not null default 'internal'
    check (visibility in ('internal','partner','public')),
  country_code text,
  impact_summary text not null default '',
  funding_mode text not null default 'not_assessed'
    check (funding_mode in ('not_assessed','internal','grant','sponsorship','crowdfunding','equity','debt','mixed')),
  funding_status text not null default 'not_assessed'
    check (funding_status in ('not_assessed','preparation','expression_of_interest','pending_legal_validation','approved','open','closed')),
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hx_project_milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.hx_projects(id) on delete cascade,
  title text not null,
  description text not null default '',
  status text not null default 'planned'
    check (status in ('planned','in_progress','completed','blocked','cancelled')),
  due_date date,
  evidence_url text,
  display_order integer not null default 0,
  created_by uuid references auth.users(id) on delete set null default auth.uid(),
  updated_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hx_project_milestones_project_title_unique unique(project_id,title)
);

create index if not exists hx_module_registry_status_idx
  on public.hx_module_registry(status, is_enabled, module_number);
create index if not exists hx_module_registry_pole_idx
  on public.hx_module_registry(pole_code, display_order);
create index if not exists hx_projects_status_idx
  on public.hx_projects(status, updated_at desc);
create index if not exists hx_projects_visibility_idx
  on public.hx_projects(visibility, status);
create index if not exists hx_project_milestones_project_idx
  on public.hx_project_milestones(project_id, display_order);

-- Use the existing timestamp trigger function created by the control-centre migration.
drop trigger if exists hx_strategic_poles_touch_updated_at on public.hx_strategic_poles;
create trigger hx_strategic_poles_touch_updated_at
before update on public.hx_strategic_poles
for each row execute function public.hx_touch_updated_at();

drop trigger if exists hx_module_registry_touch_updated_at on public.hx_module_registry;
create trigger hx_module_registry_touch_updated_at
before update on public.hx_module_registry
for each row execute function public.hx_touch_updated_at();

drop trigger if exists hx_projects_touch_updated_at on public.hx_projects;
create trigger hx_projects_touch_updated_at
before update on public.hx_projects
for each row execute function public.hx_touch_updated_at();

drop trigger if exists hx_project_milestones_touch_updated_at on public.hx_project_milestones;
create trigger hx_project_milestones_touch_updated_at
before update on public.hx_project_milestones
for each row execute function public.hx_touch_updated_at();

-- Audit summaries only: do not copy confidential project documents or financial details to the audit log.
create or replace function public.hx_audit_portfolio_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_new jsonb := '{}'::jsonb;
  v_old jsonb := '{}'::jsonb;
  v_record jsonb := '{}'::jsonb;
  v_entity_id text;
  v_before jsonb;
  v_after jsonb;
begin
  if tg_op <> 'DELETE' then
    v_new := pg_catalog.to_jsonb(new);
  end if;
  if tg_op <> 'INSERT' then
    v_old := pg_catalog.to_jsonb(old);
  end if;

  if tg_op = 'DELETE' then
    v_record := v_old;
  else
    v_record := v_new;
  end if;

  v_entity_id := coalesce(v_record ->> 'id', v_record ->> 'code');

  v_before := case when v_old = '{}'::jsonb then null else
    pg_catalog.jsonb_build_object(
      'name', v_old ->> 'name',
      'title', v_old ->> 'title',
      'status', v_old ->> 'status',
      'is_enabled', v_old ->> 'is_enabled',
      'visibility', v_old ->> 'visibility'
    ) end;

  v_after := case when v_new = '{}'::jsonb then null else
    pg_catalog.jsonb_build_object(
      'name', v_new ->> 'name',
      'title', v_new ->> 'title',
      'status', v_new ->> 'status',
      'is_enabled', v_new ->> 'is_enabled',
      'visibility', v_new ->> 'visibility'
    ) end;

  insert into public.hx_admin_audit_logs (
    actor_user_id, action, entity_type, entity_id, details
  ) values (
    auth.uid(),
    pg_catalog.lower(tg_op),
    tg_table_name::text,
    v_entity_id,
    pg_catalog.jsonb_build_object('before', v_before, 'after', v_after)
  );

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$function$;

drop trigger if exists hx_module_registry_audit on public.hx_module_registry;
create trigger hx_module_registry_audit
after insert or update or delete on public.hx_module_registry
for each row execute function public.hx_audit_portfolio_change();

drop trigger if exists hx_projects_audit on public.hx_projects;
create trigger hx_projects_audit
after insert or update or delete on public.hx_projects
for each row execute function public.hx_audit_portfolio_change();

drop trigger if exists hx_project_milestones_audit on public.hx_project_milestones;
create trigger hx_project_milestones_audit
after insert or update or delete on public.hx_project_milestones
for each row execute function public.hx_audit_portfolio_change();

alter table public.hx_strategic_poles enable row level security;
alter table public.hx_module_registry enable row level security;
alter table public.hx_projects enable row level security;
alter table public.hx_project_milestones enable row level security;

drop policy if exists hx_strategic_poles_select on public.hx_strategic_poles;
create policy hx_strategic_poles_select
on public.hx_strategic_poles for select to authenticated
using (public.hx_has_admin_role(array[
  'super_admin','admin_general','admin_projects','admin_finance',
  'admin_investors','admin_technical','admin_communication','admin_marketing','admin_translation','auditor'
]::text[]));

drop policy if exists hx_strategic_poles_manage on public.hx_strategic_poles;
create policy hx_strategic_poles_manage
on public.hx_strategic_poles for all to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]))
with check (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_module_registry_select on public.hx_module_registry;
create policy hx_module_registry_select
on public.hx_module_registry for select to authenticated
using (public.hx_has_admin_role(array[
  'super_admin','admin_general','admin_projects','admin_finance',
  'admin_investors','admin_technical','admin_communication',
  'admin_marketing','admin_translation','auditor'
]::text[]));

drop policy if exists hx_module_registry_manage on public.hx_module_registry;
create policy hx_module_registry_manage
on public.hx_module_registry for all to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]))
with check (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_projects_select on public.hx_projects;
create policy hx_projects_select
on public.hx_projects for select to authenticated
using (public.hx_has_admin_role(array[
  'super_admin','admin_general','admin_projects','admin_finance',
  'admin_investors','auditor'
]::text[]));

drop policy if exists hx_projects_insert on public.hx_projects;
create policy hx_projects_insert
on public.hx_projects for insert to authenticated
with check (
  public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[])
  and (created_by is null or created_by = auth.uid())
);

drop policy if exists hx_projects_update on public.hx_projects;
create policy hx_projects_update
on public.hx_projects for update to authenticated
using (public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[]))
with check (public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[]));

drop policy if exists hx_projects_delete on public.hx_projects;
create policy hx_projects_delete
on public.hx_projects for delete to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

drop policy if exists hx_project_milestones_select on public.hx_project_milestones;
create policy hx_project_milestones_select
on public.hx_project_milestones for select to authenticated
using (public.hx_has_admin_role(array[
  'super_admin','admin_general','admin_projects','admin_finance',
  'admin_investors','auditor'
]::text[]));

drop policy if exists hx_project_milestones_insert on public.hx_project_milestones;
create policy hx_project_milestones_insert
on public.hx_project_milestones for insert to authenticated
with check (
  public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[])
  and (created_by is null or created_by = auth.uid())
);

drop policy if exists hx_project_milestones_update on public.hx_project_milestones;
create policy hx_project_milestones_update
on public.hx_project_milestones for update to authenticated
using (public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[]))
with check (public.hx_has_admin_role(array['super_admin','admin_general','admin_projects']::text[]));

drop policy if exists hx_project_milestones_delete on public.hx_project_milestones;
create policy hx_project_milestones_delete
on public.hx_project_milestones for delete to authenticated
using (public.hx_has_admin_role(array['super_admin']::text[]));

revoke all on public.hx_strategic_poles, public.hx_module_registry,
  public.hx_projects, public.hx_project_milestones from anon, authenticated;
grant select, insert, update, delete on public.hx_strategic_poles,
  public.hx_module_registry, public.hx_projects, public.hx_project_milestones to authenticated;

insert into public.hx_strategic_poles(code,name,description,display_order,translations)
values
('P1','Commerce, négoce, approvisionnement et marchés',
 'Connecter les marchés, sécuriser les échanges, sourcer, acheter, vendre et distribuer sur les circuits locaux et internationaux.',1,
 '{"fr":{"name":"Commerce, négoce, approvisionnement et marchés"},"en":{"name":"Trade, procurement, sourcing and markets"}}'::jsonb),
('P2','Industrie, équipements, infrastructures et énergie',
 'Renforcer les capacités productives avec équipements, machines, matériaux, infrastructures, énergie, installation et maintenance.',2,
 '{"fr":{"name":"Industrie, équipements, infrastructures et énergie"},"en":{"name":"Industry, equipment, infrastructure and energy"}}'::jsonb),
('P3','Agriculture, agro-industrie et économie verte',
 'Développer des chaînes de valeur agricoles et agro-industrielles durables, de la production à la transformation et à la valorisation.',3,
 '{"fr":{"name":"Agriculture, agro-industrie et économie verte"},"en":{"name":"Agriculture, agro-industry and green economy"}}'::jsonb),
('P4','Ingénierie, services professionnels, numérique et innovation',
 'Mobiliser le conseil, l’ingénierie, les services aux entreprises, les plateformes numériques et l’innovation.',4,
 '{"fr":{"name":"Ingénierie, services professionnels, numérique et innovation"},"en":{"name":"Engineering, professional services, digital and innovation"}}'::jsonb),
('P5','Développement territorial, inclusion et financement de projets',
 'Structurer des projets territoriaux, renforcer l’inclusion économique, développer les compétences et organiser des financements responsables.',5,
 '{"fr":{"name":"Développement territorial, inclusion et financement de projets"},"en":{"name":"Territorial development, inclusion and project finance"}}'::jsonb)
on conflict (code) do nothing;

insert into public.hx_module_registry
(module_number,code,name,description,pole_code,is_transversal,status,is_enabled,is_public,dependencies,translations)
values
('M01','corporate','Corporate','Institutional website, group positioning, governance, strategic poles, public projects, news and contacts.',null,true,'active',true,true,'{}',
 '{"fr":{"name":"Corporate","description":"Site institutionnel, vision, gouvernance, pôles stratégiques, projets publics, actualités et contacts."},"en":{"name":"Corporate","description":"Institutional website, group positioning, governance, strategic poles, public projects, news and contacts."}}'),
('M02','cms_media_center','CMS & Media Center','Manage pages, languages, logos, posters, media assets, templates, rights, versions and publication workflow.','P4',false,'in_development',false,false,'{}',
 '{"fr":{"name":"CMS & Media Center","description":"Gestion des pages, langues, logos, affiches, médias, modèles, droits, versions et publications."},"en":{"name":"CMS & Media Center","description":"Manage pages, languages, logos, posters, media assets, templates, rights, versions and publication workflow."}}'),
('M03','ecosystem_hub','Ecosystem Hub','Central directory of digital platforms, owners, statuses, domains, audiences and integrations.','P4',false,'active',true,true,'{}',
 '{"fr":{"name":"Ecosystem Hub","description":"Répertoire central des plateformes, propriétaires, statuts, domaines, audiences et intégrations."},"en":{"name":"Ecosystem Hub","description":"Central directory of digital platforms, owners, statuses, domains, audiences and integrations."}}'),
('M04','identity_organizations','Identity & Organizations','User accounts, profiles, organizations, representatives, mandates, preferences and consent. ',null,true,'in_development',false,false,'{}',
 '{"fr":{"name":"Identité & organisations","description":"Comptes, profils, organisations, représentants, mandats, préférences et consentements."},"en":{"name":"Identity & Organizations","description":"User accounts, profiles, organizations, representatives, mandates, preferences and consent."}}'),
('M05','control_center','Control Center','Roles, permissions, delegation, countries, poles, branches, configuration, audit and governance.',null,true,'active',true,false,'{}',
 '{"fr":{"name":"Centre de contrôle","description":"Rôles, permissions, délégations, pays, pôles, branches, paramètres, audit et gouvernance."},"en":{"name":"Control Center","description":"Roles, permissions, delegation, countries, poles, branches, configuration, audit and governance."}}'),
('M06','group_crm','Group CRM','Prospects, clients, suppliers, investors, institutions, interactions, tasks and relationship pipeline.','P1',false,'planned',false,false,array['identity_organizations'],
 '{"fr":{"name":"CRM Groupe","description":"Prospects, clients, fournisseurs, investisseurs, institutions, interactions, tâches et pipeline relationnel."},"en":{"name":"Group CRM","description":"Prospects, clients, suppliers, investors, institutions, interactions, tasks and relationship pipeline."}}'),
('M07','requests_service_desk','Requests & Service Desk','Requests, RFQs, quotations, partnerships, complaints, tickets, service levels and follow-up.','P1',false,'planned',false,false,array['identity_organizations','group_crm'],
 '{"fr":{"name":"Demandes & service desk","description":"Demandes, appels de cotation, devis, partenariats, réclamations, tickets, SLA et suivi."},"en":{"name":"Requests & Service Desk","description":"Requests, RFQs, quotations, partnerships, complaints, tickets, service levels and follow-up."}}'),
('M08','partner_expert_network','Partner & Expert Network','Partner onboarding, verification, skills, references, certifications, assignments and evaluations.','P4',false,'planned',false,false,array['identity_organizations','group_crm'],
 '{"fr":{"name":"Réseau partenaires & experts","description":"Onboarding, vérification, compétences, références, certifications, missions et évaluations."},"en":{"name":"Partner & Expert Network","description":"Partner onboarding, verification, skills, references, certifications, assignments and evaluations."}}'),
('M09','horizonxpert_projects','HorizonXpert Projects','Project portfolio, feasibility studies, budgets, milestones, risks, deliverables, evidence and reporting.','P5',false,'in_development',false,false,array['control_center','group_crm'],
 '{"fr":{"name":"HorizonXpert Projects","description":"Portefeuille de projets, études, budgets, jalons, risques, livrables, preuves et reporting."},"en":{"name":"HorizonXpert Projects","description":"Project portfolio, feasibility studies, budgets, milestones, risks, deliverables, evidence and reporting."}}'),
('M10','horizonxpert_invest','HorizonXpert Invest','Investor relations, qualification, access requests, secure data rooms and contractual follow-up.','P5',false,'planned',false,false,array['horizonxpert_projects','group_crm'],
 '{"fr":{"name":"HorizonXpert Invest","description":"Relations investisseurs, qualification, demandes d’accès, data rooms sécurisées et suivi contractuel."},"en":{"name":"HorizonXpert Invest","description":"Investor relations, qualification, access requests, secure data rooms and contractual follow-up."}}'),
('M11','procurement_sourcing','Procurement & Sourcing','Specifications, supplier consultations, bid comparisons, purchasing and landed-cost analysis.','P1',false,'planned',false,false,array['requests_service_desk','partner_expert_network'],
 '{"fr":{"name":"Procurement & Sourcing","description":"Cahiers des charges, consultations fournisseurs, comparatifs, achats et coût rendu."},"en":{"name":"Procurement & Sourcing","description":"Specifications, supplier consultations, bid comparisons, purchasing and landed-cost analysis."}}'),
('M12','operations_assets','Operations & Assets','Work orders, logistics, assets, rentals, installation, maintenance and after-sales service.','P2',false,'planned',false,false,array['horizonxpert_projects','procurement_sourcing'],
 '{"fr":{"name":"Opérations & actifs","description":"Ordres de travail, logistique, actifs, location, installation, maintenance et SAV."},"en":{"name":"Operations & Assets","description":"Work orders, logistics, assets, rentals, installation, maintenance and after-sales service."}}'),
('M13','finance_bi','Finance & BI','Budgets, costs, revenue, reconciliations, KPIs, management reports, exports and consolidation.','P5',true,'planned',false,false,array['horizonxpert_projects','horizonxpert_invest','operations_assets'],
 '{"fr":{"name":"Finance & BI","description":"Budgets, coûts, recettes, rapprochements, KPI, rapports, exports et consolidation."},"en":{"name":"Finance & BI","description":"Budgets, costs, revenue, reconciliations, KPIs, management reports, exports and consolidation."}}'),
('M14','media_growth_ads','Media, Growth & ADS','SEO, campaigns, publications, analytics, visibility and advertising when enabled.','P4',false,'planned',false,false,array['cms_media_center'],
 '{"fr":{"name":"Média, croissance & publicité","description":"SEO, campagnes, publications, analytics, visibilité et publicité lorsque le module est activé."},"en":{"name":"Media, Growth & ADS","description":"SEO, campaigns, publications, analytics, visibility and advertising when enabled."}}'),
('M15','ai_intelligence','AI & Intelligence','Opportunity radar, assistants, OCR, market intelligence, translation, analysis and AI governance.','P4',false,'planned',false,false,array['cms_media_center','horizonxpert_projects'],
 '{"fr":{"name":"IA & intelligence","description":"Opportunity Radar, assistants, OCR, veille, traduction, analyse et gouvernance de l’IA."},"en":{"name":"AI & Intelligence","description":"Opportunity radar, assistants, OCR, market intelligence, translation, analysis and AI governance."}}'),
('M16','innovation_academy','Innovation & Academy','Challenges, incubation, expert network, events, training and professional learning resources.','P4',false,'planned',false,false,array['partner_expert_network','horizonxpert_projects'],
 '{"fr":{"name":"Innovation & Academy","description":"Challenges, incubation, réseau d’experts, événements, formations et ressources professionnelles."},"en":{"name":"Innovation & Academy","description":"Challenges, incubation, expert network, events, training and professional learning resources."}}'),
('M17','funding_impact','Funding & Impact','Integrated R3 Crowdfunding, grants, sponsorship, donations and impact reporting. Initial priority: NENYO and EQUIPMALL, then gradual opening to external projects. Transactional collection remains locked pending legal, regulatory and provider validation.','P5',false,'planned',false,false,array['horizonxpert_projects','horizonxpert_invest'],
 '{"fr":{"name":"Financement & impact — R3 Crowdfunding","description":"R3 Crowdfunding intégré, subventions, sponsoring, dons et reporting d’impact. Priorité initiale : NENYO et EQUIPMALL, puis ouverture progressive aux projets externes. Toute collecte transactionnelle reste verrouillée jusqu’aux validations juridiques, réglementaires et du prestataire."},"en":{"name":"Funding & Impact — R3 Crowdfunding","description":"Integrated R3 Crowdfunding, grants, sponsorship, donations and impact reporting. Initial priority: NENYO and EQUIPMALL, then gradual opening to external projects. Transactional collection remains locked pending legal, regulatory and provider validation."}}'),
('M18','api_integrations','API & Integrations','Connectors, webhooks, documentation, credentials, quotas, monitoring and reversibility.','P4',true,'planned',false,false,array['ecosystem_hub'],
 '{"fr":{"name":"API & intégrations","description":"Connecteurs, webhooks, documentation, clés, quotas, supervision et réversibilité."},"en":{"name":"API & Integrations","description":"Connectors, webhooks, documentation, credentials, quotas, monitoring and reversibility."}}')
on conflict (code) do nothing;

-- Initial portfolio records: NENYO is deliberately left at scoping because its scope and model
-- must be documented; EQUIPMALL is in development, not presented as fully operational.
insert into public.hx_projects
(code,slug,name,owner_entity,ecosystem_slug,pole_code,project_type,description,objective,status,visibility,impact_summary,funding_mode,funding_status)
values
(
  'HX-NENYO','nenyo','NENYO','HORIZONXPERT',null,null,'priority_project',
  'Projet prioritaire du portefeuille HORIZONXPERT. Son périmètre, son porteur opérationnel, ses bénéficiaires, son modèle économique, ses besoins et ses indicateurs doivent être documentés et validés avant toute présentation de financement.',
  'Établir une fiche projet vérifiable : problème adressé, solution, bénéficiaires, marché, gouvernance, budget, risques, calendrier et résultats attendus.',
  'scoping','internal',
  'Les emplois, les bénéficiaires et les résultats sociaux seront définis à partir d’un cadrage documenté ; aucun indicateur d’impact n’est présumé à ce stade.',
  'not_assessed','not_assessed'
),
(
  'HX-EQUIPMALL','equipmall','EQUIPMALL','HORIZONXPERT','equipmall','P4','digital_ecosystem',
  'Premier écosystème numérique spécialisé de HORIZONXPERT, conçu pour connecter acheteurs, fournisseurs et prestataires autour des équipements, matériaux, sourcing, approvisionnement, commerce international et services professionnels. Le déploiement et les fonctionnalités doivent être vérifiés par étapes.',
  'Stabiliser le socle, fiabiliser les parcours, intégrer progressivement les services et démontrer un modèle économique vérifiable.',
  'in_development','internal',
  'Potentiel de développement de marchés, d’accès des PME aux fournisseurs et de création d’emplois numériques et commerciaux ; les résultats devront être mesurés.',
  'not_assessed','not_assessed'
)
on conflict (code) do nothing;

insert into public.hx_project_milestones(project_id,title,description,status,display_order)
select p.id, 'Cadrage du périmètre et du modèle économique',
       'Documenter le porteur, le problème, les bénéficiaires, le marché, les revenus, les coûts, les risques et les indicateurs.',
       'planned', 1
from public.hx_projects p
where p.code = 'HX-NENYO'
on conflict (project_id,title) do nothing;

insert into public.hx_project_milestones(project_id,title,description,status,display_order)
select p.id, 'Audit de stabilisation et de préparation',
       'Vérifier le socle technique, les fonctionnalités réelles, la sécurité, les coûts, les parcours utilisateurs et les preuves de traction.',
       'planned', 1
from public.hx_projects p
where p.code = 'HX-EQUIPMALL'
on conflict (project_id,title) do nothing;

commit;
