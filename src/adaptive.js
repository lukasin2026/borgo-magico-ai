/**
 * Pure Adaptive Learning & Iteration Engine for Borgo Magico AI
 * - 25 granular Italian 3ª primaria math + coding + AI skill atoms
 * - SM-2 spaced repetition + BKT-inspired mastery estimation
 * - Learning style fingerprint (visual / narrative / coding / experimental)
 * - Italian reading barrier vs math reasoning diagnosis
 * - Daily 3-step micro-course generator
 * - Custom Curriculum Pack validator + AI Iteration Packet exporter
 */

export const SKILL_ATOM_DEFS = [
  // Bakery (Calcolo, Tabelline, Cicli, Divisione con resto)
  { atomId: 'tabelline_2_5', workshopId: 'bakery', defaultTier: 1, modality: 'coding', labelIt: 'Tabelline del 2, 3, 4, 5', labelZh: '2-5 乘法表' },
  { atomId: 'tabelline_6_9', workshopId: 'bakery', defaultTier: 2, modality: 'coding', labelIt: 'Tabelline del 6, 7, 8, 9', labelZh: '6-9 乘法表' },
  { atomId: 'tabellina_10_multipli', workshopId: 'bakery', defaultTier: 1, modality: 'visual', labelIt: 'Tabellina del 10 e multipli', labelZh: '10 的乘法与整十倍数' },
  { atomId: 'cambio_add_sub', workshopId: 'bakery', defaultTier: 1, modality: 'visual', labelIt: 'Addizioni e sottrazioni con il cambio', labelZh: '进位加法与退位减法' },
  { atomId: 'divisione_esatta', workshopId: 'bakery', defaultTier: 2, modality: 'visual', labelIt: 'Divisione come distribuzione esatta', labelZh: '平均分配（整除）' },
  { atomId: 'divisione_con_resto', workshopId: 'bakery', defaultTier: 2, modality: 'coding', labelIt: 'Divisione con il resto', labelZh: '带余数除法' },
  { atomId: 'ciclo_ripeti', workshopId: 'bakery', defaultTier: 1, modality: 'coding', labelIt: 'Cicli "Ripeti" come moltiplicazione', labelZh: '用“重复循环”理解乘法' },

  // Library (Problemi 1-2 passi & Logica)
  { atomId: 'problemi_1_passo', workshopId: 'library', defaultTier: 1, modality: 'narrative', labelIt: 'Problemi a 1 operazione', labelZh: '一步文字应用题' },
  { atomId: 'problemi_2_passi', workshopId: 'library', defaultTier: 2, modality: 'narrative', labelIt: 'Problemi a 2 passi', labelZh: '两步文字应用题' },
  { atomId: 'lettura_dati_distrattori', workshopId: 'library', defaultTier: 3, modality: 'narrative', labelIt: 'Individuare dati utili e intrusi', labelZh: '筛选有效信息与干扰项' },
  { atomId: 'sequenze_logiche', workshopId: 'library', defaultTier: 1, modality: 'experimental', labelIt: 'Regole nascoste e sequenze', labelZh: '规律推理与数字数列' },
  { atomId: 'modello_a_barre', workshopId: 'library', defaultTier: 2, modality: 'visual', labelIt: 'Modello a barre per problemi', labelZh: '线段条形图拆解应用题' },

  // Garden (Geometria, Coordinate, Angoli, Simmetria)
  { atomId: 'coordinate_griglia', workshopId: 'garden', defaultTier: 1, modality: 'coding', labelIt: 'Percorsi e coordinate sulla griglia', labelZh: '网格坐标与路径编程' },
  { atomId: 'perimetro_poligoni', workshopId: 'garden', defaultTier: 2, modality: 'coding', labelIt: 'Perimetro dei poligoni', labelZh: '多边形周长计算' },
  { atomId: 'simmetria_assiale', workshopId: 'garden', defaultTier: 2, modality: 'visual', labelIt: 'Simmetria speculare', labelZh: '轴对称图形映射' },
  { atomId: 'angoli_retto_acuto_ottuso', workshopId: 'garden', defaultTier: 2, modality: 'experimental', labelIt: 'Angolo retto, acuto, ottuso', labelZh: '直角、锐角与钝角识别' },
  { atomId: 'classificazione_poligoni', workshopId: 'garden', defaultTier: 1, modality: 'experimental', labelIt: 'Poligoni e lati (addestra l\'IA)', labelZh: '多边形边数分类（训练 AI）' },

  // Market (Frazioni, Euro, Tempo & Misure)
  { atomId: 'frazioni_unita', workshopId: 'market', defaultTier: 1, modality: 'visual', labelIt: 'Frazioni unitarie (1/2, 1/3, 1/4)', labelZh: '单位分数 (1/2, 1/3, 1/4)' },
  { atomId: 'frazioni_proprie', workshopId: 'market', defaultTier: 2, modality: 'visual', labelIt: 'Numeratore e denominatore', labelZh: '分子与分母概念' },
  { atomId: 'frazioni_equivalenti', workshopId: 'market', defaultTier: 3, modality: 'visual', labelIt: 'Frazioni equivalenti', labelZh: '等值分数探索' },
  { atomId: 'euro_centesimi_resto', workshopId: 'market', defaultTier: 2, modality: 'coding', labelIt: 'Euro, centesimi e resto', labelZh: '欧元、欧分与购物找零' },
  { atomId: 'orologio_misure', workshopId: 'market', defaultTier: 2, modality: 'visual', labelIt: 'Orologio e misure (m/cm, kg/g)', labelZh: '时钟时间与长度重量换算' },

  // Curiosity Lab (Probabilità & Miniature ML Engine)
  { atomId: 'probabilita_certo_possibile', workshopId: 'lab', defaultTier: 1, modality: 'experimental', labelIt: 'Certo, possibile, impossibile', labelZh: '必然、可能与不可能' },
  { atomId: 'frequenza_esperimenti', workshopId: 'lab', defaultTier: 2, modality: 'experimental', labelIt: 'Esperimenti e grafici di frequenza', labelZh: '概率抽样实验与频次柱状图' },
  { atomId: 'ai_dati_e_bias', workshopId: 'lab', defaultTier: 1, modality: 'experimental', labelIt: 'Come impara l\'IA dai dati', labelZh: 'AI 如何从样本学习与发现数据偏差' }
];

