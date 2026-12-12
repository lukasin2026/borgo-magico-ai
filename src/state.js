import { db } from './db.js';
import {
  SKILL_ATOM_MAP,
  updateSkillAtomSM2,
  updateLearningStyleFingerprint,
  normalizeStyleWeights,
  computeWorkshopAdaptiveState,
  generateDailyCourse,
  getLocalDateKey,
  validateCurriculumPack,
  SAMPLE_BONUS_PACK
} from './adaptive.js';
import { setLang } from './i18n.js';
import { setAudioSettings, startBgm, stopBgm } from './audio.js';
import { syncNow } from './sync.js';

export const TOWN_DECOR_CATALOG = [
  { id: 'lantern', icon: '🏮', cost: 0, x: 35, y: 52, titleIt: 'Lanterna Stellata', titleZh: '星光小灯笼' },
  { id: 'blossom', icon: '🌸', cost: 25, x: 64, y: 38, titleIt: 'Albero di Ciliegio', titleZh: '粉樱许愿树' },
  { id: 'fountain', icon: '⛲', cost: 35, x: 50, y: 66, titleIt: 'Fontana Arcobaleno', titleZh: '彩虹小喷泉' },
  { id: 'windmill', icon: '🪁', cost: 40, x: 12, y: 60, titleIt: 'Aquilone Musicale', titleZh: '音乐风筝' },
  { id: 'butterfly', icon: '🦋', cost: 30, x: 24, y: 47, titleIt: 'Farfalle Luminose', titleZh: '发光蝴蝶群' },
  { id: 'mailbox', icon: '📮', cost: 30, x: 58, y: 55, titleIt: 'Cassetta delle Lettere', titleZh: '魔法信箱' },
  { id: 'rainbow', icon: '🌈', cost: 60, x: 74, y: 18, titleIt: 'Arcobaleno del Borgo', titleZh: '小镇彩虹桥' },
  { id: 'owl', icon: '🦉', cost: 50, x: 42, y: 20, titleIt: 'Civetta Saggia', titleZh: '智慧猫头鹰' }
];

export const PET_ACCESSORY_CATALOG = [
  { id: 'wizard_hat', icon: '🧙‍♀️', cost: 35, titleIt: 'Cappello da Maga', titleZh: '小魔法师帽' },
  { id: 'star_glasses', icon: '🕶️', cost: 30, titleIt: 'Occhiali Stellari', titleZh: '星星小墨镜' },
  { id: 'flower_crown', icon: '💐', cost: 40, titleIt: 'Corona di Fiori', titleZh: '春之花环' },
  { id: 'chef_hat', icon: '👨‍🍳', cost: 45, titleIt: 'Cappello da Chef', titleZh: '烘焙小厨师帽' },
  { id: 'crown', icon: '👑', cost: 75, titleIt: 'Corona d’Oro', titleZh: '金星小皇冠' },
  { id: 'sparkle_bow', icon: '🎀', cost: 25, titleIt: 'Fiocco Magico', titleZh: '蝴蝶结发饰' }
];

const listeners = new Set();

const state = {
  ready: false,
  profile: null,
  atoms: {},
  recentEvents: [],
  errorDiagnoses: [],
  aiLabExperiments: [],
  dailyCourse: null,
  packs: [],
  missionCatalog: [],
  activeView: 'map', // 'onboarding' | 'map' | 'workshop' | 'brain' | 'shop' | 'curiosity' | 'parent'
  activeWorkshopId: null,
  activeMissionId: null,
  sessionStartMs: Date.now(),
  breakShownAtMs: 0
};

