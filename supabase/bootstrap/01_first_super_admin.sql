-- À exécuter dans Supabase SQL Editor APRÈS avoir créé le compte propriétaire
-- dans Authentication > Users. Remplacez l'adresse si le compte Auth utilise une autre adresse.

insert into public.hx_admin_profiles(user_id,email,full_name,role,status)
select id,email,'Sefa Kossi Joseph ATTAH','super_admin','active'
from auth.users
where lower(email) = lower('horizonxpert1@gmail.com')
on conflict (user_id) do update
set email = excluded.email,
    full_name = excluded.full_name,
    role = 'super_admin',
    status = 'active';

-- Vérification : cette requête doit retourner exactement le compte propriétaire.
select user_id,email,full_name,role,status,created_at
from public.hx_admin_profiles
where lower(email) = lower('horizonxpert1@gmail.com');
