import test from 'node:test';
import assert from 'node:assert/strict';

import { DICT } from '../src/i18n.js';
import { createDatabaseClient, createDefaultProfile } from '../src/db.js';
import {
  SKILL_ATOM_DEFS,
  SAMPLE_BONUS_PACK,
  normalizeStyleWeights,
  updateSkillAtomSM2,
  updateLearningStyleFingerprint,
  analyzeLanguageVsMath,
  generateDailyCourse,
  validateCurriculumPack
} from '../src/adaptive.js';
import { BAKERY_MISSIONS, evaluateBakeryAnswer } from '../src/workshops/bakery.js';
import { LIBRARY_MISSIONS, evaluateLibraryAnswer } from '../src/workshops/library.js';
import { GARDEN_MISSIONS, evaluateGardenAnswer, evaluateShapeTrainer } from '../src/workshops/garden.js';
import { MARKET_MISSIONS, evaluateMarketAnswer } from '../src/workshops/market.js';
import {
  LAB_MISSIONS,
  evaluateLabProbabilityAnswer,
  trainMiniClassifier,
  predictMiniClassifier
} from '../src/workshops/curiosityLab.js';
import {
  getBgmTracks,
  splitIntoExpressiveChunks,
  rankVoicesForLang,
  getAudioDiagnostics,
  getNylonGuitarBuffer
} from '../src/audio.js';

test('i18n IT and ZH dictionaries maintain strict key parity without coding or division terms', () => {
  const itKeys = Object.keys(DICT.it).sort();
  const zhKeys = Object.keys(DICT.zh).sort();
  assert.deepEqual(itKeys, zhKeys);

  const allText = [...Object.values(DICT.it), ...Object.values(DICT.zh)].join('\n');
  assert.equal(/\bCoding\b|divisione|÷|积木|编程|除法|余数/i.test(allText), false);
});

test('7-table IndexedDB fallback initializes 24 atoms, prunes stale atoms, and roundtrips snapshot across all 7 stores', async () => {
  const defProfile = createDefaultProfile();
  assert.equal(defProfile.styleWeights.calculation, 0.25);
  assert.equal(defProfile.styleWeights.coding, undefined);
  assert.equal(defProfile.aiBrain.lessonsTaughtCount, 0);

  const testDb = createDatabaseClient({ forceMemory: true });
  await testDb.initDB();

  const atoms = await testDb.getAllSkillAtoms();
  assert.equal(Object.keys(atoms).length, SKILL_ATOM_DEFS.length);
  assert.equal(Object.keys(atoms).length, 24);

  // Verify stale obsolete atoms from old versions are pruned cleanly on initDB
  const snapWithStale = await testDb.exportFullSnapshot();
  snapWithStale.skill_atoms.ciclo_ripeti = {
    atomId: 'ciclo_ripeti',
    workshopId: 'bakery',
    mastery: 90
  };
  snapWithStale.skill_atoms.divisione_esatta = {
    atomId: 'divisione_esatta',
    workshopId: 'bakery',
    mastery: 50
  };
  await testDb.importFullSnapshot(snapWithStale);
  await testDb.initDB();
  const prunedAtoms = await testDb.getAllSkillAtoms();
  assert.equal(prunedAtoms.ciclo_ripeti, undefined);
  assert.equal(prunedAtoms.divisione_esatta, undefined);
  assert.equal(Object.keys(prunedAtoms).length, 24);

  const prof = await testDb.getProfile();
  prof.nickname = 'Tester';
  await testDb.saveProfile(prof);

  await testDb.logLearningEvent({
    workshopId: 'bakery',
    atomId: 'tabelline_2_5',
    missionId: 'bakery_t1_3x4',
    passed: true
  });
  await testDb.upsertErrorDiagnosis({ tag: 'array_dimensioni_err', atomId: 'tabelline_2_5', workshopId: 'bakery' });
  await testDb.logAILabExperiment({ missionId: 'lab_t1_ai_bias', samplesProvided: 5, testAccuracy: 100 });
  await testDb.saveDailyCourse({ dateKey: '2026-12-10', steps: [{ stepId: 's1' }] });
  const packRes = validateCurriculumPack(SAMPLE_BONUS_PACK);
  assert.equal(packRes.valid, true);
  assert.equal(packRes.pack.packId, 'autumn-adventure-pack-v2');
  await testDb.saveCurriculumPack(packRes.pack);

  const snap = await testDb.exportFullSnapshot();
  assert.equal(snap.learner_profile.nickname, 'Tester');
  assert.equal(snap.learning_events.length, 1);
  assert.equal(snap.error_diagnoses.length, 1);
  assert.equal(snap.ai_lab_experiments.length, 1);
  assert.equal(snap.daily_courses.length, 1);
  assert.equal(snap.curriculum_packs.length, 1);

  await testDb.resetDatabase();
  assert.equal((await testDb.getRecentEvents()).length, 0);
  await testDb.importFullSnapshot(snap);
  assert.equal((await testDb.getProfile()).nickname, 'Tester');
  assert.equal((await testDb.getAllCurriculumPacks()).length, 1);
});

