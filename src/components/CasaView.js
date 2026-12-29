import {
  getState,
  getPetName,
  getPetImage,
  CASA_DECOR_CATALOG,
  PET_ACCESSORY_CATALOG,
  buyOrToggleDecor,
  buyOrEquipAccessory,
  switchActivePet
} from '../state.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { playSfx } from '../audio.js';

let casaTab = 'decor'; // 'decor' | 'outfit'

export function renderCasaView(rootEl) {
  const s = getState();
  const eco = s.profile.economy;
  const petName = getPetName();
  const petImg = getPetImage();
  const accObj = PET_ACCESSORY_CATALOG.find((a) => a.id === eco.equippedAccessory);

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';
  card.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div class="pet-medallion" style="width:62px;height:62px;">
          <img src="${petImg}" alt="${escapeHtml(petName)}" />
          ${accObj ? `<span class="pet-acc-badge">${accObj.icon}</span>` : ''}
        </div>
        <div>
          <h1 style="font-size:1.4rem;">🏡 ${escapeHtml(t('casaTitle'))}</h1>
          <div style="font-size:0.86rem;color:var(--ink-muted);font-weight:700;">
            ${escapeHtml(petName)} · Lv.${s.profile.aiBrain.level} (${s.profile.aiBrain.xp} XP)
          </div>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <span class="hud-stat stars-pill">🪙 ${eco.coins}</span>
        <button type="button" class="btn btn-soft btn-sm" id="casa-switch-pet">
          🔄 ${escapeHtml(t('casaSwitchPet'))}: ${s.profile.petId === 'lumi' ? 'Mochi' : 'Lumi'}
        </button>
      </div>
    </div>

    <div class="casa-meadow" style="margin-bottom:18px;">
      <img class="meadow-bg" src="./assets/images/town-map-bg.jpg" alt="Giardino di Casa" />
      ${(eco.placedDecor || []).map((id) => {
        const d = CASA_DECOR_CATALOG.find((x) => x.id === id);
        if (!d) return '';
        return `<div class="casa-decor-item" style="left:${d.x}%;top:${d.y}%;" title="${escapeHtml(d.titleIt)}">${d.icon}</div>`;
      }).join('')}
    </div>

    <div class="tabs-row">
      <button type="button" class="tab-btn ${casaTab === 'decor' ? 'active' : ''}" data-ctab="decor">🌳 ${escapeHtml(t('casaDecorTab'))}</button>
      <button type="button" class="tab-btn ${casaTab === 'outfit' ? 'active' : ''}" data-ctab="outfit">👑 ${escapeHtml(t('casaOutfitTab'))}</button>
    </div>

    <div id="casa-toast" style="margin-bottom:10px;font-weight:800;color:var(--duo-orange-edge);"></div>

    <div class="cards-grid-3">
      ${
        casaTab === 'decor'
          ? CASA_DECOR_CATALOG.map((item) => {
              const unlocked = eco.unlockedDecor.includes(item.id);
              const placed = eco.placedDecor.includes(item.id);
              return `
                <div class="gem-card">
                  <div style="font-size:2.4rem;">${item.icon}</div>
                  <div style="font-weight:800;">${biText(item.titleIt, item.titleZh)}</div>
                  <button type="button" class="btn btn-sm ${unlocked ? (placed ? 'btn-soft' : 'btn-primary') : 'btn-honey'}" data-decor-btn="${item.id}">
                    ${unlocked ? escapeHtml(placed ? t('removeBtn') : t('placeBtn')) : escapeHtml(t('buyBtn', { cost: item.cost }))}
                  </button>
                </div>
              `;
            }).join('')
          : PET_ACCESSORY_CATALOG.map((item) => {
              const unlocked = eco.unlockedAccessories.includes(item.id);
              const equipped = eco.equippedAccessory === item.id;
              return `
                <div class="gem-card">
                  <div style="font-size:2.4rem;">${item.icon}</div>
                  <div style="font-weight:800;">${biText(item.titleIt, item.titleZh)}</div>
                  <button type="button" class="btn btn-sm ${unlocked ? (equipped ? 'btn-primary' : 'btn-soft') : 'btn-honey'}" data-acc-btn="${item.id}">
                    ${unlocked ? escapeHtml(equipped ? t('equippedBtn') : t('equipBtn')) : escapeHtml(t('buyBtn', { cost: item.cost }))}
                  </button>
                </div>
              `;
            }).join('')
      }
    </div>
  `;

  card.querySelector('#casa-switch-pet').addEventListener('click', async () => {
    playSfx('snap');
    await switchActivePet(s.profile.petId === 'lumi' ? 'mochi' : 'lumi');
  });

  card.querySelectorAll('[data-ctab]').forEach((b) => b.addEventListener('click', () => {
    playSfx('pop');
    casaTab = b.getAttribute('data-ctab');
    rootEl.innerHTML = '';
    renderCasaView(rootEl);
  }));

  const toastEl = card.querySelector('#casa-toast');
  card.querySelectorAll('[data-decor-btn]').forEach((b) => b.addEventListener('click', async () => {
    const res = await buyOrToggleDecor(b.getAttribute('data-decor-btn'));
    if (!res.ok) { toastEl.textContent = t('notEnoughCoins'); playSfx('gentleOops'); }
    else playSfx('unlock');
  }));
  card.querySelectorAll('[data-acc-btn]').forEach((b) => b.addEventListener('click', async () => {
    const res = await buyOrEquipAccessory(b.getAttribute('data-acc-btn'));
    if (!res.ok) { toastEl.textContent = t('notEnoughCoins'); playSfx('gentleOops'); }
    else playSfx('unlock');
  }));

  rootEl.appendChild(card);
}
