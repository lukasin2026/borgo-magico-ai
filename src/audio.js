/**
 * Synthesized Storybook Audio Effects, Cozy Procedural BGM (Web Audio API) & Bilingual TTS
 */

let audioCtx = null;
let soundEnabled = true;
let ttsEnabled = true;
let musicEnabled = true;
let musicVolume = 0.55; // 0..1
let musicTrack = 'village'; // 'village' | 'starlight'

let bgmMasterGain = null;
let bgmFilter = null;
let bgmTimer = null;
let bgmPlaying = false;
let bgmNextStepTime = 0;
let bgmStepIndex = 0;
let bgmDucked = false;
let duckSafetyTimer = null;
let unlockHooked = false;
let unlockedByGesture = false;

export function getBgmTracks() {
  return [
    { id: 'village', titleIt: 'Valzer del Borgo (Allegro e caldo)', titleZh: '小镇八音盒圆舞曲（温暖轻快）' },
    { id: 'starlight', titleIt: 'Stelle Calme (Relax per studiare)', titleZh: '星空轻柔伴读（舒缓专注）' }
  ];
}

export function isBgmPlaying() {
  return bgmPlaying;
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function ensureBgmBus(ctx) {
  if (!ctx) return null;
  if (!bgmMasterGain) {
    bgmMasterGain = ctx.createGain();
    bgmFilter = ctx.createBiquadFilter();
    bgmFilter.type = 'lowpass';
    bgmFilter.frequency.value = 2100;
    bgmFilter.Q.value = 0.6;

    // Gentle fairy-tale echo delay
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.28;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.22;
    const wet = ctx.createGain();
    wet.gain.value = 0.18;

    bgmMasterGain.connect(bgmFilter);
    bgmFilter.connect(ctx.destination);
    bgmFilter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(ctx.destination);

    bgmMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  }
  return bgmMasterGain;
}

function applyBgmGain(ctx) {
  if (!ctx || !bgmMasterGain) return;
  const duckFactor = bgmDucked ? 0.25 : 1.0;
  const target = musicEnabled && bgmPlaying ? Math.max(0.0001, musicVolume * duckFactor * 0.24) : 0.0001;
  bgmMasterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.12);
}

function setBgmDuck(duck) {
  bgmDucked = Boolean(duck);
  if (duckSafetyTimer) {
    clearTimeout(duckSafetyTimer);
    duckSafetyTimer = null;
  }
  if (bgmDucked) {
    duckSafetyTimer = setTimeout(() => {
      bgmDucked = false;
      applyBgmGain(audioCtx);
    }, 12000);
  }
  applyBgmGain(audioCtx);
}

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function scheduleBgmVoice(ctx, time, midi, duration, peakGain, wave = 'triangle') {
  if (!midi || !bgmMasterGain) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(midiToFreq(midi), time);
  g.gain.setValueAtTime(0.0001, time);
  g.gain.linearRampToValueAtTime(peakGain, time + 0.022);
  g.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  osc.connect(g);
  g.connect(bgmMasterGain);
  osc.start(time);
  osc.stop(time + duration + 0.03);
}

// Track 1: 8-bar 3/4 cozy storybook waltz (24 steps, 1 step = 1 beat = 0.56s)
const VILLAGE_CHORDS = [
  [48, 60, 64, 67], // Cmaj
  [45, 57, 60, 64], // Am
  [41, 53, 57, 60], // Fmaj
  [43, 55, 59, 62], // G
  [40, 52, 55, 59], // Em
  [45, 57, 60, 64], // Am
  [38, 50, 53, 57], // Dm
  [43, 55, 60, 62]  // G7sus4
];

const VILLAGE_MELODY_A = [
  76, 79, 76, 72, 74, 76, 77, 79, 77, 74, 79, null,
  79, 81, 79, 76, 74, 72, 74, 76, 74, 72, null, null
];

const VILLAGE_MELODY_B = [
  76, 81, 79, 76, 72, 76, 77, 81, 79, 74, 79, null,
  83, 81, 79, 76, 77, 74, 72, 74, 76, 72, null, null
];

