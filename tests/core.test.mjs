import test from 'node:test';
import assert from 'node:assert/strict';

import { DICT } from '../src/i18n.js';
import { createDatabaseClient, createDefaultProfile, STORES } from '../src/db.js';
import { SEASON_1_DATA, getBuiltinLessons } from '../src/data/season_1.js';
import { CURIOSITY_CARDS_V2, SUBJECT_ORDER } from '../src/data/curriculum.js';
import { computeWeeklyReport, buildWeeklyMarkdownReport, computeItalianIndependence } from '../src/analytics.js';
import { evaluateWidgetAnswer, trainMiniGemClassifier } from '../src/components/InteractiveWidgets.js';
import {
  getBgmTracks,
  splitIntoExpressiveChunks,
  rankVoicesForLang,
  getAudioDiagnostics,
  getNylonGuitarBuffer
} from '../src/audio.js';

test('i18n IT and ZH dictionaries maintain strict key parity', () => {
  const itKeys = Object.keys(DICT.it).sort();
  const zhKeys = Object.keys(DICT.zh).sort();
  assert.deepEqual(itKeys, zhKeys);
});

test('Season 1 has 64 lessons (48 Grade 3 zero-coding/zero-division + 16 opt-in Grade 4)', () => {
  const all = SEASON_1_DATA.lessons;
  assert.equal(all.length, 64);

  const g3 = getBuiltinLessons({ includeGrade4: false });
  const g4 = all.filter((l) => l.grade === 4);
  assert.equal(g3.length, 48);
  assert.equal(g4.length, 16);
  assert.equal(CURIOSITY_CARDS_V2.length, 16);

  // Confirm 4-subject breakdown in Grade 3
  assert.equal(g3.filter((l) => l.subject === 'matematica').length, 14);
  assert.equal(g3.filter((l) => l.subject === 'logica').length, 12);
  assert.equal(g3.filter((l) => l.subject === 'scienze').length, 11);
  assert.equal(g3.filter((l) => l.subject === 'arte').length, 11);

  const forbidden = /÷|divisione|blockeditor|ciclo_ripeti|编程|积木|除法|余数/i;
  for (const l of g3) {
    assert.equal(forbidden.test(JSON.stringify(l)), false, `Forbidden term in Grade 3 lesson ${l.lessonId}`);
    assert.ok(SUBJECT_ORDER.includes(l.subject));
    assert.ok(l.step1 && l.step2 && l.studio);
  }
});

test('9-store IndexedDB fallback persists creations & sessions and hydrates legacy profiles', async () => {
  assert.equal(STORES.length, 9);
  const def = createDefaultProfile();
  assert.equal(def.grade4Unlocked, false);
  assert.equal(def.economy.coins, 40);

  const testDb = createDatabaseClient({ forceMemory: true });
  await testDb.initDB();

  await testDb.logLearningEvent({ lessonId: 'm3_01', subject: 'matematica', grade: 3, subSkill: 'calcolo_mentale', passed: true, firstTrySuccess: true });
  await testDb.saveCreation({ creationId: 'art_test_1', lessonId: 'a3_01', subject: 'arte', titleIt: 'Verde', titleZh: '绿色', dataUrl: 'data:image/png;base64,abc' });
  await testDb.saveSession({ sessionId: 'sess_test_1', mood: 'curiosa', lessonsCount: 2 });

  const snap = await testDb.exportFullSnapshot();
  assert.equal(snap.snapshotVersion, 2);
  assert.equal(snap.learning_events.length, 1);
  assert.equal(snap.creations.length, 1);
  assert.equal(snap.sessions.length, 1);

  await testDb.resetDatabase();
  assert.equal((await testDb.getAllCreations()).length, 0);
  await testDb.importFullSnapshot(snap);
  assert.equal((await testDb.getAllCreations()).length, 1);
  assert.equal((await testDb.getAllSessions()).length, 1);
});