test('Adaptive engine migrates coding weight to calculation and updates SM-2 schedule and language diagnostics', () => {
  const migrated = normalizeStyleWeights({
    visual: 0.25,
    narrative: 0.25,
    coding: 0.25,
    experimental: 0.25
  });
  assert.equal(migrated.calculation, 0.25);
  assert.equal(migrated.coding, undefined);
  assert.ok(Math.abs(Object.values(migrated).reduce((a, b) => a + b, 0) - 1) < 0.01);

  const baseAtom = {
    atomId: 'tabelline_6_9',
    workshopId: 'bakery',
    tier: 2,
    mastery: 20,
    attempts: 0,
    successes: 0,
    avgDurationMs: 0,
    hintCount: 0,
    bilingualAssistCount: 0,
    sm2Ease: 2.5,
    sm2IntervalDays: 0,
    sm2Reps: 0,
    nextReviewAt: new Date().toISOString(),
    errorCounts: {}
  };

  const afterPass = updateSkillAtomSM2(baseAtom, {
    passed: true,
    attemptIndex: 1,
    totalDurationMs: 6000,
    scaffolding: { hintsUsed: 0 }
  });
  assert.ok(afterPass.mastery > 20);
  assert.equal(afterPass.sm2Reps, 1);
  assert.equal(afterPass.sm2IntervalDays, 1);

  const afterFail = updateSkillAtomSM2(afterPass, {
    passed: false,
    attemptIndex: 2,
    errorTag: 'tabelline_mismatch'
  });
  assert.equal(afterFail.sm2Reps, 0);
  assert.equal(afterFail.errorCounts.tabelline_mismatch, 1);

  const fp = updateLearningStyleFingerprint(migrated, {
    passed: true,
    modality: 'calculation',
    scaffolding: { hintsUsed: 0 }
  });
  const sum = Object.values(fp).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 1) < 0.01);
  assert.ok(fp.calculation > fp.visual);

  const langDiag = analyzeLanguageVsMath([
    { atomId: 'problemi_1_passo', passed: false, scaffolding: { toggledBilingual: true } },
    { atomId: 'problemi_1_passo', passed: true, attemptIndex: 2, scaffolding: { switchedToZh: true } }
  ]);
  assert.equal(langDiag.diagnosisKey, 'italian_reading_scaffold_needed');
});

test('Daily course generator prioritizes parent focus and validates v2 curriculum packs', async () => {
  const testDb = createDatabaseClient({ forceMemory: true });
  await testDb.initDB();
  const profile = await testDb.getProfile();
  const atoms = await testDb.getAllSkillAtoms();
  const packRes = validateCurriculumPack(SAMPLE_BONUS_PACK);

  const course = generateDailyCourse({
    dateKey: '2026-12-10',
    profile,
    atomsMap: atoms,
    recentEvents: [],
    packs: [packRes.pack],
    focusWorkshops: ['library'],
    missionCatalog: [...BAKERY_MISSIONS, ...LIBRARY_MISSIONS, ...MARKET_MISSIONS]
  });

  assert.equal(course.steps.length, 3);
  assert.equal(course.steps[1].workshopId, 'library');
  assert.equal(course.steps[1].packId, 'autumn-adventure-pack-v2');

  const badPack = validateCurriculumPack('{"packId":"x","missions":[]}');
  assert.equal(badPack.valid, false);
});

