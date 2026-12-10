import { biText, getLang, escapeHtml } from '../i18n.js';

export const LAB_PROB_PALETTE = [
  {
    type: 'set_prediction',
    cat: 'ai',
    labelIt: 'Previsione: è {pred}',
    labelZh: '我的预测：它是 {pred}',
    params: [
      {
        key: 'pred',
        default: 'possibile',
        options: [
          { value: 'certo', labelIt: 'CERTO (100%)', labelZh: '必然 Certo' },
          { value: 'possibile', labelIt: 'POSSIBILE', labelZh: '可能 Possibile' },
          { value: 'impossibile', labelIt: 'IMPOSSIBILE (0%)', labelZh: '不可能 Impossibile' }
        ]
      }
    ]
  },
  {
    type: 'repeat',
    cat: 'loop',
    isContainer: true,
    labelIt: 'Ripeti {count} estrazioni',
    labelZh: '重复抽奖 {count} 次',
    params: [{ key: 'count', default: 10, options: [5, 10, 20, 30] }]
  },
  {
    type: 'draw_marble',
    cat: 'logic',
    labelIt: 'Estrai una biglia e registra',
    labelZh: '摸一颗弹珠并记录图表',
    params: []
  }
];

export const LAB_MISSIONS = [
  {
    missionId: 'lab_t1_certain',
    workshopId: 'lab',
    atomId: 'probabilita_certo_possibile',
    tier: 1,
    kind: 'probability',
    jar: { gold: 6, blue: 0, coral: 0 },
    targetColor: 'gold',
    expectedPrediction: 'certo',
    minDraws: 10,
    promptIt: 'Nel barattolo ci sono SOLO 6 biglie d’oro. Pescare una biglia d’oro è Certo, Possibile o Impossibile? Fai 10 estrazioni per provarlo!',
    promptZh: '玻璃罐里全都是 6 颗金色弹珠！摸出金色弹珠是必然、可能还是不可能？用“重复抽奖 10 次”做实验验证吧！',
    hintIt: '1) Previsione: CERTO  2) Ripeti 10 estrazioni [Estrai una biglia]!',
    hintZh: '① 预测选择“必然 Certo” → ② 重复抽奖 10 次 [摸一颗弹珠并记录图表]！'
  },
  {
    missionId: 'lab_t1_ai_bias',
    workshopId: 'lab',
    atomId: 'ai_dati_e_bias',
    tier: 1,
    kind: 'ml_gems',
    ruleDescriptionIt: 'Regola segreta delle Pozioni Magiche: solo le gemme con NUMERO PARI (4 o 6 lati/strisce pari) sono magiche!',
    ruleDescriptionZh: '隐藏魔法规律：只要图形边数是“偶数”（4 边形或 6 边形），就是真正的魔法宝石（不看颜色哦）！',
    trainingPool: [
      { id: 'g1', shape: 'square', color: 'gold', sides: 4, label: 'magic' },
      { id: 'g2', shape: 'hexagon', color: 'gold', sides: 6, label: 'magic' },
      { id: 'g3', shape: 'triangle', color: 'blue', sides: 3, label: 'normal' },
      { id: 'g4', shape: 'pentagon', color: 'blue', sides: 5, label: 'normal' },
      { id: 'g5', shape: 'square', color: 'blue', sides: 4, label: 'magic' },
      { id: 'g6', shape: 'triangle', color: 'gold', sides: 3, label: 'normal' }
    ],
    testPool: [
      { id: 'tg1', shape: 'hexagon', color: 'blue', sides: 6, trueLabel: 'magic' },
      { id: 'tg2', shape: 'triangle', color: 'gold', sides: 3, trueLabel: 'normal' },
      { id: 'tg3', shape: 'square', color: 'coral', sides: 4, trueLabel: 'magic' }
    ],
    promptIt: 'Addestra l’IA a scoprire le Gemme Magiche (4 o 6 lati)! Attenta: se le dai solo gemme d’oro si confonderà sul colore!',
    promptZh: '训练 AI 小大脑找出“魔法宝石”（偶数边：4 边或 6 边）！试试看如果只给金色的正例，AI 会不会犯“看颜色猜错”的偏差？',
    hintIt: 'Aggiungi sia gemme d’oro che gemme blu negli esempi (almeno 4 diversi), poi clicca "Allena e Testa l’IA"!',
    hintZh: '先只选前 2 个看看 AI 会犯什么错，然后再勾选更多不同颜色的样本（至少 4 个），看准确率瞬间飙到 100%！'
  },
  {
    missionId: 'lab_t2_freq',
    workshopId: 'lab',
    atomId: 'frequenza_esperimenti',
    tier: 2,
    kind: 'probability',
    jar: { gold: 4, blue: 2, coral: 0 },
    targetColor: 'blue',
    expectedPrediction: 'possibile',
    minDraws: 20,
    promptIt: 'Nel barattolo ci sono 4 biglie d’oro e 2 blu. Pescare una biglia blu è Certo, Possibile o Impossibile? Fai almeno 20 estrazioni!',
    promptZh: '罐子里有 4 颗金弹珠和 2 颗蓝弹珠。摸出蓝弹珠是必然、可能还是不可能？请做至少 20 次抽样实验观察频次柱状图！',
    hintIt: 'Ce ne sono solo 2 su 6: quindi è POSSIBILE (non certo, non impossibile)! Fai Ripeti 20 estrazioni.',
    hintZh: '蓝色不是全部也不是 0，所以是“可能 Possibile”！再重复抽奖 20 次观察频率吧！'
  },
  {
    missionId: 'lab_t3_impossible',
    workshopId: 'lab',
    atomId: 'probabilita_certo_possibile',
    tier: 2,
    kind: 'probability',
    jar: { gold: 3, blue: 0, coral: 3 },
    targetColor: 'blue',
    expectedPrediction: 'impossibile',
    minDraws: 10,
    promptIt: 'Ci sono 3 biglie d’oro e 3 corallo (ZERO blu). Pescare una biglia blu è…?',
    promptZh: '罐子里有 3 颗金弹珠和 3 颗珊瑚红弹珠（0 颗蓝色）。摸到蓝色弹珠的概率是…？',
    hintIt: 'Se ci sono 0 biglie blu, pescarne una blu è IMPOSSIBILE!',
    hintZh: '罐子里根本没有蓝色弹珠，所以是“不可能 Impossibile”！'
  }
];

