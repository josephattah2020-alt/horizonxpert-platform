-- HORIZONXPERT Control Center V1.1
-- Version the administrator-directory RPCs used by AdminUserManager.tsx.
-- These functions operate on the legacy, fixed administrator-role profile model.

begin;

create or replace function public.hx_list_auth_users()
returns table(
  user_id uuid,
  email text,
  full_name text,
  created_at timestamptz,
  last_sign_in_at timestamptz,
  admin_role text,
  admin_status text
)
language plpgsql
stable
security definer
set search_path = ''
as $function$
begin
  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required'
      using errcode = '42501';
  end if;

  return query
  select
    u.id::uuid,
    u.email::text,
    coalesce(
      nullif(pg_catalog.btrim(u.raw_user_meta_data ->> 'full_name'), ''),
      nullif(pg_catalog.btrim(u.raw_user_meta_data ->> 'name'), ''),
      ''
    )::text,
    u.created_at::timestamptz,
    u.last_sign_in_at::timestamptz,
    p.role::text,
    p.status::text
  from auth.users as u
  left join public.hx_admin_profiles as p
    on p.user_id = u.id
  where u.email is not null
  order by u.created_at desc
  limit 200;
end;
$function$;

create or replace function public.hx_set_admin_profile(
  _target_user_id uuid,
  _role text,
  _full_name text default null,
  _status text default 'active'
)
returns public.hx_admin_profiles
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_actor uuid;
  v_email text;
  v_current_role text;
  v_current_status text;
  v_active_super_admins integer;
  v_result public.hx_admin_profiles;
begin
  v_actor := (select auth.uid());

  if v_actor is null then
    raise exception 'Authentication required'
      using errcode = '28000';
  end if;

  if _target_user_id is null then
    raise exception 'Target user ID is required'
      using errcode = '22004';
  end if;

  if _role is null or _role not in (
    'super_admin',
    'admin_general',
    'admin_finance',
    'admin_projects',
    'admin_investors',
    'admin_communication',
    'admin_marketing',
    'admin_translation',
    'admin_technical',
    'auditor'
  ) then
    raise exception 'Invalid administrator role'
      using errcode = '22023';
  end if;

  if _status is null or _status not in ('active','suspended') then
    raise exception 'Invalid administrator status'
      using errcode = '22023';
  end if;

  lock table public.hx_admin_profiles in share row exclusive mode;

  if not public.hx_has_admin_role(array['super_admin']::text[]) then
    raise exception 'Super administrator permission required'
      using errcode = '42501';
  end if;

  select u.email
    into v_email
  from auth.users u
  where u.id = _target_user_id;

  if not found or v_email is null then
    raise exception 'Target Auth user not found or has no email'
      using errcode = 'P0002';
  end if;

  select p.role, p.status
    into v_current_role, v_current_status
  from public.hx_admin_profiles p
  where p.user_id = _target_user_id
  for update;

  if v_current_role = 'super_admin'
     and v_current_status = 'active'
     and (_role <> 'super_admin' or _status <> 'active') then
    select count(*)
      into v_active_super_admins
    from public.hx_admin_profiles
    where role = 'super_admin'
      and status = 'active';

    if v_active_super_admins <= 1 then
      raise exception 'Cannot suspend or demote the last active Super Admin'
        using errcode = '23514';
    end if;
  end if;

  insert into public.hx_admin_profiles (
    user_id, email, full_name, role, status
  )
  values (
    _target_user_id,
    v_email,
    coalesce(nullif(pg_catalog.btrim(_full_name), ''), ''),
    _role,
    _status
  )
  on conflict (user_id)
  do update set
    email = excluded.email,
    full_name = case
      when _full_name is null
      then public.hx_admin_profiles.full_name
      else excluded.full_name
    end,
    role = excluded.role,
    status = excluded.status
  returning *
  into v_result;

  return v_result;
end;
$function$;

revoke all on function public.hx_list_auth_users() from public;
revoke all on function public.hx_set_admin_profile(uuid,text,text,text) from public;

grant execute on function public.hx_list_auth_users() to authenticated;
grant execute on function public.hx_set_admin_profile(uuid,text,text,text) to authenticated;

commit;
