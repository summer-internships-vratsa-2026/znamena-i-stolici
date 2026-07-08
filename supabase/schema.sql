-- Run in Supabase SQL editor

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  "createdAt" timestamptz not null default now(),
  xp integer not null default 0,
  level integer not null default 1,
  "totalPoints" integer not null default 0,
  "gamesPlayed" integer not null default 0,
  "correctAnswers" integer not null default 0,
  "wrongAnswers" integer not null default 0,
  "bestCombo" integer not null default 0,
  achievements jsonb not null default '[]'::jsonb,
  "heroPlayedGames" integer not null default 0,
  "heroCorrectAnswers" integer not null default 0,
  "heroWrongAnswers" integer not null default 0,
  "heroLongestCombo" integer not null default 0,
  "heroBestScore" integer not null default 0,
  "lastPlayedAt" timestamptz
);

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'createdat'
  ) then
    alter table public.profiles rename column createdat to "createdAt";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'totalpoints'
  ) then
    alter table public.profiles rename column totalpoints to "totalPoints";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'gamesplayed'
  ) then
    alter table public.profiles rename column gamesplayed to "gamesPlayed";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'correctanswers'
  ) then
    alter table public.profiles rename column correctanswers to "correctAnswers";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'wronganswers'
  ) then
    alter table public.profiles rename column wronganswers to "wrongAnswers";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'bestcombo'
  ) then
    alter table public.profiles rename column bestcombo to "bestCombo";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'heroplayedgames'
  ) then
    alter table public.profiles rename column heroplayedgames to "heroPlayedGames";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'herocorrectanswers'
  ) then
    alter table public.profiles rename column herocorrectanswers to "heroCorrectAnswers";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'herowronganswers'
  ) then
    alter table public.profiles rename column herowronganswers to "heroWrongAnswers";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'herolongestcombo'
  ) then
    alter table public.profiles rename column herolongestcombo to "heroLongestCombo";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'herobestscore'
  ) then
    alter table public.profiles rename column herobestscore to "heroBestScore";
  end if;

  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'profiles' and column_name = 'lastplayedat'
  ) then
    alter table public.profiles rename column lastplayedat to "lastPlayedAt";
  end if;
end $$;


create table if not exists public.game_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text not null,
  points integer not null default 0,
  xp integer not null default 0,
  correct_answers integer not null default 0,
  wrong_answers integer not null default 0,
  best_combo integer not null default 0,
  created_at timestamptz not null default now()
);


alter table public.profiles enable row level security;
alter table public.game_results enable row level security;


-- махаме старите политики ако съществуват

drop policy if exists "profiles_select_all" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

drop policy if exists "game_results_select_all" on public.game_results;
drop policy if exists "game_results_insert_own" on public.game_results;


-- нови политики

create policy "profiles_select_all"
on public.profiles
for select
to authenticated
using (true);


create policy "profiles_insert_own"
on public.profiles
for insert
to authenticated
with check (auth.uid() = id);


create policy "profiles_update_own"
on public.profiles
for update
to authenticated
using (auth.uid() = id);



create policy "game_results_select_all"
on public.game_results
for select
to authenticated
using (true);


create policy "game_results_insert_own"
on public.game_results
for insert
to authenticated
with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id,
    username,
    xp,
    level,
    "totalPoints",
    "gamesPlayed",
    "correctAnswers",
    "wrongAnswers",
    "bestCombo",
    achievements,
    "createdAt"
  )
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)),
    0,
    1,
    0,
    0,
    0,
    0,
    0,
    '[]'::jsonb,
    now()
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  current_user_id uuid;
begin
  current_user_id := auth.uid();

  if current_user_id is null then
    raise exception 'Not authenticated';
  end if;

  delete from auth.users where id = current_user_id;
end;
$$;

grant execute on function public.delete_my_account() to authenticated;