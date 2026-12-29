import { db } from './db.js';
import { getLocalDateKey, normalizeStyleWeights } from './adaptive.js';
import { setLang } from './i18n.js';
import { setAudioSettings, startBgm, stopBgm } from './audio.js';
import { syncNow } from './sync.js';
import { CURIOSITY_CARDS_V2 } from './data/curriculum.js';
import { getAllLessonsWithPacks } from './data/season_1.js';

export const CASA_DECOR_CATALOG = [
  { id: 'lantern', icon: '🏮', cost: 0, x: 28, y: 58, titleIt: 'Lanterna Stellata', titleZh: '星光小灯笼' },
  { id: 'blossom', icon: '🌸', cost: 30, x: 68, y: 40, titleIt: 'Albero di Ciliegio', titleZh: '粉樱许愿树' },
  { id: 'fountain', icon: '⛲', cost: 45, x: 50, y: 66, titleIt: 'Fontana Arcobaleno', titleZh: '彩虹小喷泉' },
  { id: 'windmill', icon: '🪁', cost: 50, x: 14, y: 36, titleIt: 'Aquilone Musicale', titleZh: '音乐风筝' },
  { id: 'butterfly', icon: '🦋', cost: 35, x: 24, y: 46, titleIt: 'Farfalle Luminose', titleZh: '发光蝴蝶群' },
  { id: 'mailbox', icon: '📮', cost: 40, x: 60, y: 58, titleIt: 'Cassetta delle Lettere', titleZh: '魔法信箱' },
  { id: 'rainbow', icon: '🌈', cost: 80, x: 52, y: 18, titleIt: 'Arcobaleno del Borgo', titleZh: '探索岛彩虹' },
  { id: 'telescope', icon: '🔭', cost: 90, x: 82, y: 56, titleIt: 'Telescopio Notturno', titleZh: '观星望远镜' },
  { id: 'greenhouse', icon: '🏡', cost: 120, x: 18, y: 68, titleIt: 'Serra di Cristallo', titleZh: '水晶温室' }
];

export const PET_ACCESSORY_CATALOG = [
  { id: 'wizard_hat', icon: '🧙‍♀️', cost: 35, titleIt: 'Cappello da Maga', titleZh: '小魔法师帽' },
  { id: 'star_glasses', icon: '🕶️', cost: 30, titleIt: 'Occhiali Stellari', titleZh: '星星小墨镜' },
  { id: 'flower_crown', icon: '💐', cost: 40, titleIt: 'Corona di Fiori', titleZh: '春之花环' },
  { id: 'palette_badge', icon: '🎨', cost: 45, titleIt: 'Basco da Artista', titleZh: '小画家徽章' },
  { id: 'scientist_goggles', icon: '🥽', cost: 55, titleIt: 'Occhiali da Scienziata', titleZh: '科学护目镜' },
  { id: 'crown', icon: '👑', cost: 95, titleIt: 'Corona d’Oro', titleZh: '金星小皇冠' }
];

const listeners = new Set();

const state = {
  ready: false,
  profile: null,
  atoms: {},
  recentEvents: [],
  errorDiagnoses: [],
  creations: [],
  sessions: [],
  packs: [],
  activeView: 'map', // 'onboarding' | 'map' | 'lessons' | 'diary' | 'casa' | 'lesson' | 'parent'
  activeSubjectFilter: 'all',
  activeLessonId: null,
  activeSession: null, // { sessionId, startedAt, mood, lessonsCount }
  comboCount: 0,
  syncStatus: null
};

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

export function getVisibleLessons() {
  return getAllLessonsWithPacks(state.packs, {
    includeGrade4: Boolean(state.profile?.grade4Unlocked)
  });
}

function ensureDailyQuestsFresh(profile) {
  const today = getLocalDateKey();
  if (!profile.dailyQuests || profile.dailyQuests.dateKey !== today) {
    profile.dailyQuests = {
      dateKey: today,
      lessonsDone: 0,
      creationsDone: 0,
      independentDone: 0,
      claimed: false
    };
  }
  if (profile.moodDateKey !== today) {
    profile.moodToday = null;
    profile.moodDateKey = today;
  }
}

