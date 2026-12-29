/**
 * Borgo Magico AI (3ª–4ª Primaria) — Google Apps Script Cloud Sync & Sunday Weekly Report
 * Zero PII template: fill in YOUR own private Drive folder IDs, secret token, and emails
 * inside Google Apps Script only (never commit real values to a public GitHub repository).
 */

const ROOT_FOLDER_ID = 'YOUR_ROOT_FOLDER_ID';
const SESSIONS_FOLDER_ID = 'YOUR_SESSIONS_FOLDER_ID';
const ART_FOLDER_ID = 'YOUR_ART_PORTFOLIO_FOLDER_ID';
const PACKS_FOLDER_ID = 'YOUR_PACKS_FOLDER_ID';
const REPORTS_FOLDER_ID = 'YOUR_REPORTS_FOLDER_ID';

const SYNC_TOKEN = 'YOUR_SECRET_SYNC_TOKEN';
const REPORT_RECIPIENTS = ''; // optional: 'parent1@example.com,parent2@example.com'
const TIMEZONE = 'Europe/Rome';
const SEASON_THRESHOLD_PCT = 80;

const PROP_SHEET_ID = 'BM_ANALYTICS_SHEET_ID';

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function setupDatabase() {
  const props = PropertiesService.getScriptProperties();
  let sheetId = props.getProperty(PROP_SHEET_ID);
  let ss;
  if (sheetId) {
    try { ss = SpreadsheetApp.openById(sheetId); } catch (e) { ss = null; }
  }
  if (!ss) {
    ss = SpreadsheetApp.create('Borgo_Magico_Learning_Analytics');
    props.setProperty(PROP_SHEET_ID, ss.getId());
    if (ROOT_FOLDER_ID && ROOT_FOLDER_ID !== 'YOUR_ROOT_FOLDER_ID') {
      try {
        const f = DriveApp.getFileById(ss.getId());
        DriveApp.getFolderById(ROOT_FOLDER_ID).addFile(f);
      } catch (e) {}
    }
  }
  ensureSheet_(ss, 'Attempts', [
    'timestamp', 'eventId', 'lessonId', 'seasonNumber', 'subject', 'grade',
    'subSkill', 'firstTrySuccess', 'usedChineseHint', 'thinkingTimeMs', 'totalDurationMs', 'mood', 'starsEarned'
  ]);
  ensureSheet_(ss, 'Sessions', ['sessionId', 'startedAt', 'endedAt', 'mood', 'lessonsCount']);
  ensureSheet_(ss, 'Creations', ['timestamp', 'creationId', 'lessonId', 'subject', 'titleIt', 'titleZh', 'noteText', 'driveUrl']);
  ensureSheet_(ss, 'Weekly_Log', ['generatedAt', 'periodStart', 'periodEnd', 'attempts', 'firstTryPct', 'italianIndepPct', 'creationsCount', 'seasonPct', 'reportUrl']);
  return ss;
}

function ensureSheet_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sh;
}

function installWeeklyReportTrigger() {
  setupDatabase();
  const existing = ScriptApp.getProjectTriggers();
  for (const t of existing) {
    if (t.getHandlerFunction() === 'generateAndSendWeeklyReport') ScriptApp.deleteTrigger(t);
  }
  // Every Sunday at ~20:30 Europe/Rome
  ScriptApp.newTrigger('generateAndSendWeeklyReport')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.SUNDAY)
    .atHour(20)
    .nearMinute(30)
    .inTimezone(TIMEZONE)
    .create();
}

function doGet() {
  return jsonOut_({ ok: true, service: 'Borgo Magico AI Analytics Hub', time: new Date().toISOString() });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    if (body.token !== SYNC_TOKEN) return jsonOut_({ ok: false, error: 'Unauthorized' });

    const ss = setupDatabase();
    if (body.action === 'ping') {
      return jsonOut_({ ok: true, sheetId: ss.getId(), time: new Date().toISOString() });
    }

    if (body.action === 'sync_batch') {
      const attemptSh = ss.getSheetByName('Attempts');
      const existingEvs = new Set(attemptSh.getDataRange().getValues().slice(1).map((r) => String(r[1])));
      for (const a of (body.attempts || [])) {
        if (existingEvs.has(String(a.eventId))) continue;
        attemptSh.appendRow([
          a.timestamp || new Date().toISOString(),
          a.eventId,
          a.lessonId || '',
          a.seasonNumber || 1,
          a.subject || '',
          a.grade || 3,
          a.subSkill || '',
          Boolean(a.firstTrySuccess),
          Boolean(a.usedChineseHint),
          Number(a.thinkingTimeMs) || 0,
          Number(a.totalDurationMs) || 0,
          a.mood || '',
          Number(a.starsEarned) || 1
        ]);
      }

      const sessSh = ss.getSheetByName('Sessions');
      const existingSess = new Set(sessSh.getDataRange().getValues().slice(1).map((r) => String(r[0])));
      for (const s of (body.sessions || [])) {
        if (existingSess.has(String(s.sessionId))) continue;
        sessSh.appendRow([s.sessionId, s.startedAt || '', s.endedAt || '', s.mood || '', Number(s.lessonsCount) || 0]);
      }

      const artSh = ss.getSheetByName('Creations');
      const existingArt = new Set(artSh.getDataRange().getValues().slice(1).map((r) => String(r[1])));
      for (const c of (body.creations || [])) {
        if (existingArt.has(String(c.creationId))) continue;
        let driveUrl = '';
        if (c.dataUrl && c.dataUrl.indexOf('base64,') >= 0 && ART_FOLDER_ID !== 'YOUR_ART_PORTFOLIO_FOLDER_ID') {
          try {
            const b64 = c.dataUrl.split('base64,')[1];
            const blob = Utilities.newBlob(Utilities.base64Decode(b64), 'image/png', c.creationId + '.png');
            const f = DriveApp.getFolderById(ART_FOLDER_ID).createFile(blob);
            driveUrl = f.getUrl();
          } catch (err) {}
        }
        artSh.appendRow([c.timestamp || '', c.creationId, c.lessonId || '', c.subject || '', c.titleIt || '', c.titleZh || '', c.noteText || '', driveUrl]);
      }

      // Archive compact batch snapshot
      if (SESSIONS_FOLDER_ID && SESSIONS_FOLDER_ID !== 'YOUR_SESSIONS_FOLDER_ID') {
        try {
          const fname = 'sync_' + Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd_HH-mm-ss') + '.json';
          const safeBatch = { sentAt: body.sentAt, profile: body.profile, attemptsCount: (body.attempts || []).length };
          DriveApp.getFolderById(SESSIONS_FOLDER_ID).createFile(fname, JSON.stringify(safeBatch, null, 2), MimeType.PLAIN_TEXT);
        } catch (err) {}
      }

      const packs = loadCustomPacks_();
      return jsonOut_({ ok: true, packs });
    }

    if (body.action === 'send_weekly_report') {
      const reportUrl = generateAndSendWeeklyReport();
      return jsonOut_({ ok: true, reportUrl });
    }

    return jsonOut_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err.message || err) });
  }
}

