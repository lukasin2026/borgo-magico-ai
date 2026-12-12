import {
  getState,
  getPetName,
  getWorkshopStats,
  PET_ACCESSORY_CATALOG,
  unlockAndEquipShopItem
} from '../state.js';
import { t, biText, escapeHtml } from '../i18n.js';
import { renderPetMedallion } from './PetAvatar.js';
import { playSfx } from '../audio.js';

export function renderAIBrainView(rootEl) {
  const s = getState();
  const petName = getPetName();
  const brain = s.profile.aiBrain;
  const eco = s.profile.economy;

  const lobes = [
    { id: 'bakery', x: 180, y: 70, icon: '🥐', labelIt: 'Calcolo', labelZh: '计算', color: '#F2A93B' },
    { id: 'library', x: 310, y: 120, icon: '🦉', labelIt: 'Logica', labelZh: '逻辑', color: '#56A0D3' },
    { id: 'garden', x: 265, y: 235, icon: '🌷', labelIt: 'Spazio', labelZh: '几何', color: '#5A9E6F' },
    { id: 'market', x: 95, y: 235, icon: '🍕', labelIt: 'Frazioni', labelZh: '分数', color: '#E6745E' },
    { id: 'lab', x: 50, y: 120, icon: '🔭', labelIt: 'Dati & IA', labelZh: 'AI 数据', color: '#8B7CC8' }
  ].map((l) => ({ ...l, mastery: getWorkshopStats(l.id).mastery }));

  const unlockedAcc = PET_ACCESSORY_CATALOG.filter((a) => eco.unlockedAccessories.includes(a.id));

  const card = document.createElement('div');
  card.className = 'subview-card anim-pop';
  card.innerHTML = `
    <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:20px;">
      ${renderPetMedallion({ emotion: 'proud', size: 96 })}
      <div style="flex:1;min-width:220px;">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h1 style="font-size:1.5rem;">${escapeHtml(t('brainTitle', { pet: petName }))}</h1>
          <span class="badge badge-lav">Lv.${brain.level} · ${brain.xp} XP</span>
        </div>
        <p style="margin:6px 0 0;color:var(--ink-muted);">${escapeHtml(t('brainSubtitle'))}</p>
      </div>
    </div>

    <div class="workshop-split" style="align-items:stretch;">
      <div class="stage-canvas-box" style="text-align:center;">
        <svg viewBox="0 0 360 290" style="width:100%;max-width:360px;margin:0 auto;">
          <!-- Neural Connections -->
          ${lobes
            .map(
              (l) => `
              <line x1="180" y1="155" x2="${l.x}" y2="${l.y}" stroke="${l.color}" stroke-width="${2 + l.mastery / 25}" stroke-opacity="0.55" stroke-dasharray="5 4" />
            `
            )
            .join('')}
          <!-- Center Core -->
          <circle cx="180" cy="155" r="38" fill="#FFFDF9" stroke="#F2B84B" stroke-width="4" />
          <text x="180" y="151" text-anchor="middle" font-size="22">🧠</text>
          <text x="180" y="173" text-anchor="middle" font-size="12" font-weight="800" fill="#3A2E2A">Lv.${brain.level}</text>
          <!-- Skill Lobes -->
          ${lobes
            .map(
              (l) => `
              <g>
                <circle cx="${l.x}" cy="${l.y}" r="${24 + l.mastery * 0.1}" fill="${l.color}" fill-opacity="0.2" stroke="${l.color}" stroke-width="3" />
                <text x="${l.x}" y="${l.y - 2}" text-anchor="middle" font-size="18">${l.icon}</text>
                <text x="${l.x}" y="${l.y + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#3A2E2A">${l.mastery}%</text>
              </g>
            `
            )
            .join('')}
        </svg>

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:8px;">
          <span class="badge badge-sky">🧩 ${escapeHtml(t('brainAlgosLabel'))}: ${brain.lessonsTaughtCount ?? brain.algorithmsTaughtCount ?? 0}</span>
          <span class="badge badge-coral">🧪 ${escapeHtml(t('brainSamplesLabel'))}: ${brain.trainedExamplesCount}</span>
        </div>
      </div>

      <div class="stage-canvas-box">
        <h3 style="margin-bottom:12px;">✨ ${escapeHtml(t('brainClosetTitle'))}</h3>
        ${
          unlockedAcc.length === 0
            ? `<p style="color:var(--ink-muted);">${escapeHtml(t('brainNoAcc'))}</p>`
            : `<div class="cards-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));">
                ${unlockedAcc
                  .map((a) => {
                    const equipped = eco.equippedAccessory === a.id;
                    return `
                      <div class="gem-card">
                        <div style="font-size:2rem;">${a.icon}</div>
                        <div style="font-weight:700;font-size:0.9rem;">${biText(a.titleIt, a.titleZh)}</div>
                        <button type="button" class="btn btn-sm ${equipped ? 'btn-primary' : 'btn-soft'}" data-equip-acc="${a.id}">
                          ${escapeHtml(equipped ? t('equippedBtn') : t('equipBtn'))}
                        </button>
                      </div>
                    `;
                  })
                  .join('')}
              </div>`
        }
      </div>
    </div>
  `;

  card.querySelectorAll('[data-equip-acc]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      playSfx('sparkle');
      await unlockAndEquipShopItem('accessory', btn.getAttribute('data-equip-acc'), 0);
    });
  });

  rootEl.appendChild(card);
}
