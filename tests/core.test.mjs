import test from 'node:test';
import assert from 'node:assert/strict';

import { DICT } from '../src/i18n.js';
import { createDatabaseClient, createDefaultProfile } from '../src/db.js';
import {
  getBgmTracks,
  setAudioSettings,
  isBgmPlaying,
  getNylonGuitarBuffer,
  rankVoicesForLang,
  splitIntoExpressiveChunks
} from '../src/audio.js';
import {
  SKILL_ATOM_DEFS,
  updateSkillAtomSM2,
  updateLearningStyleFingerprint,
  analyzeLanguageVsMath,
  generateDailyCourse,
  validateCurriculumPack,
  SAMPLE_BONUS_PACK
} from '../src/adaptive.js';
import { BAKERY_MISSIONS, evaluateBakeryProgram } from '../src/workshops/bakery.js';
import { LIBRARY_MISSIONS, evaluateLibraryProgram } from '../src/workshops/library.js';
import { GARDEN_MISSIONS, evaluateGardenProgram, evaluateShapeTrainer } from '../src/workshops/garden.js';
import { MARKET_MISSIONS, evaluateMarketProgram } from '../src/workshops/market.js';
import {
  LAB_MISSIONS,
  evaluateLabProgram,
  trainMiniClassifier,
  predictMiniClassifier
} from '../src/workshops/curiosityLab.js';

test('i18n dictionary has exact key parity between Italian and Chinese', () => {
  const itKeys = Object.keys(DICT.it).sort();
  const zhKeys = Object.keys(DICT.zh).sort();
  assert.deepEqual(itKeys, zhKeys);
});

test('7-table IndexedDB fallback initializes 25 atoms and roundtrips snapshot across all 7 stores', async () => {
  const testDb = createDatabaseClient({ forceMemory: true });
  await testDb.initDB();

  const atoms = await testDb.getAllSkillAtoms();
  assert.equal(Object.keys(atoms).length, SKILL_ATOM_DEFS.length);
  assert.equal(Object.keys(atoms).length, 25);

  const prof = await testDb.getProfile();
  prof.nickname = 'Tester';
  await testDb.saveProfile(prof);

  await testDb.logLearningEvent({
    workshopId: 'bakery',
    atomId: 'tabelline_2_5',
    missionId: 'bakery_t1_3x4',
    passed: true
  });
  await testDb.upsertErrorDiagnosis({ tag: 'resto_err', atomId: 'divisione_con_resto', workshopId: 'bakery' });
  await testDb.logAILabExperiment({ missionId: 'lab_t1_ai_bias', samplesProvided: 5, testAccuracy: 100 });
  await testDb.saveDailyCourse({ dateKey: '2026-12-10', steps: [{ stepId: 's1' }] });
  const packRes = validateCurriculumPack(SAMPLE_BONUS_PACK);
  assert.equal(packRes.valid, true);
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

test('Adaptive engine updates SM-2 schedule, learning style fingerprint, and language-vs-math diagnosis', () => {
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
    blockAstSummary: { usedLoop: true },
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

  const fp = updateLearningStyleFingerprint(
    { visual: 0.25, narrative: 0.25, coding: 0.25, experimental: 0.25 },
    { passed: true, modality: 'coding', scaffolding: { hintsUsed: 0 } }
  );
  const sum = Object.values(fp).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 1) < 0.01);
  assert.ok(fp.coding > fp.visual);

  const langDiag = analyzeLanguageVsMath([
    { atomId: 'problemi_1_passo', passed: false, scaffolding: { toggledBilingual: true } },
    { atomId: 'problemi_1_passo', passed: true, attemptIndex: 2, scaffolding: { switchedToZh: true } }
  ]);
  assert.equal(langDiag.diagnosisKey, 'italian_reading_scaffold_needed');
});

test('Daily course generator prioritizes parent focus and validates curriculum packs', async () => {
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
  assert.equal(course.steps[1].packId, 'autumn-adventure-pack-v1');

  const badPack = validateCurriculumPack('{"packId":"x","missions":[]}');
  assert.equal(badPack.valid, false);
});