function loadCustomPacks_() {
  const out = [];
  if (!PACKS_FOLDER_ID || PACKS_FOLDER_ID === 'YOUR_PACKS_FOLDER_ID') return out;
  try {
    const files = DriveApp.getFolderById(PACKS_FOLDER_ID).getFilesByType(MimeType.PLAIN_TEXT);
    while (files.hasNext()) {
      const f = files.next();
      if (!f.getName().endsWith('.json')) continue;
      try {
        const parsed = JSON.parse(f.getBlob().getDataAsString('UTF-8'));
        if (parsed && parsed.packId && Array.isArray(parsed.lessons)) out.push(parsed);
      } catch (e) {}
    }
  } catch (e) {}
  return out;
}

function generateAndSendWeeklyReport() {
  const ss = setupDatabase();
  const attempts = ss.getSheetByName('Attempts').getDataRange().getValues().slice(1);
  const creations = ss.getSheetByName('Creations').getDataRange().getValues().slice(1);
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 86400000);
  const prevAgo = new Date(now.getTime() - 14 * 86400000);

  const inRange = (ts, from, to) => {
    const d = new Date(ts);
    return d >= from && d <= to;
  };
  const tw = attempts.filter((r) => inRange(r[0], weekAgo, now));
  const pw = attempts.filter((r) => inRange(r[0], prevAgo, weekAgo));
  const twArt = creations.filter((r) => inRange(r[0], weekAgo, now));

  const ft = tw.length ? Math.round((tw.filter((r) => r[7] === true || r[7] === 'TRUE').length / tw.length) * 100) : 0;
  const indep = tw.length ? Math.round((tw.filter((r) => !(r[8] === true || r[8] === 'TRUE')).length / tw.length) * 100) : 0;
  const uniqueG3 = new Set(attempts.filter((r) => Number(r[5]) === 3).map((r) => String(r[2]))).size;
  const seasonPct = Math.round((uniqueG3 / 48) * 1000) / 10;

  const pStart = Utilities.formatDate(weekAgo, TIMEZONE, 'yyyy-MM-dd');
  const pEnd = Utilities.formatDate(now, TIMEZONE, 'yyyy-MM-dd');

  const lines = [
    '# 探索岛 · 四科认知与好奇心周报（' + pStart + ' ~ ' + pEnd + '）',
    '',
    '- 本周完成闯关：**' + tw.length + '** 次（上周 ' + pw.length + ' 次）',
    '- 首次独立答对率：**' + ft + '%**',
    '- 意大利语独立审题率：**' + indep + '%**',
    '- 本周艺术与创作作品：**' + twArt.length + '** 幅',
    '- Season 1（3年级核心 48 关）进度：**' + uniqueG3 + ' / 48 (' + seasonPct + '%)**' + (seasonPct >= SEASON_THRESHOLD_PCT ? ' — 已达 ≥80%，建议生成 Season 2！' : '')
  ];

  const md = lines.join('\n');
  let reportUrl = '';
  if (REPORTS_FOLDER_ID && REPORTS_FOLDER_ID !== 'YOUR_REPORTS_FOLDER_ID') {
    const file = DriveApp.getFolderById(REPORTS_FOLDER_ID).createFile('Weekly_Report_' + pEnd + '_ZH.md', md, MimeType.PLAIN_TEXT);
    reportUrl = file.getUrl();
  }

  ss.getSheetByName('Weekly_Log').appendRow([now.toISOString(), pStart, pEnd, tw.length, ft, indep, twArt.length, seasonPct, reportUrl]);

  if (REPORT_RECIPIENTS && REPORT_RECIPIENTS.indexOf('@') > 0) {
    MailApp.sendEmail({
      to: REPORT_RECIPIENTS,
      subject: '探索岛周报 (' + pEnd + ') · 完成 ' + tw.length + ' 关 / 独立审题 ' + indep + '%',
      body: md + (reportUrl ? '\n\nDrive 周报链接：' + reportUrl : '')
    });
  }
  return reportUrl;
}
