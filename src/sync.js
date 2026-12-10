/**
 * Optional Supabase PostgREST Cloud Sync Adapter
 * Works completely zero-config offline (IndexedDB primary).
 * When parents add Supabase URL + Anon Key + Learner Code in Parent Corner,
 * syncNow() pushes local learning telemetry & pulls updates seamlessly.
 */

const CFG_KEY = 'borgo_magico_supabase_cfg_v1';

export function getSyncConfig() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(CFG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.url || !parsed?.anonKey || !parsed?.learnerCode) return null;
    return {
      url: parsed.url.replace(/\/+$/, ''),
      anonKey: parsed.anonKey.trim(),
      learnerCode: parsed.learnerCode.trim(),
      lastSyncedAt: parsed.lastSyncedAt || null
    };
  } catch {
    return null;
  }
}

export function saveSyncConfig({ url, anonKey, learnerCode, lastSyncedAt = null }) {
  if (typeof localStorage === 'undefined') return null;
  const clean = {
    url: String(url || '').trim().replace(/\/+$/, ''),
    anonKey: String(anonKey || '').trim(),
    learnerCode: String(learnerCode || '').trim(),
    lastSyncedAt
  };
  localStorage.setItem(CFG_KEY, JSON.stringify(clean));
  return clean;
}

export function clearSyncConfig() {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(CFG_KEY);
  }
}

async function sbFetch(cfg, path, options = {}) {
  const headers = {
    apikey: cfg.anonKey,
    Authorization: `Bearer ${cfg.anonKey}`,
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
    ...options,
    headers
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase HTTP ${res.status}: ${text.slice(0, 140)}`);
  }
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('application/json')) return res.json();
  return null;
}

export async function testSupabaseConnection(cfg) {
  if (!cfg?.url || !cfg?.anonKey || !cfg?.learnerCode) {
    return { ok: false, error: 'Missing Supabase URL, Anon Key, or Learner Code' };
  }
  try {
    await sbFetch(cfg, `bm_learner_profile?learner_code=eq.${encodeURIComponent(cfg.learnerCode)}&limit=1`);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function syncNow(dbApi, overrideCfg = null) {
  const cfg = overrideCfg || getSyncConfig();
  if (!cfg) return { ok: false, skipped: true, reason: 'Not configured' };

  try {
    const code = cfg.learnerCode;
    const profile = await dbApi.getProfile();
    const atomsMap = await dbApi.getAllSkillAtoms();
    const unsyncedEvents = await dbApi.getUnsyncedEvents();
    const diagnoses = await dbApi.getAllErrorDiagnoses();
    const exps = await dbApi.getAILabExperiments();
    const packs = await dbApi.getAllCurriculumPacks();

    // 1. Upsert profile
    await sbFetch(cfg, 'bm_learner_profile?on_conflict=learner_code', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify([{
        learner_code: code,
        payload: profile,
        updated_at: profile.updatedAt || new Date().toISOString()
      }])
    });

    // 2. Upsert 25 skill atoms
    const atomRows = Object.values(atomsMap).map((a) => ({
      learner_code: code,
      atom_id: a.atomId,
      workshop_id: a.workshopId,
      tier: a.tier || 1,
      mastery: a.mastery || 0,
      sm2_interval_days: a.sm2IntervalDays || 0,
      next_review_at: a.nextReviewAt || null,
      payload: a,
      updated_at: new Date().toISOString()
    }));
    if (atomRows.length) {
      await sbFetch(cfg, 'bm_skill_atoms?on_conflict=learner_code,atom_id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(atomRows)
      });
    }

    // 3. Push unsynced events
    if (unsyncedEvents.length) {
      const evRows = unsyncedEvents.map((e) => ({
        learner_code: code,
        event_id: e.eventId,
        ts: e.timestamp,
        workshop_id: e.workshopId,
        atom_id: e.atomId,
        mission_id: e.missionId || 'unknown',
        passed: Boolean(e.passed),
        payload: e
      }));
      await sbFetch(cfg, 'bm_learning_events?on_conflict=learner_code,event_id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(evRows)
      });
      await dbApi.markEventsSynced(unsyncedEvents.map((e) => e.eventId));
    }

    // 4. Upsert error diagnoses
    if (diagnoses.length) {
      await sbFetch(cfg, 'bm_error_diagnoses?on_conflict=learner_code,tag', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(diagnoses.map((d) => ({
          learner_code: code,
          tag: d.tag,
          atom_id: d.atomId || 'general',
          workshop_id: d.workshopId || 'bakery',
          occurrences: d.count || 1,
          is_language_barrier: Boolean(d.isLanguageBarrier),
          payload: d,
          updated_at: d.lastSeenAt || new Date().toISOString()
        })))
      });
    }

    // 5. Upsert unsynced AI lab experiments
    const unsyncedExps = exps.filter((e) => !e.synced);
    if (unsyncedExps.length) {
      await sbFetch(cfg, 'bm_ai_lab_experiments?on_conflict=learner_code,exp_id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(unsyncedExps.map((x) => ({
          learner_code: code,
          exp_id: x.expId,
          ts: x.timestamp,
          mission_id: x.missionId || 'lab',
          train_accuracy: x.trainAccuracy ?? null,
          test_accuracy: x.testAccuracy ?? null,
          payload: x
        })))
      });
    }

    // 6. Upsert curriculum packs & pull any remote packs uploaded from another device
    if (packs.length) {
      await sbFetch(cfg, 'bm_curriculum_packs?on_conflict=learner_code,pack_id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(packs.map((p) => ({
          learner_code: code,
          pack_id: p.packId,
          enabled: p.enabled !== false,
          payload: p,
          updated_at: new Date().toISOString()
        })))
      });
    }

    const remotePacks = await sbFetch(
      cfg,
      `bm_curriculum_packs?learner_code=eq.${encodeURIComponent(code)}&select=payload`
    );
    const localPackIds = new Set(packs.map((p) => p.packId));
    for (const row of remotePacks || []) {
      if (row.payload && !localPackIds.has(row.payload.packId)) {
        await dbApi.saveCurriculumPack(row.payload);
      }
    }

    const syncedAt = new Date().toISOString();
    saveSyncConfig({ ...cfg, lastSyncedAt: syncedAt });
    return { ok: true, pushedEvents: unsyncedEvents.length, syncedAt };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export const SUPABASE_SCHEMA_SQL = `-- Borgo Magico AI — Supabase Sync Schema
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
create index if not exists idx_bm_events_learner_ts on public.bm_learning_events (learner_code, ts desc);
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
alter table public.bm_learner_profile enable row level security;
alter table public.bm_skill_atoms enable row level security;
alter table public.bm_learning_events enable row level security;
alter table public.bm_error_diagnoses enable row level security;
alter table public.bm_ai_lab_experiments enable row level security;
alter table public.bm_daily_courses enable row level security;
alter table public.bm_curriculum_packs enable row level security;
do $$ declare tbl text; begin
  foreach tbl in array array['bm_learner_profile','bm_skill_atoms','bm_learning_events','bm_error_diagnoses','bm_ai_lab_experiments','bm_daily_courses','bm_curriculum_packs'] loop
    execute format('drop policy if exists family_all on public.%I', tbl);
    execute format('create policy family_all on public.%I for all using (true) with check (true)', tbl);
  end loop;
end $$;`;
