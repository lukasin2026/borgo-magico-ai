/**
 * Synthesized Storybook Audio Effects, Cozy Animal Crossing-Style Procedural BGM,
 * and Doubao-Style Expressive Voice Engine (Local Neural Ranking + Optional Cloud AI TTS)
 */

const TTS_CFG_KEY = 'borgo_magico_tts_cfg_v1';
const TTS_CACHE_NAME = 'borgo-magico-tts-v1';
// Tiny 44-byte silent WAV data URI used once to wake iOS Safari hardware audio session
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let audioCtx = null;
let soundEnabled = true;
let ttsEnabled = true;
let musicEnabled = true;
let musicVolume = 0.55; // 0..1
let musicTrack = 'acnh'; // 'acnh' | 'village' | 'starlight'

let bgmMasterGain = null;
let bgmVocalPocketEQ = null;
let bgmFilter = null;
let bgmCompressor = null;
let bgmAnalyser = null;
let bgmTimer = null;
let bgmPlaying = false;
let bgmNextStepTime = 0;
let bgmStepIndex = 0;
let bgmDucked = false;
let duckSafetyTimer = null;
let unlockHooked = false;
let unlockedByGesture = false;
let iosSilentPingDone = false;
let activeUnlockHandler = null;

const nylonBufferCache = new Map();
let shakerBuffer = null;

// Speech synthesis & Cloud audio tracking
let cachedDeviceVoices = [];
let voicesListenerAttached = false;
let activeSpeakToken = 0;
let activeCloudAudio = null;
let activeCloudBlobUrl = null;
let chunkPauseTimer = null;

export function getBgmTracks() {
  return [
    { id: 'acnh', titleIt: 'Isola del Borgo (Bossa stile Animal Crossing)', titleZh: '动森风晴日小镇吉他（推荐）' },
    { id: 'village', titleIt: 'Valzer del Borgo (Carillon caldo)', titleZh: '小镇八音盒圆舞曲' },
    { id: 'starlight', titleIt: 'Stelle Calme (Relax per studiare)', titleZh: '星空轻柔伴读' }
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
  return audioCtx;
}

function removeUnlockListeners() {
  if (!activeUnlockHandler || typeof window === 'undefined') return;
  window.removeEventListener('click', activeUnlockHandler);
  window.removeEventListener('touchend', activeUnlockHandler);
  window.removeEventListener('pointerdown', activeUnlockHandler);
  window.removeEventListener('keydown', activeUnlockHandler);
  activeUnlockHandler = null;
}

function triggerIosHardwareWake(ctx) {
  if (typeof navigator !== 'undefined' && navigator.audioSession) {
    try {
      navigator.audioSession.type = 'playback';
    } catch {
      // ignore unsupported audioSession
    }
  }
  if (ctx) {
    try {
      const silentBuf = ctx.createBuffer(1, 1, ctx.sampleRate || 22050);
      const src = ctx.createBufferSource();
      src.buffer = silentBuf;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
  }
  if (!iosSilentPingDone && typeof Audio !== 'undefined') {
    iosSilentPingDone = true;
    try {
      const a = new Audio(SILENT_WAV_DATA_URI);
      a.volume = 0.01;
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch {
      // ignore
    }
  }
}

export async function unlockAudio() {
  const ctx = getCtx();
  if (!ctx) return null;
  triggerIosHardwareWake(ctx);

  if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
    try {
      await ctx.resume();
    } catch {
      // ignore until next gesture
    }
  }
  if (ctx.state === 'running') {
    unlockedByGesture = true;
    removeUnlockListeners();
  }
  return ctx;
}

function ensureBgmBus(ctx) {
  if (!ctx) return null;
  if (!bgmMasterGain) {
    bgmMasterGain = ctx.createGain();

    // Vocal-pocket EQ: carve gentle -5dB space around 1.85 kHz so Italian/Chinese speech stays crystal clear
    bgmVocalPocketEQ = ctx.createBiquadFilter();
    bgmVocalPocketEQ.type = 'peaking';
    bgmVocalPocketEQ.frequency.value = 1850;
    bgmVocalPocketEQ.Q.value = 0.85;
    bgmVocalPocketEQ.gain.value = -5;

    bgmFilter = ctx.createBiquadFilter();
    bgmFilter.type = 'lowpass';
    bgmFilter.frequency.value = 2900;
    bgmFilter.Q.value = 0.55;

    // Subtle cozy room ambience echo
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.22;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.18;
    const wet = ctx.createGain();
    wet.gain.value = 0.16;

    // Soft compressor prevents clipping across chords while keeping volume warm & audible
    bgmCompressor = ctx.createDynamicsCompressor();
    bgmCompressor.threshold.value = -14;
    bgmCompressor.knee.value = 18;
    bgmCompressor.ratio.value = 4;
    bgmCompressor.attack.value = 0.01;
    bgmCompressor.release.value = 0.15;

    bgmAnalyser = ctx.createAnalyser();
    bgmAnalyser.fftSize = 256;

    bgmMasterGain.connect(bgmVocalPocketEQ);
    bgmVocalPocketEQ.connect(bgmFilter);
    bgmFilter.connect(bgmCompressor);
    bgmFilter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(bgmCompressor);

    bgmCompressor.connect(bgmAnalyser);
    bgmAnalyser.connect(ctx.destination);

    bgmMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  }
  return bgmMasterGain;
}

function applyBgmGain(ctx) {
  if (!ctx || !bgmMasterGain) return;
  const duckFactor = bgmDucked ? 0.14 : 1.0;
  const target = musicEnabled && bgmPlaying ? Math.max(0.0001, musicVolume * duckFactor * 0.68) : 0.0001;
  const tc = bgmDucked ? 0.08 : 0.28;
  const now = ctx.currentTime;
  bgmMasterGain.gain.cancelScheduledValues(now);
  bgmMasterGain.gain.setTargetAtTime(target, now + 0.01, tc);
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
    }, 20000);
  }
  applyBgmGain(audioCtx);
}

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