export const SKILL_ATOM_MAP = Object.fromEntries(SKILL_ATOM_DEFS.map((a) => [a.atomId, a]));

export function createInitialSkillAtoms(nowIso = new Date().toISOString()) {
  const out = {};
  for (const def of SKILL_ATOM_DEFS) {
    out[def.atomId] = {
      atomId: def.atomId,
      workshopId: def.workshopId,
      tier: def.defaultTier,
      mastery: 0,
      attempts: 0,
      successes: 0,
      avgDurationMs: 0,
      hintCount: 0,
      bilingualAssistCount: 0,
      sm2Ease: 2.5,
      sm2IntervalDays: 0,
      sm2Reps: 0,
      nextReviewAt: nowIso,
      lastPracticedAt: null,
      errorCounts: {}
    };
  }
  return out;
}

/**
 * Update a single Skill Atom's mastery & SM-2 spaced repetition schedule based on an event.
 */
export function updateSkillAtomSM2(atom, event) {
  const nowMs = event.timestamp ? Date.parse(event.timestamp) : Date.now();
  const prev = { ...atom };
  const attempts = prev.attempts + 1;
  const successes = prev.successes + (event.passed ? 1 : 0);
  const hintsUsed = event.scaffolding?.hintsUsed || 0;
  const usedBi = Boolean(event.scaffolding?.switchedToZh || event.scaffolding?.toggledBilingual);
  const dur = Math.max(500, Number(event.totalDurationMs) || 8000);
  const prevAvg = prev.avgDurationMs || dur;
  const avgDurationMs = Math.round(prevAvg * 0.7 + dur * 0.3);

  let quality = 1;
  let masteryDelta = -5;

  if (event.passed) {
    const cleanFirstTry = (event.attemptIndex || 1) === 1 && hintsUsed === 0;
    const usedLoopBonus = event.blockAstSummary?.usedLoop ? 4 : 0;
    if (cleanFirstTry) {
      quality = 5;
      masteryDelta = 22 + usedLoopBonus;
    } else if (hintsUsed <= 1 && (event.attemptIndex || 1) <= 2) {
      quality = 4;
      masteryDelta = 16 + usedLoopBonus;
    } else {
      quality = 3;
      masteryDelta = 11;
    }
  } else {
    quality = (event.attemptIndex || 1) >= 3 ? 1 : 2;
    masteryDelta = -4;
  }

  const nextMastery = Math.max(0, Math.min(100, Math.round(prev.mastery + masteryDelta)));

  // SM-2 Algorithm
  let sm2Reps = prev.sm2Reps || 0;
  let sm2IntervalDays = prev.sm2IntervalDays || 0;
  let sm2Ease = prev.sm2Ease || 2.5;

  if (quality >= 3) {
    if (sm2Reps === 0) sm2IntervalDays = 1;
    else if (sm2Reps === 1) sm2IntervalDays = 3;
    else sm2IntervalDays = Math.round(sm2IntervalDays * sm2Ease);
    sm2Reps += 1;
  } else {
    sm2Reps = 0;
    sm2IntervalDays = 0.25; // Review again in ~6 hours
  }

  sm2Ease = Math.max(
    1.3,
    Number((sm2Ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))).toFixed(2))
  );

  const nextReviewAt = new Date(nowMs + sm2IntervalDays * 86400000).toISOString();
  const errorCounts = { ...(prev.errorCounts || {}) };
  if (!event.passed && event.errorTag) {
    errorCounts[event.errorTag] = (errorCounts[event.errorTag] || 0) + 1;
  }

  // Adaptive tier inside atom
  let tier = prev.tier || 1;
  if (nextMastery >= 72) tier = 3;
  else if (nextMastery >= 38) tier = Math.max(tier, 2);

  return {
    ...prev,
    attempts,
    successes,
    mastery: nextMastery,
    tier,
    avgDurationMs,
    hintCount: prev.hintCount + hintsUsed,
    bilingualAssistCount: prev.bilingualAssistCount + (usedBi ? 1 : 0),
    sm2Ease,
    sm2IntervalDays,
    sm2Reps,
    nextReviewAt,
    lastPracticedAt: new Date(nowMs).toISOString(),
    errorCounts
  };
}

