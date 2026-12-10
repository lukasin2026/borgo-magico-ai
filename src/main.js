import {
  loadAppState,
  getState,
  subscribe,
  navigate,
  completeOnboarding,
  changeLanguageMode,
  toggleSound,
  toggleMusic,
  toggleTts,
  getPetName,
  getPetImage
} from './state.js';
import { t, getLang, escapeHtml } from './i18n.js';
import { playSfx, initBgmUnlockHook } from './audio.js';
import { renderTownMap } from './components/TownMap.js';
import { renderAIBrainView } from './components/AIBrainView.js';
import { renderTownShopView } from './components/TownShopView.js';
import { renderCuriosityBook } from './components/CuriosityBook.js';
import { renderParentCorner, resetParentGate } from './components/ParentCorner.js';
import { BUILTIN_MISSION_CATALOG, renderWorkshopView, notifyWorkshopLanguageChange } from './workshops/index.js';

const appEl = document.getElementById('app');

function renderHud(s) {
  const mode = getLang();
  const petName = getPetName();
  const petImg = getPetImage();
  const showHome = s.activeView !== 'map' && s.activeView !== 'onboarding';
  const musicOn = s.profile.musicOn !== false;

  const hud = document.createElement('header');
  hud.className = 'top-hud';
  hud.innerHTML = `
    <div class="hud-group">
      ${
        showHome
          ? `<button type="button" class="btn btn-soft btn-sm" id="hud-home-btn">🗺️ ${escapeHtml(t('homeBtn'))}</button>`
          : `<span style="font-family:var(--font-display);font-weight:700;font-size:1.12rem;">✨ ${escapeHtml(t('appTitle'))}</span>`
      }
      ${
        s.profile.onboarded
          ? `<button type="button" class="hud-pill" id="hud-pet-btn" style="cursor:pointer;">
              <img class="hud-pet-thumb" src="${petImg}" alt="${escapeHtml(petName)}" />
              <span>${escapeHtml(petName)} · Lv.${s.profile.aiBrain.level}</span>
            </button>`
          : ''
      }
      ${
        s.profile.onboarded
          ? `<span class="hud-pill" title="${escapeHtml(t('acornsLabel'))}">🌰 ${s.profile.economy.acorns}</span>`
          : ''
      }
    </div>

    <div class="hud-group">
      <div class="lang-switch" role="group" aria-label="Language mode">
        <button type="button" class="lang-btn ${mode === 'it' ? 'active' : ''}" data-lang-mode="it">IT</button>
        <button type="button" class="lang-btn ${mode === 'both' ? 'active' : ''}" data-lang-mode="both">双语</button>
        <button type="button" class="lang-btn ${mode === 'zh' ? 'active' : ''}" data-lang-mode="zh">中文</button>
      </div>

      <button type="button" class="btn ${musicOn ? 'btn-honey' : 'btn-soft'} btn-sm btn-icon" id="hud-music-btn" title="${escapeHtml(musicOn ? t('musicOn') : t('musicOff'))}" aria-label="${escapeHtml(musicOn ? t('musicOn') : t('musicOff'))}">
        ${musicOn ? '🎼' : '🔇'}
      </button>
      <button type="button" class="btn btn-soft btn-sm btn-icon" id="hud-sound-btn" title="${escapeHtml(s.profile.soundOn ? t('soundOn') : t('soundOff'))}" aria-label="${escapeHtml(s.profile.soundOn ? t('soundOn') : t('soundOff'))}">
        ${s.profile.soundOn ? '🔔' : '🔕'}
      </button>
      <button type="button" class="btn btn-soft btn-sm btn-icon" id="hud-tts-btn" title="${escapeHtml(s.profile.ttsOn ? t('ttsOn') : t('ttsOff'))}" aria-label="${escapeHtml(s.profile.ttsOn ? t('ttsOn') : t('ttsOff'))}">
        ${s.profile.ttsOn ? '🗣️' : '🤫'}
      </button>
      ${
        s.profile.onboarded
          ? `<button type="button" class="btn btn-soft btn-sm" id="hud-parent-btn">🔐 ${escapeHtml(t('parentBtn'))}</button>`
          : ''
      }
    </div>
  `;

  hud.querySelector('#hud-home-btn')?.addEventListener('click', () => {
    playSfx('pop');
    resetParentGate();
    navigate('map');
  });

  hud.querySelector('#hud-pet-btn')?.addEventListener('click', () => {
    playSfx('pop');
    navigate('brain');
  });

  hud.querySelectorAll('[data-lang-mode]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const m = btn.getAttribute('data-lang-mode');
      playSfx('pop');
      notifyWorkshopLanguageChange(m);
      await changeLanguageMode(m);
    });
  });

  hud.querySelector('#hud-music-btn').addEventListener('click', async () => {
    await toggleMusic();
    playSfx('pop');
  });

  hud.querySelector('#hud-sound-btn').addEventListener('click', async () => {
    await toggleSound();
    playSfx('pop');
  });

  hud.querySelector('#hud-tts-btn').addEventListener('click', async () => {
    await toggleTts();
    playSfx('pop');
  });

  hud.querySelector('#hud-parent-btn')?.addEventListener('click', () => {
    playSfx('pop');
    navigate('parent');
  });

  return hud;
}

