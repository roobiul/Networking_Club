-- =============================================================================
-- JSTU Networking Club — initial schema
-- =============================================================================
-- Run with: supabase db reset (or psql -f this file against your project)
-- =============================================================================

-- Required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- =============================================================================
-- Profiles (extends auth.users)
-- =============================================================================
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text not null,
  student_id  text unique,
  department  text,
  batch       text,
  role        text not null default 'member' check (role in ('member','committee','admin')),
  bio         text,
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles(role);

-- Auto-create a profile on signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================================
-- Committee
-- =============================================================================
create table if not exists public.committee (
  id          uuid primary key default uuid_generate_v4(),
  profile_id  uuid references public.profiles(id) on delete set null,
  name        text not null,
  role        text not null,
  department  text,
  batch       text,
  initials    text,
  accent      text default 'from-orange-500 to-red-500',
  github      text,
  linkedin    text,
  display_order int default 0,
  created_at  timestamptz not null default now()
);

-- =============================================================================
-- Events
-- =============================================================================
create table if not exists public.events (
  id          uuid primary key default uuid_generate_v4(),
  title       text not null,
  description text,
  category    text check (category in ('Workshop','CTF','Seminar','Industrial Visit','Hackathon')),
  location    text,
  starts_at   timestamptz not null,
  ends_at     timestamptz,
  status      text not null default 'upcoming' check (status in ('upcoming','past','cancelled')),
  cover_url   text,
  created_at  timestamptz not null default now()
);

create index if not exists events_starts_at_idx on public.events(starts_at desc);
create index if not exists events_status_idx on public.events(status);

-- =============================================================================
-- Notices
-- =============================================================================
create table if not exists public.notices (
  id         uuid primary key default uuid_generate_v4(),
  title      text not null,
  body       text,
  pinned     boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create index if not exists notices_created_at_idx on public.notices(created_at desc);

-- =============================================================================
-- Contact messages (from public form)
-- =============================================================================
create table if not exists public.contact_messages (
  id         uuid primary key default uuid_generate_v4(),
  name       text not null,
  email      text not null,
  subject    text not null,
  message    text not null,
  status     text not null default 'new' check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);

-- =============================================================================
-- Learning progress (for Phase 3 hub)
-- =============================================================================
create table if not exists public.learning_progress (
  id            uuid primary key default uuid_generate_v4(),
  profile_id    uuid not null references public.profiles(id) on delete cascade,
  device_key    text not null,
  progress_pct  int not null default 0 check (progress_pct between 0 and 100),
  notes         text,
  updated_at    timestamptz not null default now(),
  unique (profile_id, device_key)
);

-- =============================================================================
-- Chat history (NetBot)
-- =============================================================================
create table if not exists public.chat_messages (
  id         uuid primary key default uuid_generate_v4(),
  profile_id uuid references public.profiles(id) on delete cascade,
  role       text not null check (role in ('user','assistant','system')),
  content    text not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_profile_idx
  on public.chat_messages(profile_id, created_at desc);

-- =============================================================================
-- Row Level Security
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.committee enable row level security;
alter table public.events enable row level security;
alter table public.notices enable row level security;
alter table public.contact_messages enable row level security;
alter table public.learning_progress enable row level security;
alter table public.chat_messages enable row level security;

-- profiles: anyone authenticated can read; only owner can update.
drop policy if exists "Profiles are viewable by everyone" on public.profiles;
create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- committee / events / notices: public read.
drop policy if exists "Committee is public" on public.committee;
create policy "Committee is public"
  on public.committee for select using (true);

drop policy if exists "Events are public" on public.events;
create policy "Events are public"
  on public.events for select using (true);

drop policy if exists "Notices are public" on public.notices;
create policy "Notices are public"
  on public.notices for select using (true);

-- contact_messages: anyone can insert, only admins can read.
drop policy if exists "Anyone can submit contact message" on public.contact_messages;
create policy "Anyone can submit contact message"
  on public.contact_messages for insert
  with check (true);

drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages"
  on public.contact_messages for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  );

-- learning_progress / chat_messages: only the owner can read/write.
drop policy if exists "Own learning progress" on public.learning_progress;
create policy "Own learning progress"
  on public.learning_progress for all
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

drop policy if exists "Own chat history" on public.chat_messages;
create policy "Own chat history"
  on public.chat_messages for all
  using (auth.uid() = profile_id)
  with check (auth.uid() = profile_id);

-- =============================================================================
-- Helper: admins can write committee/events/notices.
-- =============================================================================
drop policy if exists "Admins write committee" on public.committee;
create policy "Admins write committee"
  on public.committee for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  );

drop policy if exists "Admins write events" on public.events;
create policy "Admins write events"
  on public.events for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  );

drop policy if exists "Admins write notices" on public.notices;
create policy "Admins write notices"
  on public.notices for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  );