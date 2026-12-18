begin;

-- HORIZONXPERT ADMIN V2.4.7 — Google OAuth direct connectors.
-- This migration stores short-lived OAuth state only. Provider tokens remain encrypted
-- in hx_integration_secrets by the Edge Function using the existing AES-256-GCM key.

do $preflight$
begin
  if to_regclass('public.hx_integrations') is null
     or to_regclass('public.hx_integration_secrets') is null
     or to_regclass('public.hx_integration_checks') is null then
    raise exception 'V2.4.6.1 integration runtime is missing. Apply the existing integration runtime migration first.';
  end if;
  if to_regprocedure('public.hx_has_permission(text,text,text)') is null then
    raise exception 'Required RBAC function public.hx_has_permission(text,text,text) is missing.';
  end if;
end;
$preflight$;

create table if not exists public.hx_oauth_states (
  state_hash text primary key check (state_hash ~ '^[a-f0-9]{64}$'),
  integration_id uuid not null references public.hx_integrations(id) on delete cascade,
  provider_code text not null check (provider_code in ('google_analytics','google_search_console','google_business_profile')),
  user_id uuid not null references auth.users(id) on delete cascade,
  code_verifier text not null check (char_length(code_verifier) <= 128),
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists hx_oauth_states_expiry_idx
  on public.hx_oauth_states(expires_at);
create index if not exists hx_oauth_states_integration_idx
  on public.hx_oauth_states(integration_id,created_at desc);

alter table public.hx_oauth_states enable row level security;
revoke all on public.hx_oauth_states from public, anon, authenticated;
grant select, insert, update, delete on public.hx_oauth_states to service_role;

-- Ensure the trusted Edge Function can persist checks and update integration status.
grant select, update on public.hx_integrations to service_role;
grant select, insert on public.hx_integration_checks to service_role;
grant select, insert, update, delete on public.hx_integration_secrets to service_role;

comment on table public.hx_oauth_states is
  'Short-lived, single-use OAuth state and PKCE verifier. RLS enabled; accessible only to the trusted Edge Function service role. No provider access or refresh token is stored here.';
comment on column public.hx_oauth_states.state_hash is
  'SHA-256 hash of the one-time state parameter; raw state is never stored.';
comment on column public.hx_oauth_states.code_verifier is
  'Short-lived PKCE verifier; cleared when the state is consumed.';

commit;

-- Verification
select c.relname as table_name, c.relrowsecurity as rls_enabled
from pg_class c
join pg_namespace n on n.oid=c.relnamespace
where n.nspname='public' and c.relname='hx_oauth_states';

select tablename,policyname,cmd,roles
from pg_policies
where schemaname='public' and tablename='hx_oauth_states';

select grantee,privilege_type
from information_schema.role_table_grants
where table_schema='public' and table_name='hx_oauth_states'
  and grantee in ('anon','authenticated','service_role')
order by grantee,privilege_type;