test('Weekly analytics computes Italian independence, week-over-week deltas, >=80% trigger, and Chinese Markdown report', () => {
  const now = new Date('2026-12-29T12:00:00Z');
  const dDaysAgo = (d) => new Date(now.getTime() - d * 86400000).toISOString();

  const events = [
    { timestamp: dDaysAgo(1), lessonId: 'm3_01', subject: 'matematica', grade: 3, subSkill: 'calcolo_mentale', passed: true, firstTrySuccess: true, usedChineseHint: false, totalDurationMs: 40000 },
    { timestamp: dDaysAgo(2), lessonId: 'a3_01', subject: 'arte', grade: 3, subSkill: 'colori_primari_secondari', passed: true, firstTrySuccess: false, usedChineseHint: true, totalDurationMs: 60000 },
    { timestamp: dDaysAgo(10), lessonId: 'l3_01', subject: 'logica', grade: 3, subSkill: 'sequenze_visive', passed: true, firstTrySuccess: false, usedChineseHint: true, totalDurationMs: 50000 }
  ];
  const sessions = [{ startedAt: dDaysAgo(1), mood: 'curiosa' }];
  const creations = [{ timestamp: dDaysAgo(1), creationId: 'c1', subject: 'arte' }];
  const g3 = getBuiltinLessons({ includeGrade4: false });
  const completedIds = g3.slice(0, 39).map((l) => l.lessonId); // 39/48 = 81.3%

  const indep = computeItalianIndependence(events.slice(0, 2));
  assert.equal(indep.independencePct, 50);

  const report = computeWeeklyReport({ events, sessions, creations, lessons: g3, completedLessons: completedIds, nowDate: now });
  assert.equal(report.thisWeekCount, 2);
  assert.equal(report.prevWeekCount, 1);
  assert.equal(report.firstTryPct, 50);
  assert.equal(report.firstTryDelta, 50);
  assert.equal(report.italianIndependencePct, 50);
  assert.equal(report.creationsCount, 1);
  assert.equal(report.needsNewSeason, true);

  const md = buildWeeklyMarkdownReport(report, 'Tester');
  assert.ok(md.includes('本周优点与亮点'));
  assert.ok(md.includes('意大利语独立审题率'));
  assert.ok(md.includes('≥80%'));
});

test('All interactive widgets evaluate accurately across Matematica, Logica, Scienze, Arte, and AI labs', () => {
  assert.equal(evaluateWidgetAnswer({ widget: 'choice_cards', answer: '42' }, { selected: '42' }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'keypad', target: 35 }, { inputValue: '35' }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'ten_frame', prefilled: 6, targetTotal: 10 }, { filled: [6, 7, 8, 9] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'array_builder', rows: 3, perRow: 4 }, { rows: 4, perRow: 3 }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'place_value', target: 245 }, { h: 2, da: 4, u: 5 }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'pizza_fraction', targetNum: 2, targetDen: 4, allowEquiv: true, forbidDen: 2 }, { denominator: 6, selectedIndices: [0, 2, 4] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'euro_tray', targetCents: 125 }, { coins: [100, 20, 5] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'clock_dial', targetAddMin: 45 }, { addedMinutes: 45 }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'grid_tap', targets: ['3,2'] }, { planted: ['3,2'] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'match_pairs', pairs: [{ left: 'A', right: '1' }, { left: 'B', right: '2' }] }, { matched: { A: '1', B: '2' } }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'order_steps', correctOrder: ['a', 'b', 'c'] }, { order: ['a', 'b', 'c'] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'color_mixer', target: 'green' }, { mixed: ['yellow', 'blue'] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'mosaic_grid', minCells: 3 }, { cells: { 0: '#FF4B4B', 1: '#FFC800', 2: '#1CB0F6' } }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'mirror_draw', minPainted: 2 }, { painted: ['0,0', '1,1'] }).passed, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'predict_experiment', expected: 'certo', minDraws: 10 }, { prediction: 'certo', drawCount: 10 }).passed, true);
  assert.equal(
    evaluateWidgetAnswer(
      { widget: 'ai_shape_trainer', trainingItems: [{ id: 's1' }, { id: 's2' }], goldTrainLabels: { s1: 'tri', s2: 'sq' } },
      { assignments: { s1: 'tri', s2: 'sq' } }
    ).passed,
    true
  );

  // Bias detection on ML gems
  const biased = trainMiniGemClassifier([{ id: 'g1', color: 'gold', sides: 4, label: 'magic' }, { id: 'g2', color: 'gold', sides: 6, label: 'magic' }]);
  assert.equal(biased.hasColorBias, true);
  assert.equal(evaluateWidgetAnswer({ widget: 'ai_ml_gems' }, { selectedIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'], tested: true }).passed, true);
});

test('Audio engine preserves BGM tracks, voice ranking, and finite Karplus-Strong guitar buffers', () => {
  assert.deepEqual(getBgmTracks().map((t) => t.id), ['acnh', 'village', 'starlight']);
  assert.equal(splitIntoExpressiveChunks('Brava! Ora proviamo 3 x 4.', 'it').length, 2);
  assert.equal(rankVoicesForLang([{ name: 'Tingting', lang: 'zh-CN' }, { name: 'Microsoft Xiaoxiao', lang: 'zh-CN' }], 'zh')[0].name, 'Microsoft Xiaoxiao');
  assert.equal(getAudioDiagnostics().hasNaN, false);

  const mockCtx = {
    sampleRate: 44100,
    createBuffer(channels, length, sampleRate) {
      const ch = new Float32Array(length);
      return { sampleRate, length, numberOfChannels: channels, getChannelData: () => ch };
    }
  };
  for (const midi of [57, 60, 64, 67, 71]) {
    const data = getNylonGuitarBuffer(mockCtx, midi).getChannelData(0);
    let peak = 0;
    for (let i = 0; i < data.length; i += 1) {
      assert.equal(Number.isFinite(data[i]), true);
      if (Math.abs(data[i]) > peak) peak = Math.abs(data[i]);
    }
    assert.ok(peak >= 0.5);
  }
});