function updateStreak(profile) {
  const today = getLocalDateKey();
  const s = profile.streak || { currentDays: 0, bestDays: 0, activeDates: [] };
  const dates = Array.isArray(s.activeDates) ? s.activeDates : [];
  if (!dates.includes(today)) {
    const yesterday = new Date(Date.now() - 86400000);
    const yKey = getLocalDateKey(yesterday);
    const continued = dates.includes(yKey);
    s.currentDays = continued ? (s.currentDays || 0) + 1 : 1;
    s.bestDays = Math.max(s.bestDays || 0, s.currentDays);
    s.activeDates = [...dates, today].slice(-60);
    profile.streak = s;
  }
}

export async function loadAppState() {
  await db.initDB();
  const [profile, atoms, recentEvents, errorDiagnoses, creations, sessions, packs] = await Promise.all([
    db.getProfile(),
    db.getAllSkillAtoms(),
    db.getRecentEvents(300),
    db.getAllErrorDiagnoses(),
    db.getAllCreations(),
    db.getAllSessions(),
    db.getAllCurriculumPacks()
  ]);

  profile.styleWeights = normalizeStyleWeights(profile.styleWeights);
  ensureDailyQuestsFresh(profile);

  state.profile = profile;
  state.atoms = atoms;
  state.recentEvents = recentEvents;
  state.errorDiagnoses = errorDiagnoses;
  state.creations = creations;
  state.sessions = sessions;
  state.packs = packs;

  setLang(profile.lang || 'it');
  setAudioSettings({
    soundOn: profile.soundOn !== false,
    ttsOn: profile.ttsOn !== false,
    musicOn: profile.musicOn !== false,
    musicVolume: profile.musicVolume ?? 0.55,
    musicTrack: profile.musicTrack || 'acnh'
  });

  state.activeSession = {
    sessionId: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    startedAt: new Date().toISOString(),
    mood: profile.moodToday || null,
    lessonsCount: 0
  };

  state.activeView = profile.onboarded ? 'map' : 'onboarding';
  state.ready = true;
  emit();
  return state;
}

export function navigate(view, opts = {}) {
  state.activeView = view;
  if (opts.subjectFilter !== undefined) state.activeSubjectFilter = opts.subjectFilter;
  if (opts.lessonId !== undefined) state.activeLessonId = opts.lessonId;
  emit();
  if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
}

export async function completeOnboarding({ petId, nickname }) {
  state.profile.onboarded = true;
  state.profile.petId = petId === 'mochi' ? 'mochi' : 'lumi';
  state.profile.nickname = String(nickname || '').trim().slice(0, 24);
  await db.saveProfile(state.profile);
  state.activeView = 'map';
  emit();
}

export async function switchActivePet(petId) {
  state.profile.petId = petId === 'mochi' ? 'mochi' : 'lumi';
  await db.saveProfile(state.profile);
  emit();
}

export async function setSessionMood(mood) {
  const today = getLocalDateKey();
  state.profile.moodToday = mood;
  state.profile.moodDateKey = today;
  if (state.activeSession) {
    state.activeSession.mood = mood;
    await db.saveSession({
      ...state.activeSession,
      updatedAt: new Date().toISOString(),
      synced: false
    });
    state.sessions = await db.getAllSessions();
  }
  await db.saveProfile(state.profile);
  emit('full');
}