test('Bakery evaluator checks cookie arrays, base-10 place value, and regrouping calculations', () => {
  const mArray = BAKERY_MISSIONS.find((m) => m.missionId === 'bakery_t1_3x4');
  const failDim = evaluateBakeryAnswer({ rows: 2, perRow: 4, selectedAnswer: 12 }, mArray);
  assert.equal(failDim.passed, false);
  assert.equal(failDim.errorTag, 'array_dimensioni_err');

  const passArray = evaluateBakeryAnswer({ rows: 3, perRow: 4, selectedAnswer: 12 }, mArray);
  assert.equal(passArray.passed, true);

  const mPv = BAKERY_MISSIONS.find((m) => m.missionId === 'bakery_t1_place_245');
  assert.equal(evaluateBakeryAnswer({ h: 2, da: 4, u: 5 }, mPv).passed, true);
  assert.equal(evaluateBakeryAnswer({ h: 2, da: 5, u: 4 }, mPv).passed, false);
});

test('Library evaluator solves 1-2 step word problems and sequence rules', () => {
  const mBooks = LIBRARY_MISSIONS.find((m) => m.missionId === 'lib_t1_books');
  assert.equal(evaluateLibraryAnswer({ selectedAnswer: 43 }, mBooks).passed, true);
  assert.equal(evaluateLibraryAnswer({ selectedAnswer: 33 }, mBooks).passed, false);

  const m2step = LIBRARY_MISSIONS.find((m) => m.missionId === 'lib_t2_pencils');
  assert.equal(evaluateLibraryAnswer({ selectedAnswer: 19 }, m2step).passed, true);

  const mSeq = LIBRARY_MISSIONS.find((m) => m.missionId === 'lib_t1_seq');
  assert.equal(evaluateLibraryAnswer({ selectedRule: '+6', selectedAnswer: 35 }, mSeq).passed, true);
  assert.equal(evaluateLibraryAnswer({ selectedRule: '+6', selectedAnswer: 34 }, mSeq).errorTag, 'sequenza_numero_err');
});

test('Garden evaluator validates grid planting, perimeter quizzes, and Teach-AI shape training', () => {
  const mCoord = GARDEN_MISSIONS.find((m) => m.missionId === 'garden_t1_coord');
  assert.equal(evaluateGardenAnswer({ planted: ['3,2'] }, mCoord).passed, true);
  assert.equal(evaluateGardenAnswer({ planted: ['2,3'] }, mCoord).passed, false);

  const mPerim = GARDEN_MISSIONS.find((m) => m.missionId === 'garden_t2_perimeter');
  assert.equal(evaluateGardenAnswer({ selectedAnswer: mPerim.answer }, mPerim).passed, true);

  const mAi = GARDEN_MISSIONS.find((m) => m.missionId === 'garden_t1_ai_shapes');
  const aiPass = evaluateShapeTrainer(mAi.goldTrainLabels, mAi);
  assert.equal(aiPass.passed, true);
  assert.equal(aiPass.accuracy, 100);

  const aiFail = evaluateShapeTrainer({ s1: 'esagono', s2: 'quadrilatero', s3: 'esagono', s4: 'triangolo' }, mAi);
  assert.equal(aiFail.passed, false);
  assert.ok(aiFail.accuracy < 100);
});

