-- Run after HX_INTEGRATION_RUNTIME_V2_4_6.sql in the HORIZONXPERT project only.
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public'
  and c.relname in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_secrets')
order by c.relname;

select tablename,policyname,cmd,roles
from pg_policies
where schemaname='public'
  and tablename in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_secrets')
order by tablename,policyname;

select grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name='hx_integration_secrets'
order by grantee,privilege_type;

select count(*) as existing_integration_records from public.hx_integrations;
select count(*) as existing_catalogue_entries from public.hx_integration_catalog where is_active=true;
