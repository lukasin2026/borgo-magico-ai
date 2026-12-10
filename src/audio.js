/**
 * Synthesized Storybook Audio Effects (Web Audio API) & Bilingual TTS (Web Speech API)
 */

let audioCtx = null;
let soundEnabled = true;
let ttsEnabled = true;

export function setAudioSettings({ soundOn, ttsOn }) {
  if (typeof soundOn === 'boolean') soundEnabled = soundOn;
  if (typeof ttsOn === 'boolean') ttsEnabled = ttsOn;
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
    window.speechSynthesis.speak(utt);
  } catch {
    // Ignore speech synthesis errors cleanly
  }
}
