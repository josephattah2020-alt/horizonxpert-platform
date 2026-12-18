-- HORIZONXPERT ADMIN V2 — user-owned dashboard preferences
-- Additive migration. No existing role, profile, project or module records are changed.
-- Apply only to the dedicated HORIZONXPERT Supabase project.

begin;

create table if not exists public.hx_user_dashboard_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  dashboard_key text not null default 'default'
    check (dashboard_key ~ '^[a-z0-9][a-z0-9_-]{0,63}$'),
  layout jsonb not null default '{"version":1,"widgets":[]}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint hx_user_dashboard_preferences_layout_object
    check (jsonb_typeof(layout) = 'object'),
  constraint hx_user_dashboard_preferences_layout_size
    check (octet_length(layout::text) <= 16384),
  constraint hx_user_dashboard_preferences_user_key_unique
    unique (user_id, dashboard_key)
);

create index if not exists hx_user_dashboard_preferences_user_idx
  on public.hx_user_dashboard_preferences(user_id);

create or replace function public.hx_set_dashboard_preference_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  new.updated_at := now();
  return new;
end;
$function$;

revoke all on function public.hx_set_dashboard_preference_updated_at() from public;

drop trigger if exists hx_user_dashboard_preferences_touch_updated_at
  on public.hx_user_dashboard_preferences;
create trigger hx_user_dashboard_preferences_touch_updated_at
before update on public.hx_user_dashboard_preferences
for each row execute function public.hx_set_dashboard_preference_updated_at();

alter table public.hx_user_dashboard_preferences enable row level security;

revoke all on public.hx_user_dashboard_preferences from anon, authenticated;
grant select, insert, update, delete
  on public.hx_user_dashboard_preferences to authenticated;

drop policy if exists hx_user_dashboard_preferences_select_own
  on public.hx_user_dashboard_preferences;
create policy hx_user_dashboard_preferences_select_own
on public.hx_user_dashboard_preferences
for select to authenticated
using (user_id = (select auth.uid()));

drop policy if exists hx_user_dashboard_preferences_insert_own
  on public.hx_user_dashboard_preferences;
create policy hx_user_dashboard_preferences_insert_own
on public.hx_user_dashboard_preferences
for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists hx_user_dashboard_preferences_update_own
  on public.hx_user_dashboard_preferences;
create policy hx_user_dashboard_preferences_update_own
on public.hx_user_dashboard_preferences
for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

drop policy if exists hx_user_dashboard_preferences_delete_own
  on public.hx_user_dashboard_preferences;
create policy hx_user_dashboard_preferences_delete_own
on public.hx_user_dashboard_preferences
for delete to authenticated
using (user_id = (select auth.uid()));

commit;

select jsonb_build_object(
  'table_exists', to_regclass('public.hx_user_dashboard_preferences') is not null,
  'rls_enabled', (
    select relrowsecurity from pg_class
    where oid = to_regclass('public.hx_user_dashboard_preferences')
  ),
  'policy_count', (
    select count(*) from pg_policies
    where schemaname = 'public'
      and tablename = 'hx_user_dashboard_preferences'
  ),
  'owner_only_policies', (
    select count(*) = 4 from pg_policies
    where schemaname = 'public'
      and tablename = 'hx_user_dashboard_preferences'
      and qual ilike '%auth.uid%'
  )
) as admin_v2_dashboard_preferences_verification;