/**
 * Physical-modeling Karplus-Strong nylon acoustic guitar buffer (warm thumb pluck)
 */
export function getNylonGuitarBuffer(ctx, midi) {
  const key = `${ctx.sampleRate}_${midi}`;
  if (nylonBufferCache.has(key)) return nylonBufferCache.get(key);

  const sr = ctx.sampleRate;
  const duration = 1.35;
  const length = Math.floor(sr * duration);
  const buffer = ctx.createBuffer(1, length, sr);
  const data = buffer.getChannelData(0);

  const freq = midiToFreq(midi);
  const period = Math.max(2, Math.round(sr / freq));

  // Soft 3-point smoothed initial noise excitation (warm nylon pluck, no harsh click)
  const raw = new Float32Array(period + 2);
  for (let i = 0; i < raw.length; i += 1) {
    raw[i] = Math.random() * 2 - 1;
  }
  for (let i = 1; i <= period; i += 1) {
    data[i - 1] = (raw[i - 1] + 2 * raw[i] + raw[i + 1]) * 0.25;
  }

  // Safe Karplus-Strong lowpass damping loop (never reads negative indices!)
  const decay = 0.9942;
  for (let i = period; i < length; i += 1) {
    const prevIdx = i - period - 1;
    const sPrev = prevIdx >= 0 ? data[prevIdx] : data[0];
    data[i] = 0.5 * (data[i - period] + sPrev) * decay;
  }

  // Smooth 6ms attack & tail fade
  const attackSamples = Math.min(length, Math.floor(sr * 0.006));
  for (let i = 0; i < attackSamples; i += 1) {
    data[i] *= i / attackSamples;
  }
  const fadeSamples = Math.min(length, Math.floor(sr * 0.08));
  for (let i = 0; i < fadeSamples; i += 1) {
    data[length - 1 - i] *= i / fadeSamples;
  }

  // Normalize peak to ~0.85 for consistent warm pluck across all pitches
  let peak = 0;
  for (let i = 0; i < length; i += 1) {
    const v = Math.abs(data[i]);
    if (Number.isFinite(v) && v > peak) peak = v;
  }
  if (peak > 1e-6) {
    const scale = 0.85 / peak;
    for (let i = 0; i < length; i += 1) {
      data[i] *= scale;
    }
  }

  nylonBufferCache.set(key, buffer);
  return buffer;
}

