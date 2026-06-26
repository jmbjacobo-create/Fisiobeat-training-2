create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.fisiobeat_settings (
  id boolean primary key default true check (id),
  admin_password_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.fisiobeat_state (
  id boolean primary key default true check (id),
  data jsonb not null default '{
    "version": "2026.06.26.1",
    "clients": [],
    "exercises": [],
    "workouts": [],
    "templates": [],
    "settings": {}
  }'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.fisiobeat_feedback (
  id uuid primary key default gen_random_uuid(),
  client_public_code text not null,
  workout_id text not null,
  workout_date date,
  client_name text,
  completed boolean not null default false,
  effort text,
  pain text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (client_public_code, workout_id)
);

alter table public.fisiobeat_settings enable row level security;
alter table public.fisiobeat_state enable row level security;
alter table public.fisiobeat_feedback enable row level security;

revoke all on public.fisiobeat_settings from anon, authenticated;
revoke all on public.fisiobeat_state from anon, authenticated;
revoke all on public.fisiobeat_feedback from anon, authenticated;

create or replace function public.fisiobeat_admin_ok(admin_password text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.fisiobeat_settings
    where id = true
      and admin_password_hash = extensions.crypt(admin_password, admin_password_hash)
  );
$$;

create or replace function public.setup_admin(admin_password text, initial_state jsonb default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  next_state jsonb;
begin
  if admin_password is null or length(admin_password) < 8 then
    raise exception 'admin_password_min_length';
  end if;

  if exists (select 1 from public.fisiobeat_settings where id = true) then
    raise exception 'already_configured';
  end if;

  next_state := coalesce(initial_state, '{
    "version": "2026.06.26.1",
    "clients": [],
    "exercises": [],
    "workouts": [],
    "templates": [],
    "settings": {}
  }'::jsonb);

  insert into public.fisiobeat_settings (id, admin_password_hash)
  values (true, extensions.crypt(admin_password, extensions.gen_salt('bf')));

  insert into public.fisiobeat_state (id, data)
  values (true, next_state)
  on conflict (id) do update set data = excluded.data, updated_at = now();

  return next_state;
end;
$$;

create or replace function public.admin_get_state(admin_password text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  result jsonb;
  feedback_list jsonb;
begin
  if not public.fisiobeat_admin_ok(admin_password) then
    raise exception 'invalid_admin_password';
  end if;

  select data into result
  from public.fisiobeat_state
  where id = true;

  select coalesce(jsonb_agg(to_jsonb(f) order by f.updated_at desc), '[]'::jsonb)
  into feedback_list
  from public.fisiobeat_feedback f;

  return jsonb_set(coalesce(result, '{}'::jsonb), '{feedbacks}', feedback_list, true);
end;
$$;

create or replace function public.admin_save_state(admin_password text, state_data jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.fisiobeat_admin_ok(admin_password) then
    raise exception 'invalid_admin_password';
  end if;

  insert into public.fisiobeat_state (id, data)
  values (true, coalesce(state_data, '{}'::jsonb))
  on conflict (id) do update set data = excluded.data, updated_at = now();

  return coalesce(state_data, '{}'::jsonb);
end;
$$;

create or replace function public.fisiobeat_client_from_code(client_code text, client_pin text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  app_data jsonb;
  client_data jsonb;
begin
  select data into app_data
  from public.fisiobeat_state
  where id = true;

  select client_value into client_data
  from jsonb_array_elements(coalesce(app_data->'clients', '[]'::jsonb)) as clients(client_value)
  where coalesce(client_value->>'publicCode', client_value->>'code', client_value->>'id') = client_code
    and coalesce(client_value->>'active', 'true') <> 'false'
  limit 1;

  if client_data is null then
    raise exception 'invalid_client';
  end if;

  if coalesce(client_data->>'pin', '') <> coalesce(client_pin, '') then
    raise exception 'invalid_pin';
  end if;

  return client_data;
end;
$$;

create or replace function public.client_get_plan(client_code text, client_pin text, visible_today date default current_date)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  app_data jsonb;
  client_data jsonb;
  workout_list jsonb;
  feedback_list jsonb;
begin
  client_data := public.fisiobeat_client_from_code(client_code, client_pin);

  select data into app_data
  from public.fisiobeat_state
  where id = true;

  select coalesce(jsonb_agg(workout_value order by workout_value->>'date' desc), '[]'::jsonb)
  into workout_list
  from jsonb_array_elements(coalesce(app_data->'workouts', '[]'::jsonb)) as workouts(workout_value)
  where workout_value->>'clientId' = client_data->>'id'
    and workout_value->>'date' in (visible_today::text, (visible_today - 1)::text);

  select coalesce(jsonb_agg(to_jsonb(f) order by f.updated_at desc), '[]'::jsonb)
  into feedback_list
  from public.fisiobeat_feedback f
  where f.client_public_code = client_code
    and f.workout_id in (
      select workout_value->>'id'
      from jsonb_array_elements(workout_list) as workouts(workout_value)
    );

  return jsonb_build_object(
    'payloadVersion', 2,
    'generatedAt', now(),
    'clientName', client_data->>'name',
    'client', jsonb_build_object('name', client_data->>'name'),
    'workouts', workout_list,
    'feedbacks', feedback_list
  );
end;
$$;

create or replace function public.client_submit_feedback(
  client_code text,
  client_pin text,
  workout_id_input text,
  workout_date_input date,
  completed_input boolean default false,
  effort_input text default '',
  pain_input text default '',
  note_input text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  client_data jsonb;
  saved_row public.fisiobeat_feedback;
begin
  client_data := public.fisiobeat_client_from_code(client_code, client_pin);

  insert into public.fisiobeat_feedback (
    client_public_code,
    workout_id,
    workout_date,
    client_name,
    completed,
    effort,
    pain,
    note
  )
  values (
    client_code,
    workout_id_input,
    workout_date_input,
    client_data->>'name',
    coalesce(completed_input, false),
    effort_input,
    pain_input,
    note_input
  )
  on conflict (client_public_code, workout_id)
  do update set
    workout_date = excluded.workout_date,
    client_name = excluded.client_name,
    completed = excluded.completed,
    effort = excluded.effort,
    pain = excluded.pain,
    note = excluded.note,
    updated_at = now()
  returning * into saved_row;

  return to_jsonb(saved_row);
end;
$$;

grant execute on function public.setup_admin(text, jsonb) to anon, authenticated;
grant execute on function public.admin_get_state(text) to anon, authenticated;
grant execute on function public.admin_save_state(text, jsonb) to anon, authenticated;
grant execute on function public.client_get_plan(text, text, date) to anon, authenticated;
grant execute on function public.client_submit_feedback(text, text, text, date, boolean, text, text, text) to anon, authenticated;