/**
 * Update Learning Style Fingerprint (visual / narrative / coding / experimental)
 * using Exponential Moving Average weighted by fluency and engagement.
 */
export function updateLearningStyleFingerprint(prevWeights, event) {
  const weights = {
    visual: 0.25,
    narrative: 0.25,
    coding: 0.25,
    experimental: 0.25,
    ...(prevWeights || {})
  };
  const modality = event.modality || SKILL_ATOM_MAP[event.atomId]?.modality || 'coding';
  if (!(modality in weights)) return weights;

  const hints = event.scaffolding?.hintsUsed || 0;
  const fluencyScore = event.passed ? Math.max(0.04, 0.14 - hints * 0.03) : 0.01;
  weights[modality] += fluencyScore;

  const total = Object.values(weights).reduce((s, v) => s + v, 0) || 1;
  const normalized = {};
  for (const [k, v] of Object.entries(weights)) {
    normalized[k] = Number((v / total).toFixed(4));
  }
  return normalized;
}

/**
 * Diagnose whether struggles stem from Italian language reading barriers vs pure math calculation.
 */
export function analyzeLanguageVsMath(events = [], atomsMap = {}) {
  if (!events.length) {
    return {
      totalEvents: 0,
      languageAssistRate: 0,
      languageBarrierEvents: 0,
      pureMathErrorEvents: 0,
      diagnosisKey: 'insufficient_data',
      topLanguageBarrierAtoms: [],
      topMathWeakAtoms: []
    };
  }

  let assistedCount = 0;
  let languageBarrierEvents = 0;
  let pureMathErrorEvents = 0;
  const barrierByAtom = {};
  const mathByAtom = {};

  for (const ev of events) {
    const usedLangHelp = Boolean(
      ev.scaffolding?.switchedToZh ||
      ev.scaffolding?.toggledBilingual ||
      (ev.scaffolding?.ttsReplays || 0) >= 2
    );
    if (usedLangHelp) assistedCount += 1;

    if (!ev.passed) {
      if (usedLangHelp) {
        languageBarrierEvents += 1;
        barrierByAtom[ev.atomId] = (barrierByAtom[ev.atomId] || 0) + 1;
      } else {
        pureMathErrorEvents += 1;
        mathByAtom[ev.atomId] = (mathByAtom[ev.atomId] || 0) + 1;
      }
    } else if (usedLangHelp && (ev.attemptIndex || 1) > 1) {
      // Failed in Italian earlier, passed right after switching/enabling Chinese!
      languageBarrierEvents += 1;
      barrierByAtom[ev.atomId] = (barrierByAtom[ev.atomId] || 0) + 1;
    }
  }

  const languageAssistRate = Math.round((assistedCount / events.length) * 100);
  let diagnosisKey = 'balanced_it_math';
  if (languageBarrierEvents > pureMathErrorEvents && languageBarrierEvents >= 2) {
    diagnosisKey = 'italian_reading_scaffold_needed';
  } else if (pureMathErrorEvents > languageBarrierEvents && pureMathErrorEvents >= 2) {
    diagnosisKey = 'math_concept_practice_needed';
  }

  const topLanguageBarrierAtoms = Object.entries(barrierByAtom)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([atomId, count]) => ({ atomId, count }));

  const weakFromAtoms = Object.values(atomsMap)
    .filter((a) => a.attempts > 0 && a.mastery < 60)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 3)
    .map((a) => ({ atomId: a.atomId, mastery: a.mastery }));

  const topMathWeakAtoms = weakFromAtoms.length
    ? weakFromAtoms
    : Object.entries(mathByAtom)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([atomId, count]) => ({ atomId, count }));

  return {
    totalEvents: events.length,
    languageAssistRate,
    languageBarrierEvents,
    pureMathErrorEvents,
    diagnosisKey,
    topLanguageBarrierAtoms,
    topMathWeakAtoms
  };
}

