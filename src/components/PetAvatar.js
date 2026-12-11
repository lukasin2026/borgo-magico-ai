import { getState, getPetImage, getPetName, PET_ACCESSORY_CATALOG } from '../state.js';
import { biText, pickSpeechText, escapeHtml } from '../i18n.js';
import { speak, playSfx } from '../audio.js';

export function renderPetMedallion({ emotion = 'happy', size = 82 } = {}) {
  const s = getState();
  const petImg = getPetImage();
  const petName = getPetName();
  const accId = s.profile?.economy?.equippedAccessory;
  const accObj = PET_ACCESSORY_CATALOG.find((a) => a.id === accId);

  return `
    <div class="pet-medallion emotion-${escapeHtml(emotion)}" style="width:${size}px;height:${size}px;">
      <img src="${petImg}" alt="${escapeHtml(petName)}" />
      ${accObj ? `<span class="pet-accessory-overlay" aria-hidden="true">${accObj.icon}</span>` : ''}
    </div>
  `;
}

export function renderPetDialogue({
  emotion = 'happy',
  textIt,
  textZh,
  extraHtml = '',
  onTtsReplay = null
}) {
  const container = document.createElement('div');
  container.className = 'pet-dialogue-row';
  const speech = pickSpeechText(textIt, textZh);

  container.innerHTML = `
    ${renderPetMedallion({ emotion })}
    <div class="speech-bubble">
      <div>${biText(textIt, textZh)}</div>
      ${extraHtml ? `<div style="margin-top:8px;">${extraHtml}</div>` : ''}
      <button type="button" class="speech-tts-btn" title="Ascolta / 朗读" aria-label="Ascolta">🔊</button>
    </div>
  `;

  const ttsBtn = container.querySelector('.speech-tts-btn');
  ttsBtn.addEventListener('click', () => {
    playSfx('pop');
    speak(speech.text, speech.lang, { emotion });
    if (onTtsReplay) onTtsReplay();
  });

  return container;
}