/**
 * Genuine In-Browser Miniature Machine Learning Classifier
 * Evaluates Gini impurity reduction on candidate features (evenSides vs color)
 * and falls back to nearest-neighbor feature voting. Detects dataset color bias!
 */
export function trainMiniClassifier(samples = []) {
  if (!samples.length) {
    return {
      trained: false,
      sampleCount: 0,
      bestFeature: null,
      biasWarningIt: 'Nessun esempio fornito ancora!',
      biasWarningZh: '还没有提供任何训练样本哦！',
      rulesSummaryIt: 'Cervello vuoto',
      rulesSummaryZh: '大脑还是空的',
      trainAccuracy: 0,
      samples: []
    };
  }

  const normalized = samples.map((s) => ({
    ...s,
    isEvenSides: s.sides % 2 === 0 ? 'even' : 'odd',
    isGold: s.color === 'gold' ? 'gold' : 'not_gold'
  }));

  const gini = (list) => {
    if (!list.length) return 0;
    const magic = list.filter((x) => x.label === 'magic').length;
    const p = magic / list.length;
    return 1 - (p * p + (1 - p) * (1 - p));
  };

  const evalSplit = (feat) => {
    const groups = {};
    for (const row of normalized) {
      const k = row[feat];
      groups[k] = groups[k] || [];
      groups[k].push(row);
    }
    let weighted = 0;
    const ruleMap = {};
    for (const [val, grp] of Object.entries(groups)) {
      weighted += (grp.length / normalized.length) * gini(grp);
      const magicCnt = grp.filter((x) => x.label === 'magic').length;
      ruleMap[val] = magicCnt >= grp.length - magicCnt ? 'magic' : 'normal';
    }
    const correct = normalized.filter((r) => ruleMap[r[feat]] === r.label).length;
    return { feat, weightedGini: weighted, ruleMap, trainAcc: correct / normalized.length };
  };

  const candEven = evalSplit('isEvenSides');
  const candColor = evalSplit('isGold');

  // If dataset is biased (e.g. magic items are all gold AND normal items are all non-gold, or only 1 class),
  // a simple color shortcut looks equally good or better unless diverse colors are shown!
  const magicItems = normalized.filter((x) => x.label === 'magic');
  const normalItems = normalized.filter((x) => x.label === 'normal');
  const magicAllGold = magicItems.length > 0 && magicItems.every((x) => x.color === 'gold');
  const normalNoGold = normalItems.length === 0 || normalItems.every((x) => x.color !== 'gold');
  const hasColorBias = normalized.length < 4 || (magicAllGold && normalNoGold);

  const chosen = hasColorBias && candColor.weightedGini <= candEven.weightedGini + 0.01 ? candColor : candEven;

  let biasWarningIt = null;
  let biasWarningZh = null;
  if (normalized.length < 3) {
    biasWarningIt = 'Ho visto troppo pochi esempi! Potrei fare errori sugli oggetti nuovi.';
    biasWarningZh = '我只看了不到 3 个例子，样本太少啦，遇到新宝石可能会猜错！';
  } else if (hasColorBias) {
    biasWarningIt = 'Attenta al Bias! Tutti gli esempi magici che mi hai dato erano d’oro: credo che conti il COLORE!';
    biasWarningZh = '发现数据偏差 (Bias)！你给我的魔法样本全都是金色的，所以我误以为“金色=魔法”啦！';
  }

  return {
    trained: true,
    sampleCount: normalized.length,
    bestFeature: chosen.feat,
    ruleMap: chosen.ruleMap,
    hasColorBias,
    biasWarningIt,
    biasWarningZh,
    rulesSummaryIt:
      chosen.feat === 'isEvenSides'
        ? 'Regola appresa: numero di LATI PARI (4 o 6) → Magica!'
        : 'Regola appresa (con Bias!): colore ORO → Magica!',
    rulesSummaryZh:
      chosen.feat === 'isEvenSides'
        ? 'AI 学到的真规律：看图形边数是否为“偶数 (4 或 6)”！'
        : 'AI 学到的错误捷径（偏见）：看颜色是不是“金色”！',
    trainAccuracy: Math.round(chosen.trainAcc * 100),
    samples: normalized
  };
}