test('Market evaluator handles clickable pizza fractions, Euro change coin tray, and clock intervals', () => {
  const mFrac = MARKET_MISSIONS.find((m) => m.missionId === 'market_t1_quarter');
  assert.equal(evaluateMarketAnswer({ denominator: 4, selectedIndices: [0] }, mFrac).passed, true);
  assert.equal(evaluateMarketAnswer({ denominator: 4, selectedIndices: [0, 1] }, mFrac).passed, false);

  const mEquiv = MARKET_MISSIONS.find((m) => m.missionId === 'market_t3_equiv');
  assert.equal(evaluateMarketAnswer({ denominator: 2, selectedIndices: [0] }, mEquiv).passed, false);
  assert.equal(evaluateMarketAnswer({ denominator: 6, selectedIndices: [0, 2, 4] }, mEquiv).passed, true);

  const mEuro = MARKET_MISSIONS.find((m) => m.missionId === 'market_t2_euro_change');
  assert.equal(evaluateMarketAnswer({ coins: [100, 50] }, mEuro).passed, true);
  assert.equal(evaluateMarketAnswer({ coins: [100] }, mEuro).passed, false);

  const mClock = MARKET_MISSIONS.find((m) => m.missionId === 'market_t2_clock');
  assert.equal(evaluateMarketAnswer({ addedMinutes: 45 }, mClock).passed, true);
  assert.equal(evaluateMarketAnswer({ addedMinutes: 45 }, mClock).nowStr, '09:45');
});

test('Curiosity Lab evaluator verifies marble probability experiments and miniature ML classifier bias detection', () => {
  const mProb = LAB_MISSIONS.find((m) => m.missionId === 'lab_t1_certain');
  assert.equal(evaluateLabProbabilityAnswer({ prediction: 'certo', drawCount: 10 }, mProb).passed, true);
  assert.equal(evaluateLabProbabilityAnswer({ prediction: 'certo', drawCount: 5 }, mProb).errorTag, 'esperimento_pochi_lanci');
  assert.equal(evaluateLabProbabilityAnswer({ prediction: 'possibile', drawCount: 10 }, mProb).errorTag, 'probabilita_previsione_err');

  const mMl = LAB_MISSIONS.find((m) => m.missionId === 'lab_t1_ai_bias');
  const biasedModel = trainMiniClassifier(mMl.trainingPool.slice(0, 4)); // all magic=gold, all normal=blue
  assert.equal(biasedModel.hasColorBias, true);
  const biasedPred = predictMiniClassifier(biasedModel, mMl.testPool[0]); // blue hexagon -> misclassified as normal!
  assert.equal(biasedPred.label, 'normal');

  const diverseModel = trainMiniClassifier(mMl.trainingPool);
  assert.equal(diverseModel.hasColorBias, false);
  const allCorrect = mMl.testPool.every((tg) => predictMiniClassifier(diverseModel, tg).label === tg.trueLabel);
  assert.equal(allCorrect, true);
});

test('Audio engine exposes BGM tracks, splits speech chunks, ranks neural voices, and synthesizes finite Karplus-Strong guitar buffers', () => {
  const trackIds = getBgmTracks().map((t) => t.id);
  assert.deepEqual(trackIds, ['acnh', 'village', 'starlight']);

  const chunks = splitIntoExpressiveChunks('Brava! Ora proviamo 3 x 4.', 'it');
  assert.equal(chunks.length, 2);

  const rankedZh = rankVoicesForLang(
    [{ name: 'Tingting', lang: 'zh-CN' }, { name: 'Microsoft Xiaoxiao', lang: 'zh-CN' }],
    'zh'
  );
  assert.equal(rankedZh[0].name, 'Microsoft Xiaoxiao');

  const diag = getAudioDiagnostics();
  assert.equal(diag.hasNaN, false);
  assert.equal(diag.musicTrack, 'acnh');

  const mockCtx = {
    sampleRate: 44100,
    createBuffer(channels, length, sampleRate) {
      const ch = new Float32Array(length);
      return {
        sampleRate,
        length,
        numberOfChannels: channels,
        getChannelData: () => ch
      };
    }
  };

  for (const midi of [57, 60, 64, 67, 71]) {
    const buf = getNylonGuitarBuffer(mockCtx, midi);
    const data = buf.getChannelData(0);
    let peak = 0;
    let sumSq = 0;
    for (let i = 0; i < data.length; i += 1) {
      const v = data[i];
      assert.equal(Number.isFinite(v), true, `Sample ${i} for MIDI ${midi} is not finite: ${v}`);
      const av = Math.abs(v);
      if (av > peak) peak = av;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / data.length);
    assert.ok(peak >= 0.5, `Peak ${peak} too low for MIDI ${midi}`);
    assert.ok(rms >= 0.05, `RMS ${rms} too low for MIDI ${midi}`);
  }
});
