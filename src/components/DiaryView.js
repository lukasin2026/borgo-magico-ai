import { getState, getVisibleLessons, markCuriosityCardRead, navigate } from '../state.js';
import { t, biText, pickSpeechText, escapeHtml } from '../i18n.js';
import { speak, playSfx } from '../audio.js';
import { SUBJECT_META, SUBJECT_ORDER, CURIOSITY_CARDS_V2 } from '../data/curriculum.js';

let diaryTab = 'progress'; // 'progress' | 'art' | 'cards'

export function renderDiaryView(rootEl) {
  const s = getState();
  const lessons = getVisibleLessons();
  const completed = new Set(s.profile.completedLessons || []);
  const retryIds = s.profile.reviewQueue || [];
  const creations = s.creations || [];
  const unlockedCards = new Set(s.profile.curiosity?.unlockedCards || []);
  const readCards = new Set(s.profile.curiosity?.readCards || []);

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';

  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
      <h1>📓 ${escapeHtml(t('diaryTitle'))}</h1>
      <span class="hud-stat stars-pill">⭐ ${s.profile.economy.totalStars || 0}</span>
    </div>

    <div class="tabs-row">
      <button type="button" class="tab-btn ${diaryTab === 'progress' ? 'active' : ''}" data-dtab="progress">📊 ${escapeHtml(t('diaryProgressTab'))}</button>
      <button type="button" class="tab-btn ${diaryTab === 'art' ? 'active' : ''}" data-dtab="art">🎨 ${escapeHtml(t('diaryArtTab'))} (${creations.length})</button>
      <button type="button" class="tab-btn ${diaryTab === 'cards' ? 'active' : ''}" data-dtab="cards">📖 ${escapeHtml(t('diaryCardsTab'))} (${unlockedCards.size}/${CURIOSITY_CARDS_V2.length})</button>
    </div>

    <div id="diary-tab-body"></div>
  `;

  card.querySelectorAll('[data-dtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('pop');
      diaryTab = btn.getAttribute('data-dtab');
      rootEl.innerHTML = '';
      renderDiaryView(rootEl);
    });
  });

  const body = card.querySelector('#diary-tab-body');

  if (diaryTab === 'progress') {
    body.innerHTML = `
      <div class="cards-grid-4" style="margin-bottom:18px;">
        ${SUBJECT_ORDER.map((id) => {
          const m = SUBJECT_META[id];
          const list = lessons.filter((l) => l.subject === id);
          const done = list.filter((l) => completed.has(l.lessonId)).length;
          return `
            <div class="duo-panel">
              <div style="font-size:1.6rem;">${m.icon}</div>
              <div style="font-weight:800;margin:4px 0;">${biText(m.titleIt, m.titleZh, { inline: true })}</div>
              <div style="font-family:var(--font-display);font-size:1.3rem;color:${m.edge};">${done} / ${list.length}</div>
              <div class="mini-progress-track" style="margin-top:6px;">
                <div class="mini-progress-fill" style="width:${list.length ? Math.round((done / list.length) * 100) : 0}%;background:${m.color};"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <h3 style="margin-bottom:10px;">♻️ ${escapeHtml(t('reviewTitle'))} (${retryIds.length})</h3>
      ${
        retryIds.length === 0
          ? `<div class="duo-panel" style="color:var(--ink-muted);">${escapeHtml(t('reviewEmpty'))}</div>`
          : `<div class="cards-grid-3">
               ${retryIds.map((id) => {
                 const l = lessons.find((x) => x.lessonId === id);
                 if (!l) return '';
                 return `
                   <div class="gem-card" style="text-align:left;align-items:stretch;border-color:var(--duo-orange);">
                     <div style="font-weight:800;">${l.icon} ${biText(l.titleIt, l.titleZh)}</div>
                     <button type="button" class="btn btn-orange btn-sm" data-dre="${escapeHtml(l.lessonId)}">Ripassa →</button>
                   </div>
                 `;
               }).join('')}
             </div>`
      }
    `;
    body.querySelectorAll('[data-dre]').forEach((b) => b.addEventListener('click', () => {
      playSfx('snap');
      navigate('lesson', { lessonId: b.getAttribute('data-dre') });
    }));
  } else if (diaryTab === 'art') {
    if (!creations.length) {
      body.innerHTML = `<div class="duo-panel" style="text-align:center;color:var(--ink-muted);padding:32px;">🎨 ${escapeHtml(t('diaryNoArt'))}</div>`;
    } else {
      body.innerHTML = `
        <div class="cards-grid-3">
          ${creations.map((c) => `
            <div class="gem-card" style="text-align:left;align-items:stretch;">
              <img src="${escapeHtml(c.dataUrl)}" alt="${escapeHtml(c.titleIt)}" style="width:100%;border-radius:12px;border:2px solid var(--border-light);" />
              <div style="font-weight:800;font-size:0.9rem;">${biText(c.titleIt, c.titleZh)}</div>
              ${c.noteText ? `<p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">“${escapeHtml(c.noteText)}”</p>` : ''}
              <a class="btn btn-soft btn-sm" href="${escapeHtml(c.dataUrl)}" download="${escapeHtml(c.creationId)}.png">⬇️ PNG</a>
            </div>
          `).join('')}
        </div>
      `;
    }
  } else {
    body.innerHTML = `
      <div class="cards-grid-3">
        ${CURIOSITY_CARDS_V2.map((c) => {
          const isOpen = unlockedCards.has(c.id);
          const isRead = readCards.has(c.id);
          if (!isOpen) {
            return `
              <div class="gem-card" style="opacity:0.6;background:var(--bg-soft-field);">
                <div style="font-size:2rem;">🔒</div>
                <div style="font-weight:700;font-size:0.88rem;">${escapeHtml(c.cat)}</div>
                <p style="font-size:0.8rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('curiosityLocked'))}</p>
              </div>
            `;
          }
          return `
            <div class="gem-card" style="text-align:left;align-items:flex-start;justify-content:space-between;">
              <div>
                <div style="display:flex;justify-content:space-between;width:100%;gap:8px;margin-bottom:6px;">
                  <span style="font-size:1.8rem;">${c.icon}</span>
                  <span class="badge ${isRead ? 'badge-sage' : 'badge-honey'}">${escapeHtml(c.cat)}${isRead ? ' ✓' : ''}</span>
                </div>
                <h4 style="font-size:0.98rem;margin-bottom:6px;">${biText(c.titleIt, c.titleZh)}</h4>
                <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 10px;">${biText(c.bodyIt, c.bodyZh)}</p>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-read-c="${c.id}">🔊 ${escapeHtml(t('listenBtn'))}</button>
            </div>
          `;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('[data-read-c]').forEach((b) => b.addEventListener('click', async () => {
      const id = b.getAttribute('data-read-c');
      const item = CURIOSITY_CARDS_V2.find((x) => x.id === id);
      if (!item) return;
      await markCuriosityCardRead(id);
      const sp = pickSpeechText(`${item.titleIt}. ${item.bodyIt}`, `${item.titleZh}。${item.bodyZh}`);
      speak(sp.text, sp.lang, { emotion: 'curious' });
    }));
  }

  rootEl.appendChild(card);
}
