import {
  getState,
  getPetName,
  getWorkshopStats,
  navigate,
  TOWN_DECOR_CATALOG
} from '../state.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { renderPetDialogue } from './PetAvatar.js';
import { playSfx } from '../audio.js';

export const WORKSHOP_META = [
  {
    id: 'bakery',
    icon: '🥐',
    pinX: 19,
    pinY: 38,
    titleKey: 'ws_bakery_title',
    subKey: 'ws_bakery_sub',
    color: 'honey'
  },
  {
    id: 'library',
    icon: '🦉',
    pinX: 50,
    pinY: 36,
    titleKey: 'ws_library_title',
    subKey: 'ws_library_sub',
    color: 'sky'
  },
  {
    id: 'garden',
    icon: '🌷',
    pinX: 27,
    pinY: 70,
    titleKey: 'ws_garden_title',
    subKey: 'ws_garden_sub',
    color: 'sage'
  },
  {
    id: 'market',
    icon: '🍕',
    pinX: 77,
    pinY: 66,
    titleKey: 'ws_market_title',
    subKey: 'ws_market_sub',
    color: 'coral'
  },
  {
    id: 'lab',
    icon: '🔭',
    pinX: 81,
    pinY: 24,
    titleKey: 'ws_lab_title',
    subKey: 'ws_lab_sub',
    color: 'lav'
  }
];

