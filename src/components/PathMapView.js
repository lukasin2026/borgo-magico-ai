import {
  getState,
  getPetImage,
  getPetName,
  getVisibleLessons,
  setSessionMood,
  claimMilestoneChest,
  claimDailyQuestReward,
  navigate
} from '../state.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { playSfx } from '../audio.js';
import { SUBJECT_META, SUBJECT_ORDER } from '../data/curriculum.js';
import { getUnitsWithPacks } from '../data/season_1.js';
import { getLocalDateKey } from '../adaptive.js';

const S_CURVE_OFFSETS = [0, 48, 76, 42, -16, -68, -42, 0];

function renderSidebar(s) {
  const streak = s.profile.streak || { currentDays: 0, activeDates: [] };
  const activeSet = new Set(streak.activeDates || []);
  const dayLabels = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];
  const weekHtml = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000);
    const key = getLocalDateKey(d);
    const lit = activeSet.has(key);
    return `<div class="streak-day ${lit ? 'lit' : ''}">${lit ? '🔥' : dayLabels[d.getDay() === 0 ? 6 : d.getDay() - 1]}</div>`;
  }).join('');

  const q = s.profile.dailyQuests || { lessonsDone: 0, creationsDone: 0, independentDone: 0, claimed: false };
  const qAllDone = q.lessonsDone >= 2 && q.creationsDone >= 1 && q.independentDone >= 1;
  const reviewList = s.profile.reviewQueue || [];

  return `
    <div class="duo-panel">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-family:var(--font-display);font-weight:700;">🔥 ${escapeHtml(t('streakTitle'))}</span>
        <span class="badge badge-orange">${escapeHtml((streak.currentDays || 0) === 1 ? '1 giorno' : t('streakDays', { n: streak.currentDays || 0 }))}</span>
      </div>
      <div class="streak-week-row">${weekHtml}</div>
    </div>

    <div class="duo-panel">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
        <span style="font-family:var(--font-display);font-weight:700;">🎯 ${escapeHtml(t('dailyQuestsTitle'))}</span>
      </div>
      <div class="quest-row">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;">
          <span>${escapeHtml(t('questLessons'))}</span><span>${Math.min(2, q.lessonsDone)}/2</span>
        </div>
        <div class="mini-progress-track"><div class="mini-progress-fill" style="width:${Math.min(100, q.lessonsDone * 50)}%;background:var(--duo-green);"></div></div>
      </div>
      <div class="quest-row">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;">
          <span>${escapeHtml(t('questCreative'))}</span><span>${Math.min(1, q.creationsDone)}/1</span>
        </div>
        <div class="mini-progress-track"><div class="mini-progress-fill" style="width:${Math.min(100, q.creationsDone * 100)}%;background:var(--duo-rose);"></div></div>
      </div>
      <div class="quest-row">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;">
          <span>${escapeHtml(t('questIndep'))}</span><span>${Math.min(1, q.independentDone)}/1</span>
        </div>
        <div class="mini-progress-track"><div class="mini-progress-fill" style="width:${Math.min(100, q.independentDone * 100)}%;background:var(--duo-blue);"></div></div>
      </div>
      <button type="button" class="btn btn-honey btn-sm" id="claim-daily-btn" style="width:100%;margin-top:8px;" ${qAllDone && !q.claimed ? '' : 'disabled'}>
        🎁 ${escapeHtml(q.claimed ? t('claimedLabel') : t('claimReward'))}
      </button>
    </div>

    <div class="duo-panel">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <span style="font-family:var(--font-display);font-weight:700;">♻️ ${escapeHtml(t('reviewTitle'))}</span>
        <span class="badge ${reviewList.length ? 'badge-orange' : 'badge-sage'}">${reviewList.length}</span>
      </div>
      ${
        reviewList.length
          ? `<button type="button" class="btn btn-orange btn-sm" style="width:100%;" id="quick-review-btn">⚡ Ripassa ora</button>`
          : `<p style="font-size:0.83rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('reviewEmpty'))}</p>`
      }
    </div>
  `;
}

export function renderPathMapView(rootEl) {
  const s = getState();
  const filter = s.activeSubjectFilter || 'all';
  const lessons = getVisibleLessons();
  const units = getUnitsWithPacks(filter, s.packs, { includeGrade4: Boolean(s.profile.grade4Unlocked) });
  const completed = new Set(s.profile.completedLessons || []);
  const retrySet = new Set(s.profile.reviewQueue || []);
  const starsMap = s.profile.lessonStars || {};
  const claimedChests = new Set(s.profile.claimedChests || []);
  const petImg = getPetImage();
  const petName = getPetName();

  // First uncompleted lesson across visible units gets the bouncing INIZIA bubble
  const orderedIds = units.flatMap((u) =>
    lessons.filter((l) => (u.isPack ? l.packId === u.packId : l.unitId === u.unitId)).map((l) => l.lessonId)
  );
  const currentLessonId = orderedIds.find((id) => !completed.has(id)) || orderedIds[0];

  const moods = [
    { id: 'curiosa', icon: '🌟', key: 'moodCuriosa' },
    { id: 'calma', icon: '🌿', key: 'moodCalma' },
    { id: 'stanca', icon: '☁️', key: 'moodStanca' }
  ];

  const wrap = document.createElement('div');
  wrap.className = 'path-layout anim-pop';
  wrap.innerHTML = `
    <div class="path-main-col">
      <div class="mood-bar">
        <div style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
          <img src="${petImg}" alt="${escapeHtml(petName)}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid var(--duo-gold);" />
          <span>${escapeHtml(t('moodTitle'))}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${moods.map((m) => `
            <button type="button" class="mood-chip ${s.profile.moodToday === m.id ? 'active' : ''}" data-mood="${m.id}">
              ${m.icon} ${escapeHtml(t(m.key))}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="subject-strip">
        <button type="button" class="subject-pill ${filter === 'all' ? 'active' : ''}" data-subj="all" style="--subj-color:var(--duo-green);--subj-edge:var(--duo-green-edge);">
          🌈 ${escapeHtml(t('filterAll'))}
        </button>
        ${SUBJECT_ORDER.map((id) => {
          const m = SUBJECT_META[id];
          return `
            <button type="button" class="subject-pill ${filter === id ? 'active' : ''}" data-subj="${id}" style="--subj-color:${m.color};--subj-edge:${m.edge};">
              ${m.icon} ${escapeHtml(t(`subj_${id}`))}
            </button>
          `;
        }).join('')}
        ${s.profile.grade4Unlocked ? `<span class="badge badge-lav">🚀 ${escapeHtml(t('grade4Badge'))}</span>` : ''}
      </div>

      <div id="path-units-container" style="display:flex;flex-direction:column;gap:22px;">
        ${units.map((u, uIdx) => {
          const subj = SUBJECT_META[u.subject] || SUBJECT_META.matematica;
          const uLessons = lessons.filter((l) => (u.isPack ? l.packId === u.packId : l.unitId === u.unitId));
          const uDone = uLessons.filter((l) => completed.has(l.lessonId)).length;
          const mascotSide = uIdx % 2 === 0 ? 'right' : 'left';
          const mascotRowIdx = Math.min(uLessons.length - 1, 1);

          return `
            <section>
              <div class="path-unit-banner" style="--unit-bg:${subj.color};--unit-edge:${subj.edge};">
                <div>
                  <div class="path-unit-meta">${subj.icon} ${escapeHtml(subj.titleIt)} · ${u.grade === 4 ? '4ª PRIMARIA' : '3ª PRIMARIA'} · ${uDone}/${uLessons.length}</div>
                  <div class="path-unit-title">${biText(u.titleIt, u.titleZh)}</div>
                </div>
                <span class="badge" style="background:rgba(255,255,255,0.22);color:#FFFFFF;border-color:rgba(255,255,255,0.35);">
                  ${uDone === uLessons.length && uLessons.length > 0 ? '✅' : '⭐'} ${uDone}/${uLessons.length}
                </span>
              </div>

              <div class="path-nodes-wrap">
                ${(() => {
                  const pts = [];
                  let rowIdx = 0;
                  uLessons.forEach((_, i) => {
                    pts.push({ x: 130 + S_CURVE_OFFSETS[i % S_CURVE_OFFSETS.length], y: 20 + rowIdx * 100 + 41 });
                    rowIdx += 1;
                    if ((i + 1) % 4 === 0 && i < uLessons.length - 1) {
                      pts.push({ x: 130, y: 20 + rowIdx * 100 + 41 });
                      rowIdx += 1;
                    }
                  });
                  if (pts.length < 2) return '';
                  const totalH = 20 + rowIdx * 100 + 28;
                  let d = `M ${pts[0].x} ${pts[0].y}`;
                  for (let i = 1; i < pts.length; i += 1) {
                    const prev = pts[i - 1];
                    const cur = pts[i];
                    const midY = (prev.y + cur.y) / 2;
                    d += ` C ${prev.x} ${midY}, ${cur.x} ${midY}, ${cur.x} ${cur.y}`;
                  }
                  return `<svg class="path-trail-svg" viewBox="0 0 260 ${totalH}" preserveAspectRatio="none" aria-hidden="true">
                    <path d="${d}" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="16" stroke-linecap="round" />
                    <path d="${d}" fill="none" stroke="${subj.color}" stroke-opacity="0.45" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 14" />
                  </svg>`;
                })()}
                ${uLessons.map((l, idx) => {
                  const isDone = completed.has(l.lessonId);
                  const isCurrent = l.lessonId === currentLessonId;
                  const isRetry = retrySet.has(l.lessonId);
                  const offset = S_CURVE_OFFSETS[idx % S_CURVE_OFFSETS.length];
                  const stars = starsMap[l.lessonId] || 0;
                  const labelSide = offset >= 0 ? 'left' : 'right';
                  const chestId = `chest_${u.unitId}_${Math.floor(idx / 4)}`;
                  const showChestAfter = (idx + 1) % 4 === 0 && idx < uLessons.length - 1;
                  const chestUnlocked = uDone >= idx + 1;
                  const chestClaimed = claimedChests.has(chestId);

                  return `
                    <div class="path-node-row">
                      ${idx === mascotRowIdx ? `<img class="path-mascot-float ${mascotSide} anim-float" src="${petImg}" alt="${escapeHtml(petName)}" />` : ''}
                      <div style="position:relative;transform:translateX(${offset}px);">
                        ${isCurrent ? `<div class="path-start-bubble">${escapeHtml(t('startBubble'))}</div>` : ''}
                        <button type="button"
                          class="path-node-btn ${isCurrent ? 'is-current' : ''} ${isDone ? 'is-done' : ''} ${isRetry && !isDone ? 'is-retry' : ''}"
                          data-open-lesson="${escapeHtml(l.lessonId)}"
                          style="--node-bg:${subj.color};--node-edge:${subj.edge};"
                          aria-label="${escapeHtml(l.titleIt)}">
                          <span>${isDone ? '✓' : l.icon}</span>
                          ${stars > 0 ? `<span class="path-node-stars">${'★'.repeat(stars)}</span>` : ''}
                        </button>
                        <div class="path-node-label ${labelSide}">
                          ${biText(l.titleIt, l.titleZh)}
                        </div>
                      </div>
                    </div>
                    ${
                      showChestAfter
                        ? `<div class="path-node-row">
                             <button type="button" class="path-chest-btn ${chestClaimed ? 'claimed' : ''}"
                               data-claim-chest="${chestId}" ${chestUnlocked && !chestClaimed ? '' : 'disabled'}
                               title="${chestUnlocked ? 'Apri baule (+30)' : 'Completa le 4 lezioni sopra'}">
                               ${chestClaimed ? '📭' : chestUnlocked ? '🎁' : '🔒'}
                             </button>
                           </div>`
                        : ''
                    }
                  `;
                }).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
    </div>

    <aside class="path-side-col">
      ${renderSidebar(s)}
    </aside>
  `;

  wrap.querySelectorAll('[data-mood]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      playSfx('snap');
      await setSessionMood(btn.getAttribute('data-mood'));
    });
  });

  wrap.querySelectorAll('[data-subj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('pop');
      navigate('map', { subjectFilter: btn.getAttribute('data-subj') });
    });
  });

  wrap.querySelectorAll('[data-open-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('snap');
      navigate('lesson', { lessonId: btn.getAttribute('data-open-lesson') });
    });
  });

  wrap.querySelectorAll('[data-claim-chest]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const gained = await claimMilestoneChest(btn.getAttribute('data-claim-chest'));
      if (gained) playSfx('success');
    });
  });

  wrap.querySelector('#claim-daily-btn')?.addEventListener('click', async () => {
    const bonus = await claimDailyQuestReward();
    if (bonus) playSfx('success');
  });

  wrap.querySelector('#quick-review-btn')?.addEventListener('click', () => {
    const first = s.profile.reviewQueue[0];
    if (first) {
      playSfx('snap');
      navigate('lesson', { lessonId: first });
    }
  });

  rootEl.appendChild(wrap);
}