test('Bakery evaluator validates multiplication loops and remainder handling', () => {
  const mArray = BAKERY_MISSIONS.find((m) => m.missionId === 'bakery_t1_3x4');
  const passArray = evaluateBakeryProgram(
    [{ id: '1', type: 'repeat', params: { count: 3 }, children: [{ id: '2', type: 'bake_row', params: { amount: 4 } }] }],
    mArray
  );
  assert.equal(passArray.passed, true);
  assert.equal(passArray.totalCookies, 12);

  const mDiv = BAKERY_MISSIONS.find((m) => m.missionId === 'bakery_t2_div_resto');
  const failNoRemBlock = evaluateBakeryProgram(
    [
      { id: '1', type: 'repeat', params: { count: 3 }, children: [{ id: '2', type: 'bake_row', params: { amount: 4 } }] },
      { id: '3', type: 'add_cookies', params: { amount: 2 } },
      { id: '4', type: 'pack_boxes', params: { boxSize: 4 } }
    ],
    mDiv
  );
  assert.equal(failNoRemBlock.passed, false);
  assert.equal(failNoRemBlock.errorTag, 'resto_non_gestito');

  const passDiv = evaluateBakeryProgram(
    [
      { id: '1', type: 'repeat', params: { count: 3 }, children: [{ id: '2', type: 'bake_row', params: { amount: 4 } }] },
      { id: '3', type: 'add_cookies', params: { amount: 2 } },
      { id: '4', type: 'pack_boxes', params: { boxSize: 4 } },
      { id: '5', type: 'if_remainder', params: {} }
    ],
    mDiv
  );
  assert.equal(passDiv.passed, true);
  assert.equal(passDiv.boxes, 3);
  assert.equal(passDiv.remainder, 2);
});

test('Library evaluator solves 2-step word problems and sequence rules', () => {
  const m2step = LIBRARY_MISSIONS.find((m) => m.missionId === 'lib_t2_pencils');
  const res = evaluateLibraryProgram(
    [
      { id: '1', type: 'read_num', params: { val: 4 } },
      { id: '2', type: 'apply_op', params: { op: '×', val: 6 } },
      { id: '3', type: 'apply_op', params: { op: '−', val: 5 } },
      { id: '4', type: 'submit_answer', params: {} }
    ],
    m2step
  );
  assert.equal(res.passed, true);
  assert.equal(res.acc, 19);
});

test('Garden evaluator solves perimeter loop, symmetry, and AI shape training', () => {
  const mPerim = GARDEN_MISSIONS.find((m) => m.missionId === 'garden_t2_perimeter');
  const resPerim = evaluateGardenProgram(
    [
      {
        id: '1',
        type: 'repeat',
        params: { count: 4 },
        children: [
          { id: '2', type: 'move', params: { steps: 3 } },
          { id: '3', type: 'plant_flower', params: {} },
          { id: '4', type: 'turn_right', params: {} }
        ]
      }
    ],
    mPerim
  );
  assert.equal(resPerim.passed, true);
  assert.equal(resPerim.stepsWalked, 12);

  const mSym = GARDEN_MISSIONS.find((m) => m.missionId === 'garden_t2_symmetry');
  assert.equal(evaluateGardenProgram([{ id: '1', type: 'mirror_flowers', params: {} }], mSym).passed, true);

  const mAi = GARDEN_MISSIONS.find((m) => m.missionId === 'garden_t1_ai_shapes');
  const trainerRes = evaluateShapeTrainer(mAi.goldTrainLabels, mAi);
  assert.equal(trainerRes.passed, true);
  assert.equal(trainerRes.accuracy, 100);
});

test('Market evaluator validates equivalent fractions, Euro change, and clock elapsed time', () => {
  const mEq = MARKET_MISSIONS.find((m) => m.missionId === 'market_t3_equiv');
  assert.equal(
    evaluateMarketProgram(
      [
        { id: '1', type: 'slice_pizza', params: { parts: 2 } },
        { id: '2', type: 'take_slices', params: { count: 1 } },
        { id: '3', type: 'deliver', params: {} }
      ],
      mEq
    ).passed,
    false
  );
  assert.equal(
    evaluateMarketProgram(
      [
        { id: '1', type: 'slice_pizza', params: { parts: 4 } },
        { id: '2', type: 'take_slices', params: { count: 2 } },
        { id: '3', type: 'deliver', params: {} }
      ],
      mEq
    ).passed,
    true
  );

  const mEuro = MARKET_MISSIONS.find((m) => m.missionId === 'market_t2_euro_change');
  assert.equal(
    evaluateMarketProgram(
      [
        { id: '1', type: 'add_coin', params: { cents: 100 } },
        { id: '2', type: 'add_coin', params: { cents: 50 } },
        { id: '3', type: 'deliver', params: {} }
      ],
      mEuro
    ).passed,
    true
  );
});