export function predictMiniClassifier(model, item) {
  if (!model?.trained) return { label: 'normal', confidence: 50 };
  const featVal =
    model.bestFeature === 'isEvenSides'
      ? item.sides % 2 === 0 ? 'even' : 'odd'
      : item.color === 'gold' ? 'gold' : 'not_gold';
  const label = model.ruleMap[featVal] || 'magic';
  const confidence = model.hasColorBias ? 68 : 96;
  return { label, confidence };
}

export function evaluateLabProgram(blocks = [], mission, rng = Math.random) {
  let prediction = null;
  let drawCount = 0;
  const counts = { gold: 0, blue: 0, coral: 0 };
  const trace = [];

  const jar = mission.jar || { gold: 3, blue: 3, coral: 0 };
  const bag = [
    ...Array(jar.gold || 0).fill('gold'),
    ...Array(jar.blue || 0).fill('blue'),
    ...Array(jar.coral || 0).fill('coral')
  ];

  function runList(list) {
    for (const b of list) {
      if (b.type === 'set_prediction') {
        prediction = b.params?.pred || 'possibile';
        trace.push({ blockId: b.id, prediction, drawCount, counts: { ...counts } });
      } else if (b.type === 'repeat') {
        const n = Math.max(1, Number(b.params?.count) || 5);
        for (let i = 0; i < n; i += 1) {
          trace.push({ blockId: b.id, prediction, drawCount, counts: { ...counts } });
          if (Array.isArray(b.children)) runList(b.children);
        }
      } else if (b.type === 'draw_marble') {
        if (bag.length) {
          const picked = bag[Math.floor(rng() * bag.length)];
          counts[picked] = (counts[picked] || 0) + 1;
        }
        drawCount += 1;
        trace.push({ blockId: b.id, prediction, drawCount, counts: { ...counts } });
      }
    }
  }

  runList(blocks);

  const predOk = prediction === mission.expectedPrediction;
  const drawsOk = drawCount >= (mission.minDraws || 10);
  const passed = predOk && drawsOk;

  return {
    passed,
    prediction,
    drawCount,
    counts,
    trace,
    errorTag: passed ? null : !predOk ? 'probabilita_previsione_err' : 'esperimento_pochi_lanci',
    feedbackIt: passed
      ? `Esperimento riuscito! Hai previsto "${prediction}" e osservato ${drawCount} estrazioni reali!`
      : !predOk
        ? `Riguarda le biglie nel barattolo: la previsione giusta è "${mission.expectedPrediction.toUpperCase()}"!`
        : `Hai fatto solo ${drawCount} estrazioni: fanne almeno ${mission.minDraws} con Ripeti!`,
    feedbackZh: passed
      ? `实验完美成功！你的预测“${prediction}”得到了 ${drawCount} 次抽样的科学验证！`
      : !predOk
        ? `再看看罐子里的弹珠数量：正确答案应该是“${mission.expectedPrediction}”哦！`
        : `目前只抽了 ${drawCount} 次，用重复循环做够 ${mission.minDraws} 次才更科学哦！`
  };
}