function getShakerBuffer(ctx) {
  if (shakerBuffer && shakerBuffer.sampleRate === ctx.sampleRate) return shakerBuffer;
  const sr = ctx.sampleRate;
  const length = Math.floor(sr * 0.036);
  const buffer = ctx.createBuffer(1, length, sr);
  const data = buffer.getChannelData(0);
  let prev = 0;
  for (let i = 0; i < length; i += 1) {
    const env = Math.sin((Math.PI * i) / length);
    const white = Math.random() * 2 - 1;
    const hp = white - prev * 0.72;
    prev = white;
    data[i] = hp * env * 0.55;
  }
  shakerBuffer = buffer;
  return shakerBuffer;
}

function scheduleNylonPluck(ctx, time, midi, gainVal = 0.24) {
  if (!midi || !bgmMasterGain) return;
  const src = ctx.createBufferSource();
  src.buffer = getNylonGuitarBuffer(ctx, midi);
  const g = ctx.createGain();
  g.gain.setValueAtTime(gainVal, time);
  src.connect(g);
  g.connect(bgmMasterGain);
  src.start(time);
}

function scheduleUprightBass(ctx, time, midi, duration = 0.45, peak = 0.32) {
  if (!midi || !bgmMasterGain) return;
  const f = midiToFreq(midi);
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const g = ctx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(f, time);
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(f * 2, time);
  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.18, time);

  g.gain.setValueAtTime(0.0001, time);
  g.gain.linearRampToValueAtTime(peak, time + 0.018);
  g.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  osc1.connect(g);
  osc2.connect(g2);
  g2.connect(g);
  g.connect(bgmMasterGain);
  osc1.start(time);
  osc2.start(time);
  osc1.stop(time + duration + 0.03);
  osc2.stop(time + duration + 0.03);
}

function scheduleShaker(ctx, time, gainVal = 0.045) {
  if (!bgmMasterGain) return;
  const src = ctx.createBufferSource();
  src.buffer = getShakerBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 3400;
  bp.Q.value = 1.1;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gainVal, time);
  src.connect(bp);
  bp.connect(g);
  g.connect(bgmMasterGain);
  src.start(time);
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

// ============================================================
// Track 0 (DEFAULT): Animal Crossing-Style Sunny Island Bossa
// 8-bar progression (64 swung 8th steps) with spacious 2-bar breathing rests
// ============================================================
const ACNH_PROGRESSION = [
  { bass: 48, fifth: 43, chord: [60, 64, 67, 71] }, // Cmaj7
  { bass: 45, fifth: 40, chord: [57, 61, 64, 67] }, // A7 / A9 flavor
  { bass: 50, fifth: 45, chord: [62, 65, 69, 72] }, // Dm7
  { bass: 43, fifth: 50, chord: [59, 62, 65, 69] }, // G13
  { bass: 40, fifth: 47, chord: [59, 64, 67, 71] }, // Em7
  { bass: 45, fifth: 40, chord: [57, 61, 64, 67] }, // A7
  { bass: 41, fifth: 48, chord: [57, 60, 64, 69] }, // Fmaj7
  { bass: 43, fifth: 50, chord: [59, 62, 64, 67] }  // G6
];

const ACNH_MELODY = [
  // Bar 0 (Cmaj7)
  76, null, 79, null, 83, null, 79, null,
  // Bar 1 (A7)
  76, null, 74, null, 72, null, null, null,
  // Bar 2 (Dm7) - airy breathing bar
  null, null, null, null, 74, null, 76, null,
  // Bar 3 (G13) - calm guitar/bass groove
  null, null, null, null, null, null, null, null,
  // Bar 4 (Em7)
  79, null, 83, null, 81, null, 79, null,
  // Bar 5 (A7)
  76, null, 79, null, 74, null, null, null,
  // Bar 6 (Fmaj7) - gentle cadence
  76, null, 74, null, 72, null, null, null,
  // Bar 7 (G6) - breathing bar before loop
  null, null, null, null, null, null, null, null
];

// ============================================================
// Track 1: Cozy 3/4 Storybook Music Box Waltz
// ============================================================
const VILLAGE_CHORDS = [
  [48, 60, 64, 67],
  [45, 57, 60, 64],
  [41, 53, 57, 60],
  [43, 55, 59, 62],
  [40, 52, 55, 59],
  [45, 57, 60, 64],
  [38, 50, 53, 57],
  [43, 55, 60, 62]
];

