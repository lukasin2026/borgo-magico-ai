import {
  getState,
  toggleWorkshopFocus,
  updateParentSettings,
  refreshDailyCourse,
  importCurriculumPack,
  importSampleBonusPack,
  toggleCurriculumPack,
  removeCurriculumPack,
  loadAppState
} from '../state.js';
import { db } from '../db.js';
import {
  SKILL_ATOM_DEFS,
  analyzeLanguageVsMath,
  buildAIIterationPacket,
  buildMarkdownDiagnosticReport
} from '../adaptive.js';
import {
  getSyncConfig,
  saveSyncConfig,
  clearSyncConfig,
  testSupabaseConnection,
  syncNow,
  SUPABASE_SCHEMA_SQL
} from '../sync.js';
import { WORKSHOP_META } from './TownMap.js';
import { showToast } from './TownShopView.js';
import { t, biText, escapeHtml } from '../i18n.js';
import {
  playSfx,
  speak,
  getVoiceConfig,
  saveVoiceConfig,
  getAvailableVoicesForLang,
  clearCloudTtsCache
} from '../audio.js';

let gateUnlocked = false;
let activeTab = 'profile'; // 'profile' | 'courses' | 'iteration' | 'cloud'

export function resetParentGate() {
  gateUnlocked = false;
}

function downloadFile(filename, content, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderAdultGate(rootEl, onPass) {
  const a = 12 + Math.floor(Math.random() * 8);
  const b = 3 + Math.floor(Math.random() * 6);
  const expected = a * b;
  let typed = '';

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';
  card.style.maxWidth = '460px';
  card.style.margin = '24px auto';
  card.style.textAlign = 'center';

  const draw = () => {
    card.innerHTML = `
      <div style="font-size:2.4rem;margin-bottom:8px;">🔐</div>
      <h2>${escapeHtml(t('gateTitle'))}</h2>
      <p style="color:var(--ink-muted);margin:8px 0 14px;">${escapeHtml(t('gateSubtitle'))}</p>
      <div class="hud-pill" style="font-size:1.4rem;margin-bottom:12px;">${a} × ${b} = <span id="gate-val">${typed || '?'}</span></div>
      <div class="keypad-grid">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓']
          .map((k) => `<button type="button" class="btn btn-soft" data-gk="${k}" style="font-size:1.15rem;">${k}</button>`)
          .join('')}
      </div>
      <div id="gate-err" style="color:var(--coral-dark);font-weight:700;min-height:22px;"></div>
    `;
    card.querySelectorAll('[data-gk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-gk');
        if (k === '⌫') {
          typed = typed.slice(0, -1);
          draw();
        } else if (k === '✓') {
          if (Number(typed) === expected) {
            playSfx('unlock');
            gateUnlocked = true;
            onPass();
          } else {
            playSfx('gentleOops');
            typed = '';
            draw();
            const err = card.querySelector('#gate-err');
            if (err) err.textContent = t('gateError');
          }
        } else if (typed.length < 4) {
          playSfx('pop');
          typed += k;
          draw();
        }
      });
    });
  };
  draw();
  rootEl.appendChild(card);
}

