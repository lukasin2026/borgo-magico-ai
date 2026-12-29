import { getState, getVisibleLessons, navigate } from '../state.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { playSfx } from '../audio.js';
import { SUBJECT_META, SUBJECT_ORDER } from '../data/curriculum.js';

export function renderLessonsBrowserView(rootEl) {
  const s = getState();
  const filter = s.activeSubjectFilter || 'all';
  const lessons = getVisibleLessons();
  const completed = new Set(s.profile.completedLessons || []);
  const retrySet = new Set(s.profile.reviewQueue || []);
  const starsMap = s.profile.lessonStars || {};

  const filtered = filter === 'all' ? lessons : lessons.filter((l) => l.subject === filter);

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';
  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
      <h1>📚 ${escapeHtml(t('tabLessons'))}</h1>
      <span class="badge badge-sage">${completed.size} / ${lessons.length} completate</span>
    </div>

    <div class="cards-grid-4" style="margin-bottom:18px;">
      ${SUBJECT_ORDER.map((id) => {
        const m = SUBJECT_META[id];
        const list = lessons.filter((l) => l.subject === id);
        const done = list.filter((l) => completed.has(l.lessonId)).length;
        return `
          <button type="button" class="gem-card" data-lsubj="${id}" style="cursor:pointer;border-color:${filter === id ? m.color : 'var(--border-light)'};background:${filter === id ? m.soft : '#FFFFFF'};text-align:left;align-items:stretch;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:1.7rem;">${m.icon}</span>
              <span class="badge badge-soft">${done}/${list.length}</span>
            </div>
            <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;">${biText(m.titleIt, m.titleZh, { inline: true })}</div>
            <div class="mini-progress-track"><div class="mini-progress-fill" style="width:${list.length ? Math.round((done / list.length) * 100) : 0}%;background:${m.color};"></div></div>
          </button>
        `;
      }).join('')}
    </div>

    ${
      retrySet.size
        ? `<div class="duo-panel" style="background:var(--duo-orange-soft);border-color:#FFD18C;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
             <span style="font-weight:800;color:#8C4900;">♻️ ${escapeHtml(t('reviewTitle'))}: ${retrySet.size} lezioni da riprovare!</span>
             <button type="button" class="btn btn-orange btn-sm" id="lb-review-go">Ripassa ora →</button>
           </div>`
        : ''
    }

    <div class="tabs-row">
      <button type="button" class="tab-btn ${filter === 'all' ? 'active' : ''}" data-lsubj="all">🌈 ${escapeHtml(t('filterAll'))} (${lessons.length})</button>
      ${SUBJECT_ORDER.map((id) => `<button type="button" class="tab-btn ${filter === id ? 'active' : ''}" data-lsubj="${id}">${SUBJECT_META[id].icon} ${escapeHtml(t(`subj_${id}`))}</button>`).join('')}
    </div>

    <div class="cards-grid-3">
      ${filtered.map((l) => {
        const m = SUBJECT_META[l.subject] || SUBJECT_META.matematica;
        const done = completed.has(l.lessonId);
        const retry = retrySet.has(l.lessonId);
        const st = starsMap[l.lessonId] || 0;
        return `
          <div class="gem-card" style="text-align:left;align-items:stretch;justify-content:space-between;border-color:${retry ? 'var(--duo-orange)' : done ? 'var(--duo-green)' : 'var(--border-light)'};">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
                <span style="font-size:1.6rem;">${l.icon}</span>
                <span class="badge" style="background:${m.soft};color:${m.edge};">${l.grade === 4 ? '4ª' : '3ª'} · ${escapeHtml(m.titleIt)}</span>
              </div>
              <div style="font-weight:800;font-size:0.96rem;margin-bottom:4px;">${biText(l.titleIt, l.titleZh)}</div>
              <div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:10px;">
                ${done ? `${'⭐'.repeat(st)} Completata` : retry ? '♻️ Da riprovare' : 'Pronta da esplorare'}
              </div>
            </div>
            <button type="button" class="btn btn-sm ${done ? 'btn-soft' : 'btn-primary'}" data-start-l="${escapeHtml(l.lessonId)}">
              ${done ? '↺ Ripeti' : '▶ Inizia'}
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;

  card.querySelectorAll('[data-lsubj]').forEach((b) => b.addEventListener('click', () => {
    playSfx('pop');
    navigate('lessons', { subjectFilter: b.getAttribute('data-lsubj') });
  }));
  card.querySelectorAll('[data-start-l]').forEach((b) => b.addEventListener('click', () => {
    playSfx('snap');
    navigate('lesson', { lessonId: b.getAttribute('data-start-l') });
  }));
  card.querySelector('#lb-review-go')?.addEventListener('click', () => {
    const first = [...retrySet][0];
    if (first) navigate('lesson', { lessonId: first });
  });

  rootEl.appendChild(card);
}