/**
 * Compute adaptive workshop mastery, tier (1..3), and flow state (target 70-85% first-try).
 */
export function computeWorkshopAdaptiveState(workshopId, atomsMap, recentEvents = []) {
  const wAtoms = Object.values(atomsMap).filter((a) => a.workshopId === workshopId);
  const mastery = wAtoms.length
    ? Math.round(wAtoms.reduce((sum, a) => sum + (a.mastery || 0), 0) / wAtoms.length)
    : 0;

  const wEvents = recentEvents.filter((e) => e.workshopId === workshopId).slice(0, 12);
  const passedCount = wEvents.filter((e) => e.passed).length;
  const passRate = wEvents.length ? passedCount / wEvents.length : 0.78;

  let tier = 1;
  if (mastery >= 68 && passRate >= 0.7) tier = 3;
  else if (mastery >= 32 && passRate >= 0.6) tier = 2;

  let flowStatus = 'in_flow';
  if (wEvents.length >= 4 && passRate > 0.9) flowStatus = 'challenge_up';
  else if (wEvents.length >= 4 && passRate < 0.6) flowStatus = 'extra_scaffold';

  const totalAttempts = wAtoms.reduce((s, a) => s + a.attempts, 0);
  const totalSuccesses = wAtoms.reduce((s, a) => s + a.successes, 0);

  return {
    workshopId,
    mastery,
    tier,
    flowStatus,
    attempts: totalAttempts,
    successes: totalSuccesses
  };
}

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Generate a personalized 3-step Daily Micro-Course:
 * 1. Review (SM-2 overdue / warm-up)
 * 2. Focus (Weakest atom or parent-pinned workshop or enabled custom pack)
 * 3. Curiosity (High-wonder AI / Geometry / Lab exploration)
 */
