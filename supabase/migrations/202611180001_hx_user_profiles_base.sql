-- HORIZONXPERT User Profiles foundation
-- This migration must run before 202611190001_hx_user_profile_sync.sql.

begin;

create table if not exists public.hx_user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  account_type text not null default 'individual',
  country_code text,
  preferred_language text not null default 'fr',
  phone_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Make the migration safe for databases where the table was created manually
-- during earlier development.
alter table public.hx_user_profiles
  add column if not exists full_name text not null default '',
  add column if not exists account_type text not null default 'individual',
  add column if not exists country_code text,
  add column if not exists preferred_language text not null default 'fr',
  add column if not exists phone_number text,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

alter table public.hx_user_profiles enable row level security;

drop policy if exists hx_user_profiles_select_own on public.hx_user_profiles;
create policy hx_user_profiles_select_own
on public.hx_user_profiles
for select
to authenticated
using (user_id = (select auth.uid()));

drop policy if exists hx_user_profiles_update_own on public.hx_user_profiles;
create policy hx_user_profiles_update_own
on public.hx_user_profiles
for update
to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

drop trigger if exists hx_user_profiles_set_updated_at on public.hx_user_profiles;
create trigger hx_user_profiles_set_updated_at
before update on public.hx_user_profiles
for each row
execute function public.hx_touch_updated_at();

-- Users can read their own profile and update only editable profile fields.
-- Profile creation is handled by the Auth trigger in the next migration.
revoke all on public.hx_user_profiles from anon, authenticated;
grant select on public.hx_user_profiles to authenticated;
grant update(full_name, country_code, preferred_language, phone_number)
  on public.hx_user_profiles to authenticated;

commit;
