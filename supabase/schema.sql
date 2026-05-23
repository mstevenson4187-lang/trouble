-- Trouble V1 — Supabase schema
-- Paste this into the Supabase SQL Editor and run once.

-- Inquiry form submissions
create table if not exists public.inquiries (
  id          bigserial primary key,
  name        text not null,
  contact     text not null,
  dates       text default '',
  request     text default '',
  black_tier  boolean not null default false,
  submitted_at timestamptz not null default now()
);

-- Crew safety-app waitlist signups
create table if not exists public.waitlist (
  id           bigserial primary key,
  email        text not null,
  submitted_at timestamptz not null default now()
);

-- Helpful indexes for the future ops dashboard
create index if not exists idx_inquiries_submitted_at on public.inquiries (submitted_at desc);
create index if not exists idx_waitlist_submitted_at  on public.waitlist  (submitted_at desc);
create index if not exists idx_waitlist_email         on public.waitlist  (email);

-- Row-level security: lock tables down.
-- The Next.js API routes use the SERVICE KEY (server-side only), which
-- bypasses RLS. The public/anon key — which is what would ever leak to
-- a browser — has no read or write access.
alter table public.inquiries enable row level security;
alter table public.waitlist  enable row level security;