export function generateDailyCourse({
  dateKey = getLocalDateKey(),
  profile,
  atomsMap,
  recentEvents = [],
  packs = [],
  focusWorkshops = [],
  missionCatalog = []
}) {
  const nowMs = Date.now();
  const atoms = Object.values(atomsMap || {});

  // Determine top preferred modality
  const weights = profile?.styleWeights || { visual: 0.25, narrative: 0.25, coding: 0.25, experimental: 0.25 };
  const preferredModality = Object.entries(weights).sort((a, b) => b[1] - a[1])[0]?.[0] || 'coding';

  // Build combined mission pool (built-in + enabled curriculum packs)
  const enabledPacks = (packs || []).filter((p) => p.enabled !== false);
  const packMissions = enabledPacks.flatMap((p) =>
    (p.missions || []).map((m) => ({ ...m, packId: p.packId }))
  );
  const allMissions = [...packMissions, ...missionCatalog];

  const pickMissionForAtom = (atomId, workshopId, preferPack = false) => {
    const atomObj = atomsMap?.[atomId];
    const targetTier = atomObj?.tier || 1;
    let candidates = allMissions.filter((m) => m.atomId === atomId);
    if (!candidates.length && workshopId) {
      candidates = allMissions.filter((m) => m.workshopId === workshopId);
    }
    if (!candidates.length) candidates = allMissions;

    if (preferPack) {
      const fromPack = candidates.filter((m) => Boolean(m.packId));
      if (fromPack.length) candidates = fromPack;
    }

    const tierMatch = candidates.filter((m) => (m.tier || 1) === targetTier);
    const pool = tierMatch.length ? tierMatch : candidates;
    return pool[0] || { workshopId: workshopId || 'bakery', atomId, missionId: null };
  };

  // Step 1: Review (most overdue practiced atom, or foundational tabelline_2_5)
  const practicedOverdue = atoms
    .filter((a) => a.lastPracticedAt && Date.parse(a.nextReviewAt || 0) <= nowMs)
    .sort((a, b) => Date.parse(a.nextReviewAt) - Date.parse(b.nextReviewAt));
  const reviewAtom = practicedOverdue[0] || atomsMap?.tabelline_2_5 || atoms[0];
  const reviewMission = pickMissionForAtom(reviewAtom.atomId, reviewAtom.workshopId, false);

  // Step 2: Focus (prioritize parent-pinned focusWorkshops, enabled custom pack targets, and lowest mastery)
  const packAtomIds = new Set(packMissions.map((m) => m.atomId));
  let focusCandidates = atoms.filter((a) => a.atomId !== reviewAtom.atomId);
  if (focusWorkshops?.length) {
    const pinned = focusCandidates.filter((a) => focusWorkshops.includes(a.workshopId));
    if (pinned.length) focusCandidates = pinned;
  }
  focusCandidates.sort((a, b) => {
    const pA = packAtomIds.has(a.atomId) ? -1000 : 0;
    const pB = packAtomIds.has(b.atomId) ? -1000 : 0;
    return (a.mastery + pA - (b.mastery + pB)) || (a.attempts - b.attempts);
  });
  const focusAtom = focusCandidates[0] || atomsMap?.problemi_1_passo || atoms[1] || reviewAtom;
  const focusMission = pickMissionForAtom(focusAtom.atomId, focusAtom.workshopId, true);

  // Step 3: Curiosity (Lab / Garden / Market exploration matching curiosity & modality)
  const curiosityPool = atoms.filter(
    (a) =>
      a.atomId !== reviewAtom.atomId &&
      a.atomId !== focusAtom.atomId &&
      ['lab', 'garden', 'market'].includes(a.workshopId)
  );
  curiosityPool.sort((a, b) => {
    const modA = SKILL_ATOM_MAP[a.atomId]?.modality === preferredModality ? -15 : 0;
    const modB = SKILL_ATOM_MAP[b.atomId]?.modality === preferredModality ? -15 : 0;
    return (a.attempts + modA) - (b.attempts + modB);
  });
  const curiosityAtom = curiosityPool[0] || atomsMap?.ai_dati_e_bias || atoms[2] || focusAtom;
  const curiosityMission = pickMissionForAtom(curiosityAtom.atomId, curiosityAtom.workshopId, false);

  const reviewLabel = SKILL_ATOM_MAP[reviewAtom.atomId] || { labelIt: reviewAtom.atomId, labelZh: reviewAtom.atomId };
  const focusLabel = SKILL_ATOM_MAP[focusAtom.atomId] || { labelIt: focusAtom.atomId, labelZh: focusAtom.atomId };
  const curLabel = SKILL_ATOM_MAP[curiosityAtom.atomId] || { labelIt: curiosityAtom.atomId, labelZh: curiosityAtom.atomId };

  return {
    dateKey,
    generatedAt: new Date().toISOString(),
    preferredModality,
    steps: [
      {
        stepId: 'step_review',
        role: 'review',
        workshopId: reviewMission.workshopId || reviewAtom.workshopId,
        atomId: reviewAtom.atomId,
        missionId: reviewMission.missionId || null,
        packId: reviewMission.packId || null,
        preferredModality,
        rationaleIt: `Riscaldamento veloce: ${reviewLabel.labelIt}`,
        rationaleZh: `遗忘曲线热身：${reviewLabel.labelZh}`,
        completed: false
      },
      {
        stepId: 'step_focus',
        role: 'focus',
        workshopId: focusMission.workshopId || focusAtom.workshopId,
        atomId: focusAtom.atomId,
        missionId: focusMission.missionId || null,
        packId: focusMission.packId || null,
        preferredModality,
        rationaleIt: focusMission.packId
          ? `Pacchetto speciale: ${focusLabel.labelIt}`
          : `Potenziamento mirato: ${focusLabel.labelIt}`,
        rationaleZh: focusMission.packId
          ? `定制课包专项：${focusLabel.labelZh}`
          : `薄弱点突破：${focusLabel.labelZh}`,
        completed: false
      },
      {
        stepId: 'step_curiosity',
        role: 'curiosity',
        workshopId: curiosityMission.workshopId || curiosityAtom.workshopId,
        atomId: curiosityAtom.atomId,
        missionId: curiosityMission.missionId || null,
        packId: curiosityMission.packId || null,
        preferredModality,
        rationaleIt: `Esplorazione AI & Curiosità: ${curLabel.labelIt}`,
        rationaleZh: `好奇心与 AI 探索：${curLabel.labelZh}`,
        completed: false
      }
    ]
  };
}