// Track 2: 8-bar 4/4 calm dreamy kalimba study loop (32 steps, 1 step = 0.42s)
const STARLIGHT_CHORDS = [
  [41, 53, 57, 64], // Fmaj7
  [48, 60, 64, 71], // Cmaj7
  [38, 50, 53, 60], // Dm7
  [45, 57, 60, 67]  // Am7
];

const STARLIGHT_MELODY = [
  76, null, 79, null, 81, null, 79, null,
  76, null, 72, null, 74, null, null, null,
  77, null, 76, null, 74, null, 72, null,
  76, null, 74, null, 72, null, null, null
];

function scheduleBgmStep(ctx, time, step) {
  if (musicTrack === 'starlight') {
    const bar = Math.floor((step % 32) / 8);
    const beatInBar = step % 8;
    const chord = STARLIGHT_CHORDS[bar];
    if (beatInBar === 0) {
      scheduleBgmVoice(ctx, time, chord[0], 2.9, 0.22, 'sine');
      scheduleBgmVoice(ctx, time, chord[1], 2.4, 0.14, 'sine');
    }
    if (beatInBar % 2 === 0) {
      const arpNote = chord[1 + ((beatInBar / 2) % 3)];
      scheduleBgmVoice(ctx, time, arpNote, 0.95, 0.13, 'triangle');
    }
    const mel = STARLIGHT_MELODY[step % 32];
    if (mel) {
      scheduleBgmVoice(ctx, time, mel, 1.15, 0.17, 'sine');
    }
    return 0.42;
  }

  // Village 3/4 waltz (48-step 16-bar phrase A + B)
  const phraseStep = step % 48;
  const bar = Math.floor((phraseStep % 24) / 3);
  const beat = phraseStep % 3;
  const chord = VILLAGE_CHORDS[bar];

  if (beat === 0) {
    scheduleBgmVoice(ctx, time, chord[0], 1.45, 0.24, 'sine');
    scheduleBgmVoice(ctx, time, chord[1], 0.9, 0.12, 'triangle');
  } else if (beat === 1) {
    scheduleBgmVoice(ctx, time, chord[2], 0.6, 0.11, 'triangle');
  } else {
    scheduleBgmVoice(ctx, time, chord[3], 0.55, 0.1, 'triangle');
  }

  const melLine = phraseStep < 24 ? VILLAGE_MELODY_A : VILLAGE_MELODY_B;
  const mel = melLine[phraseStep % 24];
  if (mel) {
    scheduleBgmVoice(ctx, time, mel, 0.65, 0.16, 'sine');
    scheduleBgmVoice(ctx, time + 0.01, mel + 12, 0.3, 0.035, 'sine'); // soft celesta overtone
  }
  return 0.54;
}

function runScheduler() {
  if (!musicEnabled || !bgmPlaying) return;
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;
  ensureBgmBus(ctx);

  const horizon = ctx.currentTime + 0.35;
  if (bgmNextStepTime < ctx.currentTime) {
    bgmNextStepTime = ctx.currentTime + 0.04;
  }
  while (bgmNextStepTime < horizon) {
    const dur = scheduleBgmStep(ctx, bgmNextStepTime, bgmStepIndex);
    bgmNextStepTime += dur;
    bgmStepIndex += 1;
  }
}

export function startBgm() {
  if (!musicEnabled || typeof window === 'undefined') return false;
  const ctx = getCtx();
  if (!ctx) return false;
  ensureBgmBus(ctx);
  if (bgmPlaying) {
    applyBgmGain(ctx);
    return true;
  }
  bgmPlaying = true;
  bgmNextStepTime = ctx.currentTime + 0.05;
  applyBgmGain(ctx);
  if (!bgmTimer) {
    bgmTimer = setInterval(runScheduler, 120);
  }
  runScheduler();
  return true;
}

export function stopBgm() {
  bgmPlaying = false;
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
  if (audioCtx && bgmMasterGain) {
    bgmMasterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.08);
  }
}

