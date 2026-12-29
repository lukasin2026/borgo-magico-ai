/**
 * Weekly Learning Analytics & Yumo-Style Chinese Report Generator
 * Computes 4-subject mastery, first-try accuracy, Italian independence rate,
 * mood correlation, weak sub-skills, and ≥80% season progression trigger.
 */

export const SUBJECTS = ['matematica', 'logica', 'scienze', 'arte'];

const SUBJECT_ZH = {
  matematica: '数学',
  logica: '逻辑与 AI',
  scienze: '科学',
  arte: '艺术'
};

const MOOD_ZH = {
  curiosa: '好奇满满',
  calma: '平静放松',
  stanca: '有点累'
};

function asMs(ts) {
  const n = Date.parse(ts);
  return Number.isFinite(n) ? n : 0;
}

export function computeSubSkillMetrics(events = []) {
  const buckets = {};
  for (const ev of events) {
    const key = ev.subSkill || ev.atomId;
    if (!key) continue;
    if (!buckets[key]) buckets[key] = [];
    buckets[key].push(ev);
  }
  const out = {};
  for (const [k, items] of Object.entries(buckets)) {
    const total = items.length;
    const firstTry = items.filter((e) => e.firstTrySuccess ?? (e.passed && (e.attemptIndex || 1) === 1)).length;
    const zhHints = items.filter((e) => e.usedChineseHint || e.scaffolding?.switchedToZh || e.scaffolding?.toggledBilingual).length;
    const thinkVals = items
      .map((e) => Number(e.thinkingTimeMs ?? e.totalDurationMs))
      .filter((v) => Number.isFinite(v) && v > 0);
    out[k] = {
      subSkill: k,
      subject: items[0].subject || 'matematica',
      attempts: total,
      firstTryRatePct: total ? Math.round((firstTry / total) * 100) : 0,
      hintRatePct: total ? Math.round((zhHints / total) * 100) : 0,
      avgThinkingMs: thinkVals.length ? Math.round(thinkVals.reduce((a, b) => a + b, 0) / thinkVals.length) : 0
    };
  }
  return out;
}

export function computeItalianIndependence(events = []) {
  if (!events.length) {
    return { total: 0, independentCount: 0, independencePct: 0 };
  }
  const independentCount = events.filter(
    (e) => !(e.usedChineseHint || e.scaffolding?.switchedToZh || e.scaffolding?.toggledBilingual)
  ).length;
  return {
    total: events.length,
    independentCount,
    independencePct: Math.round((independentCount / events.length) * 100)
  };
}

function summarizeSubjectWindow(events = [], totalLessonsBySubject = {}) {
  const res = {};
  for (const subj of SUBJECTS) {
    const rows = events.filter((e) => e.subject === subj);
    const uniquePassed = new Set(rows.filter((e) => e.passed).map((e) => e.lessonId || e.missionId)).size;
    const total = rows.length;
    const firstTry = rows.filter((e) => e.firstTrySuccess ?? (e.passed && (e.attemptIndex || 1) === 1)).length;
    const indep = computeItalianIndependence(rows);
    res[subj] = {
      attempts: total,
      completedUnique: uniquePassed,
      catalogTotal: totalLessonsBySubject[subj] || 0,
      firstTryRatePct: total ? Math.round((firstTry / total) * 100) : null,
      independencePct: total ? indep.independencePct : null
    };
  }
  return res;
}

export function computeWeeklyReport({
  events = [],
  sessions = [],
  creations = [],
  lessons = [],
  completedLessons = [],
  nowDate = new Date(),
  seasonThresholdPct = 80
}) {
  const nowMs = nowDate instanceof Date ? nowDate.getTime() : Date.parse(nowDate);
  const dayMs = 86400000;
  const weekStartMs = nowMs - 7 * dayMs;
  const prevStartMs = nowMs - 14 * dayMs;

  const thisWeekEvents = events.filter((e) => asMs(e.timestamp) >= weekStartMs && asMs(e.timestamp) <= nowMs);
  const prevWeekEvents = events.filter((e) => asMs(e.timestamp) >= prevStartMs && asMs(e.timestamp) < weekStartMs);
  const thisWeekSessions = sessions.filter((s) => asMs(s.startedAt) >= weekStartMs && asMs(s.startedAt) <= nowMs);
  const thisWeekCreations = creations.filter((c) => asMs(c.timestamp) >= weekStartMs && asMs(c.timestamp) <= nowMs);

  const totalBySubject = {};
  for (const subj of SUBJECTS) totalBySubject[subj] = lessons.filter((l) => l.subject === subj).length;

  const thisWeekIndep = computeItalianIndependence(thisWeekEvents);
  const prevWeekIndep = computeItalianIndependence(prevWeekEvents);

  const firstTryThis = thisWeekEvents.length
    ? Math.round((thisWeekEvents.filter((e) => e.firstTrySuccess ?? (e.passed && (e.attemptIndex || 1) === 1)).length / thisWeekEvents.length) * 100)
    : 0;
  const firstTryPrev = prevWeekEvents.length
    ? Math.round((prevWeekEvents.filter((e) => e.firstTrySuccess ?? (e.passed && (e.attemptIndex || 1) === 1)).length / prevWeekEvents.length) * 100)
    : 0;

  const g3Lessons = lessons.filter((l) => (l.grade || 3) === 3);
  const g3Completed = new Set(completedLessons.filter((id) => g3Lessons.some((l) => l.lessonId === id))).size;
  const seasonCompletionPct = g3Lessons.length ? Math.round((g3Completed / g3Lessons.length) * 1000) / 10 : 0;

  const allSubSkillStats = Object.values(computeSubSkillMetrics(thisWeekEvents.length ? thisWeekEvents : events));
  const weakSubSkills = [...allSubSkillStats]
    .sort((a, b) => a.firstTryRatePct - b.firstTryRatePct || b.hintRatePct - a.hintRatePct)
    .slice(0, 3);

  const strongSubSkills = [...allSubSkillStats]
    .sort((a, b) => b.firstTryRatePct - a.firstTryRatePct)
    .slice(0, 2);

  const moodCounts = { curiosa: 0, calma: 0, stanca: 0 };
  for (const s of thisWeekSessions) {
    if (s.mood && moodCounts[s.mood] !== undefined) moodCounts[s.mood] += 1;
  }

  const totalActiveMins = Math.round(
    thisWeekEvents.reduce((acc, e) => acc + (Number(e.totalDurationMs || e.thinkingTimeMs) || 35000), 0) / 60000
  );

  return {
    generatedAt: new Date(nowMs).toISOString(),
    periodStart: new Date(weekStartMs).toISOString().slice(0, 10),
    periodEnd: new Date(nowMs).toISOString().slice(0, 10),
    thisWeekCount: thisWeekEvents.length,
    prevWeekCount: prevWeekEvents.length,
    activeMinutes: totalActiveMins,
    creationsCount: thisWeekCreations.length,
    totalCreationsAllTime: creations.length,
    firstTryPct: firstTryThis,
    firstTryDelta: prevWeekEvents.length ? firstTryThis - firstTryPrev : null,
    italianIndependencePct: thisWeekIndep.independencePct,
    independenceDelta: prevWeekEvents.length ? thisWeekIndep.independencePct - prevWeekIndep.independencePct : null,
    subjectStats: summarizeSubjectWindow(thisWeekEvents, totalBySubject),
    allTimeSubjectStats: summarizeSubjectWindow(events, totalBySubject),
    strongSubSkills,
    weakSubSkills,
    moodCounts,
    seasonCompleted: g3Completed,
    seasonTotal: g3Lessons.length,
    seasonCompletionPct,
    needsNewSeason: seasonCompletionPct >= seasonThresholdPct
  };
}

