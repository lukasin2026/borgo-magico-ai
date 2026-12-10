import {
  getState,
  getPetName,
  TOWN_DECOR_CATALOG,
  PET_ACCESSORY_CATALOG,
  unlockAndEquipShopItem
} from '../state.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { playSfx } from '../audio.js';

export function showToast(msg) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast-pill';
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

export function renderTownShopView(rootEl) {
  const s = getState();
  const eco = s.profile.economy;
  const petName = getPetName();

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';

  const decorHtml = TOWN_DECOR_CATALOG.map((d) => {
    const owned = eco.unlockedDecor.includes(d.id);
    const placed = eco.placedDecor.includes(d.id);
    return `
      <div class="gem-card" style="padding:14px;">
        <div style="font-size:2.3rem;">${d.icon}</div>
        <div style="font-weight:800;">${biText(d.titleIt, d.titleZh)}</div>
        <button type="button" class="btn btn-sm ${placed ? 'btn-primary' : owned ? 'btn-soft' : 'btn-honey'}"
          data-shop-kind="decor" data-shop-id="${d.id}" data-shop-cost="${d.cost}">
          ${escapeHtml(owned ? (placed ? t('removeBtn') : t('placeBtn')) : t('buyBtn', { cost: d.cost }))}
        </button>
      </div>
    `;
  }).join('');

  const accHtml = PET_ACCESSORY_CATALOG.map((a) => {
    const owned = eco.unlockedAccessories.includes(a.id);
    const equipped = eco.equippedAccessory === a.id;
    return `
      <div class="gem-card" style="padding:14px;">
        <div style="font-size:2.3rem;">${a.icon}</div>
        <div style="font-weight:800;">${biText(a.titleIt, a.titleZh)}</div>
        <button type="button" class="btn btn-sm ${equipped ? 'btn-primary' : owned ? 'btn-soft' : 'btn-honey'}"
          data-shop-kind="accessory" data-shop-id="${a.id}" data-shop-cost="${a.cost}">
          ${escapeHtml(owned ? (equipped ? t('equippedBtn') : t('equipBtn')) : t('buyBtn', { cost: a.cost }))}
        </button>
      </div>
    `;
  }).join('');

  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
      <h1 style="font-size:1.5rem;">🏡 ${escapeHtml(t('shopTitle'))}</h1>
      <span class="hud-pill">🌰 ${eco.acorns} ${escapeHtml(t('acornsLabel'))}</span>
    </div>

    <h3 style="margin-bottom:10px;">✨ ${escapeHtml(t('shopDecorTitle'))}</h3>
    <div class="cards-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(175px,1fr));margin-bottom:24px;">
      ${decorHtml}
    </div>

    <h3 style="margin-bottom:10px;">🎀 ${escapeHtml(t('shopAccTitle', { pet: petName }))}</h3>
    <div class="cards-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(175px,1fr));">
      ${accHtml}
    </div>
  `;

  card.querySelectorAll('[data-shop-kind]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const kind = btn.getAttribute('data-shop-kind');
      const id = btn.getAttribute('data-shop-id');
      const cost = Number(btn.getAttribute('data-shop-cost'));
      const res = await unlockAndEquipShopItem(kind, id, cost);
      if (res.ok) {
        playSfx('unlock');
      } else {
        playSfx('gentleOops');
        showToast(t('notEnoughAcorns'));
      }
    });
  });

  rootEl.appendChild(card);
}
