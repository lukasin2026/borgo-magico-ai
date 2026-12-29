import {
  getState,
  getPetName,
  getPetImage,
  getVisibleLessons,
  recordLessonCompletion,
  saveCreativeWork,
  navigate
} from '../state.js';
import { t, biText, getLang, pickSpeechText, escapeHtml } from '../i18n.js';
import { speak, playSfx } from '../audio.js';
import { SUBJECT_META } from '../data/curriculum.js';
import { evaluateWidgetAnswer, renderWidget } from './InteractiveWidgets.js';
import { mountCreativeStudio } from './CreativeStudio.js';

export function renderLessonPlayer(rootEl, lessonId) {
  const lessons = getVisibleLessons();
  const lesson = lessons.find((l) => l.lessonId === lessonId) || lessons[0];
  if (!lesson) {
    navigate('map');
    return;
  }
  const subj = SUBJECT_META[lesson.subject] || SUBJECT_META.matematica;
  const petName = getPetName();
  const petImg = getPetImage();

  // Runner state
  let phase = 'step1'; // 'step1' | 'step2' | 'studio' | 'done'
  let widgetState = {};
  let feedback = null; // null | { kind: 'correct' | 'retry', msgIt, msgZh }
  let showZhHint = false;
  let usedChineseHint = false;
  let shields = 3;
  let hadMistake = false;
  let step1FirstTry = true;
  let step2FirstTry = true;
  let stepAttempts = 0;
  let predictedBonus = false;
  let predictionMade = null;
  let lessonStartMs = Date.now();
  let firstCheckMs = null;
  let winRewards = null;

  const shell = document.createElement('div');
  shell.className = 'lesson-shell anim-pop';
  rootEl.appendChild(shell);

  function getActiveStep() {
    return phase === 'step1' ? lesson.step1 : lesson.step2;
  }

  function showCelebration() {
    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot || !winRewards) return;
    modalRoot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card" style="text-align:center;">
          <div style="font-size:3rem;margin-bottom:6px;">🎉${'⭐'.repeat(winRewards.starsEarned)}</div>
          <h2>${escapeHtml(t('lessonWonTitle'))}</h2>
          <p style="color:var(--ink-muted);margin:10px 0 12px;">
            ${escapeHtml(t('lessonWonBody', { pet: petName, stars: winRewards.starsEarned, coins: winRewards.coinsGain, xp: winRewards.xpGain }))}
          </p>
          ${winRewards.comboCount >= 2 ? `<div class="badge badge-orange" style="margin:4px;">🔥 ${escapeHtml(t('comboBadge', { n: winRewards.comboCount }))}</div>` : ''}
          ${winRewards.newlyUnlockedCards?.length ? `<div class="badge badge-sage" style="margin:4px;">📖 Nuova carta curiosità!</div>` : ''}
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px;">
            <button type="button" class="btn btn-primary" id="lp-next-btn">${escapeHtml(t('nextLessonBtn'))} →</button>
            <button type="button" class="btn btn-soft" id="lp-map-btn">🗺️ ${escapeHtml(t('homeBtn'))}</button>
          </div>
        </div>
      </div>
    `;
    modalRoot.querySelector('#lp-next-btn').addEventListener('click', () => {
      modalRoot.innerHTML = '';
      const idx = lessons.findIndex((l) => l.lessonId === lesson.lessonId);
      const next = lessons[(idx + 1) % lessons.length];
      navigate('lesson', { lessonId: next.lessonId });
    });
    modalRoot.querySelector('#lp-map-btn').addEventListener('click', () => {
      modalRoot.innerHTML = '';
      navigate('map');
    });
  }

  async function finishLessonMetrics() {
    if (winRewards) return;
    const totalDurationMs = Math.max(1500, Date.now() - lessonStartMs);
    winRewards = await recordLessonCompletion({
      lesson,
      step1FirstTry,
      step2FirstTry,
      usedChineseHint,
      thinkingTimeMs: firstCheckMs ?? totalDurationMs,
      totalDurationMs,
      hadMistake,
      predictedBonus
    });
  }

  function render() {
    const progressPct = phase === 'step1' ? 28 : phase === 'step2' ? 66 : 96;
    const combo = getState().comboCount || 0;

    if (phase === 'studio') {
      shell.innerHTML = `
        <div class="lesson-topbar">
          <button type="button" class="btn btn-soft btn-sm btn-icon" id="lp-exit-btn">✕</button>
          <div class="lesson-progress-track"><div class="lesson-progress-fill" style="width:${progressPct}%;"></div></div>
          <span class="hud-stat">🎨 Studio</span>
        </div>
        <div class="lesson-card" id="lp-studio-mount"></div>
      `;
      shell.querySelector('#lp-exit-btn').addEventListener('click', () => navigate('map'));
      mountCreativeStudio(shell.querySelector('#lp-studio-mount'), {
        lesson,
        onSave: async ({ noteText, dataUrl }) => {
          await saveCreativeWork({
            lessonId: lesson.lessonId,
            subject: lesson.subject,
            titleIt: lesson.titleIt,
            titleZh: lesson.titleZh,
            noteText,
            dataUrl
          });
          await finishLessonMetrics();
          showCelebration();
        },
        onSkip: async () => {
          await finishLessonMetrics();
          showCelebration();
        }
      });
      return;
    }

    const step = getActiveStep();
    const evalState = evaluateWidgetAnswer(step, widgetState);
    const showPredictionBanner = step.predictFirst && predictionMade === null;
    const langMode = getLang();

    shell.innerHTML = `
      <div class="lesson-topbar">
        <button type="button" class="btn btn-soft btn-sm btn-icon" id="lp-exit-btn" aria-label="Exit">✕</button>
        <div class="lesson-progress-track"><div class="lesson-progress-fill" style="width:${progressPct}%;"></div></div>
        ${combo > 0 ? `<span class="hud-stat streak-hot anim-flame">🔥 ${combo}</span>` : ''}
        <span class="hud-stat" title="Scudi curiosità">🛡️ ${shields}</span>
      </div>

      <div class="lesson-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="badge" style="background:${subj.soft};color:${subj.edge};border-color:${subj.color};">
            ${subj.icon} ${escapeHtml(subj.titleIt)} · ${escapeHtml(lesson.titleIt)}
          </span>
          <span class="badge badge-soft">${phase === 'step1' ? '1 / 2' : '2 / 2'}</span>
        </div>

        <div class="pet-dialogue-row">
          <div class="pet-medallion" style="width:60px;height:60px;">
            <img src="${petImg}" alt="${escapeHtml(petName)}" />
          </div>
          <div class="speech-bubble">
            <div style="font-weight:800;font-size:1.03rem;">
              ${langMode === 'zh' ? escapeHtml(step.promptZh) : escapeHtml(step.promptIt)}
            </div>
            ${langMode === 'both' ? `<div class="bi-sub" style="margin-top:4px;font-size:0.9rem;">${escapeHtml(step.promptZh)}</div>` : ''}
            ${showZhHint && langMode === 'it' ? `<div class="zh-hint-box">💡 ${escapeHtml(step.promptZh)}</div>` : ''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
              <button type="button" class="btn btn-soft btn-sm" id="lp-tts-btn">🔊 ${escapeHtml(t('listenBtn'))}</button>
              ${
                langMode === 'it'
                  ? `<button type="button" class="btn ${showZhHint ? 'btn-honey' : 'btn-soft'} btn-sm" id="lp-zh-hint-btn">💡 ${escapeHtml(t('zhHintBtn'))}</button>`
                  : ''
              }
            </div>
          </div>
        </div>

        ${
          showPredictionBanner
            ? `<div style="background:var(--duo-gold-soft);border:2px solid #FFE484;border-radius:14px;padding:8px 12px;margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <span style="font-weight:800;font-size:0.86rem;color:#7A5600;">🔮 ${escapeHtml(t('predictBadge'))}</span>
                <button type="button" class="btn btn-soft btn-sm" id="lp-pred-go" style="min-height:32px;font-size:0.8rem;">OK!</button>
              </div>`
            : ''
        }

        <div class="stage-canvas-box" id="lp-widget-mount"></div>
      </div>

      <div class="feedback-drawer ${feedback ? (feedback.kind === 'correct' ? 'is-correct anim-slide-up' : 'is-retry anim-slide-up') : ''}">
        <div class="feedback-drawer-inner">
          <div style="flex:1;min-width:200px;">
            ${
              feedback
                ? `<div style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">
                     ${feedback.kind === 'correct' ? '🎉 Ottimo! ' : '💡 Riprova! '}
                     ${biText(feedback.msgIt, feedback.msgZh, { inline: true })}
                   </div>`
                : `<span style="color:var(--ink-muted);font-weight:700;font-size:0.92rem;">${escapeHtml(lesson.icon)} ${escapeHtml(t('appTitle'))} · ${petName}</span>`
            }
          </div>
          ${
            feedback?.kind === 'correct'
              ? `<button type="button" class="btn btn-primary" id="lp-continue-btn" style="min-width:150px;">${escapeHtml(t('continueBtn'))} →</button>`
              : `<button type="button" class="btn ${feedback?.kind === 'retry' ? 'btn-orange' : 'btn-primary'}" id="lp-check-btn" style="min-width:150px;" ${evalState.ready ? '' : 'disabled'}>
                   ${escapeHtml(feedback?.kind === 'retry' ? t('retryBtn') : t('checkBtn'))}
                 </button>`
          }
        </div>
      </div>
    `;

    shell.querySelector('#lp-exit-btn').addEventListener('click', () => {
      playSfx('pop');
      navigate('map');
    });

    shell.querySelector('#lp-tts-btn').addEventListener('click', () => {
      const sp = pickSpeechText(step.promptIt, step.promptZh);
      speak(sp.text, sp.lang, { emotion: 'curious' });
    });

    shell.querySelector('#lp-zh-hint-btn')?.addEventListener('click', () => {
      showZhHint = !showZhHint;
      usedChineseHint = true;
      playSfx('pop');
      render();
    });

    shell.querySelector('#lp-pred-go')?.addEventListener('click', () => {
      predictionMade = true;
      playSfx('pop');
      render();
    });

    renderWidget(shell.querySelector('#lp-widget-mount'), step, widgetState, () => {
      playSfx('snap');
      if (feedback?.kind === 'retry') feedback = null;
      render();
    });

    shell.querySelector('#lp-check-btn')?.addEventListener('click', () => {
      if (firstCheckMs === null) firstCheckMs = Date.now() - lessonStartMs;
      const res = evaluateWidgetAnswer(step, widgetState);
      if (res.passed) {
        playSfx('success');
        if (step.predictFirst) predictedBonus = true;
        feedback = { kind: 'correct', msgIt: step.explainIt || 'Bravissima!', msgZh: step.explainZh || '太棒啦！' };
      } else {
        playSfx('gentleOops');
        stepAttempts += 1;
        hadMistake = true;
        if (phase === 'step1') step1FirstTry = false;
        if (phase === 'step2') step2FirstTry = false;
        shields = Math.max(1, shields - 1); // Gentle shield never locks out!
        feedback = { kind: 'retry', msgIt: step.hintIt || 'Riprova con calma!', msgZh: step.hintZh || '再仔细想一想哦！' };
      }
      render();
    });

    shell.querySelector('#lp-continue-btn')?.addEventListener('click', () => {
      playSfx('pop');
      feedback = null;
      widgetState = {};
      showZhHint = false;
      stepAttempts = 0;
      predictionMade = null;
      if (phase === 'step1') {
        phase = 'step2';
      } else {
        phase = 'studio';
      }
      render();
    });
  }

  render();
}
