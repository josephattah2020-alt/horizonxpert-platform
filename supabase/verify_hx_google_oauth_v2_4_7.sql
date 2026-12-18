-- HORIZONXPERT ADMIN V2.4.7 verification
select c.relname as table_name,c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname='hx_oauth_states';

select tablename,policyname,cmd,roles
from pg_policies where schemaname='public' and tablename='hx_oauth_states';

select grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name='hx_oauth_states'
  and grantee in ('anon','authenticated','service_role')
order by grantee,privilege_type;

select provider_code,status,last_checked_at,last_success_at,last_error_code
from public.hx_integrations
where provider_code in ('google_analytics','google_search_console')
order by created_at desc;
