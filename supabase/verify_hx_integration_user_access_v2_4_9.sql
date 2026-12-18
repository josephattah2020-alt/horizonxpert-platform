-- HORIZONXPERT V2.4.9 verification. Run in the HORIZONXPERT Supabase SQL Editor.

select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public'
  and c.relname in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_user_permissions')
order by c.relname;

select provider_code,permission_mode,count(*) as records
from public.hx_integrations
where provider_code in ('google_analytics','google_search_console','google_business_profile')
group by provider_code,permission_mode
order by provider_code;

select proname as function_name,pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public'
  and proname in ('hx_can_access_integration','hx_list_integration_user_access','hx_set_integration_user_access','hx_set_integration_permission_mode')
order by proname;

select grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name='hx_integration_user_permissions'
  and grantee in ('anon','authenticated','service_role')
order by grantee,privilege_type;

select tablename,policyname,cmd,roles
from pg_policies
where schemaname='public'
  and tablename in ('hx_integrations','hx_integration_events','hx_integration_checks','hx_integration_user_permissions')
order by tablename,policyname;

select count(*) as explicit_google_connectors
from public.hx_integrations
where provider_code in ('google_analytics','google_search_console','google_business_profile')
  and permission_mode='explicit';

-- OAuth state and encrypted credential vault must remain inaccessible to client roles.
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname in ('hx_oauth_states','hx_integration_secrets')
order by c.relname;

select table_name,grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public'
  and table_name in ('hx_oauth_states','hx_integration_secrets','hx_integration_user_permissions')
  and grantee in ('anon','authenticated','service_role')
order by table_name,grantee,privilege_type;