export function renderTownMap(rootEl) {
  const s = getState();
  const petName = getPetName();
  const teacherName = s.profile.nickname || 'Maestra';
  const focusList = s.profile.parentSettings?.focusWorkshops || [];
  const daily = s.dailyCourse;

  const wrapper = document.createElement('div');
  wrapper.className = 'town-hero-grid';

  // Pet Welcome Dialogue
  const dialogue = renderPetDialogue({
    emotion: 'happy',
    textIt: `Ehi ${teacherName}! Che bello vederti! Cosa esploriamo oggi insieme?`,
    textZh: `嗨 ${teacherName}！见到你真开心！我们今天一起去探索什么有趣的小魔法呢？`
  });
  wrapper.appendChild(dialogue);

  // Daily Customized Micro-Course Banner
  if (daily?.steps?.length) {
    const stepTitles = [
      { key: 'dailyStepReview', badge: 'badge-sky' },
      { key: 'dailyStepFocus', badge: 'badge-honey' },
      { key: 'dailyStepCuriosity', badge: 'badge-lav' }
    ];
    const banner = document.createElement('section');
    banner.className = 'daily-course-banner';
    banner.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <h2 style="font-size:1.18rem;">🌟 ${escapeHtml(t('dailyTitle'))}</h2>
          <p style="margin:4px 0 0;font-size:0.88rem;color:var(--ink-muted);">${escapeHtml(t('dailySubtitle'))}</p>
        </div>
        <span class="badge badge-honey">${daily.steps.filter((x) => x.completed).length}/3</span>
      </div>
      <div class="daily-steps-grid">
        ${daily.steps
          .map((st, idx) => {
            const meta = WORKSHOP_META.find((w) => w.id === st.workshopId) || WORKSHOP_META[0];
            const info = stepTitles[idx] || stepTitles[0];
            return `
              <div class="daily-step-card ${st.completed ? 'completed' : ''}">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                    <span class="badge ${info.badge}">${escapeHtml(t(info.key))}</span>
                    <span>${meta.icon}</span>
                  </div>
                  <div style="font-size:0.9rem;font-weight:700;">${biText(st.rationaleIt, st.rationaleZh)}</div>
                </div>
                <div style="display:flex;justify-content:flex-end;">
                  ${
                    st.completed
                      ? `<span class="badge badge-sage">✓ ${escapeHtml(t('dailyDoneBadge'))}</span>`
                      : `<button type="button" class="btn btn-honey btn-sm" data-daily-ws="${st.workshopId}" data-daily-mission="${escapeHtml(st.missionId || '')}">${escapeHtml(t('dailyStartBtn'))} →</button>`
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
    wrapper.appendChild(banner);
  }

  // Interactive Town Map Stage + Mobile Card Fallback
  const placedDecorHtml = (s.profile.economy.placedDecor || [])
    .map((id) => {
      const dec = TOWN_DECOR_CATALOG.find((d) => d.id === id);
      if (!dec) return '';
      return `<span class="map-decor-sticker" style="left:${dec.x}%;top:${dec.y}%;" title="${escapeHtml(dec.titleIt)}">${dec.icon}</span>`;
    })
    .join('');

  const pinsHtml = WORKSHOP_META.map((w) => {
    const stats = getWorkshopStats(w.id);
    const isFocus = focusList.includes(w.id);
    return `
      <button type="button" class="map-pin ${isFocus ? 'is-focus' : ''}" style="left:${w.pinX}%;top:${w.pinY}%;" data-open-ws="${w.id}">
        ${isFocus ? `<span class="pin-focus-badge">⭐ ${escapeHtml(t('focusRibbon'))}</span>` : ''}
        <div style="font-size:1.45rem;line-height:1;">${w.icon}</div>
        <div class="pin-title">${escapeHtml(t(w.titleKey))}</div>
        <div class="pin-meta">
          <span>${escapeHtml(t('tierBadge', { tier: stats.tier }))}</span>
          <span>· ${stats.mastery}%</span>
        </div>
        <div class="mini-progress-track">
          <div class="mini-progress-fill" style="width:${stats.mastery}%;"></div>
        </div>
      </button>
    `;
  }).join('');

  const mobileCardsHtml = WORKSHOP_META.map((w) => {
    const stats = getWorkshopStats(w.id);
    const isFocus = focusList.includes(w.id);
    return `
      <button type="button" class="dock-card" style="width:100%;${isFocus ? 'border-color:var(--honey-dark);background:#FFF9E6;' : ''}" data-open-ws="${w.id}">
        <div class="dock-icon" style="background:var(--bg-soft-field);">${w.icon}</div>
        <div style="flex:1;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
            <strong>${escapeHtml(t(w.titleKey))}</strong>
            ${isFocus ? `<span class="badge badge-honey">⭐ ${escapeHtml(t('focusRibbon'))}</span>` : `<span class="badge badge-sky">${escapeHtml(t('tierBadge', { tier: stats.tier }))}</span>`}
          </div>
          <div style="font-size:0.84rem;color:var(--ink-muted);margin:2px 0 6px;">${escapeHtml(t(w.subKey))}</div>
          <div class="mini-progress-track"><div class="mini-progress-fill" style="width:${stats.mastery}%;"></div></div>
        </div>
      </button>
    `;
  }).join('');

  const mapCard = document.createElement('section');
  mapCard.className = 'map-stage-card';
  mapCard.innerHTML = `
    <div class="map-canvas">
      <img class="map-bg-img" src="./assets/images/town-map-bg.jpg" alt="Borgo Magico AI Village Map" />
      ${placedDecorHtml}
      <div class="map-pin-layer">${pinsHtml}</div>
    </div>
    <div class="workshop-cards-fallback">${mobileCardsHtml}</div>
  `;
  wrapper.appendChild(mapCard);

  // Bottom Storybook Dock
  const unlockedCardsCount = s.profile.curiosity?.unlockedCards?.length || 2;
  const dock = document.createElement('section');
  dock.className = 'town-dock';
  dock.innerHTML = `
    <button type="button" class="dock-card" id="dock-brain-btn">
      <div class="dock-icon" style="background:var(--lavender-soft);">🧠</div>
      <div>
        <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;">${escapeHtml(t('dockBrainTitle'))}</div>
        <div style="font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(t('dockBrainSub', { level: s.profile.aiBrain.level }))}</div>
      </div>
    </button>
    <button type="button" class="dock-card" id="dock-shop-btn">
      <div class="dock-icon" style="background:var(--honey-soft);">🏡</div>
      <div>
        <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;">${escapeHtml(t('dockShopTitle'))}</div>
        <div style="font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(t('dockShopSub'))}</div>
      </div>
    </button>
    <button type="button" class="dock-card" id="dock-curiosity-btn">
      <div class="dock-icon" style="background:var(--sage-soft);">📖</div>
      <div>
        <div style="font-family:var(--font-display);font-weight:700;font-size:1.05rem;">${escapeHtml(t('dockCuriosityTitle'))}</div>
        <div style="font-size:0.86rem;color:var(--ink-muted);">${escapeHtml(t('dockCuriositySub', { unlocked: unlockedCardsCount }))}</div>
      </div>
    </button>
  `;
  wrapper.appendChild(dock);

  // Wire navigation
  wrapper.querySelectorAll('[data-open-ws]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('pop');
      navigate('workshop', { workshopId: btn.getAttribute('data-open-ws'), missionId: null });
    });
  });

  wrapper.querySelectorAll('[data-daily-ws]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('sparkle');
      navigate('workshop', {
        workshopId: btn.getAttribute('data-daily-ws'),
        missionId: btn.getAttribute('data-daily-mission') || null
      });
    });
  });

  dock.querySelector('#dock-brain-btn').addEventListener('click', () => {
    playSfx('pop');
    navigate('brain');
  });
  dock.querySelector('#dock-shop-btn').addEventListener('click', () => {
    playSfx('pop');
    navigate('shop');
  });
  dock.querySelector('#dock-curiosity-btn').addEventListener('click', () => {
    playSfx('pop');
    navigate('curiosity');
  });

  rootEl.appendChild(wrapper);
}