export function buildWeeklyMarkdownReport(report, label = '探索岛小老师') {
  const lines = [];
  lines.push(`# ${label} · 四科认知与好奇心周报（${report.periodStart} ~ ${report.periodEnd}）`);
  lines.push('');
  lines.push(
    `本周共完成 **${report.thisWeekCount}** 次互动闯关（预计专注 **${Math.max(1, report.activeMinutes)}** 分钟），产出 **${report.creationsCount}** 幅自由创作/艺术作品。`
  );
  lines.push(
    `本季（三年级核心）总进度：**${report.seasonCompleted} / ${report.seasonTotal}（${report.seasonCompletionPct}%）**${report.needsNewSeason ? ' — 已达 ≥80%，建议解锁/生成下一季新课包！' : ''}`
  );
  lines.push('');

  lines.push('## 一、本周优点与亮点');
  if (report.thisWeekCount === 0) {
    lines.push('- 本周刚开始热身，还没有完成新的挑战。周末可以和 Lumi/Mochi 一起玩 2–3 个轻松的小实验哦！');
  } else {
    lines.push(`- 首次独立答对率：**${report.firstTryPct}%**${report.firstTryDelta !== null ? `（较上周 ${report.firstTryDelta >= 0 ? '+' : ''}${report.firstTryDelta}%）` : ''}。`);
    if (report.strongSubSkills.length) {
      lines.push(`- 表现最亮眼的能力项：${report.strongSubSkills.map((s) => `\`${s.subSkill}\`（${s.firstTryRatePct}%）`).join('、')}。`);
    }
    if (report.creationsCount > 0) {
      lines.push(`- 好奇心与创造力爆棚，本周共保存 **${report.creationsCount}** 幅创作室/艺术作品。`);
    }
  }
  lines.push('');

  lines.push('## 二、四大学科与意大利语独立审题');
  for (const subj of SUBJECTS) {
    const st = report.subjectStats[subj];
    const allSt = report.allTimeSubjectStats[subj];
    lines.push(
      `- **${SUBJECT_ZH[subj]}**：本周练习 ${st.attempts} 次，首次正确率 ${st.firstTryRatePct ?? '—'}%，累计完成 ${allSt.completedUnique}/${allSt.catalogTotal} 关`
    );
  }
  lines.push(
    `- **意大利语独立审题率（未点中文提示）**：**${report.italianIndependencePct}%**${report.independenceDelta !== null ? `（较上周 ${report.independenceDelta >= 0 ? '+' : ''}${report.independenceDelta}%）` : ''}`
  );
  lines.push('');

  const moodParts = Object.entries(report.moodCounts)
    .filter(([, c]) => c > 0)
    .map(([k, c]) => `${MOOD_ZH[k]} ${c} 次`);
  if (moodParts.length) {
    lines.push('## 三、课前情绪与专注状态');
    lines.push(`- 本周签到状态：${moodParts.join(' / ')}。`);
    lines.push('');
  }

  lines.push('## 四、薄弱点与下周微目标');
  if (!report.weakSubSkills.length) {
    lines.push('- 建议下周均衡体验 Matematica、Logica、Scienze 和 Arte 各 2 关，积累第一份完整的对比画像。');
  } else {
    report.weakSubSkills.slice(0, 2).forEach((w, idx) => {
      lines.push(`${idx + 1}. **强化 \`${w.subSkill}\`（${SUBJECT_ZH[w.subject] || w.subject}）**：本周首次答对率 ${w.firstTryRatePct}%，中文提示使用率 ${w.hintRatePct}%。建议下周先鼓励她“大声猜想一次”，再动手验证。`);
    });
  }
  return lines.join('\n');
}
