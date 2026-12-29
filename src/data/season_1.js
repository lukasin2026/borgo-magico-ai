import { SEASON_1_G3_UNITS, SEASON_1_G3_LESSONS } from './season_1_g3.js';
import { SEASON_1_G4_UNITS, SEASON_1_G4_LESSONS } from './season_1_g4.js';

export const SEASON_1_DATA = {
  seasonNumber: 1,
  version: '2.0',
  titleIt: 'Stagione 1 · Isola delle Scoperte',
  titleZh: '第一季 · 探索岛四季奇遇',
  units: [...SEASON_1_G3_UNITS, ...SEASON_1_G4_UNITS],
  lessons: [...SEASON_1_G3_LESSONS, ...SEASON_1_G4_LESSONS]
};

export function getBuiltinLessons({ includeGrade4 = false } = {}) {
  return SEASON_1_DATA.lessons.filter((l) => includeGrade4 || l.grade === 3);
}

export function getBuiltinUnits({ includeGrade4 = false } = {}) {
  return SEASON_1_DATA.units.filter((u) => includeGrade4 || u.grade === 3);
}

export function getAllLessonsWithPacks(packs = [], { includeGrade4 = false } = {}) {
  const base = getBuiltinLessons({ includeGrade4 });
  const extra = (packs || [])
    .filter((p) => p && p.enabled !== false && Array.isArray(p.lessons))
    .flatMap((p) =>
      p.lessons
        .filter((l) => includeGrade4 || (l.grade || 3) === 3)
        .map((l) => ({ ...l, fromPack: p.titleIt || p.packId, packId: p.packId }))
    );
  return [...base, ...extra];
}

export function getUnitsWithPacks(subjectFilter = 'all', packs = [], { includeGrade4 = false } = {}) {
  const units = [...getBuiltinUnits({ includeGrade4 })];
  const extraPacks = (packs || []).filter((p) => p && p.enabled !== false && Array.isArray(p.lessons) && p.lessons.length);
  for (const p of extraPacks) {
    const relevant = p.lessons.filter((l) => includeGrade4 || (l.grade || 3) === 3);
    if (relevant.length) {
      units.push({
        unitId: `pack_${p.packId}`,
        subject: relevant[0].subject || 'matematica',
        grade: relevant[0].grade || 3,
        isPack: true,
        packId: p.packId,
        titleIt: `📦 ${p.titleIt || p.packId}`,
        titleZh: `📦 ${p.titleZh || p.titleIt || p.packId}`
      });
    }
  }
  if (subjectFilter && subjectFilter !== 'all') {
    return units.filter((u) => u.subject === subjectFilter);
  }
  return units;
}
