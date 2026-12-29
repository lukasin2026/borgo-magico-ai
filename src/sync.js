/**
 * Google Apps Script Cloud Sync Adapter (Yumo-style zero-cost backend)
 * Stores only URL + Sync Token in localStorage on the parent's device.
 * Zero personal IDs or emails exist in the public repository.
 */

const GAS_CFG_KEY = 'borgo_magico_gas_cfg_v2';

export function getSyncConfig() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(GAS_CFG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.scriptUrl || !parsed?.syncToken) return null;
    return {
      scriptUrl: String(parsed.scriptUrl).trim(),
      syncToken: String(parsed.syncToken).trim(),
      lastSyncedAt: parsed.lastSyncedAt || null
    };
  } catch {
    return null;
  }
}

export function saveSyncConfig({ scriptUrl, syncToken, lastSyncedAt = null }) {
  if (typeof localStorage === 'undefined') return null;
  const clean = {
    scriptUrl: String(scriptUrl || '').trim(),
    syncToken: String(syncToken || '').trim(),
    lastSyncedAt
  };
  localStorage.setItem(GAS_CFG_KEY, JSON.stringify(clean));
  return clean;
}

export function clearSyncConfig() {
  if (typeof localStorage !== 'undefined') localStorage.removeItem(GAS_CFG_KEY);
}

async function postGas(cfg, payload) {
  // text/plain avoids CORS preflight issues on Google Apps Script Web Apps
  const res = await fetch(cfg.scriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, token: cfg.syncToken })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function testAppsScriptConnection(cfg) {
  if (!cfg?.scriptUrl || !cfg?.syncToken) {
    return { ok: false, error: 'Missing Script URL or Sync Token' };
  }
  try {
    const out = await postGas(cfg, { action: 'ping' });
    return out?.ok ? { ok: true, info: out } : { ok: false, error: out?.error || 'Auth rejected' };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function syncNow(dbApi, catalog = [], overrideCfg = null) {
  const cfg = overrideCfg || getSyncConfig();
  if (!cfg) return { ok: false, skipped: true, reason: 'Not configured' };

  try {
    const [profile, unsyncedEvents, allSessions, allCreations] = await Promise.all([
      dbApi.getProfile(),
      dbApi.getUnsyncedEvents(),
      dbApi.getAllSessions(),
      dbApi.getAllCreations()
    ]);

    const unsyncedSessions = allSessions.filter((s) => !s.synced);
    const unsyncedCreations = allCreations.filter((c) => !c.synced).slice(0, 8);

    const out = await postGas(cfg, {
      action: 'sync_batch',
      sentAt: new Date().toISOString(),
      profile: {
        nickname: profile.nickname,
        petId: profile.petId,
        grade4Unlocked: Boolean(profile.grade4Unlocked),
        totalStars: profile.economy?.totalStars || 0,
        coins: profile.economy?.coins || 0,
        streakDays: profile.streak?.currentDays || 0,
        completedLessons: profile.completedLessons || []
      },
      attempts: unsyncedEvents,
      sessions: unsyncedSessions,
      creations: unsyncedCreations,
      catalog: catalog.map((l) => ({
        lessonId: l.lessonId,
        seasonNumber: l.seasonNumber || 1,
        subject: l.subject,
        grade: l.grade || 3,
        subSkill: l.subSkill,
        titleIt: l.titleIt,
        titleZh: l.titleZh
      }))
    });

    if (!out?.ok) throw new Error(out?.error || 'Sync rejected');

    if (unsyncedEvents.length) await dbApi.markEventsSynced(unsyncedEvents.map((e) => e.eventId));
    if (unsyncedSessions.length) await dbApi.markSessionsSynced(unsyncedSessions.map((s) => s.sessionId));
    if (unsyncedCreations.length) await dbApi.markCreationsSynced(unsyncedCreations.map((c) => c.creationId));

    // Import any new custom JSON packs returned from Drive 03_Packs/
    if (Array.isArray(out.packs)) {
      for (const pk of out.packs) {
        if (pk?.packId && Array.isArray(pk.lessons)) {
          await dbApi.saveCurriculumPack(pk);
        }
      }
    }

    const syncedAt = new Date().toISOString();
    saveSyncConfig({ ...cfg, lastSyncedAt: syncedAt });
    return {
      ok: true,
      syncedAt,
      pushedAttempts: unsyncedEvents.length,
      pushedCreations: unsyncedCreations.length,
      pulledPacks: Array.isArray(out.packs) ? out.packs.length : 0
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

export async function requestWeeklyReportNow(overrideCfg = null) {
  const cfg = overrideCfg || getSyncConfig();
  if (!cfg) return { ok: false, error: 'Not configured' };
  try {
    const out = await postGas(cfg, { action: 'send_weekly_report' });
    return out?.ok ? { ok: true, reportUrl: out.reportUrl || null } : { ok: false, error: out?.error || 'Failed' };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}