const VALID_WORKSHOPS = new Set(['bakery', 'library', 'garden', 'market', 'lab']);

/**
 * Validate hot-imported Curriculum Pack JSON schema.
 */
export function validateCurriculumPack(raw) {
  let obj = raw;
  if (typeof raw === 'string') {
    try {
      obj = JSON.parse(raw);
    } catch {
      return { valid: false, error: 'Invalid JSON syntax' };
    }
  }
  if (!obj || typeof obj !== 'object') {
    return { valid: false, error: 'Pack must be a JSON object' };
  }
  if (!obj.packId || typeof obj.packId !== 'string') {
    return { valid: false, error: 'Missing packId string' };
  }
  if (!obj.titleIt || !obj.titleZh) {
    return { valid: false, error: 'Missing titleIt or titleZh' };
  }
  if (!Array.isArray(obj.missions) || obj.missions.length === 0) {
    return { valid: false, error: 'missions must be a non-empty array' };
  }

  for (let i = 0; i < obj.missions.length; i += 1) {
    const m = obj.missions[i];
    if (!m || typeof m !== 'object') {
      return { valid: false, error: `Mission #${i + 1} is not an object` };
    }
    if (!m.missionId || !VALID_WORKSHOPS.has(m.workshopId)) {
      return { valid: false, error: `Mission #${i + 1} has invalid missionId or workshopId` };
    }
    if (!m.atomId || !SKILL_ATOM_MAP[m.atomId]) {
      return { valid: false, error: `Mission #${i + 1} references unknown atomId: ${m.atomId}` };
    }
  }

  const normalized = {
    packId: obj.packId.trim(),
    version: obj.version || '1.0',
    titleIt: String(obj.titleIt),
    titleZh: String(obj.titleZh),
    descriptionIt: String(obj.descriptionIt || ''),
    descriptionZh: String(obj.descriptionZh || ''),
    createdAt: obj.createdAt || new Date().toISOString(),
    enabled: obj.enabled !== false,
    targetAtoms: [...new Set(obj.missions.map((m) => m.atomId))],
    missions: obj.missions.map((m) => ({ ...m, tier: Number(m.tier) || 2 }))
  };

  return { valid: true, pack: normalized };
}