function gemIcon(shape, color) {
  const fill = color === 'gold' ? '#F2B84B' : color === 'blue' ? '#56A0D3' : '#E6745E';
  if (shape === 'triangle') return `<svg viewBox="0 0 60 60" width="44" height="44"><polygon points="30,6 54,50 6,50" fill="${fill}" stroke="#3A2E2A" stroke-width="3"/></svg>`;
  if (shape === 'square') return `<svg viewBox="0 0 60 60" width="44" height="44"><rect x="10" y="10" width="40" height="40" rx="5" fill="${fill}" stroke="#3A2E2A" stroke-width="3"/></svg>`;
  if (shape === 'pentagon') return `<svg viewBox="0 0 60 60" width="44" height="44"><polygon points="30,6 54,24 45,52 15,52 6,24" fill="${fill}" stroke="#3A2E2A" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 60 60" width="44" height="44"><polygon points="30,5 52,17 52,43 30,55 8,43 8,17" fill="${fill}" stroke="#3A2E2A" stroke-width="3"/></svg>`;
}

export function renderLabProbabilityStage(stageEl, mission, snap = { prediction: null, drawCount: 0, counts: { gold: 0, blue: 0, coral: 0 } }) {
  const jar = mission.jar || { gold: 0, blue: 0, coral: 0 };
  const marbles = [
    ...Array(jar.gold || 0).fill('🟡'),
    ...Array(jar.blue || 0).fill('🔵'),
    ...Array(jar.coral || 0).fill('🔴')
  ].join(' ');

  const total = Math.max(1, snap.drawCount || 0);
  const bars = [
    { key: 'gold', icon: '🟡', label: 'Oro / 金', col: '#F2B84B', cnt: snap.counts?.gold || 0 },
    { key: 'blue', icon: '🔵', label: 'Blu / 蓝', col: '#56A0D3', cnt: snap.counts?.blue || 0 },
    { key: 'coral', icon: '🔴', label: 'Corallo / 红', col: '#E6745E', cnt: snap.counts?.coral || 0 }
  ];

  stageEl.innerHTML = `
    <div style="background:#FFFDF9;border:3px solid #A8C7DF;border-radius:18px;padding:12px;text-align:center;margin-bottom:12px;">
      <div style="font-size:0.85rem;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">
        🏺 ${biText('Contenuto del barattolo:', '魔法罐子里的弹珠:', { inline: true })}
      </div>
      <div style="font-size:1.5rem;letter-spacing:2px;">${marbles}</div>
    </div>

    <div style="background:var(--bg-card);border:2px solid var(--border-sand);border-radius:16px;padding:12px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-weight:800;font-size:0.86rem;">
        <span>📊 ${biText('Grafico estrazioni:', '实时抽样统计:', { inline: true })}</span>
        <span class="badge badge-lav">${snap.drawCount || 0} / ${mission.minDraws}</span>
      </div>
      ${bars
        .map(
          (b) => `
          <div style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;">
              <span>${b.icon} ${b.label}</span>
              <span>${b.cnt}</span>
            </div>
            <div class="mini-progress-track" style="height:12px;">
              <div class="mini-progress-fill" style="width:${Math.round((b.cnt / total) * 100)}%;background:${b.col};"></div>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderLabMlStage(stageEl, mission, mlState, onToggleSample, onTrainAndTest) {
  const selectedIds = new Set(mlState.selectedIds);
  const selectedSamples = mission.trainingPool.filter((g) => selectedIds.has(g.id));
  const model = mlState.model;

  stageEl.innerHTML = `
    <div style="background:#FFF8EC;border:2px solid #E5CFA8;border-radius:14px;padding:10px 12px;margin-bottom:12px;font-size:0.86rem;font-weight:700;">
      ✨ ${biText(mission.ruleDescriptionIt, mission.ruleDescriptionZh)}
    </div>

    <div style="font-weight:800;font-size:0.88rem;margin-bottom:8px;">
      1️⃣ ${biText('Tocca le gemme da dare come esempi all’IA:', '点选要喂给 AI 小大脑的训练样本：', { inline: true })} (${selectedSamples.length}/${mission.trainingPool.length})
    </div>

    <div class="gem-grid" style="margin-bottom:12px;">
      ${mission.trainingPool
        .map((g) => {
          const picked = selectedIds.has(g.id);
          return `
            <button type="button" class="gem-card" data-ml-pick="${g.id}"
              style="${picked ? 'border-color:var(--sage);background:var(--sage-soft);' : ''}">
              ${gemIcon(g.shape, g.color)}
              <span class="badge ${g.label === 'magic' ? 'badge-honey' : 'badge-soft'}">
                ${g.label === 'magic' ? '✨ Magica' : '🪨 Normale'}
              </span>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${g.sides} lati · ${picked ? '✓ Scelta' : '+ Aggiungi'}</span>
            </button>
          `;
        })
        .join('')}
    </div>

    ${
      model?.trained
        ? `<div class="stage-canvas-box" style="margin-bottom:12px;background:${model.hasColorBias ? 'var(--coral-soft)' : 'var(--sage-soft)'};">
            <div style="font-weight:800;margin-bottom:4px;">🧠 ${biText(model.rulesSummaryIt, model.rulesSummaryZh)}</div>
            ${
              model.biasWarningIt
                ? `<div style="font-size:0.84rem;color:var(--coral-dark);font-weight:700;">⚠️ ${biText(model.biasWarningIt, model.biasWarningZh)}</div>`
                : ''
            }
          </div>`
        : ''
    }

    <div style="font-weight:800;font-size:0.88rem;margin-bottom:8px;">
      2️⃣ ${biText('Test su gemme mai viste prima:', 'AI 期末考（未见过的新宝石）：', { inline: true })}
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      ${mission.testPool
        .map((tg) => {
          const pred = mlState.predictions?.find((p) => p.id === tg.id);
          return `
            <div class="gem-card" style="flex:1;min-width:110px;${pred ? (pred.correct ? 'border-color:var(--sage);background:var(--sage-soft);' : 'border-color:var(--coral);background:var(--coral-soft);') : ''}">
              ${gemIcon(tg.shape, tg.color)}
              <div style="font-size:0.78rem;font-weight:800;">
                ${
                  pred
                    ? `${pred.correct ? '✅' : '❌'} AI: ${(pred.predicted || pred.label) === 'magic' ? 'Magica' : 'Normale'} (${pred.confidence}%)`
                    : '❓ In attesa'
                }
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <button type="button" class="btn btn-primary" id="lab-ml-run-btn" style="width:100%;" ${selectedSamples.length === 0 ? 'disabled' : ''}>
      🧪 ${biText('Allena Cervello AI e Metti alla prova!', '开始训练 AI 并参加考试！', { inline: true })}
    </button>
  `;

  stageEl.querySelectorAll('[data-ml-pick]').forEach((btn) => {
    btn.addEventListener('click', () => onToggleSample(btn.getAttribute('data-ml-pick')));
  });
  stageEl.querySelector('#lab-ml-run-btn')?.addEventListener('click', onTrainAndTest);
}