function renderOnboarding(rootEl) {
  let chosenPet = 'lumi';
  const wrap = document.createElement('div');
  wrap.className = 'onboarding-wrap anim-pop';

  const draw = () => {
    wrap.innerHTML = `
      <div style="font-size:2.2rem;margin-bottom:6px;">🏡✨</div>
      <h1 style="font-size:1.8rem;margin-bottom:8px;">${escapeHtml(t('onboardTitle'))}</h1>
      <p style="color:var(--ink-muted);max-width:620px;margin:0 auto;">${escapeHtml(t('onboardLead'))}</p>

      <div class="pet-choice-grid">
        <button type="button" class="pet-card ${chosenPet === 'lumi' ? 'selected' : ''}" data-pick-pet="lumi">
          <img src="./assets/images/lumi-fox.png" alt="Lumi" />
          <h3 style="margin-bottom:6px;">${escapeHtml(t('petLumiName'))}</h3>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('petLumiDesc'))}</p>
        </button>

        <button type="button" class="pet-card ${chosenPet === 'mochi' ? 'selected' : ''}" data-pick-pet="mochi">
          <img src="./assets/images/mochi-cat.png" alt="Mochi" />
          <h3 style="margin-bottom:6px;">${escapeHtml(t('petMochiName'))}</h3>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('petMochiDesc'))}</p>
        </button>
      </div>

      <div style="margin-bottom:18px;">
        <label for="onboard-nick" style="display:block;font-weight:700;margin-bottom:8px;">${escapeHtml(t('nicknameLabel'))}</label>
        <input id="onboard-nick" class="storybook-input" placeholder="${escapeHtml(t('nicknamePlaceholder'))}" maxlength="24" />
      </div>

      <button type="button" class="btn btn-primary" id="onboard-go-btn" style="font-size:1.12rem;padding:12px 30px;">
        🚀 ${escapeHtml(t('startAdventureBtn'))}
      </button>
    `;

    wrap.querySelectorAll('[data-pick-pet]').forEach((card) => {
      card.addEventListener('click', () => {
        playSfx('snap');
        chosenPet = card.getAttribute('data-pick-pet');
        draw();
      });
    });

    wrap.querySelector('#onboard-go-btn').addEventListener('click', async () => {
      playSfx('unlock');
      const nick = wrap.querySelector('#onboard-nick').value;
      await completeOnboarding({ petId: chosenPet, nickname: nick });
    });
  };

  draw();
  rootEl.appendChild(wrap);
}

function ensureShellMounts() {
  let hudMount = document.getElementById('hud-mount');
  let mainMount = document.getElementById('main-mount');
  if (!hudMount || !mainMount) {
    appEl.innerHTML = '';
    hudMount = document.createElement('div');
    hudMount.id = 'hud-mount';
    mainMount = document.createElement('main');
    mainMount.id = 'main-mount';
    mainMount.className = 'main-container';
    appEl.appendChild(hudMount);
    appEl.appendChild(mainMount);
  }
  return { hudMount, mainMount };
}

function renderApp(s, reason = 'full') {
  if (!s.ready) return;
  const { hudMount, mainMount } = ensureShellMounts();

  hudMount.innerHTML = '';
  hudMount.appendChild(renderHud(s));

  if (reason === 'hud' && s.activeView === 'workshop' && mainMount.childElementCount > 0) {
    return;
  }

  mainMount.innerHTML = '';
  if (s.activeView === 'onboarding') renderOnboarding(mainMount);
  else if (s.activeView === 'map') renderTownMap(mainMount);
  else if (s.activeView === 'workshop') renderWorkshopView(mainMount, s.activeWorkshopId, s.activeMissionId);
  else if (s.activeView === 'brain') renderAIBrainView(mainMount);
  else if (s.activeView === 'shop') renderTownShopView(mainMount);
  else if (s.activeView === 'curiosity') renderCuriosityBook(mainMount);
  else if (s.activeView === 'parent') renderParentCorner(mainMount);
}

function startEyeRestTimer() {
  setInterval(() => {
    const s = getState();
    if (!s.ready || !s.profile?.onboarded) return;
    const mins = s.profile.parentSettings?.breakMinutes ?? 18;
    if (mins <= 0) return;

    const elapsedMs = Date.now() - Math.max(s.sessionStartMs, s.breakShownAtMs || 0);
    if (elapsedMs >= mins * 60 * 1000) {
      s.breakShownAtMs = Date.now();
      const modalRoot = document.getElementById('modal-root');
      if (!modalRoot || modalRoot.innerHTML.trim() !== '') return;
      playSfx('sparkle');
      modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" style="text-align:center;">
            <div style="font-size:3rem;margin-bottom:8px;">🌿👀</div>
            <h2>${escapeHtml(t('breakTitle'))}</h2>
            <p style="color:var(--ink-muted);margin:10px 0 18px;">
              ${escapeHtml(t('breakBody', { pet: getPetName(), mins }))}
            </p>
            <button type="button" class="btn btn-primary" id="break-ok-btn">${escapeHtml(t('breakContinueBtn'))}</button>
          </div>
        </div>
      `;
      modalRoot.querySelector('#break-ok-btn').addEventListener('click', () => {
        modalRoot.innerHTML = '';
        playSfx('pop');
      });
    }
  }, 30000);
}

subscribe(renderApp);
initBgmUnlockHook();
loadAppState(BUILTIN_MISSION_CATALOG).then(() => {
  startEyeRestTimer();
});
