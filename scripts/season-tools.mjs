#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const VALID_SUBJECTS = new Set(['matematica', 'logica', 'scienze', 'arte']);
const VALID_WIDGETS = new Set([
  'choice_cards', 'keypad', 'ten_frame', 'array_builder', 'place_value',
  'pizza_fraction', 'euro_tray', 'clock_dial', 'grid_tap', 'match_pairs',
  'order_steps', 'color_mixer', 'mosaic_grid', 'mirror_draw',
  'predict_experiment', 'ai_shape_trainer', 'ai_ml_gems'
]);
const FORBIDDEN_G3_RE = /÷|divisione|resto nella divisione|blockeditor|ciclo_ripeti|编程|积木|除法|余数/i;

async function loadBuiltin() {
  const mod = await import(pathToFileURL(path.join(ROOT, 'src/data/season_1.js')).href);
  return mod.SEASON_1_DATA;
}

function validateLesson(l, seenIds, errors, warnings) {
  if (!l.lessonId) { errors.push('Missing lessonId'); return; }
  if (seenIds.has(l.lessonId)) errors.push(`Duplicate lessonId: ${l.lessonId}`);
  seenIds.add(l.lessonId);
  if (!VALID_SUBJECTS.has(l.subject)) errors.push(`${l.lessonId}: invalid subject ${l.subject}`);
  if (l.grade !== 3 && l.grade !== 4) errors.push(`${l.lessonId}: grade must be 3 or 4`);
  if (!l.titleIt || !l.titleZh) errors.push(`${l.lessonId}: missing bilingual title`);
  for (const k of ['step1', 'step2']) {
    const s = l[k];
    if (!s || !VALID_WIDGETS.has(s.widget)) errors.push(`${l.lessonId}.${k}: invalid widget ${s?.widget}`);
    if (!s?.promptIt || !s?.promptZh) errors.push(`${l.lessonId}.${k}: missing bilingual prompt`);
    if (s?.widget === 'choice_cards') {
      if (!Array.isArray(s.options) || s.options.length < 2) errors.push(`${l.lessonId}.${k}: choice_cards needs >=2 options`);
      if (!s.options?.some((o) => String(o.id) === String(s.answer))) errors.push(`${l.lessonId}.${k}: answer ${s.answer} not in options`);
    }
  }
  if (!l.studio?.promptIt || !l.studio?.promptZh) warnings.push(`${l.lessonId}: missing studio prompt`);
  if (l.grade === 3) {
    const txt = JSON.stringify(l);
    if (FORBIDDEN_G3_RE.test(txt)) {
      errors.push(`${l.lessonId}: Grade 3 lesson violates zero-coding / zero-division rule`);
    }
  }
}

async function main() {
  const cmd = process.argv[2] || 'validate';
  const data = await loadBuiltin();

  if (cmd === 'manifest') {
    const bySubj = {};
    for (const l of data.lessons) {
      const k = `${l.grade}:${l.subject}`;
      bySubj[k] = (bySubj[k] || 0) + 1;
    }
    console.log(JSON.stringify({
      seasonNumber: data.seasonNumber,
      totalUnits: data.units.length,
      totalLessons: data.lessons.length,
      grade3Count: data.lessons.filter((l) => l.grade === 3).length,
      grade4Count: data.lessons.filter((l) => l.grade === 4).length,
      byGradeSubject: bySubj
    }, null, 2));
    return;
  }

  const targetLessons = [...data.lessons];
  if (process.argv[3]) {
    const ext = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
    if (Array.isArray(ext.lessons)) targetLessons.push(...ext.lessons);
  }

  const errors = [];
  const warnings = [];
  const seen = new Set();
  for (const l of targetLessons) validateLesson(l, seen, errors, warnings);

  console.log(JSON.stringify({
    lessonsChecked: targetLessons.length,
    errors: errors.length,
    warnings: warnings.length,
    errorDetails: errors,
    warningDetails: warnings
  }, null, 2));
  if (errors.length) process.exit(1);
}

main();