export function setAudioSettings({ soundOn, ttsOn, musicOn, musicVolume: vol, musicTrack: track }) {
  if (typeof soundOn === 'boolean') soundEnabled = soundOn;
  if (typeof ttsOn === 'boolean') ttsEnabled = ttsOn;
  if (typeof vol === 'number' && !Number.isNaN(vol)) {
    musicVolume = Math.max(0, Math.min(1, vol));
  }
  if (track === 'village' || track === 'starlight') {
    if (musicTrack !== track) {
      musicTrack = track;
      bgmStepIndex = 0;
    }
  }
  if (typeof musicOn === 'boolean') {
    musicEnabled = musicOn;
    if (!musicEnabled) {
      stopBgm();
    } else if (unlockedByGesture) {
      startBgm();
    }
  } else if (bgmPlaying) {
    applyBgmGain(audioCtx);
  }
}

export function initBgmUnlockHook() {
  if (unlockHooked || typeof window === 'undefined' || typeof document === 'undefined') return;
  unlockHooked = true;

  const unlockAndMaybePlay = () => {
    unlockedByGesture = true;
    const ctx = getCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        if (musicEnabled) startBgm();
      }).catch(() => {});
    } else if (musicEnabled && !bgmPlaying) {
      startBgm();
    }
    window.removeEventListener('pointerdown', unlockAndMaybePlay);
    window.removeEventListener('keydown', unlockAndMaybePlay);
  };

  window.addEventListener('pointerdown', unlockAndMaybePlay, { passive: true });
  window.addEventListener('keydown', unlockAndMaybePlay, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopBgm();
    } else if (musicEnabled && unlockedByGesture) {
      startBgm();
    }
  });
}

function tone(freq, duration = 0.09, type = 'sine', gainVal = 0.08, delay = 0) {
  if (!soundEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSfx(kind) {
  if (!soundEnabled) return;
  try {
    switch (kind) {
      case 'pop':
        tone(520, 0.07, 'triangle', 0.07);
        break;
      case 'snap':
        tone(440, 0.05, 'sine', 0.07);
        tone(660, 0.08, 'triangle', 0.07, 0.04);
        break;
      case 'step':
        tone(587, 0.06, 'sine', 0.05);
        break;
      case 'gentleOops':
        tone(330, 0.12, 'triangle', 0.06);
        tone(277, 0.16, 'triangle', 0.05, 0.11);
        break;
      case 'success':
        tone(523.25, 0.11, 'triangle', 0.08, 0);
        tone(659.25, 0.11, 'triangle', 0.08, 0.1);
        tone(783.99, 0.14, 'triangle', 0.08, 0.2);
        tone(1046.5, 0.26, 'sine', 0.09, 0.31);
        break;
      case 'sparkle':
        tone(740, 0.08, 'sine', 0.06, 0);
        tone(987, 0.09, 'sine', 0.06, 0.07);
        tone(1174, 0.14, 'sine', 0.06, 0.14);
        break;
      case 'unlock':
        tone(440, 0.09, 'triangle', 0.08, 0);
        tone(554, 0.09, 'triangle', 0.08, 0.08);
        tone(659, 0.1, 'triangle', 0.08, 0.16);
        tone(880, 0.24, 'triangle', 0.09, 0.25);
        break;
      default:
        tone(480, 0.06, 'sine', 0.05);
    }
  } catch {
    // Audio playback can fail silently if browser blocks autoplay
  }
}

export function stopSpeech() {
  setBgmDuck(false);
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
}

export function speak(text, lang = 'it-IT') {
  if (!ttsEnabled || !text) return;
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(String(text));
    utt.lang = lang;
    utt.rate = 0.94;
    utt.pitch = 1.06;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = lang.slice(0, 2).toLowerCase();
    const match = voices.find((v) => v.lang?.toLowerCase().startsWith(prefix));
    if (match) utt.voice = match;
    utt.onstart = () => setBgmDuck(true);
    utt.onend = () => setBgmDuck(false);
    utt.onerror = () => setBgmDuck(false);
    window.speechSynthesis.speak(utt);
  } catch {
    setBgmDuck(false);
  }
}
