import {
  getState,
  getVisibleLessons,
  setGrade4Unlocked,
  importPackJson,
  triggerCloudSync,
  updateAudioPrefs,
  resetAllLocalData,
  navigate
} from '../state.js';
import { db } from '../db.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { playSfx, speak, getBgmTracks } from '../audio.js';
import { SUBJECT_META, SUBJECT_ORDER } from '../data/curriculum.js';
import { computeWeeklyReport, buildWeeklyMarkdownReport } from '../analytics.js';
import {
  getSyncConfig,
  saveSyncConfig,
  clearSyncConfig,
  testAppsScriptConnection,
  requestWeeklyReportNow
} from '../sync.js';

let gateUnlocked = false;
let gateA = 12;
let gateB = 7;
let activeTab = 'report'; // 'report' | 'grade' | 'gallery' | 'cloud'

export function resetParentGate() {
  gateUnlocked = false;
}

function downloadText(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

export function renderParentCorner(rootEl) {
  if (!gateUnlocked) {
    const card = document.createElement('div');
    card.className = 'subview-card anim-pop';
    card.style.maxWidth = '460px';
    card.style.margin = '24px auto';
    card.style.textAlign = 'center';
    card.innerHTML = `
      <div style="font-size:2.4rem;margin-bottom:6px;">🔐</div>
      <h2 style="margin-bottom:8px;">${escapeHtml(t('gateTitle'))}</h2>
      <p style="color:var(--ink-muted);margin:0 0 12px;">${escapeHtml(t('gateSubtitle'))}</p>
      <div style="font-family:var(--font-display);font-size:2rem;margin-bottom:12px;">${gateA} × ${gateB} = ?</div>
      <input type="number" id="pg-input" class="storybook-input" placeholder="?" style="margin-bottom:12px;" />
      <div id="pg-err" style="color:var(--duo-red);font-weight:800;min-height:22px;margin-bottom:8px;"></div>
      <button type="button" class="btn btn-primary" id="pg-go" style="width:100%;">Entra</button>
    `;
    card.querySelector('#pg-go').addEventListener('click', () => {
      const val = Number(card.querySelector('#pg-input').value);
      if (val === gateA * gateB) {
        gateUnlocked = true;
        playSfx('unlock');
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
      } else {
        playSfx('gentleOops');
        card.querySelector('#pg-err').textContent = t('gateError');
      }
    });
    rootEl.appendChild(card);
    return;
  }

  const s = getState();
  const lessons = getVisibleLessons();
  const report = computeWeeklyReport({
    events: s.recentEvents || [],
    sessions: s.sessions || [],
    creations: s.creations || [],
    lessons,
    completedLessons: s.profile.completedLessons || []
  });
  const syncCfg = getSyncConfig();

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';
  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
      <h1>📈 ${escapeHtml(t('parentTitle'))}</h1>
      <button type="button" class="btn btn-soft btn-sm" id="pc-close">✕ ${escapeHtml(t('closeBtn'))}</button>
    </div>

    <div class="tabs-row">
      <button type="button" class="tab-btn ${activeTab === 'report' ? 'active' : ''}" data-ptab="report">📊 ${escapeHtml(t('tabReport'))}</button>
      <button type="button" class="tab-btn ${activeTab === 'grade' ? 'active' : ''}" data-ptab="grade">🚀 ${escapeHtml(t('tabGradePacks'))}</button>
      <button type="button" class="tab-btn ${activeTab === 'gallery' ? 'active' : ''}" data-ptab="gallery">🎨 ${escapeHtml(t('tabGallery'))}</button>
      <button type="button" class="tab-btn ${activeTab === 'cloud' ? 'active' : ''}" data-ptab="cloud">☁️ ${escapeHtml(t('tabCloudAudio'))}</button>
    </div>

    <div id="pc-body"></div>
  `;

  card.querySelector('#pc-close').addEventListener('click', () => {
    resetParentGate();
    navigate('map');
  });
  card.querySelectorAll('[data-ptab]').forEach((b) => b.addEventListener('click', () => {
    playSfx('pop');
    activeTab = b.getAttribute('data-ptab');
    rootEl.innerHTML = '';
    renderParentCorner(rootEl);
  }));

  const body = card.querySelector('#pc-body');

  if (activeTab === 'report') {
    body.innerHTML = `
      <div class="cards-grid-4" style="margin-bottom:16px;">
        <div class="duo-panel">
          <div style="font-size:0.8rem;color:var(--ink-muted);font-weight:800;">本周完成闯关</div>
          <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--duo-green-edge);">${report.thisWeekCount}</div>
          <div style="font-size:0.78rem;color:var(--ink-muted);">约 ${Math.max(1, report.activeMinutes)} 分钟</div>
        </div>
        <div class="duo-panel">
          <div style="font-size:0.8rem;color:var(--ink-muted);font-weight:800;">首次独立答对率</div>
          <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--duo-orange-edge);">${report.firstTryPct}%</div>
          <div style="font-size:0.78rem;color:var(--ink-muted);">${report.firstTryDelta !== null ? `较上周 ${report.firstTryDelta >= 0 ? '+' : ''}${report.firstTryDelta}%` : '首周基准'}</div>
        </div>
        <div class="duo-panel">
          <div style="font-size:0.8rem;color:var(--ink-muted);font-weight:800;">意语独立审题率</div>
          <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--duo-blue-edge);">${report.italianIndependencePct}%</div>
          <div style="font-size:0.78rem;color:var(--ink-muted);">未点中文提示比例</div>
        </div>
        <div class="duo-panel">
          <div style="font-size:0.8rem;color:var(--ink-muted);font-weight:800;">艺术与创作作品</div>
          <div style="font-family:var(--font-display);font-size:1.8rem;color:var(--duo-rose-edge);">${report.creationsCount}</div>
          <div style="font-size:0.78rem;color:var(--ink-muted);">累计 ${report.totalCreationsAllTime} 幅</div>
        </div>
      </div>

      <div class="duo-panel" style="margin-bottom:16px;background:${report.needsNewSeason ? 'var(--duo-orange-soft)' : '#FFFFFF'};border-color:${report.needsNewSeason ? '#FFD18C' : 'var(--border-light)'};">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <span style="font-weight:800;">Season 1 · 三年级核心进度（满 80% 提示扩展 Season 2）</span>
          <span class="badge ${report.needsNewSeason ? 'badge-orange' : 'badge-sage'}">${report.seasonCompleted}/${report.seasonTotal} (${report.seasonCompletionPct}%)</span>
        </div>
        <div class="mini-progress-track"><div class="mini-progress-fill" style="width:${report.seasonCompletionPct}%;background:${report.needsNewSeason ? 'var(--duo-orange)' : 'var(--duo-green)'};"></div></div>
      </div>

      <div class="cards-grid-2" style="margin-bottom:16px;">
        <div class="duo-panel">
          <h3 style="margin-bottom:10px;">四大学科掌握度</h3>
          ${SUBJECT_ORDER.map((id) => {
            const m = SUBJECT_META[id];
            const st = report.allTimeSubjectStats[id];
            const pct = st.catalogTotal ? Math.round((st.completedUnique / st.catalogTotal) * 100) : 0;
            return `
              <div style="margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;">
                  <span>${m.icon} ${m.titleIt} · ${m.titleZh}</span>
                  <span>${st.completedUnique}/${st.catalogTotal}</span>
                </div>
                <div class="mini-progress-track" style="margin-top:4px;"><div class="mini-progress-fill" style="width:${pct}%;background:${m.color};"></div></div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="duo-panel">
          <h3 style="margin-bottom:10px;">最需关注的子能力（下周微目标）</h3>
          ${
            report.weakSubSkills.length === 0
              ? `<p style="color:var(--ink-muted);margin:0;">完成 2–3 关后这里会自动标出最薄弱的思考维度。</p>`
              : report.weakSubSkills.map((w) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-light);">
                    <span style="font-weight:800;font-size:0.88rem;">${escapeHtml(w.subSkill)}</span>
                    <span class="badge badge-orange">首次 ${w.firstTryRatePct}% · 提示 ${w.hintRatePct}%</span>
                  </div>
                `).join('')
          }
          <div style="margin-top:12px;font-size:0.84rem;color:var(--ink-muted);">
            本周心情签到：好奇 ${report.moodCounts.curiosa} · 平静 ${report.moodCounts.calma} · 有点累 ${report.moodCounts.stanca}
          </div>
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" id="pc-dl-md">📝 ${escapeHtml(t('downloadMdBtn'))}</button>
        <button type="button" class="btn btn-sky btn-sm" id="pc-dl-json">💾 ${escapeHtml(t('exportJsonBtn'))}</button>
      </div>
    `;
    body.querySelector('#pc-dl-md').addEventListener('click', () => {
      const md = buildWeeklyMarkdownReport(report, s.profile.nickname || '小探索家');
      downloadText(`Weekly_Report_${report.periodEnd}_ZH.md`, md, 'text/markdown;charset=utf-8');
    });
    body.querySelector('#pc-dl-json').addEventListener('click', async () => {
      const snap = await db.exportFullSnapshot();
      downloadText(`BorgoMagico_Backup_${report.periodEnd}.json`, JSON.stringify(snap, null, 2), 'application/json');
    });
  } else if (activeTab === 'grade') {
    body.innerHTML = `
      <div class="duo-panel" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
          <div style="flex:1;min-width:220px;">
            <h3 style="margin-bottom:4px;">🚀 3–4 年级进度开关</h3>
            <p style="margin:0;color:var(--ink-muted);font-size:0.9rem;">${escapeHtml(t('grade4ToggleLabel'))}</p>
          </div>
          <button type="button" class="btn ${s.profile.grade4Unlocked ? 'btn-primary' : 'btn-soft'}" id="pc-g4-toggle">
            ${s.profile.grade4Unlocked ? '✅ 已解锁 4 年级 (+16 关)' : '🔒 开启 4 年级扩展'}
          </button>
        </div>
      </div>

      <div class="duo-panel">
        <h3 style="margin-bottom:8px;">📦 ${escapeHtml(t('importPackTitle'))}</h3>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin:0 0 10px;">将每周 AI 生成的 Season 2 / 专项拓展 JSON 课包直接导入或放进 Google Drive <code>03_Packs/</code> 目录。</p>
        <input type="file" id="pc-pack-file" accept=".json,application/json" />
        <div id="pc-pack-msg" style="margin-top:8px;font-weight:800;"></div>
      </div>
    `;
    body.querySelector('#pc-g4-toggle').addEventListener('click', async () => {
      await setGrade4Unlocked(!s.profile.grade4Unlocked);
      playSfx('unlock');
      rootEl.innerHTML = '';
      renderParentCorner(rootEl);
    });
    body.querySelector('#pc-pack-file').addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const msg = body.querySelector('#pc-pack-msg');
      try {
        const obj = JSON.parse(await f.text());
        const res = await importPackJson(obj);
        msg.textContent = res.ok ? `✅ 已导入 ${res.count} 关新课程！` : `❌ ${res.error}`;
      } catch (err) {
        msg.textContent = `❌ JSON 无效: ${err.message}`;
      }
    });
  } else if (activeTab === 'gallery') {
    const creations = s.creations || [];
    const recent = (s.recentEvents || []).slice(0, 15);
    body.innerHTML = `
      <h3 style="margin-bottom:10px;">🎨 创作室作品集 (${creations.length})</h3>
      ${
        creations.length === 0
          ? `<div class="duo-panel" style="color:var(--ink-muted);margin-bottom:16px;">尚未保存作品。</div>`
          : `<div class="cards-grid-3" style="margin-bottom:18px;">
               ${creations.slice(0, 9).map((c) => `
                 <div class="gem-card" style="text-align:left;align-items:stretch;">
                   <img src="${escapeHtml(c.dataUrl)}" alt="${escapeHtml(c.titleIt)}" style="width:100%;border-radius:10px;border:1px solid var(--border-light);" />
                   <div style="font-weight:800;font-size:0.86rem;">${escapeHtml(c.titleZh || c.titleIt)}</div>
                   <div style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(c.noteText || '')}</div>
                 </div>
               `).join('')}
             </div>`
      }
      <h3 style="margin-bottom:8px;">🕒 最近闯关记录</h3>
      <div class="duo-panel" style="overflow-x:auto;">
        ${
          recent.length === 0
            ? `<p style="margin:0;color:var(--ink-muted);">暂无记录。</p>`
            : `<table style="width:100%;border-collapse:collapse;font-size:0.84rem;">
                 <thead><tr style="text-align:left;border-bottom:2px solid var(--border-light);">
                   <th style="padding:6px;">学科</th><th>关卡</th><th>首次答对</th><th>中文提示</th><th>耗时</th>
                 </tr></thead>
                 <tbody>
                   ${recent.map((ev) => `
                     <tr style="border-bottom:1px solid var(--border-light);">
                       <td style="padding:6px;">${escapeHtml(ev.subject || ev.workshopId || '')}</td>
                       <td>${escapeHtml(ev.lessonId || ev.missionId || '')}</td>
                       <td>${ev.firstTrySuccess ? '✅' : '♻️'}</td>
                       <td>${ev.usedChineseHint ? '💡 是' : '🇮🇹 独立'}</td>
                       <td>${Math.round((ev.totalDurationMs || 0) / 1000)}s</td>
                     </tr>
                   `).join('')}
                 </tbody>
               </table>`
        }
      </div>
    `;
  } else {
    const tracks = getBgmTracks();
    body.innerHTML = `
      <div class="duo-panel" style="margin-bottom:16px;">
        <h3 style="margin-bottom:8px;">☁️ ${escapeHtml(t('gasTitle'))}</h3>
        <p style="font-size:0.85rem;color:var(--ink-muted);margin:0 0 10px;">
          参考羽墨同款：将仓库内 <code>google-apps-script/Code.template.gs</code> 部署为 Web 应用后，把 <code>/exec</code> 网址和密钥填入下方即可自动同步 Google Sheets 并每周日 20:30 生成周报存入 Google Drive。
        </p>
        <div style="display:grid;gap:8px;margin-bottom:10px;">
          <input id="gas-url" class="storybook-input storybook-input-left" placeholder="https://script.google.com/macros/s/.../exec" value="${escapeHtml(syncCfg?.scriptUrl || '')}" />
          <input id="gas-token" class="storybook-input storybook-input-left" placeholder="Sync Token" value="${escapeHtml(syncCfg?.syncToken || '')}" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" id="gas-save">${escapeHtml(t('gasSaveBtn'))}</button>
          <button type="button" class="btn btn-sky btn-sm" id="gas-test">${escapeHtml(t('gasTestBtn'))}</button>
          <button type="button" class="btn btn-honey btn-sm" id="gas-sync">${escapeHtml(t('gasSyncBtn'))}</button>
          <button type="button" class="btn btn-purple btn-sm" id="gas-report">${escapeHtml(t('gasReportBtn'))}</button>
          <button type="button" class="btn btn-soft btn-sm" id="gas-clear">${escapeHtml(t('gasClearBtn'))}</button>
        </div>
        <div id="gas-msg" style="margin-top:8px;font-weight:800;font-size:0.88rem;">${syncCfg?.lastSyncedAt ? `上次同步：${escapeHtml(syncCfg.lastSyncedAt)}` : ''}</div>
      </div>

      <div class="duo-panel" style="margin-bottom:16px;">
        <h3 style="margin-bottom:8px;">🎼 ${escapeHtml(t('musicSettingLabel'))}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          ${tracks.map((tr) => `<button type="button" class="btn btn-sm ${s.profile.musicTrack === tr.id ? 'btn-honey' : 'btn-soft'}" data-bgm-track="${tr.id}">${escapeHtml(tr.labelZh || tr.label || tr.id)}</button>`).join('')}
        </div>
        <label style="font-size:0.86rem;font-weight:700;">${escapeHtml(t('musicVolumeLabel'))}:
          <input type="range" id="pc-bgm-vol" min="0" max="1" step="0.05" value="${s.profile.musicVolume ?? 0.55}" style="vertical-align:middle;margin-left:8px;" />
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="btn btn-soft btn-sm" id="pc-test-it">🗣️ ${escapeHtml(t('voiceTestItBtn'))}</button>
          <button type="button" class="btn btn-soft btn-sm" id="pc-test-zh">🗣️ ${escapeHtml(t('voiceTestZhBtn'))}</button>
        </div>
      </div>

      <div class="duo-panel" style="border-color:#FFB4CE;background:var(--duo-rose-soft);">
        <button type="button" class="btn btn-coral btn-sm" id="pc-reset-all">🗑️ ${escapeHtml(t('resetAllBtn'))}</button>
      </div>
    `;

    const msgEl = body.querySelector('#gas-msg');
    body.querySelector('#gas-save').addEventListener('click', () => {
      saveSyncConfig({
        scriptUrl: body.querySelector('#gas-url').value,
        syncToken: body.querySelector('#gas-token').value
      });
      msgEl.textContent = '✅ 配置已保存到本机！';
    });
    body.querySelector('#gas-test').addEventListener('click', async () => {
      msgEl.textContent = '正在测试连接…';
      const r = await testAppsScriptConnection({
        scriptUrl: body.querySelector('#gas-url').value,
        syncToken: body.querySelector('#gas-token').value
      });
      msgEl.textContent = r.ok ? '✅ Apps Script 连接成功！' : `❌ 连接失败：${r.error}`;
    });
    body.querySelector('#gas-sync').addEventListener('click', async () => {
      msgEl.textContent = '正在同步…';
      const r = await triggerCloudSync();
      msgEl.textContent = r.ok ? `✅ 已同步 ${r.pushedAttempts} 条记录、${r.pushedCreations} 幅作品！` : `❌ ${r.error || r.reason}`;
    });
    body.querySelector('#gas-report').addEventListener('click', async () => {
      msgEl.textContent = '正在请求云端生成并发送周报…';
      const r = await requestWeeklyReportNow();
      msgEl.textContent = r.ok ? `✅ 周报已生成！${r.reportUrl || ''}` : `❌ ${r.error}`;
    });
    body.querySelector('#gas-clear').addEventListener('click', () => {
      clearSyncConfig();
      msgEl.textContent = '已断开云端同步配置。';
    });

    body.querySelectorAll('[data-bgm-track]').forEach((b) => b.addEventListener('click', async () => {
      await updateAudioPrefs({ musicTrack: b.getAttribute('data-bgm-track') });
      playSfx('pop');
      rootEl.innerHTML = '';
      renderParentCorner(rootEl);
    }));
    body.querySelector('#pc-bgm-vol').addEventListener('input', async (e) => {
      await updateAudioPrefs({ musicVolume: Number(e.target.value) });
    });
    body.querySelector('#pc-test-it').addEventListener('click', () => speak('Ciao esploratrice! Oggi scopriamo matematica, logica, scienze e arte!', 'it-IT', { emotion: 'proud' }));
    body.querySelector('#pc-test-zh').addEventListener('click', () => speak('嗨小探索家！今天我们一起去探索数学、逻辑、科学和艺术吧！', 'zh-CN', { emotion: 'proud' }));

    body.querySelector('#pc-reset-all').addEventListener('click', async () => {
      if (typeof confirm !== 'undefined' && !confirm('确定清空本机所有学习与作品数据吗？')) return;
      gateUnlocked = false;
      await resetAllLocalData();
    });
  }

  rootEl.appendChild(card);
}
