import { createInitialSkillAtoms } from './adaptive.js';

const DB_NAME = 'BorgoMagicoLearningDB';
const DB_VERSION = 1;

export const STORES = [
  'learner_profile',
  'skill_atoms',
  'learning_events',
  'error_diagnoses',
  'ai_lab_experiments',
  'daily_courses',
  'curriculum_packs'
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
    economy: {
      acorns: 30,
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
      unlockedCards: ['ai-what-is', 'array-multiply'],
      readCards: []
    },
    parentSettings: {
      focusWorkshops: [],
      breakMinutes: 18
    },
    completedMissions: [],
    updatedAt: now
  };
}

class MemoryStoreAdapter {
  constructor() {
    this.tables = {
      learner_profile: new Map(),
      skill_atoms: new Map(),
      learning_events: new Map(),
      error_diagnoses: new Map(),
      ai_lab_experiments: new Map(),
      daily_courses: new Map(),
      curriculum_packs: new Map()
    };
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
    };
    req.onsuccess = () => resolve(new IndexedDBAdapter(req.result));
    req.onerror = () => reject(req.error);
  });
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
    if (p) return p;
    const def = createDefaultProfile();
    await adapter.put('learner_profile', def);
    return def;
  }

  async function saveProfile(profile) {
    const adapter = await getAdapter();
    const next = { ...profile, id: 'primary', updatedAt: new Date().toISOString() };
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

  async function getRecentEvents(limit = 100) {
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
    const [
      learner_profile,
      skill_atoms,
      learning_events,
      error_diagnoses,
      ai_lab_experiments,
      daily_courses,
      curriculum_packs
    ] = await Promise.all([
      getProfile(),
      getAllSkillAtoms(),
      getRecentEvents(500),
      getAllErrorDiagnoses(),
      getAILabExperiments(),
      (await getAdapter()).getAll('daily_courses'),
      getAllCurriculumPacks()
    ]);

    return {
      snapshotVersion: 1,
      exportedAt: new Date().toISOString(),
      learner_profile,
      skill_atoms,
      learning_events,
      error_diagnoses,
      ai_lab_experiments,
      daily_courses,
      curriculum_packs
    };
  }

  async function importFullSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== 'object') throw new Error('Invalid snapshot');
    const adapter = await getAdapter();
    for (const s of STORES) await adapter.clear(s);

    if (snapshot.learner_profile) {
      await adapter.put('learner_profile', { ...createDefaultProfile(), ...snapshot.learner_profile, id: 'primary' });
    } else {
      await adapter.put('learner_profile', createDefaultProfile());
    }

    const defaults = createInitialSkillAtoms();
    const importedAtoms = snapshot.skill_atoms || {};
    const atomEntries = Array.isArray(importedAtoms)
      ? importedAtoms
      : Object.values(importedAtoms);
    const seen = new Set();
    for (const a of atomEntries) {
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