export function registerMissionCatalog(list) {
  state.missionCatalog = list;
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function emit(reason = 'full') {
  for (const fn of listeners) fn(state, reason);
}

export function getPetName(petId = state.profile?.petId) {
  return petId === 'mochi' ? 'Mochi' : 'Lumi';
}

export function getPetImage(petId = state.profile?.petId) {
  return petId === 'mochi' ? './assets/images/mochi-cat.png' : './assets/images/lumi-fox.png';
}

export function getWorkshopStats(workshopId) {
  return computeWorkshopAdaptiveState(workshopId, state.atoms, state.recentEvents);
}

export async function loadAppState(missionCatalog = []) {
  if (missionCatalog.length) state.missionCatalog = missionCatalog;
  await db.initDB();
  const [profile, atoms, recentEvents, errorDiagnoses, aiLabExperiments, packs] = await Promise.all([
    db.getProfile(),
    db.getAllSkillAtoms(),
    db.getRecentEvents(150),
    db.getAllErrorDiagnoses(),
    db.getAILabExperiments(),
    db.getAllCurriculumPacks()
  ]);

  state.profile = profile;
  state.atoms = atoms;
  state.recentEvents = recentEvents;
  state.errorDiagnoses = errorDiagnoses;
  state.aiLabExperiments = aiLabExperiments;
  state.packs = packs;

  setLang(profile.lang || 'it');
  if (!profile.musicTrackUserChosen && (!profile.musicTrack || profile.musicTrack === 'village')) {
    profile.musicTrack = 'acnh';
  }
  profile.styleWeights = normalizeStyleWeights(profile.styleWeights);
  if (profile.aiBrain && profile.aiBrain.lessonsTaughtCount === undefined) {
    profile.aiBrain.lessonsTaughtCount = profile.aiBrain.algorithmsTaughtCount || 0;
  }
  if (Array.isArray(profile.curiosity?.unlockedCards)) {
    const remap = {
      'loop-is-multiply': 'array-multiply',
      'bug-is-friend': 'mistake-is-superpower',
      'division-remainder': 'place-value-magic',
      'robot-grid': 'treasure-map-grid'
    };
    profile.curiosity.unlockedCards = [...new Set(profile.curiosity.unlockedCards.map((id) => remap[id] || id))];
  }
  setAudioSettings({
    soundOn: profile.soundOn !== false,
    ttsOn: profile.ttsOn !== false,
    musicOn: profile.musicOn !== false,
    musicVolume: profile.musicVolume ?? 0.55,
    musicTrack: profile.musicTrack || 'acnh'
  });

  const today = getLocalDateKey();
  let dailyCourse = await db.getDailyCourse(today);
  const catalogIds = new Set((state.missionCatalog || []).map((m) => m.missionId));
  const needsDailyRegen =
    !dailyCourse ||
    !Array.isArray(dailyCourse.steps) ||
    dailyCourse.steps.some((st) => !SKILL_ATOM_MAP[st.atomId] || (st.missionId && catalogIds.size && !catalogIds.has(st.missionId) && !st.packId));

  if (needsDailyRegen) {
    dailyCourse = generateDailyCourse({
      dateKey: today,
      profile,
      atomsMap: atoms,
      recentEvents,
      packs,
      focusWorkshops: profile.parentSettings?.focusWorkshops || [],
      missionCatalog: state.missionCatalog
    });
    await db.saveDailyCourse(dailyCourse);
  }
  state.dailyCourse = dailyCourse;
  state.activeView = profile.onboarded ? 'map' : 'onboarding';
  state.ready = true;
  emit();
  return state;
}

export function navigate(view, opts = {}) {
  state.activeView = view;
  if (opts.workshopId !== undefined) state.activeWorkshopId = opts.workshopId;
  if (opts.missionId !== undefined) state.activeMissionId = opts.missionId;
  emit();
}

export async function completeOnboarding({ petId, nickname }) {
  state.profile.onboarded = true;
  state.profile.petId = petId === 'mochi' ? 'mochi' : 'lumi';
  state.profile.nickname = String(nickname || '').trim().slice(0, 24);
  await db.saveProfile(state.profile);
  await refreshDailyCourse();
  state.activeView = 'map';
  emit();
}

export async function changeLanguageMode(mode) {
  setLang(mode);
  state.profile.lang = mode;
  await db.saveProfile(state.profile);
  emit();
}

export async function toggleSound() {
  state.profile.soundOn = !state.profile.soundOn;
  setAudioSettings({ soundOn: state.profile.soundOn });
  await db.saveProfile(state.profile);
  emit('hud');
}

export async function toggleMusic() {
  const next = state.profile.musicOn === false;
  state.profile.musicOn = next;
  setAudioSettings({
    musicOn: next,
    musicVolume: state.profile.musicVolume ?? 0.55,
    musicTrack: state.profile.musicTrack || 'acnh'
  });
  if (next) startBgm();
  else stopBgm();
  await db.saveProfile(state.profile);
  emit('hud');
}

export async function toggleTts() {
  state.profile.ttsOn = !state.profile.ttsOn;
  setAudioSettings({ ttsOn: state.profile.ttsOn });
  await db.saveProfile(state.profile);
  emit('hud');
}

export async function refreshDailyCourse() {
  const today = getLocalDateKey();
  const prev = state.dailyCourse;
  const fresh = generateDailyCourse({
    dateKey: today,
    profile: state.profile,
    atomsMap: state.atoms,
    recentEvents: state.recentEvents,
    packs: state.packs,
    focusWorkshops: state.profile.parentSettings?.focusWorkshops || [],
    missionCatalog: state.missionCatalog
  });
  if (prev?.dateKey === today && Array.isArray(prev.steps)) {
    const completedMissions = new Set(state.profile.completedMissions || []);
    const prevSteps = prev.steps;
    fresh.steps = fresh.steps.map((s) => {
      const matchedPrev = prevSteps.find((p) => p.stepId === s.stepId);
      const stillCompleted =
        (s.missionId && completedMissions.has(s.missionId)) ||
        Boolean(matchedPrev?.completed && matchedPrev.missionId === s.missionId && matchedPrev.atomId === s.atomId);
      return { ...s, completed: stillCompleted };
    });
  }
  state.dailyCourse = fresh;
  await db.saveDailyCourse(fresh);
  emit();
  return fresh;
}

function calcAiBrainLevel(xp) {
  if (xp >= 450) return 5;
  if (xp >= 260) return 4;
  if (xp >= 140) return 3;
  if (xp >= 55) return 2;
  return 1;
}

function checkCuriosityUnlocks(profile, atoms, aiExperimentsCount) {
  const unlocked = new Set(profile.curiosity?.unlockedCards || ['ai-what-is', 'array-multiply']);
  const totalSuccesses = Object.values(atoms).reduce((s, a) => s + a.successes, 0);
  if (totalSuccesses >= 1) unlocked.add('mistake-is-superpower');
  if (atoms.tabelline_6_9?.successes >= 1 || atoms.tabelline_2_5?.successes >= 2) unlocked.add('magic-nine');
  if (atoms.valore_posizionale?.successes >= 1 || atoms.addizione_cambio?.successes >= 1) unlocked.add('place-value-magic');
  if (atoms.problemi_1_passo?.successes >= 1 || atoms.modello_a_barre?.successes >= 1) unlocked.add('bar-model');
  if (atoms.coordinate_griglia?.successes >= 1) unlocked.add('treasure-map-grid');
  if (atoms.classificazione_poligoni?.successes >= 1 || atoms.perimetro_poligoni?.successes >= 1) unlocked.add('bee-hexagons');
  if (atoms.frazioni_unita?.successes >= 1 || atoms.frazioni_proprie?.successes >= 1) unlocked.add('pizza-fractions');
  if (atoms.euro_centesimi_resto?.successes >= 1) unlocked.add('euro-change');
  if (atoms.probabilita_certo_possibile?.successes >= 1) unlocked.add('certain-possible');
  if (aiExperimentsCount >= 1 || atoms.ai_dati_e_bias?.successes >= 1) unlocked.add('ai-needs-examples');

  const prevList = profile.curiosity?.unlockedCards || [];
  const nextList = [...unlocked];
  const newlyUnlocked = nextList.filter((id) => !prevList.includes(id));
  profile.curiosity = {
    ...(profile.curiosity || {}),
    unlockedCards: nextList
  };
  return newlyUnlocked;
}

/**
 * Record every mission execution attempt (both wrong and right!) into the 7-table telemetry DB
 * and trigger SM-2 + learning style + daily course closed-loop adaptation.
 */
export async function recordMissionOutcome({
  workshopId,
  missionId,
  atomId,
  tier = 1,
  passed,
  attemptIndex = 1,
  firstActionMs = 3000,
  totalDurationMs = 8000,
  debugEdits = 0,
  interactionSummary = { interactions: 1, mode: 'direct' },
  scaffolding = { hintsUsed: 0, switchedToZh: false, toggledBilingual: false, ttsReplays: 0 },
  errorTag = null,
  trainedExamplesDelta = 0
}) {
  const atomDef = SKILL_ATOM_MAP[atomId] || { modality: 'calculation' };
  const event = {
    sessionId: `sess_${state.sessionStartMs}`,
    workshopId,
    missionId,
    atomId,
    tier,
    modality: atomDef.modality,
    passed: Boolean(passed),
    attemptIndex,
    firstActionMs,
    totalDurationMs,
    debugEdits,
    interactionSummary,
    scaffolding,
    errorTag: passed ? null : (errorTag || 'math_mismatch')
  };

  const savedEvent = await db.logLearningEvent(event);
  state.recentEvents = [savedEvent, ...state.recentEvents].slice(0, 150);

  if (state.atoms[atomId]) {
    const updatedAtom = updateSkillAtomSM2(state.atoms[atomId], savedEvent);
    state.atoms[atomId] = updatedAtom;
    await db.putSkillAtom(updatedAtom);
  }

  if (!passed && savedEvent.errorTag) {
    const isLang = Boolean(scaffolding.switchedToZh || scaffolding.toggledBilingual || scaffolding.ttsReplays >= 2);
    await db.upsertErrorDiagnosis({
      tag: savedEvent.errorTag,
      atomId,
      workshopId,
      isLanguageBarrier: isLang
    });
    state.errorDiagnoses = await db.getAllErrorDiagnoses();
  }

  state.profile.styleWeights = updateLearningStyleFingerprint(state.profile.styleWeights, savedEvent);

  const usedLangHelp = Boolean(scaffolding.switchedToZh || scaffolding.toggledBilingual);
  state.profile.bilingualStats.totalMissions += passed ? 1 : 0;
  if (passed && usedLangHelp) state.profile.bilingualStats.zhAssistMissions += 1;
  if (passed && !usedLangHelp) state.profile.bilingualStats.itIndependentMissions += 1;

  let acornGain = 0;
  let xpGain = 0;
  let leveledUpTo = null;
  let newlyUnlockedCards = [];

  if (passed) {
    acornGain = attemptIndex === 1 ? 15 : 10;
    xpGain = 18 + (tier - 1) * 6;
    state.profile.economy.acorns += acornGain;
    state.profile.economy.totalStars += attemptIndex === 1 ? 3 : 2;
    state.profile.aiBrain.xp += xpGain;
    state.profile.aiBrain.lessonsTaughtCount = (state.profile.aiBrain.lessonsTaughtCount ?? state.profile.aiBrain.algorithmsTaughtCount ?? 0) + 1;
    state.profile.aiBrain.trainedExamplesCount += trainedExamplesDelta;

    const oldLv = state.profile.aiBrain.level;
    const newLv = calcAiBrainLevel(state.profile.aiBrain.xp);
    state.profile.aiBrain.level = newLv;
    if (newLv > oldLv) leveledUpTo = newLv;

    if (!state.profile.completedMissions.includes(missionId)) {
      state.profile.completedMissions.push(missionId);
    }

    newlyUnlockedCards = checkCuriosityUnlocks(
      state.profile,
      state.atoms,
      state.aiLabExperiments.length
    );

    if (state.dailyCourse?.steps) {
      let changed = false;
      for (const st of state.dailyCourse.steps) {
        if (!st.completed && (st.missionId === missionId || st.atomId === atomId || st.workshopId === workshopId)) {
          st.completed = true;
          changed = true;
          break;
        }
      }
      if (changed) await db.saveDailyCourse(state.dailyCourse);
    }
  }

  await db.saveProfile(state.profile);
  emit('hud');

  // Fire-and-forget cloud sync if configured
  syncNow(db).catch(() => {});

  return { acornGain, xpGain, leveledUpTo, newlyUnlockedCards };
}

export async function recordAILabExperiment(exp) {
  const saved = await db.logAILabExperiment(exp);
  state.aiLabExperiments = [saved, ...state.aiLabExperiments];
  state.profile.aiBrain.trainedExamplesCount += Number(exp.samplesProvided || 0);
  checkCuriosityUnlocks(state.profile, state.atoms, state.aiLabExperiments.length);
  await db.saveProfile(state.profile);
  emit('hud');
  return saved;
}

export async function markCuriosityCardRead(cardId) {
  const readSet = new Set(state.profile.curiosity?.readCards || []);
  if (!readSet.has(cardId)) {
    readSet.add(cardId);
    state.profile.curiosity.readCards = [...readSet];
    await db.saveProfile(state.profile);
    emit();
  }
}

export async function unlockAndEquipShopItem(kind, itemId, cost) {
  const eco = state.profile.economy;
  if (kind === 'decor') {
    if (!eco.unlockedDecor.includes(itemId)) {
      if (eco.acorns < cost) return { ok: false, reason: 'acorns' };
      eco.acorns -= cost;
      eco.unlockedDecor.push(itemId);
      if (!eco.placedDecor.includes(itemId)) eco.placedDecor.push(itemId);
    } else {
      if (eco.placedDecor.includes(itemId)) {
        eco.placedDecor = eco.placedDecor.filter((id) => id !== itemId);
      } else {
        eco.placedDecor.push(itemId);
      }
    }
  } else if (kind === 'accessory') {
    if (!eco.unlockedAccessories.includes(itemId)) {
      if (eco.acorns < cost) return { ok: false, reason: 'acorns' };
      eco.acorns -= cost;
      eco.unlockedAccessories.push(itemId);
      eco.equippedAccessory = itemId;
    } else {
      eco.equippedAccessory = eco.equippedAccessory === itemId ? null : itemId;
    }
  }
  await db.saveProfile(state.profile);
  emit();
  return { ok: true };
}

export async function toggleWorkshopFocus(workshopId) {
  const list = new Set(state.profile.parentSettings?.focusWorkshops || []);
  if (list.has(workshopId)) list.delete(workshopId);
  else list.add(workshopId);
  state.profile.parentSettings.focusWorkshops = [...list];
  await db.saveProfile(state.profile);
  await refreshDailyCourse();
  emit();
}

export async function updateParentSettings({ breakMinutes, nickname, musicVolume, musicTrack }) {
  if (breakMinutes !== undefined) state.profile.parentSettings.breakMinutes = Number(breakMinutes);
  if (nickname !== undefined) state.profile.nickname = String(nickname).trim().slice(0, 24);
  if (musicVolume !== undefined) {
    state.profile.musicVolume = Math.max(0, Math.min(1, Number(musicVolume)));
    setAudioSettings({ musicVolume: state.profile.musicVolume });
  }
  if (musicTrack === 'acnh' || musicTrack === 'village' || musicTrack === 'starlight') {
    state.profile.musicTrack = musicTrack;
    state.profile.musicTrackUserChosen = true;
    setAudioSettings({ musicTrack });
  }
  await db.saveProfile(state.profile);
  emit();
}

export async function importCurriculumPack(rawJson) {
  const res = validateCurriculumPack(rawJson);
  if (!res.valid) return res;
  await db.saveCurriculumPack(res.pack);
  state.packs = await db.getAllCurriculumPacks();
  await refreshDailyCourse();
  emit();
  return { valid: true, pack: res.pack };
}

export async function importSampleBonusPack() {
  return importCurriculumPack(SAMPLE_BONUS_PACK);
}

export async function toggleCurriculumPack(packId) {
  const target = state.packs.find((p) => p.packId === packId);
  if (!target) return;
  target.enabled = target.enabled === false;
  await db.saveCurriculumPack(target);
  state.packs = await db.getAllCurriculumPacks();
  await refreshDailyCourse();
  emit();
}

export async function removeCurriculumPack(packId) {
  await db.deleteCurriculumPack(packId);
  state.packs = await db.getAllCurriculumPacks();
  await refreshDailyCourse();
  emit();
}
