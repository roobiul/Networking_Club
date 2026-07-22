-- =============================================================================
-- JSTU Networking Club — event RSVPs (Phase 4)
-- =============================================================================
-- One row per (event, member). Members can RSVP/withdraw from /dashboard/events.
-- Admins can read aggregate counts.
-- =============================================================================

create table if not exists public.event_rsvps (
  id          uuid primary key default uuid_generate_v4(),
  event_id    uuid not null references public.events(id) on delete cascade,
  profile_id  uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (event_id, profile_id)
);

create index if not exists event_rsvps_event_idx on public.event_rsvps(event_id);
create index if not exists event_rsvps_profile_idx on public.event_rsvps(profile_id);

alter table public.event_rsvps enable row level security;

-- Owner can read/write their own RSVPs.
drop policy if exists "Own RSVPs readable" on public.event_rsvps;
create policy "Own RSVPs readable"
  on public.event_rsvps for select
  using (auth.uid() = profile_id);

drop policy if exists "Own RSVPs insertable" on public.event_rsvps;
create policy "Own RSVPs insertable"
  on public.event_rsvps for insert
  with check (auth.uid() = profile_id);

drop policy if exists "Own RSVPs deletable" on public.event_rsvps;
create policy "Own RSVPs deletable"
  on public.event_rsvps for delete
  using (auth.uid() = profile_id);

-- Admins/committee can read all RSVPs (for attendance counts).
drop policy if exists "Admins can read all RSVPs" on public.event_rsvps;
create policy "Admins can read all RSVPs"
  on public.event_rsvps for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('admin','committee')
    )
  );