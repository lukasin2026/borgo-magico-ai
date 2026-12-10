-- Borgo Magico AI — Optional Supabase Cloud Sync Schema
-- Run this SQL once in your Supabase project's SQL Editor.
-- All records are keyed by an anonymized family `learner_code` (no real names required).

create table if not exists public.bm_learner_profile (
  learner_code text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.bm_skill_atoms (
  learner_code text not null,
  atom_id text not null,
  workshop_id text not null,
  tier int not null default 1,
  mastery numeric not null default 0,
  sm2_interval_days numeric not null default 0,
  next_review_at timestamptz,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (learner_code, atom_id)
);

create table if not exists public.bm_learning_events (
  learner_code text not null,
  event_id text not null,
  ts timestamptz not null default now(),
  workshop_id text not null,
  atom_id text not null,
  mission_id text not null,
  passed boolean not null,
  payload jsonb not null,
  primary key (learner_code, event_id)
);

create index if not exists idx_bm_events_learner_ts
  on public.bm_learning_events (learner_code, ts desc);

create table if not exists public.bm_error_diagnoses (
  learner_code text not null,
  tag text not null,
  atom_id text not null,
  workshop_id text not null,
  occurrences int not null default 1,
  is_language_barrier boolean not null default false,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (learner_code, tag)
);

create table if not exists public.bm_ai_lab_experiments (
  learner_code text not null,
  exp_id text not null,
  ts timestamptz not null default now(),
  mission_id text not null,
  train_accuracy numeric,
  test_accuracy numeric,
  payload jsonb not null,
  primary key (learner_code, exp_id)
);

create table if not exists public.bm_daily_courses (
  learner_code text not null,
  date_key text not null,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (learner_code, date_key)
);

create table if not exists public.bm_curriculum_packs (
  learner_code text not null,
  pack_id text not null,
  enabled boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (learner_code, pack_id)
);

-- Optional simple family-code RLS policy (since this is an unauthenticated family hobby app,
-- keep your learner_code private like a passphrase, or tighten RLS with Supabase Auth if desired).
alter table public.bm_learner_profile enable row level security;
alter table public.bm_skill_atoms enable row level security;
alter table public.bm_learning_events enable row level security;
alter table public.bm_error_diagnoses enable row level security;
alter table public.bm_ai_lab_experiments enable row level security;
alter table public.bm_daily_courses enable row level security;
alter table public.bm_curriculum_packs enable row level security;

do $$
declare tbl text;
begin
  foreach tbl in array array[
    'bm_learner_profile','bm_skill_atoms','bm_learning_events',
    'bm_error_diagnoses','bm_ai_lab_experiments','bm_daily_courses','bm_curriculum_packs'
  ] loop
    execute format('drop policy if exists family_all on public.%I', tbl);
    execute format('create policy family_all on public.%I for all using (true) with check (true)', tbl);
  end loop;
end $$;
