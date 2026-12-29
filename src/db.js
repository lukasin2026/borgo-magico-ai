import { createInitialSkillAtoms } from './adaptive.js';

const DB_NAME = 'BorgoMagicoLearningDB';
const DB_VERSION = 2;

export const STORES = [
  'learner_profile',
  'skill_atoms',
  'learning_events',
  'error_diagnoses',
  'ai_lab_experiments',
  'daily_courses',
  'curriculum_packs',
  'creations',
  'sessions'
];

export function createDefaultProfile() {
  const now = new Date().toISOString();
  return {
    id: 'primary',
    onboarded: false,
    petId: 'lumi',
    nickname: '',
    lang: 'it',
    soundOn: true,
    ttsOn: true,
    musicOn: true,
    musicVolume: 0.55,
    musicTrack: 'acnh',
    musicTrackUserChosen: false,
    grade4Unlocked: false,
    moodToday: null, // 'curiosa' | 'calma' | 'stanca'
    moodDateKey: '',
    streak: {
      currentDays: 0,
      bestDays: 0,
      activeDates: []
    },
    claimedChests: [],
    reviewQueue: [],
    lessonStars: {}, // { lessonId: 0..2 }
    completedLessons: [],
    completedMissions: [],
    dailyQuests: {
      dateKey: '',
      lessonsDone: 0,
      creationsDone: 0,
      independentDone: 0,
      claimed: false
    },
    economy: {
      coins: 40,
      acorns: 40,
      totalStars: 0,
      unlockedDecor: ['lantern'],
      placedDecor: ['lantern'],
      unlockedAccessories: [],
      equippedAccessory: null
    },
    aiBrain: {
      xp: 0,
      level: 1,
      trainedExamplesCount: 0,
      lessonsTaughtCount: 0
    },
    styleWeights: {
      visual: 0.25,
      narrative: 0.25,
      calculation: 0.25,
      experimental: 0.25
    },
    bilingualStats: {
      totalMissions: 0,
      zhAssistMissions: 0,
      itIndependentMissions: 0
    },
    flowStats: {
      recentFirstTry: [],
      medianFirstActionMs: 0,
      sessionsCount: 1
    },
    curiosity: {
      unlockedCards: ['ai-what-is', 'array-multiply', 'water-cycle-card', 'color-wheel-card'],
      readCards: []
    },
    parentSettings: {
      focusWorkshops: [],
      focusSubjects: [],
      breakMinutes: 20
    },
    updatedAt: now
  };
}

class MemoryStoreAdapter {
  constructor() {
    this.tables = {};
    for (const s of STORES) this.tables[s] = new Map();
  }

  getKeyPath(store) {
    switch (store) {
      case 'learner_profile': return 'id';
      case 'skill_atoms': return 'atomId';
      case 'learning_events': return 'eventId';
      case 'error_diagnoses': return 'tag';
      case 'ai_lab_experiments': return 'expId';
      case 'daily_courses': return 'dateKey';
      case 'curriculum_packs': return 'packId';
      case 'creations': return 'creationId';
      case 'sessions': return 'sessionId';
      default: return 'id';
    }
  }

  async get(store, key) {
    const v = this.tables[store].get(key);
    return v ? structuredClone(v) : null;
  }

  async put(store, record) {
    const kp = this.getKeyPath(store);
    this.tables[store].set(record[kp], structuredClone(record));
    return record;
  }

  async delete(store, key) {
    this.tables[store].delete(key);
  }

  async getAll(store) {
    return Array.from(this.tables[store].values()).map((v) => structuredClone(v));
  }

  async clear(store) {
    this.tables[store].clear();
  }
}

class IndexedDBAdapter {
  constructor(db) {
    this.db = db;
  }

  _tx(store, mode, fn) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, mode);
      const os = tx.objectStore(store);
      let req;
      try {
        req = fn(os);
      } catch (err) {
        reject(err);
        return;
      }
      if (req) {
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => reject(req.error);
      } else {
        tx.oncomplete = () => resolve(null);
        tx.onerror = () => reject(tx.error);
      }
    });
  }

  get(store, key) {
    return this._tx(store, 'readonly', (os) => os.get(key));
  }

  put(store, record) {
    return this._tx(store, 'readwrite', (os) => os.put(record)).then(() => record);
  }

  delete(store, key) {
    return this._tx(store, 'readwrite', (os) => os.delete(key));
  }

  getAll(store) {
    return this._tx(store, 'readonly', (os) => os.getAll()).then((res) => res || []);
  }

  clear(store) {
    return this._tx(store, 'readwrite', (os) => os.clear());
  }
}

function openBrowserIDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('learner_profile')) {
        db.createObjectStore('learner_profile', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('skill_atoms')) {
        const s = db.createObjectStore('skill_atoms', { keyPath: 'atomId' });
        s.createIndex('workshopId', 'workshopId', { unique: false });
        s.createIndex('nextReviewAt', 'nextReviewAt', { unique: false });
      }
      if (!db.objectStoreNames.contains('learning_events')) {
        const s = db.createObjectStore('learning_events', { keyPath: 'eventId' });
        s.createIndex('timestamp', 'timestamp', { unique: false });
        s.createIndex('workshopId', 'workshopId', { unique: false });
        s.createIndex('atomId', 'atomId', { unique: false });
        s.createIndex('synced', 'synced', { unique: false });
      }
      if (!db.objectStoreNames.contains('error_diagnoses')) {
        db.createObjectStore('error_diagnoses', { keyPath: 'tag' });
      }
      if (!db.objectStoreNames.contains('ai_lab_experiments')) {
        const s = db.createObjectStore('ai_lab_experiments', { keyPath: 'expId' });
        s.createIndex('timestamp', 'timestamp', { unique: false });
      }
      if (!db.objectStoreNames.contains('daily_courses')) {
        db.createObjectStore('daily_courses', { keyPath: 'dateKey' });
      }
      if (!db.objectStoreNames.contains('curriculum_packs')) {
        db.createObjectStore('curriculum_packs', { keyPath: 'packId' });
      }
      if (!db.objectStoreNames.contains('creations')) {
        const s = db.createObjectStore('creations', { keyPath: 'creationId' });
        s.createIndex('timestamp', 'timestamp', { unique: false });
      }
      if (!db.objectStoreNames.contains('sessions')) {
        const s = db.createObjectStore('sessions', { keyPath: 'sessionId' });
        s.createIndex('startedAt', 'startedAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(new IndexedDBAdapter(req.result));
    req.onerror = () => reject(req.error);
  });
}

function hydrateProfile(raw) {
  const def = createDefaultProfile();
  if (!raw || typeof raw !== 'object') return def;
  const merged = {
    ...def,
    ...raw,
    streak: { ...def.streak, ...(raw.streak || {}) },
    dailyQuests: { ...def.dailyQuests, ...(raw.dailyQuests || {}) },
    economy: { ...def.economy, ...(raw.economy || {}) },
    aiBrain: { ...def.aiBrain, ...(raw.aiBrain || {}) },
    styleWeights: { ...def.styleWeights, ...(raw.styleWeights || {}) },
    bilingualStats: { ...def.bilingualStats, ...(raw.bilingualStats || {}) },
    flowStats: { ...def.flowStats, ...(raw.flowStats || {}) },
    curiosity: { ...def.curiosity, ...(raw.curiosity || {}) },
    parentSettings: { ...def.parentSettings, ...(raw.parentSettings || {}) }
  };
  if (merged.economy.coins === undefined) {
    merged.economy.coins = merged.economy.acorns ?? 40;
  }
  merged.economy.acorns = merged.economy.coins;
  if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
  if (!Array.isArray(merged.reviewQueue)) merged.reviewQueue = [];
  if (!Array.isArray(merged.claimedChests)) merged.claimedChests = [];
  if (!merged.lessonStars || typeof merged.lessonStars !== 'object') merged.lessonStars = {};
  return merged;
}