/**
 * Built-in downloadable/loadable sample custom pack demonstrating hot-import course iteration.
 */
export const SAMPLE_BONUS_PACK = {
  packId: 'autumn-adventure-pack-v1',
  version: '1.0',
  titleIt: "Sfide d'Autunno — Corso Su Misura",
  titleZh: '秋季思维进阶拓展课包（示例定制包）',
  descriptionIt: '3 missioni speciali per allenare tabellina del 7, problemi a 2 passi e frazioni equivalenti.',
  descriptionZh: '精选 3 道针对性进阶关：攻克 7 的乘法、两步应用题与等值分数。',
  enabled: true,
  missions: [
    {
      missionId: 'pack_bakery_7x6',
      workshopId: 'bakery',
      atomId: 'tabelline_6_9',
      tier: 2,
      kind: 'array',
      rows: 7,
      perRow: 6,
      promptIt: 'Festa delle Castagne! Inforna 7 teglie da 6 biscotti alla cannella ciascuna.',
      promptZh: '秋日板栗节！请帮小烤炉烤 7 盘肉桂饼干，每盘 6 块。',
      hintIt: 'Usa "Ripeti 7 volte" con dentro "Inforna 6 biscotti"!',
      hintZh: '把“烤 6 块饼干”放进“重复 7 次”积木里吧！'
    },
    {
      missionId: 'pack_library_chestnuts',
      workshopId: 'library',
      atomId: 'problemi_2_passi',
      tier: 2,
      kind: 'word_problem',
      nums: [4, 8, 5],
      ops: ['*', '-'],
      answer: 27,
      promptIt: 'Lo scoiattolo raccoglie 4 cestini con 8 ghiande ciascuno, poi ne regala 5 agli amici. Quante ghiande restano?',
      promptZh: '小松鼠采了 4 篮橡果，每篮有 8 颗；接着分给朋友 5 颗。还剩几颗橡果？',
      hintIt: 'Passo 1: 4 × 8. Passo 2: togli 5 dal risultato!',
      hintZh: '第一步算 4 × 8，第二步从结果里减去 5！'
    },
    {
      missionId: 'pack_market_equiv_half',
      workshopId: 'market',
      atomId: 'frazioni_equivalenti',
      tier: 3,
      kind: 'fraction',
      targetNumerator: 3,
      targetDenominator: 6,
      equivalentTo: '1/2',
      promptIt: 'Prepara mezza torta alle mele tagliandola in 6 fette uguali (3/6 = 1/2)!',
      promptZh: '把苹果派切成 6 等份，拿走正好一半（3/6 = 1/2）！',
      hintIt: 'Taglia in 6 fette, poi prendi 3 fette: metà torta!',
      hintZh: '先切成 6 份，再拿走 3 份，就正好是一半！'
    }
  ]
};

/**
 * Build structured JSON AI Iteration Packet for parents & AI curriculum tuning.
 */