const VILLAGE_MELODY_A = [
  76, 79, 76, 72, 74, 76, 77, 79, 77, 74, 79, null,
  79, 81, 79, 76, 74, 72, 74, 76, 74, 72, null, null
];

const VILLAGE_MELODY_B = [
  76, 81, 79, 76, 72, 76, 77, 81, 79, 74, 79, null,
  83, 81, 79, 76, 77, 74, 72, 74, 76, 72, null, null
];

// ============================================================
// Track 2: Calm Dreamy Study Kalimba
// ============================================================
const STARLIGHT_CHORDS = [
  [41, 53, 57, 64],
  [48, 60, 64, 71],
  [38, 50, 53, 60],
  [45, 57, 60, 67]
];

const STARLIGHT_MELODY = [
  76, null, 79, null, 81, null, 79, null,
  76, null, 72, null, 74, null, null, null,
  77, null, 76, null, 74, null, 72, null,
  76, null, 74, null, 72, null, null, null
];

function scheduleBgmStep(ctx, time, step) {
  if (musicTrack === 'acnh') {
    const step64 = step % 64;
    const bar = Math.floor(step64 / 8);
    const sub = step64 % 8;
    const info = ACNH_PROGRESSION[bar];

    if (sub === 0) {
      scheduleUprightBass(ctx, time, info.bass, 0.48, 0.40);
    } else if (sub === 4) {
      scheduleUprightBass(ctx, time, info.fifth, 0.36, 0.30);
    }

    if (sub === 0 || sub === 3 || sub === 6) {
      const notes = sub === 0 ? info.chord : info.chord.slice(1);
      notes.forEach((n, idx) => {
        scheduleNylonPluck(ctx, time + idx * 0.017, n, sub === 0 ? 0.32 : 0.26);
      });
    }

    if (sub % 2 === 1) {
      scheduleShaker(ctx, time, sub === 3 || sub === 7 ? 0.06 : 0.04);
    }

    const mel = ACNH_MELODY[step64];
    if (mel) {
      scheduleBgmVoice(ctx, time, mel, 0.45, 0.30, 'sine');
      scheduleBgmVoice(ctx, time + 0.008, mel, 0.20, 0.10, 'triangle');
    }

    return sub % 2 === 0 ? 0.31 : 0.26;
  }

  if (musicTrack === 'starlight') {
    const bar = Math.floor((step % 32) / 8);
    const beatInBar = step % 8;
    const chord = STARLIGHT_CHORDS[bar];
    if (beatInBar === 0) {
      scheduleBgmVoice(ctx, time, chord[0], 2.9, 0.32, 'sine');
      scheduleBgmVoice(ctx, time, chord[1], 2.4, 0.22, 'sine');
    }
    if (beatInBar % 2 === 0) {
      const arpNote = chord[1 + ((beatInBar / 2) % 3)];
      scheduleBgmVoice(ctx, time, arpNote, 0.95, 0.21, 'triangle');
    }
    const mel = STARLIGHT_MELODY[step % 32];
    if (mel) {
      scheduleBgmVoice(ctx, time, mel, 1.15, 0.26, 'sine');
    }
    return 0.42;
  }

  // Village 3/4 waltz
  const phraseStep = step % 48;
  const bar = Math.floor((phraseStep % 24) / 3);
  const beat = phraseStep % 3;
  const chord = VILLAGE_CHORDS[bar];

  if (beat === 0) {
    scheduleBgmVoice(ctx, time, chord[0], 1.45, 0.32, 'sine');
    scheduleBgmVoice(ctx, time, chord[1], 0.9, 0.19, 'triangle');
  } else if (beat === 1) {
    scheduleBgmVoice(ctx, time, chord[2], 0.6, 0.18, 'triangle');
  } else {
    scheduleBgmVoice(ctx, time, chord[3], 0.55, 0.16, 'triangle');
  }

  const melLine = phraseStep < 24 ? VILLAGE_MELODY_A : VILLAGE_MELODY_B;
  const mel = melLine[phraseStep % 24];
  if (mel) {
    scheduleBgmVoice(ctx, time, mel, 0.65, 0.25, 'sine');
    scheduleBgmVoice(ctx, time + 0.01, mel + 12, 0.3, 0.06, 'sine');
  }
  return 0.54;
}