export async function setGrade4Unlocked(unlocked) {
  state.profile.grade4Unlocked = Boolean(unlocked);
  await db.saveProfile(state.profile);
  emit('full');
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

export async function updateAudioPrefs(patch = {}) {
  Object.assign(state.profile, patch);
  if (patch.musicTrack) state.profile.musicTrackUserChosen = true;
  setAudioSettings({
    musicOn: state.profile.musicOn !== false,
    musicVolume: state.profile.musicVolume ?? 0.55,
    musicTrack: state.profile.musicTrack || 'acnh'
  });
  await db.saveProfile(state.profile);
  emit('hud');
}

export async function recordLessonCompletion({
  lesson,
  step1FirstTry,
  step2FirstTry,
  usedChineseHint,
  thinkingTimeMs,
  totalDurationMs,
  hadMistake,
  predictedBonus
}) {
  const profile = state.profile;
  ensureDailyQuestsFresh(profile);
  updateStreak(profile);

  const starsEarned = (step1FirstTry ? 1 : 1) + (step2FirstTry ? 1 : 0);
  const clampedStars = Math.max(1, Math.min(2, starsEarned));
  const firstCompletion = !profile.completedLessons.includes(lesson.lessonId);
  const prevBest = profile.lessonStars[lesson.lessonId] || 0;
  const starDelta = Math.max(0, clampedStars - prevBest);

  profile.lessonStars[lesson.lessonId] = Math.max(prevBest, clampedStars);
  if (firstCompletion) {
    profile.completedLessons.push(lesson.lessonId);
  }
  profile.economy.totalStars = Object.values(profile.lessonStars).reduce((a, b) => a + b, 0);

  if (step1FirstTry && step2FirstTry) {
    state.comboCount += 1;
  } else if (hadMistake) {
    state.comboCount = 0;
  }

  const comboBonus = Math.min(10, state.comboCount * 2);
  const predictBonusCoins = predictedBonus ? 6 : 0;
  const coinsGain = (firstCompletion ? 15 : 6) + starDelta * 4 + comboBonus + predictBonusCoins;
  const xpGain = (firstCompletion ? 20 : 10) + (step1FirstTry && step2FirstTry ? 8 : 0);

  profile.economy.coins = (profile.economy.coins || 0) + coinsGain;
  profile.economy.acorns = profile.economy.coins;
  profile.aiBrain.xp = (profile.aiBrain.xp || 0) + xpGain;
  profile.aiBrain.level = Math.max(1, 1 + Math.floor(profile.aiBrain.xp / 120));
  profile.aiBrain.lessonsTaughtCount = (profile.aiBrain.lessonsTaughtCount || 0) + 1;

  // Review Queue: add on any mistake; remove when retried error-free
  if (hadMistake) {
    if (!profile.reviewQueue.includes(lesson.lessonId)) {
      profile.reviewQueue.push(lesson.lessonId);
    }
  } else {
    profile.reviewQueue = profile.reviewQueue.filter((id) => id !== lesson.lessonId);
  }

  // Daily Quests counters
  profile.dailyQuests.lessonsDone += 1;
  if (!usedChineseHint) profile.dailyQuests.independentDone += 1;

  // Bilingual independence tracking
  profile.bilingualStats.totalMissions += 1;
  if (usedChineseHint) profile.bilingualStats.zhAssistMissions += 1;
  else profile.bilingualStats.itIndependentMissions += 1;

  // Unlock next Curiosity Card every 2 completed lessons
  const newlyUnlockedCards = [];
  const unlockedSet = new Set(profile.curiosity.unlockedCards || []);
  const targetCardCount = Math.min(
    CURIOSITY_CARDS_V2.length,
    4 + Math.floor(profile.completedLessons.length / 2)
  );
  for (const card of CURIOSITY_CARDS_V2) {
    if (unlockedSet.size >= targetCardCount) break;
    if (!unlockedSet.has(card.id)) {
      unlockedSet.add(card.id);
      newlyUnlockedCards.push(card.id);
    }
  }
  profile.curiosity.unlockedCards = [...unlockedSet];

  const event = await db.logLearningEvent({
    lessonId: lesson.lessonId,
    missionId: lesson.lessonId,
    seasonNumber: lesson.seasonNumber || 1,
    subject: lesson.subject,
    grade: lesson.grade || 3,
    subSkill: lesson.subSkill,
    atomId: lesson.subSkill,
    passed: true,
    firstTrySuccess: !hadMistake,
    usedChineseHint: Boolean(usedChineseHint),
    thinkingTimeMs: thinkingTimeMs || totalDurationMs,
    totalDurationMs,
    mood: state.activeSession?.mood || profile.moodToday || null,
    sessionId: state.activeSession?.sessionId || null,
    starsEarned: clampedStars,
    scaffolding: {
      switchedToZh: Boolean(usedChineseHint),
      toggledBilingual: false,
      hintsUsed: hadMistake ? 1 : 0
    }
  });

  if (state.activeSession) {
    state.activeSession.lessonsCount = (state.activeSession.lessonsCount || 0) + 1;
    await db.saveSession({
      ...state.activeSession,
      endedAt: new Date().toISOString(),
      synced: false
    });
    state.sessions = await db.getAllSessions();
  }

  await db.saveProfile(profile);
  state.recentEvents = [event, ...state.recentEvents].slice(0, 300);

  // Silent background sync if configured
  syncNow(db, getVisibleLessons()).catch(() => {});

  return {
    starsEarned: clampedStars,
    coinsGain,
    xpGain,
    comboCount: state.comboCount,
    newlyUnlockedCards
  };
}

export async function saveCreativeWork({ lessonId, subject, titleIt, titleZh, noteText, dataUrl }) {
  const rec = await db.saveCreation({
    lessonId: lessonId || 'free_studio',
    subject: subject || 'arte',
    titleIt: titleIt || 'La mia creazione',
    titleZh: titleZh || '我的创作',
    noteText: String(noteText || '').trim().slice(0, 300),
    dataUrl,
    synced: false
  });
  state.creations = [rec, ...state.creations];
  ensureDailyQuestsFresh(state.profile);
  state.profile.dailyQuests.creationsDone += 1;
  state.profile.economy.coins = (state.profile.economy.coins || 0) + 10;
  state.profile.economy.acorns = state.profile.economy.coins;
  await db.saveProfile(state.profile);
  emit('hud');
  syncNow(db, getVisibleLessons()).catch(() => {});
  return rec;
}

export async function claimMilestoneChest(chestId) {
  if (state.profile.claimedChests.includes(chestId)) return null;
  state.profile.claimedChests.push(chestId);
  const bonusCoins = 30;
  state.profile.economy.coins += bonusCoins;
  state.profile.economy.acorns = state.profile.economy.coins;
  await db.saveProfile(state.profile);
  emit('full');
  return bonusCoins;
}

export async function claimDailyQuestReward() {
  ensureDailyQuestsFresh(state.profile);
  if (state.profile.dailyQuests.claimed) return null;
  state.profile.dailyQuests.claimed = true;
  const bonus = 40;
  state.profile.economy.coins += bonus;
  state.profile.economy.acorns = state.profile.economy.coins;
  await db.saveProfile(state.profile);
  emit('full');
  return bonus;
}

export async function buyOrToggleDecor(decorId) {
  const item = CASA_DECOR_CATALOG.find((d) => d.id === decorId);
  if (!item) return { ok: false };
  const eco = state.profile.economy;
  if (!eco.unlockedDecor.includes(decorId)) {
    if (eco.coins < item.cost) return { ok: false, reason: 'coins' };
    eco.coins -= item.cost;
    eco.acorns = eco.coins;
    eco.unlockedDecor.push(decorId);
    eco.placedDecor.push(decorId);
  } else {
    if (eco.placedDecor.includes(decorId)) {
      eco.placedDecor = eco.placedDecor.filter((x) => x !== decorId);
    } else {
      eco.placedDecor.push(decorId);
    }
  }
  await db.saveProfile(state.profile);
  emit('full');
  return { ok: true };
}

export async function buyOrEquipAccessory(accId) {
  const item = PET_ACCESSORY_CATALOG.find((a) => a.id === accId);
  if (!item) return { ok: false };
  const eco = state.profile.economy;
  if (!eco.unlockedAccessories.includes(accId)) {
    if (eco.coins < item.cost) return { ok: false, reason: 'coins' };
    eco.coins -= item.cost;
    eco.acorns = eco.coins;
    eco.unlockedAccessories.push(accId);
    eco.equippedAccessory = accId;
  } else {
    eco.equippedAccessory = eco.equippedAccessory === accId ? null : accId;
  }
  await db.saveProfile(state.profile);
  emit('full');
  return { ok: true };
}

export async function markCuriosityCardRead(cardId) {
  const set = new Set(state.profile.curiosity.readCards || []);
  set.add(cardId);
  state.profile.curiosity.readCards = [...set];
  await db.saveProfile(state.profile);
}

export async function importPackJson(packObj) {
  if (!packObj?.packId || !Array.isArray(packObj.lessons) || !packObj.lessons.length) {
    return { ok: false, error: 'Invalid pack: need packId and lessons[]' };
  }
  await db.saveCurriculumPack({ ...packObj, enabled: true });
  state.packs = await db.getAllCurriculumPacks();
  emit('full');
  return { ok: true, count: packObj.lessons.length };
}

export async function triggerCloudSync() {
  state.syncStatus = 'syncing';
  emit('hud');
  const res = await syncNow(db, getVisibleLessons());
  state.syncStatus = res.ok ? 'ok' : 'error';
  if (res.pulledPacks > 0) {
    state.packs = await db.getAllCurriculumPacks();
  }
  emit('full');
  return res;
}

export async function resetAllLocalData() {
  await db.resetDatabase();
  await loadAppState();
}