export function buildAIIterationPacket(snapshot) {
  const atoms = snapshot.skill_atoms || {};
  const events = snapshot.learning_events || [];
  const diagnoses = snapshot.error_diagnoses || [];
  const profile = snapshot.learner_profile || {};
  const langDiag = analyzeLanguageVsMath(events, atoms);

  const weakestAtoms = Object.values(atoms)
    .filter((a) => a.attempts > 0)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 6);

  return {
    schemaVersion: 'borgo-magico-iteration-v1',
    exportedAt: new Date().toISOString(),
    summary: {
      aiBrainLevel: profile.aiBrain?.level || 1,
      totalEvents: events.length,
      styleWeights: profile.styleWeights,
      languageVsMath: langDiag,
      weakestAtoms,
      topErrorDiagnoses: diagnoses.slice().sort((a, b) => b.count - a.count).slice(0, 8),
      aiLabExperimentsCount: (snapshot.ai_lab_experiments || []).length
    },
    recentEventsSample: events.slice(0, 40),
    nextCourseGenerationPrompt:
      'Basandoti su summary.weakestAtoms, summary.styleWeights e summary.languageVsMath, genera un JSON Curriculum Pack valido (con packId, titleIt, titleZh, missions[]) mirato alle prossime 2 settimane.'
  };
}

/**
 * Build readable Markdown diagnostic report for parents / Drive archive.
 */
export function buildMarkdownDiagnosticReport(snapshot) {
  const packet = buildAIIterationPacket(snapshot);
  const s = packet.summary;
  const styles = s.styleWeights || {};
  const lines = [
    '# Borgo Magico AI — 学习画像与迭代诊断报告',
    `导出时间：${packet.exportedAt}`,
    `AI 小伙伴等级：Lv.${s.aiBrainLevel} ｜ 累计学习行为记录：${s.totalEvents} 条 ｜ AI 实验室记录：${s.aiLabExperimentsCount} 次`,
    '',
    '## 1. 学习方式偏好画像 (Learning Style Fingerprint)',
    `- 视觉模型型 (Visual)：${Math.round((styles.visual || 0.25) * 100)}%`,
    `- 故事推理型 (Narrative)：${Math.round((styles.narrative || 0.25) * 100)}%`,
    `- 动手编程型 (Coding)：${Math.round((styles.coding || 0.25) * 100)}%`,
    `- 实验探索型 (Experimental)：${Math.round((styles.experimental || 0.25) * 100)}%`,
    '',
    '## 2. 意大利语审题 vs 数学运算诊断',
    `- 双语/语音辅助触发率：${s.languageVsMath.languageAssistRate}%`,
    `- 语言卡壳型错误事件：${s.languageVsMath.languageBarrierEvents} 次`,
    `- 纯数学计算/逻辑错误事件：${s.languageVsMath.pureMathErrorEvents} 次`,
    `- 综合判断：${s.languageVsMath.diagnosisKey}`,
    '',
    '## 3. 重点待加强知识原子 (Weakest Skill Atoms)',
    ...(s.weakestAtoms.length
      ? s.weakestAtoms.map((a) => {
          const def = SKILL_ATOM_MAP[a.atomId] || {};
          return `- **${def.labelZh || a.atomId}** (${def.labelIt || a.atomId})：掌握度 ${a.mastery}% ｜ 尝试 ${a.attempts} 次 ｜ 成功 ${a.successes} 次`;
        })
      : ['- 暂无足够做题数据，先多完成几关探险吧！']),
    '',
    '## 4. 常见错因诊断标签 (Top Error Tags)',
    ...(s.topErrorDiagnoses.length
      ? s.topErrorDiagnoses.map((e) => `- \`${e.tag}\`：出现 ${e.count} 次${e.isLanguageBarrier ? '（偏意大利语审题卡壳）' : ''}`)
      : ['- 目前无重复错因记录']),
    '',
    '## 5. 下一步迭代建议',
    '> 可将同日导出的 JSON 数据包发给 AI，生成下一阶段的定制课程包（Curriculum Pack JSON），并在游戏「家长角 -> 定制课程」中一键导入。'
  ];
  return lines.join('\n');
}