function syncDiagToDom() {
  if (typeof document === 'undefined') return;
  const diag = getAudioDiagnostics();
  if (document.body) {
    document.body.setAttribute('data-audio-diag', JSON.stringify(diag));
  }
  const pill = document.getElementById('bgm-engine-status');
  if (pill) {
    pill.textContent = `AudioContext: ${diag.ctxState} · ${diag.bgmPlaying ? 'Playing' : 'Stopped'} · Track: ${diag.musicTrack} · RMS: ${diag.bgmRms.toFixed(4)}`;
  }
}

function runScheduler() {
  if (!musicEnabled || !bgmPlaying) return;
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') {
    syncDiagToDom();
    return;
  }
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
  syncDiagToDom();
}

export function startBgm() {
  if (!musicEnabled || typeof window === 'undefined') return false;
  const ctx = getCtx();
  if (!ctx) return false;
  ensureBgmBus(ctx);

  bgmPlaying = true;
  bgmNextStepTime = ctx.currentTime + 0.05;
  applyBgmGain(ctx);
  if (!bgmTimer) {
    bgmTimer = setInterval(runScheduler, 120);
  }

  if (ctx.state === 'running') {
    runScheduler();
  } else {
    unlockAudio().then(() => {
      if (musicEnabled && bgmPlaying) {
        applyBgmGain(ctx);
        runScheduler();
      }
    });
  }
  syncDiagToDom();
  return true;
}

export function stopBgm() {
  bgmPlaying = false;
  if (bgmTimer) {
    clearInterval(bgmTimer);
    bgmTimer = null;
  }
  if (audioCtx && bgmMasterGain) {
    const now = audioCtx.currentTime;
    bgmMasterGain.gain.cancelScheduledValues(now);
    bgmMasterGain.gain.setTargetAtTime(0.0001, now + 0.01, 0.08);
  }
  syncDiagToDom();
  if (typeof setTimeout !== 'undefined') {
    setTimeout(syncDiagToDom, 380);
  }
}

export function setAudioSettings({ soundOn, ttsOn, musicOn, musicVolume: vol, musicTrack: track }) {
  if (typeof soundOn === 'boolean') soundEnabled = soundOn;
  if (typeof ttsOn === 'boolean') ttsEnabled = ttsOn;
  if (typeof vol === 'number' && !Number.isNaN(vol)) {
    musicVolume = Math.max(0, Math.min(1, vol));
  }
  if (track === 'acnh' || track === 'village' || track === 'starlight') {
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
  syncDiagToDom();
}

export function getAudioDiagnostics() {
  let bgmRms = 0;
  let hasNaN = false;
  if (bgmAnalyser) {
    const arr = new Float32Array(bgmAnalyser.fftSize);
    bgmAnalyser.getFloatTimeDomainData(arr);
    let sumSq = 0;
    for (let i = 0; i < arr.length; i += 1) {
      const v = arr[i];
      if (!Number.isFinite(v)) {
        hasNaN = true;
        break;
      }
      sumSq += v * v;
    }
    if (!hasNaN) {
      bgmRms = Math.sqrt(sumSq / arr.length);
    }
  }
  return {
    ctxState: audioCtx ? audioCtx.state : 'uninitialized',
    bgmPlaying,
    musicEnabled,
    soundEnabled,
    musicTrack,
    musicVolume,
    bgmRms,
    hasNaN
  };
}

function refreshDeviceVoices() {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      cachedDeviceVoices = window.speechSynthesis.getVoices() || [];
    }
  } catch {
    cachedDeviceVoices = [];
  }
  return cachedDeviceVoices;
}

export function initBgmUnlockHook() {
  if (typeof window !== 'undefined') {
    window.__borgoAudioDiag = getAudioDiagnostics;
    syncDiagToDom();
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window && !voicesListenerAttached) {
    voicesListenerAttached = true;
    refreshDeviceVoices();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshDeviceVoices);
    } catch {
      window.speechSynthesis.onvoiceschanged = refreshDeviceVoices;
    }
  }

  if (unlockHooked || typeof window === 'undefined' || typeof document === 'undefined') return;
  unlockHooked = true;

  activeUnlockHandler = () => {
    refreshDeviceVoices();
    unlockAudio().then((ctx) => {
      if (ctx && ctx.state === 'running' && musicEnabled && !bgmPlaying) {
        startBgm();
      }
    });
  };

  window.addEventListener('click', activeUnlockHandler, { passive: true });
  window.addEventListener('touchend', activeUnlockHandler, { passive: true });
  window.addEventListener('pointerdown', activeUnlockHandler, { passive: true });
  window.addEventListener('keydown', activeUnlockHandler, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopBgm();
    } else if (musicEnabled && unlockedByGesture) {
      startBgm();
    }
  });
}

