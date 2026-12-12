import {
  getState,
  getPetName,
  getWorkshopStats,
  recordMissionOutcome,
  recordAILabExperiment,
  navigate
} from '../state.js';
import { t, biText, getLang, pickSpeechText, escapeHtml } from '../i18n.js';
import { speak, playSfx } from '../audio.js';
import { renderPetDialogue } from '../components/PetAvatar.js';
import { WORKSHOP_META } from '../components/TownMap.js';

import { BAKERY_MISSIONS, evaluateBakeryAnswer, renderBakeryInteractive } from './bakery.js';
import { LIBRARY_MISSIONS, evaluateLibraryAnswer, renderLibraryInteractive } from './library.js';
import {
  GARDEN_MISSIONS,
  evaluateGardenAnswer,
  evaluateShapeTrainer,
  renderGardenInteractive,
  renderGardenShapeTrainerStage
} from './garden.js';
import { MARKET_MISSIONS, evaluateMarketAnswer, renderMarketInteractive } from './market.js';
import {
  LAB_MISSIONS,
  evaluateLabProbabilityAnswer,
  trainMiniClassifier,
  predictMiniClassifier,
  renderLabProbabilityInteractive,
  renderLabMlStage
} from './curiosityLab.js';

export const BUILTIN_MISSION_CATALOG = [
  ...BAKERY_MISSIONS,
  ...LIBRARY_MISSIONS,
  ...GARDEN_MISSIONS,
  ...MARKET_MISSIONS,
  ...LAB_MISSIONS
];

const BUILTIN_BY_WS = {
  bakery: BAKERY_MISSIONS,
  library: LIBRARY_MISSIONS,
  garden: GARDEN_MISSIONS,
  market: MARKET_MISSIONS,
  lab: LAB_MISSIONS
};

let activeLangTelemetry = { switchedToZh: false, toggledBilingual: false };

export function notifyWorkshopLanguageChange(mode) {
  if (mode === 'zh') activeLangTelemetry.switchedToZh = true;
  if (mode === 'both') activeLangTelemetry.toggledBilingual = true;
}

export function getMissionsForWorkshop(workshopId) {
  const s = getState();
  const packMissions = (s.packs || [])
    .filter((p) => p.enabled !== false)
    .flatMap((p) => (p.missions || []).filter((m) => m.workshopId === workshopId).map((m) => ({ ...m, fromPack: p.titleIt })));
  const builtIn = BUILTIN_BY_WS[workshopId] || [];
  return [...packMissions, ...builtIn];
}

function pickInitialMission(workshopId, requestedMissionId) {
  const list = getMissionsForWorkshop(workshopId);
  if (requestedMissionId) {
    const exact = list.find((m) => m.missionId === requestedMissionId);
    if (exact) return exact;
  }
  const s = getState();
  const completed = new Set(s.profile.completedMissions || []);
  const adaptive = getWorkshopStats(workshopId);
  const uncompleted = list.filter((m) => !completed.has(m.missionId));
  const pool = uncompleted.length ? uncompleted : list;
  const tierMatch = pool.find((m) => (m.tier || 1) === adaptive.tier);
  return tierMatch || pool[0];
}

