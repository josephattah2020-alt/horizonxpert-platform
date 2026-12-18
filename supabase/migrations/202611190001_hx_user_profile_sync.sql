-- HORIZONXPERT
-- Synchronisation des profils utilisateurs avec Supabase Auth

begin;

-- Fonction de création automatique du profil
create or replace function public.hx_sync_user_profile_from_auth()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.hx_user_profiles (
    user_id,
    full_name,
    account_type,
    country_code,
    preferred_language,
    phone_number
  )
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
      ''
    ),
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'account_type'), ''),
      'individual'
    ),
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'country_code'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'country'), '')
    ),
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'preferred_language'), ''),
      'fr'
    ),
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'phone_number'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'phone'), '')
    )
  )
  on conflict (user_id) do nothing;

  return new;
end;
$$;

-- Déclencheur pour les nouvelles inscriptions
drop trigger if exists hx_sync_user_profile_after_auth_insert
on auth.users;

create trigger hx_sync_user_profile_after_auth_insert
after insert on auth.users
for each row
execute function public.hx_sync_user_profile_from_auth();

-- Création des profils manquants pour les comptes existants
insert into public.hx_user_profiles (
  user_id,
  full_name,
  account_type,
  country_code,
  preferred_language,
  phone_number
)
select
  u.id,
  coalesce(nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''), ''),
  coalesce(nullif(btrim(u.raw_user_meta_data ->> 'account_type'), ''), 'individual'),
  coalesce(
    nullif(btrim(u.raw_user_meta_data ->> 'country_code'), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'country'), '')
  ),
  coalesce(nullif(btrim(u.raw_user_meta_data ->> 'preferred_language'), ''), 'fr'),
  coalesce(
    nullif(btrim(u.raw_user_meta_data ->> 'phone_number'), ''),
    nullif(btrim(u.raw_user_meta_data ->> 'phone'), '')
  )
from auth.users u
where not exists (
  select 1
  from public.hx_user_profiles p
  where p.user_id = u.id
)
on conflict (user_id) do nothing;

commit;
