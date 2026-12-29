import { t, biText, escapeHtml } from '../i18n.js';
import { playSfx } from '../audio.js';

const BRUSH_COLORS = ['#3C3C3C', '#FF4B4B', '#FF9600', '#FFC800', '#58CC02', '#1CB0F6', '#CE82FF', '#FF4B8B'];

export function mountCreativeStudio(containerEl, { lesson, onSave, onSkip }) {
  let color = '#1CB0F6';
  let brushSize = 6;
  let mirror = lesson?.studio?.mode === 'mirror';
  let strokes = [];
  let currentStroke = null;
  let saved = false;

  containerEl.innerHTML = `
    <div style="text-align:center;margin-bottom:10px;">
      <span class="badge badge-lav" style="font-size:0.86rem;">🎨 ${escapeHtml(t('studioTitle'))}</span>
      <p style="font-weight:700;margin:8px 0 0;">${biText(lesson.studio?.promptIt || 'Disegna ciò che hai scoperto!', lesson.studio?.promptZh || '把你今天的发现画下来吧！')}</p>
    </div>

    <div style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin-bottom:10px;">
      ${BRUSH_COLORS.map((hex) => `<button type="button" class="color-dot ${hex === color ? 'active' : ''}" data-scol="${hex}" style="background:${hex};" aria-label="${hex}"></button>`).join('')}
      <button type="button" class="btn btn-sm ${mirror ? 'btn-purple' : 'btn-soft'}" id="studio-mirror-btn">🪞 ${escapeHtml(t('studioMirrorLabel'))}</button>
      <button type="button" class="btn btn-sm btn-soft" id="studio-undo-btn">↩️ ${escapeHtml(t('studioUndoBtn'))}</button>
      <button type="button" class="btn btn-sm btn-soft" id="studio-clear-btn">🧹 ${escapeHtml(t('studioClearBtn'))}</button>
    </div>

    <canvas class="studio-canvas" id="studio-canvas" width="660" height="290"></canvas>

    <div style="margin-top:12px;">
      <input id="studio-note-input" class="storybook-input storybook-input-left" placeholder="${escapeHtml(t('studioNotePlaceholder'))}" maxlength="200" />
    </div>

    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
      <button type="button" class="btn btn-primary" id="studio-save-btn">💾 ${escapeHtml(t('studioSaveBtn'))}</button>
      <button type="button" class="btn btn-soft" id="studio-skip-btn">${escapeHtml(t('continueBtn'))} →</button>
    </div>
  `;

  const canvas = containerEl.querySelector('#studio-canvas');
  const ctx = canvas.getContext('2d');

  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (mirror) {
      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = '#CE82FF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.stroke();
      ctx.restore();
    }
    for (const s of strokes) {
      if (s.points.length < 2) continue;
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i += 1) ctx.lineTo(s.points[i].x, s.points[i].y);
      ctx.stroke();
      if (s.mirror) {
        ctx.beginPath();
        ctx.moveTo(canvas.width - s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length; i += 1) ctx.lineTo(canvas.width - s.points[i].x, s.points[i].y);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function getPos(evt) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((evt.clientX - rect.left) / rect.width) * canvas.width,
      y: ((evt.clientY - rect.top) / rect.height) * canvas.height
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    currentStroke = { color, size: brushSize, mirror, points: [getPos(e)] };
    strokes.push(currentStroke);
    redraw();
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!currentStroke) return;
    currentStroke.points.push(getPos(e));
    redraw();
  });
  const endStroke = () => { currentStroke = null; };
  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointercancel', endStroke);

  containerEl.querySelectorAll('[data-scol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      color = btn.getAttribute('data-scol');
      containerEl.querySelectorAll('[data-scol]').forEach((d) => d.classList.toggle('active', d === btn));
    });
  });

  containerEl.querySelector('#studio-mirror-btn').addEventListener('click', (e) => {
    mirror = !mirror;
    e.currentTarget.className = `btn btn-sm ${mirror ? 'btn-purple' : 'btn-soft'}`;
    redraw();
  });

  containerEl.querySelector('#studio-undo-btn').addEventListener('click', () => {
    strokes.pop();
    redraw();
  });

  containerEl.querySelector('#studio-clear-btn').addEventListener('click', () => {
    strokes = [];
    redraw();
  });

  containerEl.querySelector('#studio-save-btn').addEventListener('click', async () => {
    if (saved) { onSkip?.(); return; }
    saved = true;
    playSfx('success');
    const noteText = containerEl.querySelector('#studio-note-input').value;
    // White background copy for clean PNG gallery export
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ectx = exportCanvas.getContext('2d');
    ectx.fillStyle = '#FFFFFF';
    ectx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ectx.drawImage(canvas, 0, 0);
    const dataUrl = exportCanvas.toDataURL('image/png');
    await onSave?.({ noteText, dataUrl });
  });

  containerEl.querySelector('#studio-skip-btn').addEventListener('click', () => {
    playSfx('pop');
    onSkip?.();
  });

  redraw();
}