function showCelebrationModal({ rewards, onNext, onMap }) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  const petName = getPetName();

  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <div class="modal-card" style="text-align:center;">
        <div style="font-size:3rem;margin-bottom:6px;" class="anim-pop">🎉🌟</div>
        <h2>${escapeHtml(t('missionWonTitle'))}</h2>
        <p style="color:var(--ink-muted);margin:10px 0 14px;">
          ${escapeHtml(t('missionWonBody', { pet: petName, acorns: rewards.acornGain, xp: rewards.xpGain }))}
        </p>
        ${
          rewards.leveledUpTo
            ? `<div class="badge badge-lav" style="margin:6px auto;font-size:0.95rem;padding:6px 14px;">🧠 ${escapeHtml(t('tierUpBanner', { tier: rewards.leveledUpTo }))}</div>`
            : ''
        }
        ${
          rewards.newlyUnlockedCards?.length
            ? `<div class="badge badge-sage" style="margin:6px auto;font-size:0.92rem;padding:6px 14px;">📖 ${escapeHtml(t('newCardUnlocked'))}</div>`
            : ''
        }
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px;">
          <button type="button" class="btn btn-primary" id="win-next-btn">${escapeHtml(t('nextMissionBtn'))} →</button>
          <button type="button" class="btn btn-soft" id="win-map-btn">🗺️ ${escapeHtml(t('homeBtn'))}</button>
        </div>
      </div>
    </div>
  `;

  modalRoot.querySelector('#win-next-btn').addEventListener('click', () => {
    modalRoot.innerHTML = '';
    onNext();
  });
  modalRoot.querySelector('#win-map-btn').addEventListener('click', () => {
    modalRoot.innerHTML = '';
    onMap();
  });
}

export function renderWorkshopView(rootEl, workshopId, requestedMissionId = null) {
  const missions = getMissionsForWorkshop(workshopId);
  let mission = pickInitialMission(workshopId, requestedMissionId);
  const wsMeta = WORKSHOP_META.find((w) => w.id === workshopId) || WORKSHOP_META[0];
  const stats = getWorkshopStats(workshopId);
  const petName = getPetName();

  // Telemetry state for this mission attempt
  activeLangTelemetry = {
    switchedToZh: getLang() === 'zh',
    toggledBilingual: getLang() === 'both'
  };
  let missionStartMs = Date.now();
  let firstActionMs = null;
  let debugEdits = 0;
  let hintsUsed = 0;
  let attemptIndex = 1;
  let ttsReplays = 0;

  let petEmotion = 'curious';
  let petMsgIt = mission.promptIt;
  let petMsgZh = mission.promptZh;

  // Interactive per-mission state
  let interactiveState = {};
  const shapeTrainerState = { assignments: {}, lastResult: null };
  const mlLabState = { selectedIds: ['g1', 'g2'], model: null, predictions: null };

  const shell = document.createElement('div');
  shell.className = 'workshop-shell anim-pop';
  rootEl.appendChild(shell);

  function noteAction() {
    if (firstActionMs === null) {
      firstActionMs = Math.max(300, Date.now() - missionStartMs);
    }
    debugEdits += 1;
  }

  function renderMissionSelectorPills() {
    return missions
      .map((m, idx) => {
        const active = m.missionId === mission.missionId;
        const done = getState().profile.completedMissions.includes(m.missionId);
        return `
          <button type="button" class="btn btn-sm ${active ? 'btn-honey' : done ? 'btn-primary' : 'btn-soft'}"
            data-pick-mission="${escapeHtml(m.missionId)}" style="min-height:36px;padding:4px 12px;font-size:0.84rem;">
            ${m.fromPack ? '📦 ' : ''}${idx + 1}${done ? ' ✓' : ''}
          </button>
        `;
      })
      .join('');
  }

  function renderDialogueSlot() {
    const slot = shell.querySelector('#ws-dialogue-slot');
    if (!slot) return;
    slot.innerHTML = '';
    slot.appendChild(
      renderPetDialogue({
        emotion: petEmotion,
        textIt: petMsgIt,
        textZh: petMsgZh,
        onTtsReplay: () => {
          ttsReplays += 1;
        }
      })
    );
  }

  function switchMission(nextM) {
    mission = nextM;
    missionStartMs = Date.now();
    firstActionMs = null;
    debugEdits = 0;
    hintsUsed = 0;
    attemptIndex = 1;
    ttsReplays = 0;
    petEmotion = 'curious';
    petMsgIt = mission.promptIt;
    petMsgZh = mission.promptZh;
    interactiveState = {};
    shapeTrainerState.assignments = {};
    shapeTrainerState.lastResult = null;
    mlLabState.selectedIds = ['g1', 'g2'];
    mlLabState.model = null;
    mlLabState.predictions = null;
    buildWorkshopBody();
  }

  function advanceToNextMissionModal(rewards) {
    setTimeout(() => {
      const idx = missions.findIndex((m) => m.missionId === mission.missionId);
      const next = missions[(idx + 1) % missions.length];
      showCelebrationModal({
        rewards,
        onNext: () => switchMission(next),
        onMap: () => navigate('map')
      });
    }, 550);
  }

  function buildWorkshopBody() {
    shell.innerHTML = `
      <div class="workshop-topbar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span style="font-size:1.6rem;">${wsMeta.icon}</span>
          <div>
            <h1 style="font-size:1.25rem;">${escapeHtml(t(wsMeta.titleKey))}</h1>
            <div style="font-size:0.82rem;color:var(--ink-muted);font-weight:700;">
              ${escapeHtml(t('tierBadge', { tier: mission.tier || stats.tier }))} · ${escapeHtml(mission.atomId)}
              ${mission.fromPack ? `· 📦 ${escapeHtml(mission.fromPack)}` : ''}
            </div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${renderMissionSelectorPills()}
        </div>
      </div>

      <div id="ws-dialogue-slot"></div>

      <div>
        <section class="stage-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <span class="badge badge-sky">${biText('Palcoscenico Interattivo', '互动魔法舞台', { inline: true })}</span>
            <button type="button" class="btn btn-honey btn-sm" id="ws-hint-btn">💡 ${escapeHtml(t('hintBtn'))}</button>
          </div>
          <div id="ws-stage-canvas" class="stage-canvas-box"></div>
        </section>
      </div>
    `;

    shell.querySelectorAll('[data-pick-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playSfx('pop');
        const id = btn.getAttribute('data-pick-mission');
        const target = missions.find((m) => m.missionId === id);
        if (target) switchMission(target);
      });
    });

    shell.querySelector('#ws-hint-btn')?.addEventListener('click', () => {
      hintsUsed += 1;
      playSfx('pop');
      petEmotion = 'thinking';
      petMsgIt = mission.hintIt || mission.promptIt;
      petMsgZh = mission.hintZh || mission.promptZh;
      renderDialogueSlot();
      const sp = pickSpeechText(petMsgIt, petMsgZh);
      speak(sp.text, sp.lang, { emotion: petEmotion });
    });

    renderDialogueSlot();

    const stageEl = shell.querySelector('#ws-stage-canvas');

    // Interactive Mode 1: Garden Shape/Angle Trainer
    if (workshopId === 'garden' && mission.kind === 'shape_trainer') {
      const redrawShapeTrainer = () => {
        renderGardenShapeTrainerStage(
          stageEl,
          mission,
          shapeTrainerState,
          (itemId, label) => {
            noteAction();
            playSfx('snap');
            shapeTrainerState.assignments[itemId] = label;
            redrawShapeTrainer();
          },
          async () => {
            const evalRes = evaluateShapeTrainer(shapeTrainerState.assignments, mission);
            shapeTrainerState.lastResult = evalRes;
            const totalDurationMs = Math.max(1000, Date.now() - missionStartMs);
            const rewards = await recordMissionOutcome({
              workshopId,
              missionId: mission.missionId,
              atomId: mission.atomId,
              tier: mission.tier || 1,
              passed: evalRes.passed,
              attemptIndex,
              firstActionMs: firstActionMs ?? totalDurationMs,
              totalDurationMs,
              debugEdits,
              interactionSummary: {
                actionCount: Object.keys(shapeTrainerState.assignments).length,
                mode: 'shape_trainer',
                usedVisualInteract: true
              },
              scaffolding: { hintsUsed, ...activeLangTelemetry, ttsReplays },
              errorTag: evalRes.errorTag,
              trainedExamplesDelta: mission.trainingItems.length
            });
            await recordAILabExperiment({
              missionId: mission.missionId,
              samplesProvided: mission.trainingItems.length,
              labelBalance: 'balanced',
              trainAccuracy: evalRes.accuracy,
              testAccuracy: evalRes.accuracy,
              discoveredBias: false
            });

            if (evalRes.passed) {
              playSfx('success');
              petEmotion = 'proud';
              petMsgIt = `Evviva! ${petName} ha riconosciuto tutte le figure al 100%!`;
              petMsgZh = `太厉害了！${petName} 学会啦，测试准确率 100%！`;
              redrawShapeTrainer();
              renderDialogueSlot();
              advanceToNextMissionModal(rewards);
            } else {
              playSfx('gentleOops');
              attemptIndex += 1;
              petEmotion = 'confused';
              petMsgIt = `Ops! ${petName} ha azzeccato solo il ${evalRes.accuracy}%. Controlliamo le etichette degli esempi!`;
              petMsgZh = `哎呀！${petName} 这次只答对 ${evalRes.accuracy}%，我们一起检查一下上面的标签是不是贴对啦？`;
              redrawShapeTrainer();
              renderDialogueSlot();
            }
          }
        );
      };
      redrawShapeTrainer();
      return;
    }

    // Interactive Mode 2: Curiosity Lab Miniature ML Trainer
    if (workshopId === 'lab' && mission.kind === 'ml_gems') {
      const redrawMl = () => {
        renderLabMlStage(
          stageEl,
          mission,
          mlLabState,
          (gemId) => {
            noteAction();
            playSfx('snap');
            const set = new Set(mlLabState.selectedIds);
            if (set.has(gemId)) set.delete(gemId);
            else set.add(gemId);
            mlLabState.selectedIds = [...set];
            redrawMl();
          },
          async () => {
            const samples = mission.trainingPool.filter((g) => mlLabState.selectedIds.includes(g.id));
            const model = trainMiniClassifier(samples);
            const preds = mission.testPool.map((tg) => {
              const p = predictMiniClassifier(model, tg);
              return { ...p, id: tg.id, correct: p.label === tg.trueLabel };
            });
            mlLabState.model = model;
            mlLabState.predictions = preds;

            const correctCnt = preds.filter((p) => p.correct).length;
            const testAcc = Math.round((correctCnt / preds.length) * 100);
            const passed = !model.hasColorBias && testAcc === 100;

            const totalDurationMs = Math.max(1000, Date.now() - missionStartMs);
            await recordAILabExperiment({
              missionId: mission.missionId,
              samplesProvided: samples.length,
              labelBalance: model.hasColorBias ? 'color_biased' : 'diverse',
              trainAccuracy: model.trainAccuracy,
              testAccuracy: testAcc,
              discoveredBias: Boolean(model.hasColorBias)
            });

            const rewards = await recordMissionOutcome({
              workshopId,
              missionId: mission.missionId,
              atomId: mission.atomId,
              tier: mission.tier || 1,
              passed,
              attemptIndex,
              firstActionMs: firstActionMs ?? totalDurationMs,
              totalDurationMs,
              debugEdits,
              interactionSummary: {
                actionCount: samples.length,
                mode: 'ml_gems',
                usedVisualInteract: true
              },
              scaffolding: { hintsUsed, ...activeLangTelemetry, ttsReplays },
              errorTag: passed ? null : model.hasColorBias ? 'ai_color_bias' : 'ai_underfit',
              trainedExamplesDelta: samples.length
            });

            if (passed) {
              playSfx('success');
              petEmotion = 'proud';
              petMsgIt = `Incredibile! Con esempi diversi ${petName} ha capito la vera regola matematica (100%)!`;
              petMsgZh = `太神奇了！给了不同颜色的丰富例子后，${petName} 摆脱了颜色偏见，测试拿了 100%！`;
              redrawMl();
              renderDialogueSlot();
              advanceToNextMissionModal(rewards);
            } else {
              playSfx('gentleOops');
              attemptIndex += 1;
              petEmotion = 'confused';
              petMsgIt = model.biasWarningIt || `Accuratezza test: ${testAcc}%. Aggiungi altri esempi diversi!`;
              petMsgZh = model.biasWarningZh || `测试准确率只有 ${testAcc}%！再多选几个不同颜色/形状的样本喂给它试试看！`;
              redrawMl();
              renderDialogueSlot();
            }
          }
        );
      };
      redrawMl();
      return;
    }

    // Standard Direct Interactive Math & Probability Workshops
    let renderInteractiveFn = renderBakeryInteractive;
    let evaluateFn = evaluateBakeryAnswer;

    if (workshopId === 'library') {
      renderInteractiveFn = renderLibraryInteractive;
      evaluateFn = evaluateLibraryAnswer;
    } else if (workshopId === 'garden') {
      renderInteractiveFn = renderGardenInteractive;
      evaluateFn = evaluateGardenAnswer;
    } else if (workshopId === 'market') {
      renderInteractiveFn = renderMarketInteractive;
      evaluateFn = evaluateMarketAnswer;
    } else if (workshopId === 'lab') {
      renderInteractiveFn = renderLabProbabilityInteractive;
      evaluateFn = evaluateLabProbabilityAnswer;
    }

    async function handleInteractiveSubmit(arg) {
      let result;
      if (arg && typeof arg.passed === 'boolean') {
        result = arg;
      } else {
        if (arg && typeof arg === 'object' && arg !== interactiveState) {
          Object.assign(interactiveState, arg);
        }
        result = evaluateFn(interactiveState, mission);
      }

      const totalDurationMs = Math.max(1000, Date.now() - missionStartMs);
      const rewards = await recordMissionOutcome({
        workshopId,
        missionId: mission.missionId,
        atomId: mission.atomId,
        tier: mission.tier || 1,
        passed: result.passed,
        attemptIndex,
        firstActionMs: firstActionMs ?? totalDurationMs,
        totalDurationMs,
        debugEdits,
        interactionSummary: {
          actionCount: debugEdits,
          mode: mission.kind || workshopId,
          usedVisualInteract: true
        },
        scaffolding: { hintsUsed, ...activeLangTelemetry, ttsReplays },
        errorTag: result.errorTag
      });

      if (result.passed) {
        playSfx('success');
        petEmotion = 'proud';
        petMsgIt = result.feedbackIt;
        petMsgZh = result.feedbackZh;
        renderDialogueSlot();
        advanceToNextMissionModal(rewards);
      } else {
        playSfx('gentleOops');
        attemptIndex += 1;
        petEmotion = 'confused';
        petMsgIt = result.feedbackIt;
        petMsgZh = result.feedbackZh;
        renderDialogueSlot();
      }
    }

    const redrawInteractive = () => {
      const prevActive = document.activeElement;
      const inStage = Boolean(prevActive && stageEl.contains(prevActive));
      const activeTag = inStage ? prevActive.tagName : null;
      const activeId = inStage ? prevActive.id : null;
      const activeName = inStage ? prevActive.getAttribute('name') : null;

      renderInteractiveFn(stageEl, mission, interactiveState, {
        onUpdate: (patch) => {
          noteAction();
          playSfx('snap');
          if (patch && typeof patch === 'object' && patch !== interactiveState) {
            Object.assign(interactiveState, patch);
          }
          redrawInteractive();
        },
        onSubmit: (arg) => handleInteractiveSubmit(arg)
      });

      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
        let target = null;
        if (activeId) target = stageEl.querySelector(`#${CSS.escape(activeId)}`);
        else if (activeName) target = stageEl.querySelector(`[name="${CSS.escape(activeName)}"]`);
        else target = stageEl.querySelector('input, textarea');
        if (target) {
          target.focus();
          if (typeof target.value === 'string' && target.setSelectionRange && target.type === 'text') {
            const len = target.value.length;
            target.setSelectionRange(len, len);
          }
        }
      }
    };

    redrawInteractive();
  }

  buildWorkshopBody();
}
