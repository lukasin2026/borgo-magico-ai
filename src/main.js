import {
  loadAppState,
  subscribe,
  navigate,
  completeOnboarding,
  changeLanguageMode,
  toggleSound,
  toggleMusic,
  toggleTts,
  getPetName,
  getVisibleLessons
} from './state.js';
import { t, getLang, escapeHtml } from './i18n.js';
import { playSfx, initBgmUnlockHook } from './audio.js';
import { renderPathMapView } from './components/PathMapView.js';
import { renderLessonsBrowserView } from './components/LessonsBrowserView.js';
import { renderDiaryView } from './components/DiaryView.js';
import { renderCasaView } from './components/CasaView.js';
import { renderLessonPlayer } from './components/LessonPlayer.js';
import { renderParentCorner, resetParentGate } from './components/ParentCorner.js';

const appEl = document.getElementById('app');

function renderHud(s) {
  const mode = getLang();
  const musicOn = s.profile.musicOn !== false;
  const streakDays = s.profile.streak?.currentDays || 0;
  const stars = s.profile.economy?.totalStars || 0;
  const coins = s.profile.economy?.coins || 0;

  const hud = document.createElement('header');
  hud.className = 'top-hud';
  hud.innerHTML = `
    <div class="hud-group">
      <button type="button" class="hud-brand" id="hud-brand-btn">
        <span style="font-size:1.3rem;">🦊</span>
        <span>${escapeHtml(t('appTitle'))}</span>
      </button>
      ${
        s.profile.onboarded
          ? `<nav class="hud-tabs" aria-label="Main navigation">
              <button type="button" class="hud-tab ${s.activeView === 'map' ? 'active' : ''}" data-nav="map">🗺️ ${escapeHtml(t('tabMap'))}</button>
              <button type="button" class="hud-tab ${s.activeView === 'lessons' ? 'active' : ''}" data-nav="lessons">📚 ${escapeHtml(t('tabLessons'))}</button>
              <button type="button" class="hud-tab ${s.activeView === 'diary' ? 'active' : ''}" data-nav="diary">📓 ${escapeHtml(t('tabDiary'))}</button>
              <button type="button" class="hud-tab ${s.activeView === 'casa' ? 'active' : ''}" data-nav="casa">🏡 ${escapeHtml(t('tabCasa'))}</button>
            </nav>`
          : ''
      }
    </div>

    <div class="hud-group">
      ${
        s.profile.onboarded
          ? `<span class="hud-stat streak-hot" title="${escapeHtml(t('streakTitle'))}">🔥 ${streakDays}</span>
             <span class="hud-stat stars-pill">⭐ ${stars}</span>
             <span class="hud-stat">🪙 ${coins}</span>`
          : ''
      }

      <div class="lang-switch" role="group" aria-label="Language mode">
        <button type="button" class="lang-btn ${mode === 'it' ? 'active' : ''}" data-lang-mode="it">IT</button>
        <button type="button" class="lang-btn ${mode === 'both' ? 'active' : ''}" data-lang-mode="both">双语</button>
        <button type="button" class="lang-btn ${mode === 'zh' ? 'active' : ''}" data-lang-mode="zh">中文</button>
      </div>

      <button type="button" class="btn ${musicOn ? 'btn-honey' : 'btn-soft'} btn-sm btn-icon" id="hud-music-btn" title="${escapeHtml(musicOn ? t('musicOn') : t('musicOff'))}">
        ${musicOn ? '🎼' : '🔇'}
      </button>
      <button type="button" class="btn btn-soft btn-sm btn-icon" id="hud-sound-btn" title="${escapeHtml(s.profile.soundOn ? t('soundOn') : t('soundOff'))}">
        ${s.profile.soundOn ? '🔔' : '🔕'}
      </button>
      <button type="button" class="btn btn-soft btn-sm btn-icon" id="hud-tts-btn" title="${escapeHtml(s.profile.ttsOn ? t('ttsOn') : t('ttsOff'))}">
        ${s.profile.ttsOn ? '🗣️' : '🤫'}
      </button>
      ${
        s.profile.onboarded
          ? `<button type="button" class="btn btn-soft btn-sm" id="hud-parent-btn">📈 ${escapeHtml(t('parentBtn'))}</button>`
          : ''
      }
    </div>
  `;

  hud.querySelector('#hud-brand-btn')?.addEventListener('click', () => {
    playSfx('pop');
    resetParentGate();
    if (s.profile.onboarded) navigate('map');
  });

  hud.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('pop');
      resetParentGate();
      navigate(btn.getAttribute('data-nav'));
    });
  });

  hud.querySelectorAll('[data-lang-mode]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      playSfx('pop');
      await changeLanguageMode(btn.getAttribute('data-lang-mode'));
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
      <div style="font-size:2.4rem;margin-bottom:6px;">🧮 🧩 🔬 🎨</div>
      <h1 style="font-size:1.85rem;margin-bottom:8px;">${escapeHtml(t('onboardTitle'))}</h1>
      <p style="color:var(--ink-muted);max-width:600px;margin:0 auto;">${escapeHtml(t('onboardLead'))}</p>

      <div class="pet-choice-grid">
        <button type="button" class="pet-card ${chosenPet === 'lumi' ? 'selected' : ''}" data-pick-pet="lumi">
          <img src="./assets/images/lumi-fox.png" alt="Lumi" />
          <h3 style="margin-bottom:4px;">${escapeHtml(t('petLumiName'))}</h3>
          <p style="font-size:0.88rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('petLumiDesc'))}</p>
        </button>

        <button type="button" class="pet-card ${chosenPet === 'mochi' ? 'selected' : ''}" data-pick-pet="mochi">
          <img src="./assets/images/mochi-cat.png" alt="Mochi" />
          <h3 style="margin-bottom:4px;">${escapeHtml(t('petMochiName'))}</h3>
          <p style="font-size:0.88rem;color:var(--ink-muted);margin:0;">${escapeHtml(t('petMochiDesc'))}</p>
        </button>
      </div>

      <div style="margin-bottom:18px;">
        <label for="onboard-nick" style="display:block;font-weight:700;margin-bottom:8px;">${escapeHtml(t('nicknameLabel'))}</label>
        <input id="onboard-nick" class="storybook-input" placeholder="${escapeHtml(t('nicknamePlaceholder'))}" maxlength="24" />
      </div>

      <button type="button" class="btn btn-primary" id="onboard-go-btn" style="font-size:1.1rem;padding:12px 32px;">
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
      await completeOnboarding({ petId: chosenPet, nickname: wrap.querySelector('#onboard-nick').value });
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

function applySceneForState(s) {
  if (typeof document === 'undefined') return;
  let scene = 'all_island';
  let mode = 'path';

  if (s.activeView === 'onboarding' || s.activeView === 'casa') {
    scene = 'all_island';
    mode = 'path';
  } else if (s.activeView === 'map') {
    const f = s.activeSubjectFilter || 'all';
    scene = f === 'all' ? 'all_island' : f;
    mode = 'path';
  } else if (s.activeView === 'lessons') {
    const f = s.activeSubjectFilter || 'all';
    scene = f === 'all' ? 'lezioni' : f;
    mode = 'calm';
  } else if (s.activeView === 'diary') {
    scene = 'diario';
    mode = 'calm';
  } else if (s.activeView === 'parent') {
    scene = 'lezioni';
    mode = 'focus';
  } else if (s.activeView === 'lesson') {
    const lesson = getVisibleLessons().find((l) => l.lessonId === s.activeLessonId);
    scene = lesson?.subject || 'all_island';
    mode = 'focus';
  }

  document.body.dataset.scene = scene;
  document.body.dataset.sceneMode = mode;
}

function preloadCoreScenes() {
  if (typeof Image === 'undefined') return;
  const list = ['all_island', 'matematica', 'logica', 'scienze', 'arte', 'lezioni', 'diario'];
  list.forEach((name, idx) => {
    setTimeout(() => {
      const img = new Image();
      img.src = `./assets/images/scenes/${name}.webp`;
    }, 300 + idx * 180);
  });
}

function renderApp(s, reason = 'full') {
  if (!s.ready) return;
  const { hudMount, mainMount } = ensureShellMounts();
  applySceneForState(s);

  // Hide top navbar inside active lesson runner for focused Duolingo immersion
  if (s.activeView === 'lesson') {
    hudMount.innerHTML = '';
  } else {
    hudMount.innerHTML = '';
    hudMount.appendChild(renderHud(s));
  }

  if (reason === 'hud' && mainMount.childElementCount > 0) return;

  mainMount.innerHTML = '';
  if (s.activeView === 'onboarding') {
    renderOnboarding(mainMount);
  } else if (s.activeView === 'map') {
    renderPathMapView(mainMount);
  } else if (s.activeView === 'lessons') {
    renderLessonsBrowserView(mainMount);
  } else if (s.activeView === 'diary') {
    renderDiaryView(mainMount);
  } else if (s.activeView === 'casa') {
    renderCasaView(mainMount);
  } else if (s.activeView === 'lesson') {
    renderLessonPlayer(mainMount, s.activeLessonId);
  } else if (s.activeView === 'parent') {
    renderParentCorner(mainMount);
  } else {
    renderPathMapView(mainMount);
  }
}

initBgmUnlockHook();
subscribe(renderApp);
loadAppState()
  .then(() => preloadCoreScenes())
  .catch((err) => {
    console.error('Failed to boot Borgo Magico v2:', err);
    appEl.innerHTML = `<div class="boot-splash"><p>Errore di caricamento: ${escapeHtml(err.message)}</p></div>`;
  });

// Keep helper exported if needed by debug checks
export { getPetName };