export function renderParentCorner(rootEl) {
  if (!gateUnlocked) {
    renderAdultGate(rootEl, () => {
      rootEl.innerHTML = '';
      renderParentCorner(rootEl);
    });
    return;
  }

  const s = getState();
  const atoms = s.atoms || {};
  const events = s.recentEvents || [];
  const diagnoses = s.errorDiagnoses || [];
  const styles = s.profile.styleWeights || { visual: 0.25, narrative: 0.25, calculation: 0.25, experimental: 0.25 };
  const langDiag = analyzeLanguageVsMath(events, atoms);
  const focusSet = new Set(s.profile.parentSettings?.focusWorkshops || []);
  const syncCfg = getSyncConfig();

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';

  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
      <h1 style="font-size:1.45rem;">📊 ${escapeHtml(t('parentTitle'))}</h1>
      <span class="badge badge-sky">IndexedDB 7 Tables · ${events.length} events</span>
    </div>

    <div class="tabs-row">
      <button type="button" class="tab-btn ${activeTab === 'profile' ? 'active' : ''}" data-ptab="profile">${escapeHtml(t('tabProfile'))}</button>
      <button type="button" class="tab-btn ${activeTab === 'courses' ? 'active' : ''}" data-ptab="courses">${escapeHtml(t('tabCourses'))}</button>
      <button type="button" class="tab-btn ${activeTab === 'iteration' ? 'active' : ''}" data-ptab="iteration">${escapeHtml(t('tabIteration'))}</button>
      <button type="button" class="tab-btn ${activeTab === 'cloud' ? 'active' : ''}" data-ptab="cloud">${escapeHtml(t('tabCloud'))}</button>
    </div>

    <div id="parent-tab-body"></div>
  `;

  card.querySelectorAll('[data-ptab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('pop');
      activeTab = btn.getAttribute('data-ptab');
      rootEl.innerHTML = '';
      renderParentCorner(rootEl);
    });
  });

  const bodyEl = card.querySelector('#parent-tab-body');

  if (activeTab === 'profile') {
    const styleBars = [
      { key: 'visual', it: 'Modelli Visivi (Geometria/Frazioni)', zh: '视觉模型型', pct: Math.round((styles.visual || 0.25) * 100), col: 'var(--coral)' },
      { key: 'narrative', it: 'Storie e Logica (Problemi)', zh: '故事推理型', pct: Math.round((styles.narrative || 0.25) * 100), col: 'var(--sky)' },
      { key: 'calculation', it: 'Calcolo & Ritmo', zh: '心算与规律型', pct: Math.round((styles.calculation || 0.25) * 100), col: 'var(--honey-dark)' },
      { key: 'experimental', it: 'Esperimenti e Dati IA (Lab)', zh: '实验探索型', pct: Math.round((styles.experimental || 0.25) * 100), col: 'var(--lavender)' }
    ];

    const diagMap = {
      insufficient_data: {
        it: 'Completa almeno 3–5 sfide per sbloccare la diagnosi automatica Lingua vs Matematica.',
        zh: '完成 3–5 关后，系统会自动分析错题是因为“意大利语审题卡壳”还是“数学计算本身”。'
      },
      italian_reading_scaffold_needed: {
        it: 'Segnale linguistico: le difficoltà calano subito attivando il supporto bilingue/voce. Consigliato mantenere attivo "双语" sui Problemi.',
        zh: '发现语言线索：开启中意对照或语音朗读后立刻答对！建议在文字应用题保持双语辅助，逐步巩固意大利语数学词汇。'
      },
      math_concept_practice_needed: {
        it: 'Comprensione dell’italiano autonoma! Le aree da rafforzare riguardano il calcolo o i passaggi matematici.',
        zh: '意大利语审题很稳！当前主要提升点在数学运算或分步逻辑，建议针对薄弱原子多练习。'
      },
      balanced_it_math: {
        it: 'Ottimo equilibrio tra lettura in italiano e ragionamento matematico!',
        zh: '意大利语审题与数学推理表现非常均衡！'
      }
    };
    const diagMsg = diagMap[langDiag.diagnosisKey] || diagMap.balanced_it_math;

    bodyEl.innerHTML = `
      <div class="cards-grid-2" style="margin-bottom:18px;">
        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">🎨 ${escapeHtml(t('styleTitle'))}</h3>
          ${styleBars
            .map(
              (b) => `
              <div style="margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:700;margin-bottom:4px;">
                  <span>${biText(b.it, b.zh, { inline: true })}</span>
                  <span>${b.pct}%</span>
                </div>
                <div class="mini-progress-track" style="height:10px;">
                  <div class="mini-progress-fill" style="width:${b.pct}%;background:${b.col};"></div>
                </div>
              </div>
            `
            )
            .join('')}
        </div>

        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">🗣️ ${escapeHtml(t('langDiagTitle'))}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="badge badge-sky">Assistenza bilingue: ${langDiag.languageAssistRate}%</span>
            <span class="badge badge-honey">Lingua: ${langDiag.languageBarrierEvents}</span>
            <span class="badge badge-coral">Calcolo/Logica: ${langDiag.pureMathErrorEvents}</span>
          </div>
          <p style="font-size:0.9rem;margin:0 0 12px;">${biText(diagMsg.it, diagMsg.zh)}</p>

          <h4 style="font-size:0.95rem;margin-bottom:6px;">🔎 ${escapeHtml(t('weakTagsTitle'))}</h4>
          ${
            diagnoses.length === 0
              ? `<p style="font-size:0.85rem;color:var(--ink-muted);margin:0;">Nessun errore ricorrente registrato finora.</p>`
              : `<div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${diagnoses
                    .slice()
                    .sort((a, b) => b.count - a.count)
                    .slice(0, 6)
                    .map((d) => `<span class="badge badge-coral">${escapeHtml(d.tag)} ×${d.count}</span>`)
                    .join('')}
                </div>`
          }
        </div>
      </div>

      <h3 style="margin-bottom:10px;">🧬 ${escapeHtml(t('atomsTitle'))}</h3>
      <div class="cards-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(225px,1fr));">
        ${SKILL_ATOM_DEFS.map((def) => {
          const st = atoms[def.atomId] || { mastery: 0, tier: 1, attempts: 0, successes: 0, sm2IntervalDays: 0 };
          return `
            <div class="gem-card" style="text-align:left;align-items:stretch;padding:12px;">
              <div style="display:flex;justify-content:space-between;gap:6px;font-size:0.78rem;color:var(--ink-muted);font-weight:800;">
                <span>${escapeHtml(def.workshopId.toUpperCase())} · Lv.${st.tier}</span>
                <span>SM-2: ${st.sm2IntervalDays}d</span>
              </div>
              <div style="font-weight:800;font-size:0.88rem;">${biText(def.labelIt, def.labelZh)}</div>
              <div class="mini-progress-track">
                <div class="mini-progress-fill" style="width:${st.mastery}%;"></div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--ink-muted);">
                <span>${st.mastery}%</span>
                <span>${st.successes}/${st.attempts} ok</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (activeTab === 'courses') {
    const daily = s.dailyCourse;
    bodyEl.innerHTML = `
      <div class="cards-grid-2" style="margin-bottom:18px;">
        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">⭐ ${escapeHtml(t('focusWorkshopsTitle'))}</h3>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
            ${WORKSHOP_META.map(
              (w) => `
              <label style="display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--bg-card);border:2px solid var(--border-sand);border-radius:12px;cursor:pointer;font-weight:700;">
                <input type="checkbox" data-focus-ws="${w.id}" ${focusSet.has(w.id) ? 'checked' : ''} style="width:20px;height:20px;" />
                <span>${w.icon} ${escapeHtml(t(w.titleKey))}</span>
              </label>
            `
            ).join('')}
          </div>
          <button type="button" class="btn btn-honey btn-sm" id="regen-course-btn">🔄 ${escapeHtml(t('regenCourseBtn'))}</button>
        </div>

        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">📅 ${escapeHtml(t('dailyTitle'))}</h3>
          ${(daily?.steps || [])
            .map(
              (st, i) => `
              <div style="padding:10px;border-radius:12px;background:var(--bg-card);border:2px solid var(--border-sand);margin-bottom:8px;">
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;">
                  <span>#${i + 1} · ${escapeHtml(st.role.toUpperCase())} (${escapeHtml(st.workshopId)})</span>
                  <span>${st.completed ? '✅' : '⏳'}</span>
                </div>
                <div style="font-size:0.88rem;font-weight:700;margin-top:4px;">${biText(st.rationaleIt, st.rationaleZh)}</div>
              </div>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="stage-canvas-box">
        <h3 style="margin-bottom:10px;">📦 ${escapeHtml(t('importPackTitle'))}</h3>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="btn btn-primary btn-sm" id="load-demo-pack-btn">✨ ${escapeHtml(t('loadDemoPackBtn'))}</button>
          <label class="btn btn-soft btn-sm" style="cursor:pointer;">
            📂 Carica file .json / 导入课包文件
            <input type="file" id="pack-file-input" accept=".json,application/json" style="display:none;" />
          </label>
        </div>
        <textarea id="pack-json-textarea" rows="4" class="storybook-input storybook-input-left" placeholder='Incolla qui un JSON Curriculum Pack… / 在此粘贴定制课程包 JSON…'></textarea>
        <div style="margin-top:8px;">
          <button type="button" class="btn btn-sky btn-sm" id="import-pack-text-btn">Importa JSON / 确认导入</button>
        </div>

        <div style="margin-top:16px;">
          <h4>Pacchetti installati / 已安装定制课程包 (${s.packs.length})</h4>
          ${
            s.packs.length === 0
              ? `<p style="font-size:0.86rem;color:var(--ink-muted);">Nessun pacchetto personalizzato importato ancora. Prova il pacchetto demo qui sopra!</p>`
              : s.packs
                  .map(
                    (p) => `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;background:var(--bg-card);border:2px solid var(--border-sand);border-radius:12px;margin-top:8px;">
                  <div>
                    <strong>${biText(p.titleIt, p.titleZh, { inline: true })}</strong>
                    <div style="font-size:0.82rem;color:var(--ink-muted);">${p.missions.length} missioni · ${escapeHtml(p.packId)}</div>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button type="button" class="btn btn-sm ${p.enabled !== false ? 'btn-primary' : 'btn-soft'}" data-toggle-pack="${escapeHtml(p.packId)}">
                      ${p.enabled !== false ? 'Attivo / 已启用' : 'Spento / 已停用'}
                    </button>
                    <button type="button" class="btn btn-sm btn-coral" data-del-pack="${escapeHtml(p.packId)}">🗑</button>
                  </div>
                </div>
              `
                  )
                  .join('')
          }
        </div>
      </div>
    `;

    bodyEl.querySelectorAll('[data-focus-ws]').forEach((cb) => {
      cb.addEventListener('change', async () => {
        playSfx('pop');
        await toggleWorkshopFocus(cb.getAttribute('data-focus-ws'));
      });
    });

    bodyEl.querySelector('#regen-course-btn').addEventListener('click', async () => {
      playSfx('sparkle');
      await refreshDailyCourse();
      rootEl.innerHTML = '';
      renderParentCorner(rootEl);
      showToast('Percorso di oggi aggiornato! / 今日课程已更新');
    });

    bodyEl.querySelector('#load-demo-pack-btn').addEventListener('click', async () => {
      const res = await importSampleBonusPack();
      if (res.valid) {
        playSfx('unlock');
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
        showToast('Pacchetto demo importato! / 示例拓展课包已导入');
      }
    });

    bodyEl.querySelector('#import-pack-text-btn').addEventListener('click', async () => {
      const txt = bodyEl.querySelector('#pack-json-textarea').value.trim();
      if (!txt) return;
      const res = await importCurriculumPack(txt);
      if (res.valid) {
        playSfx('unlock');
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
        showToast('Pacchetto importato! / 课程包导入成功');
      } else {
        playSfx('gentleOops');
        showToast(`Errore: ${res.error}`);
      }
    });

    bodyEl.querySelector('#pack-file-input').addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const txt = await f.text();
      const res = await importCurriculumPack(txt);
      if (res.valid) {
        playSfx('unlock');
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
        showToast('Pacchetto importato! / 课程包导入成功');
      } else {
        playSfx('gentleOops');
        showToast(`Errore: ${res.error}`);
      }
    });

    bodyEl.querySelectorAll('[data-toggle-pack]').forEach((b) => {
      b.addEventListener('click', async () => {
        await toggleCurriculumPack(b.getAttribute('data-toggle-pack'));
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
      });
    });

    bodyEl.querySelectorAll('[data-del-pack]').forEach((b) => {
      b.addEventListener('click', async () => {
        await removeCurriculumPack(b.getAttribute('data-del-pack'));
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
      });
    });
  } else if (activeTab === 'iteration') {
    bodyEl.innerHTML = `
      <div class="cards-grid-2">
        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">🧠 ${escapeHtml(t('tabIteration'))}</h3>
          <p style="font-size:0.9rem;color:var(--ink-muted);">
            Esporta il pacchetto JSON per generare nuovi corsi su misura con l'IA, oppure scarica il report leggibile da salvare su Google Drive.
          </p>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
            <button type="button" class="btn btn-primary" id="export-ai-packet-btn">⬇ ${escapeHtml(t('exportJsonBtn'))}</button>
            <button type="button" class="btn btn-sky" id="export-md-report-btn">⬇ ${escapeHtml(t('exportMdBtn'))}</button>
          </div>
        </div>

        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">💾 Database Backup (7 Stores)</h3>
          <p style="font-size:0.9rem;color:var(--ink-muted);">
            Eventi: ${events.length} · Esperimenti IA: ${s.aiLabExperiments.length} · Pacchetti: ${s.packs.length}
          </p>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
            <button type="button" class="btn btn-honey" id="export-full-db-btn">⬇ ${escapeHtml(t('exportBackupBtn'))}</button>
            <label class="btn btn-soft" style="cursor:pointer;">
              ⬆ ${escapeHtml(t('restoreBackupBtn'))}
              <input type="file" id="restore-full-db-input" accept=".json,application/json" style="display:none;" />
            </label>
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelector('#export-ai-packet-btn').addEventListener('click', async () => {
      const snap = await db.exportFullSnapshot();
      const packet = buildAIIterationPacket(snap);
      downloadFile(`borgo-magico-ai-iteration-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(packet, null, 2));
      playSfx('sparkle');
    });

    bodyEl.querySelector('#export-md-report-btn').addEventListener('click', async () => {
      const snap = await db.exportFullSnapshot();
      const md = buildMarkdownDiagnosticReport(snap);
      downloadFile(`borgo-magico-report-${new Date().toISOString().slice(0, 10)}.md`, md, 'text/markdown');
      playSfx('sparkle');
    });

    bodyEl.querySelector('#export-full-db-btn').addEventListener('click', async () => {
      const snap = await db.exportFullSnapshot();
      downloadFile(`borgo-magico-full-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(snap, null, 2));
      playSfx('sparkle');
    });

    bodyEl.querySelector('#restore-full-db-input').addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const snap = JSON.parse(await f.text());
        await db.importFullSnapshot(snap);
        await loadAppState();
        playSfx('unlock');
        showToast('Backup ripristinato! / 数据库已恢复');
      } catch (err) {
        playSfx('gentleOops');
        showToast(`Errore backup: ${err.message}`);
      }
    });
  } else if (activeTab === 'cloud') {
    const breakMins = s.profile.parentSettings?.breakMinutes ?? 18;
    const curTrack = s.profile.musicTrack || 'acnh';
    const curVol = Math.round((s.profile.musicVolume ?? 0.55) * 100);
    const vCfg = getVoiceConfig();
    const itVoices = getAvailableVoicesForLang('it');
    const zhVoices = getAvailableVoicesForLang('zh');

    const renderVoiceOptions = (voices, selectedVal) => {
      const autoOpt = `<option value="">${escapeHtml(t('voiceAutoBest'))}</option>`;
      const opts = voices
        .map((v) => {
          const id = v.voiceURI || v.name;
          const sel = id === selectedVal ? 'selected' : '';
          return `<option value="${escapeHtml(id)}" ${sel}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`;
        })
        .join('');
      return autoOpt + opts;
    };

    bodyEl.innerHTML = `
      <div class="cards-grid-2" style="margin-bottom:16px;">
        <div class="stage-canvas-box">
          <h3 style="margin-bottom:8px;">☁️ ${escapeHtml(t('syncTitle'))}</h3>
          <p style="font-size:0.85rem;color:var(--ink-muted);margin-top:0;">
            Funziona al 100% anche offline senza account. Inserisci qui i dati del tuo progetto Supabase gratuito solo se vuoi sincronizzare tra iPad e computer.
          </p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <input id="sb-url" class="storybook-input storybook-input-left" placeholder="https://xyz.supabase.co" value="${escapeHtml(syncCfg?.url || '')}" />
            <input id="sb-key" class="storybook-input storybook-input-left" placeholder="Supabase anon public key" value="${escapeHtml(syncCfg?.anonKey || '')}" />
            <input id="sb-code" class="storybook-input storybook-input-left" placeholder="Codice Famiglia (es. stella-3a-home)" value="${escapeHtml(syncCfg?.learnerCode || '')}" />
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn btn-primary btn-sm" id="sb-save-btn">${escapeHtml(t('syncSaveBtn'))}</button>
            <button type="button" class="btn btn-sky btn-sm" id="sb-test-btn">${escapeHtml(t('syncTestBtn'))}</button>
            <button type="button" class="btn btn-honey btn-sm" id="sb-now-btn">${escapeHtml(t('syncNowBtn'))}</button>
            <button type="button" class="btn btn-soft btn-sm" id="sb-sql-btn">⬇ ${escapeHtml(t('downloadSqlBtn'))}</button>
            ${syncCfg ? `<button type="button" class="btn btn-coral btn-sm" id="sb-clear-btn">${escapeHtml(t('syncClearBtn'))}</button>` : ''}
          </div>
          <div id="sb-status" style="margin-top:8px;font-size:0.84rem;font-weight:700;color:var(--ink-muted);">
            ${syncCfg?.lastSyncedAt ? `Ultima sincronizzazione: ${syncCfg.lastSyncedAt}` : ''}
          </div>
        </div>

        <div class="stage-canvas-box">
          <h3 style="margin-bottom:10px;">⚙️ Impostazioni & Pausa / 基础设置</h3>
          <label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:4px;">${escapeHtml(t('nicknameLabel'))}</label>
          <input id="set-nick" class="storybook-input storybook-input-left" value="${escapeHtml(s.profile.nickname || '')}" style="margin-bottom:12px;" />

          <label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:6px;">${escapeHtml(t('breakSettingLabel'))}</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            ${[15, 20, 30, 0]
              .map(
                (m) => `
              <button type="button" class="btn btn-sm ${breakMins === m ? 'btn-primary' : 'btn-soft'}" data-break-min="${m}">
                ${m === 0 ? 'Off' : `${m} min`}
              </button>
            `
              )
              .join('')}
          </div>

          <label style="display:block;font-weight:700;font-size:0.88rem;margin-bottom:6px;">🎼 ${escapeHtml(t('musicSettingLabel'))}</label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn btn-sm ${curTrack === 'acnh' ? 'btn-honey' : 'btn-soft'}" data-bgm-track="acnh">
              🏝️ ${escapeHtml(t('trackAcnh'))}
            </button>
            <button type="button" class="btn btn-sm ${curTrack === 'village' ? 'btn-honey' : 'btn-soft'}" data-bgm-track="village">
              🎠 ${escapeHtml(t('trackVillage'))}
            </button>
            <button type="button" class="btn btn-sm ${curTrack === 'starlight' ? 'btn-honey' : 'btn-soft'}" data-bgm-track="starlight">
              🌙 ${escapeHtml(t('trackStarlight'))}
            </button>
          </div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
            <span style="font-size:0.84rem;font-weight:700;">${escapeHtml(t('musicVolumeLabel'))}:</span>
            <input type="range" id="bgm-vol-slider" min="0" max="100" value="${curVol}" style="flex:1;accent-color:var(--honey-dark);" />
            <span id="bgm-vol-val" style="font-size:0.84rem;font-weight:800;min-width:38px;">${curVol}%</span>
          </div>
          <div id="bgm-engine-status" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:14px;">
            ${escapeHtml(`Track: ${curTrack} · Vol: ${curVol}%`)}
          </div>

          <button type="button" class="btn btn-coral btn-sm" id="reset-all-btn">⚠️ ${escapeHtml(t('resetAllBtn'))}</button>
        </div>
      </div>

      <div class="stage-canvas-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <h3 style="margin:0;">🎙️ ${escapeHtml(t('voiceStudioTitle'))}</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${vCfg.mode !== 'cloud' ? 'btn-primary' : 'btn-soft'}" data-voice-mode="local">
              ${escapeHtml(t('voiceModeLocal'))}
            </button>
            <button type="button" class="btn btn-sm ${vCfg.mode === 'cloud' ? 'btn-primary' : 'btn-soft'}" data-voice-mode="cloud">
              ${escapeHtml(t('voiceModeCloud'))}
            </button>
          </div>
        </div>

        ${
          vCfg.mode !== 'cloud'
            ? `
            <div class="cards-grid-2" style="margin-bottom:10px;">
              <div>
                <label style="display:block;font-weight:700;font-size:0.86rem;margin-bottom:4px;">🇮🇹 ${escapeHtml(t('voiceItLabel'))}</label>
                <div style="display:flex;gap:8px;align-items:center;">
                  <select id="tts-voice-it" class="storybook-input storybook-input-left" style="flex:1;min-height:42px;padding:6px 10px;">
                    ${renderVoiceOptions(itVoices, vCfg.voiceIt)}
                  </select>
                  <button type="button" class="btn btn-honey btn-sm" id="tts-test-it-btn">🔊 ${escapeHtml(t('voiceTestItBtn'))}</button>
                </div>
              </div>
              <div>
                <label style="display:block;font-weight:700;font-size:0.86rem;margin-bottom:4px;">🇨🇳 ${escapeHtml(t('voiceZhLabel'))}</label>
                <div style="display:flex;gap:8px;align-items:center;">
                  <select id="tts-voice-zh" class="storybook-input storybook-input-left" style="flex:1;min-height:42px;padding:6px 10px;">
                    ${renderVoiceOptions(zhVoices, vCfg.voiceZh)}
                  </select>
                  <button type="button" class="btn btn-honey btn-sm" id="tts-test-zh-btn">🔊 ${escapeHtml(t('voiceTestZhBtn'))}</button>
                </div>
              </div>
            </div>
            <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;">💡 ${escapeHtml(t('voiceIpadTip'))}</p>
            `
            : `
            <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 10px;">${escapeHtml(t('cloudTtsHint'))}</p>
            <div class="cards-grid-2" style="margin-bottom:10px;">
              <input id="tts-cloud-url" class="storybook-input storybook-input-left" placeholder="Endpoint URL (https://api.openai.com/v1/audio/speech)" value="${escapeHtml(vCfg.cloudEndpoint)}" />
              <input id="tts-cloud-key" type="password" class="storybook-input storybook-input-left" placeholder="API Key (salvata solo nel browser locale)" value="${escapeHtml(vCfg.cloudApiKey)}" />
              <input id="tts-cloud-model" class="storybook-input storybook-input-left" placeholder="Model (gpt-4o-mini-tts)" value="${escapeHtml(vCfg.cloudModel)}" />
              <input id="tts-cloud-voice" class="storybook-input storybook-input-left" placeholder="Voice (nova / shimmer / doubao_id)" value="${escapeHtml(vCfg.cloudVoice)}" />
            </div>
            <textarea id="tts-cloud-style" rows="2" class="storybook-input storybook-input-left" style="margin-bottom:10px;">${escapeHtml(vCfg.cloudStyle)}</textarea>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn btn-primary btn-sm" id="tts-cloud-save-btn">${escapeHtml(t('cloudTtsSaveBtn'))}</button>
              <button type="button" class="btn btn-honey btn-sm" id="tts-cloud-test-btn">🔊 ${escapeHtml(t('cloudTtsTestBtn'))}</button>
              <button type="button" class="btn btn-soft btn-sm" id="tts-cloud-clear-cache-btn">🧹 Cache</button>
              <span id="tts-cloud-status" style="font-size:0.84rem;font-weight:700;color:var(--ink-muted);"></span>
            </div>
            `
        }
      </div>
    `;

    const readForm = () => ({
      url: bodyEl.querySelector('#sb-url').value.trim(),
      anonKey: bodyEl.querySelector('#sb-key').value.trim(),
      learnerCode: bodyEl.querySelector('#sb-code').value.trim()
    });

    const statusEl = bodyEl.querySelector('#sb-status');

    bodyEl.querySelector('#sb-save-btn').addEventListener('click', () => {
      const cfg = readForm();
      if (!cfg.url || !cfg.anonKey || !cfg.learnerCode) {
        statusEl.textContent = 'Compila tutti e 3 i campi / 请填全 3 项';
        return;
      }
      saveSyncConfig(cfg);
      playSfx('snap');
      statusEl.textContent = 'Configurazione salvata in locale! / 配置已保存';
    });

    bodyEl.querySelector('#sb-test-btn').addEventListener('click', async () => {
      const cfg = readForm();
      statusEl.textContent = 'Verifica in corso…';
      const res = await testSupabaseConnection(cfg);
      statusEl.textContent = res.ok ? '✅ Connessione riuscita! / 连接成功！' : `❌ ${res.error}`;
    });

    bodyEl.querySelector('#sb-now-btn').addEventListener('click', async () => {
      const cfg = readForm();
      saveSyncConfig(cfg);
      statusEl.textContent = 'Sincronizzazione…';
      const res = await syncNow(db, cfg);
      statusEl.textContent = res.ok
        ? `✅ Sincronizzato (${res.pushedEvents} eventi) · ${res.syncedAt}`
        : `❌ ${res.error}`;
    });

    bodyEl.querySelector('#sb-sql-btn').addEventListener('click', () => {
      downloadFile('borgo-magico-supabase-schema.sql', SUPABASE_SCHEMA_SQL, 'text/sql');
    });

    bodyEl.querySelector('#sb-clear-btn')?.addEventListener('click', () => {
      clearSyncConfig();
      rootEl.innerHTML = '';
      renderParentCorner(rootEl);
    });

    bodyEl.querySelector('#set-nick').addEventListener('change', async (e) => {
      await updateParentSettings({ nickname: e.target.value });
      showToast('Nome salvato / 昵称已保存');
    });

    bodyEl.querySelectorAll('[data-break-min]').forEach((b) => {
      b.addEventListener('click', async () => {
        await updateParentSettings({ breakMinutes: Number(b.getAttribute('data-break-min')) });
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
      });
    });

    bodyEl.querySelectorAll('[data-bgm-track]').forEach((b) => {
      b.addEventListener('click', async () => {
        playSfx('pop');
        await updateParentSettings({ musicTrack: b.getAttribute('data-bgm-track') });
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
      });
    });

    const volSlider = bodyEl.querySelector('#bgm-vol-slider');
    const volVal = bodyEl.querySelector('#bgm-vol-val');
    volSlider.addEventListener('input', (e) => {
      volVal.textContent = `${e.target.value}%`;
    });
    volSlider.addEventListener('change', async (e) => {
      await updateParentSettings({ musicVolume: Number(e.target.value) / 100 });
    });

    // Voice Studio wiring
    bodyEl.querySelectorAll('[data-voice-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        playSfx('pop');
        saveVoiceConfig({ ...getVoiceConfig(), mode: b.getAttribute('data-voice-mode') });
        rootEl.innerHTML = '';
        renderParentCorner(rootEl);
      });
    });

    bodyEl.querySelector('#tts-voice-it')?.addEventListener('change', (e) => {
      saveVoiceConfig({ ...getVoiceConfig(), voiceIt: e.target.value });
      playSfx('snap');
    });

    bodyEl.querySelector('#tts-voice-zh')?.addEventListener('change', (e) => {
      saveVoiceConfig({ ...getVoiceConfig(), voiceZh: e.target.value });
      playSfx('snap');
    });

    bodyEl.querySelector('#tts-test-it-btn')?.addEventListener('click', () => {
      playSfx('pop');
      speak('Ciao Maestra! Che bello imparare la matematica insieme a te oggi!', 'it-IT', { emotion: 'happy' });
    });

    bodyEl.querySelector('#tts-test-zh-btn')?.addEventListener('click', () => {
      playSfx('pop');
      speak('嗨！今天见到你真开心！我们一起像玩游戏一样探索数学的小秘密吧！', 'zh-CN', { emotion: 'happy' });
    });

    const readCloudTtsForm = () => ({
      ...getVoiceConfig(),
      mode: 'cloud',
      cloudEndpoint: bodyEl.querySelector('#tts-cloud-url')?.value.trim() || '',
      cloudApiKey: bodyEl.querySelector('#tts-cloud-key')?.value.trim() || '',
      cloudModel: bodyEl.querySelector('#tts-cloud-model')?.value.trim() || 'gpt-4o-mini-tts',
      cloudVoice: bodyEl.querySelector('#tts-cloud-voice')?.value.trim() || 'nova',
      cloudStyle: bodyEl.querySelector('#tts-cloud-style')?.value.trim() || ''
    });

    bodyEl.querySelector('#tts-cloud-save-btn')?.addEventListener('click', () => {
      saveVoiceConfig(readCloudTtsForm());
      playSfx('snap');
      const st = bodyEl.querySelector('#tts-cloud-status');
      if (st) st.textContent = '✅ Salvato / 已保存';
    });

    bodyEl.querySelector('#tts-cloud-test-btn')?.addEventListener('click', async () => {
      saveVoiceConfig(readCloudTtsForm());
      playSfx('pop');
      const st = bodyEl.querySelector('#tts-cloud-status');
      if (st) st.textContent = '🔊 Riproduzione…';
      await speak('Ciao! Questa è la mia nuova voce da compagna di avventure!', 'it-IT', { emotion: 'proud' });
    });

    bodyEl.querySelector('#tts-cloud-clear-cache-btn')?.addEventListener('click', async () => {
      await clearCloudTtsCache();
      playSfx('pop');
      const st = bodyEl.querySelector('#tts-cloud-status');
      if (st) st.textContent = '🧹 Cache svuotata / 缓存已清空';
    });

    bodyEl.querySelector('#reset-all-btn').addEventListener('click', async () => {
      if (!confirm('Azzera tutti i progressi locali? / 确定清空所有本地学习记录吗？')) return;
      await db.resetDatabase();
      gateUnlocked = false;
      await loadAppState();
    });
  }

  rootEl.appendChild(card);
}