function scheduleTone(ctx, freq, duration, type, gainVal, delay) {
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

function tone(freq, duration = 0.1, type = 'sine', gainVal = 0.24, delay = 0) {
  if (!soundEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (ctx.state === 'running') {
    scheduleTone(ctx, freq, duration, type, gainVal, delay);
  } else {
    unlockAudio().then((resumed) => {
      if (resumed && resumed.state === 'running') {
        scheduleTone(resumed, freq, duration, type, gainVal, delay);
      }
    });
  }
}

export function playSfx(kind) {
  if (!soundEnabled) return;
  try {
    switch (kind) {
      case 'pop':
        tone(540, 0.09, 'triangle', 0.24);
        break;
      case 'snap':
        tone(460, 0.07, 'sine', 0.24);
        tone(680, 0.1, 'triangle', 0.25, 0.045);
        break;
      case 'step':
        tone(587, 0.08, 'sine', 0.18);
        break;
      case 'gentleOops':
        tone(330, 0.14, 'triangle', 0.22);
        tone(277, 0.18, 'triangle', 0.20, 0.12);
        break;
      case 'success':
        tone(523.25, 0.12, 'triangle', 0.25, 0);
        tone(659.25, 0.12, 'triangle', 0.25, 0.1);
        tone(783.99, 0.16, 'triangle', 0.26, 0.2);
        tone(1046.5, 0.28, 'sine', 0.28, 0.31);
        break;
      case 'sparkle':
        tone(740, 0.09, 'sine', 0.22, 0);
        tone(987, 0.11, 'sine', 0.22, 0.07);
        tone(1174, 0.16, 'sine', 0.24, 0.14);
        break;
      case 'unlock':
        tone(440, 0.1, 'triangle', 0.25, 0);
        tone(554, 0.1, 'triangle', 0.25, 0.08);
        tone(659, 0.12, 'triangle', 0.26, 0.16);
        tone(880, 0.26, 'triangle', 0.28, 0.25);
        break;
      default:
        tone(500, 0.08, 'sine', 0.20);
    }
  } catch {
    // Audio playback can fail silently
  }
}

// ============================================================
// Doubao-Style Expressive Voice Engine
// ============================================================

export function getDefaultVoiceConfig() {
  return {
    mode: 'local', // 'local' | 'cloud'
    voiceIt: '',
    voiceZh: '',
    cloudEndpoint: 'https://api.openai.com/v1/audio/speech',
    cloudApiKey: '',
    cloudModel: 'gpt-4o-mini-tts',
    cloudVoice: 'nova',
    cloudStyle: 'Speak warmly, cheerfully, and gently like a friendly storyteller companion talking to an 8-year-old child, with natural breathing and expressive intonation.'
  };
}

export function getVoiceConfig() {
  const def = getDefaultVoiceConfig();
  try {
    if (typeof localStorage === 'undefined') return def;
    const raw = localStorage.getItem(TTS_CFG_KEY);
    if (!raw) return def;
    return { ...def, ...JSON.parse(raw) };
  } catch {
    return def;
  }
}

export function saveVoiceConfig(cfg) {
  const next = { ...getDefaultVoiceConfig(), ...(cfg || {}) };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(TTS_CFG_KEY, JSON.stringify(next));
    }
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export async function clearCloudTtsCache() {
  try {
    if (typeof caches !== 'undefined') {
      await caches.delete(TTS_CACHE_NAME);
    }
  } catch {
    // ignore
  }
}

/**
 * Pure voice ranking function prioritizing natural neural/enhanced voices
 * (Microsoft Xiaoxiao/Isabella Natural, Apple Enhanced/Premium/Siri, Google) over robotic voices.
 */
export function rankVoicesForLang(voices = [], langPrefix = 'it') {
  const prefix = String(langPrefix || 'it').slice(0, 2).toLowerCase();
  const matches = voices.filter((v) => {
    const vl = String(v.lang || '').toLowerCase();
    if (prefix === 'zh') return vl.startsWith('zh') || vl.startsWith('cmn');
    return vl.startsWith(prefix);
  });

  const scoreVoice = (v) => {
    const name = String(v.name || '');
    const vl = String(v.lang || '').toLowerCase();
    let score = 10;

    if (/natural|online|neural|xiaoxiao|xiaoyi|yunxi|yunyang|isabella|elsa|diego|palmira/i.test(name)) {
      score += 100;
    } else if (/premium|enhanced|ottimizzat|migliorat|siri|federica|paola|luca|tingting|ting-ting|yue|meijia|sinji|lili/i.test(name)) {
      score += 85;
    } else if (/google/i.test(name)) {
      score += 70;
    }

    if (/espeak|compact|robot|eloquence|reed|albert|fred|grandma|grandpa/i.test(name)) {
      score -= 40;
    }

    if ((prefix === 'it' && vl === 'it-it') || (prefix === 'zh' && (vl === 'zh-cn' || vl === 'cmn-hans-cn'))) {
      score += 10;
    }
    if (v.localService === false) score += 5;
    return score;
  };

  return [...matches].sort((a, b) => scoreVoice(b) - scoreVoice(a));
}

export function getAvailableVoicesForLang(langPrefix = 'it') {
  const list = cachedDeviceVoices.length ? cachedDeviceVoices : refreshDeviceVoices();
  return rankVoicesForLang(list, langPrefix);
}

/**
 * Split dialogue at natural sentence boundaries with gentle merging of tiny fragments
 * so speech sounds expressive and conversational with natural breath pauses.
 */
export function splitIntoExpressiveChunks(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];

  const parts = clean.match(/[^。！？!?；;]+[。！？!?；;]*/g) || [clean];
  const merged = [];
  for (const rawPart of parts) {
    const p = rawPart.trim();
    if (!p) continue;
    if (merged.length > 0 && p.length < 4) {
      merged[merged.length - 1] += ` ${p}`;
    } else {
      merged.push(p);
    }
  }
  return merged.length ? merged : [clean];
}

function getProsodyForChunk(chunk, emotion = 'happy') {
  const isQuestion = /[?？]$/.test(chunk);
  const isExclaim = /[!！]$/.test(chunk);

  if (emotion === 'proud' || isExclaim) return { rate: 1.0, pitch: 1.07 };
  if (emotion === 'curious' || isQuestion) return { rate: 0.96, pitch: 1.08 };
  if (emotion === 'thinking') return { rate: 0.90, pitch: 1.01 };
  if (emotion === 'confused') return { rate: 0.93, pitch: 1.04 };
  return { rate: 0.96, pitch: 1.04 };
}

function cleanupCloudPlayback() {
  if (activeCloudAudio) {
    try {
      activeCloudAudio.pause();
      activeCloudAudio.src = '';
    } catch {
      // ignore
    }
    activeCloudAudio = null;
  }
  if (activeCloudBlobUrl) {
    try {
      URL.revokeObjectURL(activeCloudBlobUrl);
    } catch {
      // ignore
    }
    activeCloudBlobUrl = null;
  }
}

export function stopSpeech() {
  activeSpeakToken += 1;
  if (chunkPauseTimer) {
    clearTimeout(chunkPauseTimer);
    chunkPauseTimer = null;
  }
  cleanupCloudPlayback();
  setBgmDuck(false);
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
}

async function trySpeakCloud(text, lang, emotion, cfg, token) {
  if (!cfg.cloudEndpoint || !cfg.cloudApiKey || typeof fetch === 'undefined') return false;

  const cacheKeyUrl = `https://borgo-tts.local/v1?m=${encodeURIComponent(cfg.cloudModel)}&v=${encodeURIComponent(cfg.cloudVoice)}&l=${encodeURIComponent(lang)}&e=${encodeURIComponent(emotion)}&t=${encodeURIComponent(text)}`;
  let audioBlob = null;

  try {
    if (typeof caches !== 'undefined') {
      const cache = await caches.open(TTS_CACHE_NAME);
      const cached = await cache.match(cacheKeyUrl);
      if (cached) {
        audioBlob = await cached.blob();
      }
    }
  } catch {
    // cache optional
  }

  if (!audioBlob) {
    const emotionNote =
      emotion === 'proud' ? ' Tone: celebratory and proud.' :
      emotion === 'curious' ? ' Tone: curious and inquisitive.' :
      emotion === 'confused' ? ' Tone: gentle, encouraging, never harsh.' :
      emotion === 'thinking' ? ' Tone: calm, thoughtful, patient.' : '';

    const res = await fetch(cfg.cloudEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cfg.cloudApiKey}`
      },
      body: JSON.stringify({
        model: cfg.cloudModel || 'gpt-4o-mini-tts',
        input: text,
        voice: cfg.cloudVoice || 'nova',
        instructions: `${cfg.cloudStyle || ''}${emotionNote}`.trim(),
        response_format: 'mp3'
      })
    });

    if (!res.ok) throw new Error(`Cloud TTS HTTP ${res.status}`);
    audioBlob = await res.blob();

    try {
      if (typeof caches !== 'undefined') {
        const cache = await caches.open(TTS_CACHE_NAME);
        await cache.put(cacheKeyUrl, new Response(audioBlob, { headers: { 'Content-Type': 'audio/mpeg' } }));
      }
    } catch {
      // ignore cache write failure
    }
  }

  if (token !== activeSpeakToken) return true;

  const blobUrl = URL.createObjectURL(audioBlob);
  activeCloudBlobUrl = blobUrl;
  const audio = new Audio(blobUrl);
  activeCloudAudio = audio;

  audio.onplay = () => setBgmDuck(true);
  audio.onended = () => {
    cleanupCloudPlayback();
    setBgmDuck(false);
  };
  audio.onerror = () => {
    cleanupCloudPlayback();
    setBgmDuck(false);
  };
  await audio.play();
  return true;
}

function speakLocalExpressive(text, lang, emotion, cfg, token) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const prefix = String(lang || 'it-IT').slice(0, 2).toLowerCase();
  const ranked = getAvailableVoicesForLang(prefix);
  const chosenUriOrName = prefix === 'zh' ? cfg.voiceZh : cfg.voiceIt;
  const selectedVoice =
    (chosenUriOrName && ranked.find((v) => v.voiceURI === chosenUriOrName || v.name === chosenUriOrName)) ||
    ranked[0] ||
    null;

  const chunks = splitIntoExpressiveChunks(text);
  if (!chunks.length) return;

  window.speechSynthesis.cancel();
  setBgmDuck(true);

  let idx = 0;
  const speakNext = () => {
    if (token !== activeSpeakToken) return;
    if (idx >= chunks.length) {
      setBgmDuck(false);
      return;
    }

    const chunk = chunks[idx];
    idx += 1;
    const utt = new SpeechSynthesisUtterance(chunk);
    utt.lang = lang;
    const prosody = getProsodyForChunk(chunk, emotion);
    utt.rate = prosody.rate;
    utt.pitch = prosody.pitch;
    if (selectedVoice) utt.voice = selectedVoice;

    utt.onend = () => {
      if (token !== activeSpeakToken) return;
      if (idx < chunks.length) {
        chunkPauseTimer = setTimeout(speakNext, 110);
      } else {
        setBgmDuck(false);
      }
    };
    utt.onerror = () => {
      if (token === activeSpeakToken) setBgmDuck(false);
    };

    window.speechSynthesis.speak(utt);
  };

  speakNext();
}

export async function speak(text, lang = 'it-IT', options = {}) {
  if (!ttsEnabled || !text) return;
  const emotion = options.emotion || 'happy';
  stopSpeech();
  const token = activeSpeakToken;
  const cfg = getVoiceConfig();

  if (cfg.mode === 'cloud' && cfg.cloudApiKey && cfg.cloudEndpoint) {
    try {
      const handled = await trySpeakCloud(String(text), lang, emotion, cfg, token);
      if (handled) return;
    } catch {
      // Gracefully fall back to local expressive TTS
    }
  }

  if (token !== activeSpeakToken) return;
  try {
    speakLocalExpressive(String(text), lang, emotion, cfg, token);
  } catch {
    setBgmDuck(false);
  }
}
