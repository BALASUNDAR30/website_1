-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Access codes are created by the admin (server-side, service role) and redeemed by learners.
-- Learners can only READ their own redeemed codes; every write goes through the server.

create table if not exists public.access_codes (
  id            uuid primary key default gen_random_uuid(),
  code          text not null unique,                  -- format XXXX-XXXX-XXXX
  course_slug   text not null,                         -- e.g. linux-for-bioinformatics
  level         text not null check (level in ('intermediate', 'advanced', 'all')),
  duration_days integer not null default 30 check (duration_days > 0),
  note          text,                                  -- admin's private note (e.g. payer name, UPI ref)
  created_at    timestamptz not null default now(),
  redeemed_by   uuid references auth.users (id) on delete set null,
  redeemed_at   timestamptz,
  expires_at    timestamptz,                           -- set when redeemed: redeemed_at + duration_days
  revoked       boolean not null default false
);

create index if not exists access_codes_redeemed_by_idx on public.access_codes (redeemed_by);

alter table public.access_codes enable row level security;

drop policy if exists "learners read own codes" on public.access_codes;
create policy "learners read own codes"
  on public.access_codes for select
  to authenticated
  using (redeemed_by = auth.uid());

-- No insert/update/delete policies on purpose: only the server (service role) can change rows.