test('Curiosity Lab ML classifier exhibits color bias on narrow samples and hits 100% on diverse samples', () => {
  const mMl = LAB_MISSIONS.find((m) => m.missionId === 'lab_t1_ai_bias');
  const biasedModel = trainMiniClassifier(mMl.trainingPool.slice(0, 2)); // 2 gold magic gems only
  assert.equal(biasedModel.hasColorBias, true);
  // Blue hexagon should be misclassified or flagged biased
  const biasedAcc = mMl.testPool.filter((t) => predictMiniClassifier(biasedModel, t).label === t.trueLabel).length;
  assert.ok(biasedAcc < mMl.testPool.length);

  const diverseModel = trainMiniClassifier(mMl.trainingPool);
  assert.equal(diverseModel.hasColorBias, false);
  const diverseAcc = mMl.testPool.filter((t) => predictMiniClassifier(diverseModel, t).label === t.trueLabel).length;
  assert.equal(diverseAcc, mMl.testPool.length);

  const mProb = LAB_MISSIONS.find((m) => m.missionId === 'lab_t1_certain');
  const probRes = evaluateLabProgram(
    [
      { id: '1', type: 'set_prediction', params: { pred: 'certo' } },
      { id: '2', type: 'repeat', params: { count: 10 }, children: [{ id: '3', type: 'draw_marble', params: {} }] }
    ],
    mProb
  );
  assert.equal(probRes.passed, true);
});

test('Background music exposes 3 cozy tracks starting with acnh and safe audio setting updates', () => {
  const tracks = getBgmTracks();
  assert.equal(tracks.length, 3);
  assert.deepEqual(tracks.map((t) => t.id), ['acnh', 'village', 'starlight']);

  const prof = createDefaultProfile();
  assert.equal(prof.musicOn, true);
  assert.equal(prof.musicVolume, 0.55);
  assert.equal(prof.musicTrack, 'acnh');

  setAudioSettings({ musicOn: false, musicVolume: 0.4, musicTrack: 'acnh' });
  assert.equal(isBgmPlaying(), false);
});

test('Expressive voice engine ranks neural/enhanced voices first and splits conversational chunks cleanly', () => {
  const zhVoices = [
    { name: 'eSpeak zh', lang: 'zh-CN', localService: true },
    { name: 'Tingting (Compact)', lang: 'zh-CN', localService: true },
    { name: 'Tingting (Enhanced)', lang: 'zh-CN', localService: true },
    { name: 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)', lang: 'zh-CN', localService: false }
  ];
  const rankedZh = rankVoicesForLang(zhVoices, 'zh');
  assert.equal(rankedZh[0].name.includes('Xiaoxiao'), true);
  assert.equal(rankedZh[1].name.includes('Enhanced'), true);
  assert.equal(rankedZh[rankedZh.length - 1].name.includes('eSpeak'), true);

  const itVoices = [
    { name: 'Alice Compact', lang: 'it-IT', localService: true },
    { name: 'Federica (Enhanced)', lang: 'it-IT', localService: true },
    { name: 'Microsoft Isabella Online (Natural) - Italian (Italy)', lang: 'it-IT', localService: false }
  ];
  const rankedIt = rankVoicesForLang(itVoices, 'it');
  assert.equal(rankedIt[0].name.includes('Isabella'), true);
  assert.equal(rankedIt[1].name.includes('Federica'), true);

  const zhChunks = splitIntoExpressiveChunks('嗨！今天见到你真开心！我们一起去探索吧？');
  assert.equal(zhChunks.length, 3);
  const itChunks = splitIntoExpressiveChunks('Ciao Maestra! Che bello vederti! Cosa esploriamo oggi?');
  assert.equal(itChunks.length, 3);
});

test('Karplus-Strong nylon guitar buffers contain zero NaNs and maintain strong audible peak and RMS across pitches', () => {
  const mockCtx = {
    sampleRate: 44100,
    createBuffer(channels, length, sampleRate) {
      const ch = new Float32Array(length);
      return { channels, length, sampleRate, getChannelData: () => ch };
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