export function createDatabaseClient({ forceMemory = false } = {}) {
  let adapterPromise = null;

  async function getAdapter() {
    if (!adapterPromise) {
      if (!forceMemory && typeof indexedDB !== 'undefined') {
        adapterPromise = openBrowserIDB().catch(() => new MemoryStoreAdapter());
      } else {
        adapterPromise = Promise.resolve(new MemoryStoreAdapter());
      }
    }
    return adapterPromise;
  }

  async function initDB() {
    const adapter = await getAdapter();
    let profile = await adapter.get('learner_profile', 'primary');
    if (!profile) {
      profile = createDefaultProfile();
      await adapter.put('learner_profile', profile);
    } else {
      const hydrated = hydrateProfile(profile);
      await adapter.put('learner_profile', hydrated);
    }

    const existingAtoms = await adapter.getAll('skill_atoms');
    const defaults = createInitialSkillAtoms();
    const validIds = new Set(Object.keys(defaults));
    for (const old of existingAtoms) {
      if (!validIds.has(old.atomId)) {
        await adapter.delete('skill_atoms', old.atomId);
      }
    }
    const existingIds = new Set(existingAtoms.map((a) => a.atomId));
    for (const [atomId, atomObj] of Object.entries(defaults)) {
      if (!existingIds.has(atomId)) {
        await adapter.put('skill_atoms', atomObj);
      }
    }
    return true;
  }

  async function getProfile() {
    const adapter = await getAdapter();
    const p = await adapter.get('learner_profile', 'primary');
    if (p) return hydrateProfile(p);
    const def = createDefaultProfile();
    await adapter.put('learner_profile', def);
    return def;
  }

  async function saveProfile(profile) {
    const adapter = await getAdapter();
    const next = hydrateProfile({ ...profile, id: 'primary', updatedAt: new Date().toISOString() });
    return adapter.put('learner_profile', next);
  }

  async function getAllSkillAtoms() {
    const adapter = await getAdapter();
    const list = await adapter.getAll('skill_atoms');
    const map = {};
    for (const item of list) map[item.atomId] = item;
    return map;
  }

  async function putSkillAtom(atom) {
    const adapter = await getAdapter();
    return adapter.put('skill_atoms', atom);
  }

  async function logLearningEvent(event) {
    const adapter = await getAdapter();
    const record = {
      ...event,
      eventId: event.eventId || `ev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      timestamp: event.timestamp || new Date().toISOString(),
      synced: event.synced === true ? 1 : 0
    };
    return adapter.put('learning_events', record);
  }

  async function getRecentEvents(limit = 300) {
    const adapter = await getAdapter();
    const all = await adapter.getAll('learning_events');
    all.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
    return all.slice(0, limit);
  }

  async function getUnsyncedEvents() {
    const adapter = await getAdapter();
    const all = await adapter.getAll('learning_events');
    return all.filter((e) => !e.synced);
  }

  async function markEventsSynced(eventIds = []) {
    const adapter = await getAdapter();
    const idSet = new Set(eventIds);
    const all = await adapter.getAll('learning_events');
    for (const ev of all) {
      if (idSet.has(ev.eventId) && !ev.synced) {
        await adapter.put('learning_events', { ...ev, synced: 1 });
      }
    }
  }

  async function upsertErrorDiagnosis({ tag, atomId, workshopId, isLanguageBarrier = false }) {
    if (!tag) return null;
    const adapter = await getAdapter();
    const existing = await adapter.get('error_diagnoses', tag);
    const next = existing
      ? {
          ...existing,
          count: existing.count + 1,
          isLanguageBarrier: existing.isLanguageBarrier || isLanguageBarrier,
          lastSeenAt: new Date().toISOString()
        }
      : {
          tag,
          atomId,
          workshopId,
          count: 1,
          resolvedCount: 0,
          isLanguageBarrier,
          lastSeenAt: new Date().toISOString()
        };
    return adapter.put('error_diagnoses', next);
  }

  async function getAllErrorDiagnoses() {
    const adapter = await getAdapter();
    return adapter.getAll('error_diagnoses');
  }

  async function logAILabExperiment(exp) {
    const adapter = await getAdapter();
    const record = {
      ...exp,
      expId: exp.expId || `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: exp.timestamp || new Date().toISOString(),
      synced: exp.synced === true ? 1 : 0
    };
    return adapter.put('ai_lab_experiments', record);
  }

  async function getAILabExperiments() {
    const adapter = await getAdapter();
    const all = await adapter.getAll('ai_lab_experiments');
    all.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
    return all;
  }

  async function saveCreation(creation) {
    const adapter = await getAdapter();
    const record = {
      ...creation,
      creationId: creation.creationId || `art_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: creation.timestamp || new Date().toISOString(),
      synced: creation.synced === true ? 1 : 0
    };
    return adapter.put('creations', record);
  }

  async function getAllCreations() {
    const adapter = await getAdapter();
    const all = await adapter.getAll('creations');
    all.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
    return all;
  }

  async function markCreationsSynced(ids = []) {
    const adapter = await getAdapter();
    const idSet = new Set(ids);
    const all = await adapter.getAll('creations');
    for (const c of all) {
      if (idSet.has(c.creationId) && !c.synced) {
        await adapter.put('creations', { ...c, synced: 1 });
      }
    }
  }

  async function saveSession(session) {
    const adapter = await getAdapter();
    const record = {
      ...session,
      sessionId: session.sessionId || `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      startedAt: session.startedAt || new Date().toISOString(),
      synced: session.synced === true ? 1 : 0
    };
    return adapter.put('sessions', record);
  }

  async function getAllSessions() {
    const adapter = await getAdapter();
    const all = await adapter.getAll('sessions');
    all.sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
    return all;
  }

  async function markSessionsSynced(ids = []) {
    const adapter = await getAdapter();
    const idSet = new Set(ids);
    const all = await adapter.getAll('sessions');
    for (const s of all) {
      if (idSet.has(s.sessionId) && !s.synced) {
        await adapter.put('sessions', { ...s, synced: 1 });
      }
    }
  }

  async function getDailyCourse(dateKey) {
    const adapter = await getAdapter();
    return adapter.get('daily_courses', dateKey);
  }

  async function saveDailyCourse(course) {
    const adapter = await getAdapter();
    return adapter.put('daily_courses', course);
  }

  async function getAllCurriculumPacks() {
    const adapter = await getAdapter();
    return adapter.getAll('curriculum_packs');
  }

  async function saveCurriculumPack(pack) {
    const adapter = await getAdapter();
    return adapter.put('curriculum_packs', pack);
  }

  async function deleteCurriculumPack(packId) {
    const adapter = await getAdapter();
    return adapter.delete('curriculum_packs', packId);
  }

  async function exportFullSnapshot() {
    const adapter = await getAdapter();
    const [
      learner_profile,
      skill_atoms,
      learning_events,
      error_diagnoses,
      ai_lab_experiments,
      daily_courses,
      curriculum_packs,
      creations,
      sessions
    ] = await Promise.all([
      getProfile(),
      getAllSkillAtoms(),
      getRecentEvents(1000),
      getAllErrorDiagnoses(),
      getAILabExperiments(),
      adapter.getAll('daily_courses'),
      getAllCurriculumPacks(),
      getAllCreations(),
      getAllSessions()
    ]);

    return {
      snapshotVersion: 2,
      exportedAt: new Date().toISOString(),
      learner_profile,
      skill_atoms,
      learning_events,
      error_diagnoses,
      ai_lab_experiments,
      daily_courses,
      curriculum_packs,
      creations,
      sessions
    };
  }

  async function importFullSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== 'object') throw new Error('Invalid snapshot');
    const adapter = await getAdapter();
    for (const s of STORES) await adapter.clear(s);

    await adapter.put('learner_profile', hydrateProfile(snapshot.learner_profile));

    const defaults = createInitialSkillAtoms();
    const importedAtoms = snapshot.skill_atoms || {};
    const atomEntries = Array.isArray(importedAtoms) ? importedAtoms : Object.values(importedAtoms);
    const seen = new Set();
    for (const a of atomEntries) {
      if (!defaults[a.atomId]) continue;
      seen.add(a.atomId);
      await adapter.put('skill_atoms', a);
    }
    for (const [id, def] of Object.entries(defaults)) {
      if (!seen.has(id)) await adapter.put('skill_atoms', def);
    }

    for (const ev of snapshot.learning_events || []) await adapter.put('learning_events', ev);
    for (const err of snapshot.error_diagnoses || []) await adapter.put('error_diagnoses', err);
    for (const exp of snapshot.ai_lab_experiments || []) await adapter.put('ai_lab_experiments', exp);
    for (const dc of snapshot.daily_courses || []) await adapter.put('daily_courses', dc);
    for (const pk of snapshot.curriculum_packs || []) await adapter.put('curriculum_packs', pk);
    for (const cr of snapshot.creations || []) await adapter.put('creations', cr);
    for (const se of snapshot.sessions || []) await adapter.put('sessions', se);
    return true;
  }

  async function resetDatabase() {
    const adapter = await getAdapter();
    for (const s of STORES) await adapter.clear(s);
    await initDB();
    return true;
  }

  return {
    initDB,
    getProfile,
    saveProfile,
    getAllSkillAtoms,
    putSkillAtom,
    logLearningEvent,
    getRecentEvents,
    getUnsyncedEvents,
    markEventsSynced,
    upsertErrorDiagnosis,
    getAllErrorDiagnoses,
    logAILabExperiment,
    getAILabExperiments,
    saveCreation,
    getAllCreations,
    markCreationsSynced,
    saveSession,
    getAllSessions,
    markSessionsSynced,
    getDailyCourse,
    saveDailyCourse,
    getAllCurriculumPacks,
    saveCurriculumPack,
    deleteCurriculumPack,
    exportFullSnapshot,
    importFullSnapshot,
    resetDatabase
  };
}

export const db = createDatabaseClient();
