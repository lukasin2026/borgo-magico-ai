import { biText, getLang, escapeHtml } from '../i18n.js';

export const GARDEN_MISSIONS = [
  {
    missionId: 'garden_t1_coord',
    workshopId: 'garden',
    atomId: 'coordinate_griglia',
    tier: 1,
    kind: 'grid_tap',
    targets: [{ x: 3, y: 2 }], // 0-indexed -> displayed (X:4, Y:3)
    promptIt: 'Trova la casella segreta (X:4, Y:3) sulla mappa del prato e toccala per piantare il fiore! 🌸',
    promptZh: '在花园地图上找到坐标 (X:4, Y:3) 的位置，直接点一下种出一朵小花吧！🌸',
    hintIt: 'Conta 4 colonne da sinistra (X=4) e scendi di 3 righe dall’alto (Y=3)!',
    hintZh: '从左往右数第 4 列 (X=4)，从上往下数第 3 行 (Y=3)！'
  },
  {
    missionId: 'garden_t1_ai_shapes',
    workshopId: 'garden',
    atomId: 'classificazione_poligoni',
    tier: 1,
    kind: 'shape_trainer',
    topic: 'polygons',
    trainingItems: [
      { id: 's1', sides: 3, angle: 60, svg: 'triangle', labelIt: '3 lati / 3条边' },
      { id: 's2', sides: 4, angle: 90, svg: 'square', labelIt: '4 lati / 4条边' },
      { id: 's3', sides: 6, angle: 120, svg: 'hexagon', labelIt: '6 lati / 6条边' },
      { id: 's4', sides: 3, angle: 45, svg: 'triangle_tall', labelIt: '3 lati / 3条边' }
    ],
    labels: [
      { value: 'triangolo', labelIt: 'Triangolo (3 lati)', labelZh: '三角形 (3条边)' },
      { value: 'quadrilatero', labelIt: 'Quadrilatero (4 lati)', labelZh: '四边形 (4条边)' },
      { value: 'esagono', labelIt: 'Esagono (6 lati)', labelZh: '六边形 (6条边)' }
    ],
    goldTrainLabels: { s1: 'triangolo', s2: 'quadrilatero', s3: 'esagono', s4: 'triangolo' },
    testItems: [
      { id: 't1', sides: 3, angle: 60, svg: 'triangle', trueLabel: 'triangolo' },
      { id: 't2', sides: 6, angle: 120, svg: 'hexagon', trueLabel: 'esagono' }
    ],
    promptIt: 'Insegna al tuo amico AI i poligoni! Etichetta gli esempi qui sotto e poi mettilo alla prova!',
    promptZh: '教 AI 小伙伴认识多边形！给下面 4 张图形贴上正确的名字标签，再让它参加小测验！',
    hintIt: 'Conta i lati di ogni figura: 3 = Triangolo, 4 = Quadrilatero, 6 = Esagono.',
    hintZh: '数一数每个图形有几条边：3 条=三角形，4 条=四边形，6 条=六边形。'
  },
  {
    missionId: 'garden_t2_perimeter',
    workshopId: 'garden',
    atomId: 'perimetro_poligoni',
    tier: 2,
    kind: 'perimeter_quiz',
    sideLabel: '3 m',
    sidesCount: 4,
    answer: 12,
    choices: [6, 9, 12, 16],
    promptIt: 'Guarda l’aiuola quadrata: ogni lato misura 3 metri. Quanto misura tutto il PERIMETRO intorno all’aiuola?',
    promptZh: '看这块正方形花坛：每条边长都是 3 米，绕花坛一圈的周长（Perimetro）是多少米？',
    hintIt: 'Il perimetro è la somma di tutti i 4 lati: 3 + 3 + 3 + 3 = 12 metri!',
    hintZh: '周长就是把 4 条边加起来：3 + 3 + 3 + 3 = 12 米！'
  },
  {
    missionId: 'garden_t2_symmetry',
    workshopId: 'garden',
    atomId: 'simmetria_assiale',
    tier: 2,
    kind: 'grid_tap',
    showSymmetryAxis: true,
    initialFlowers: [{ x: 1, y: 1 }, { x: 0, y: 3 }],
    targets: [{ x: 4, y: 1 }, { x: 5, y: 3 }],
    promptIt: 'Specchio magico! Tocca le due caselle a destra dell’asse viola per copiare in modo simmetrico le margherite a sinistra!',
    promptZh: '魔法照镜子！看紫色对称轴左边的两朵雏菊，请在右边对称的位置点出两朵小花！',
    hintIt: 'La distanza dall’asse viola deve essere uguale a destra: (X:5, Y:2) e (X:6, Y:4)!',
    hintZh: '距离紫色中线一样远：点在 (X:5, Y:2) 和 (X:6, Y:4) 两格！'
  },
  {
    missionId: 'garden_t3_angles_ai',
    workshopId: 'garden',
    atomId: 'angoli_retto_acuto_ottuso',
    tier: 2,
    kind: 'shape_trainer',
    topic: 'angles',
    trainingItems: [
      { id: 'a1', sides: 2, angle: 90, svg: 'angle_right', labelIt: '90° (Angolo Retto)' },
      { id: 'a2', sides: 2, angle: 45, svg: 'angle_acute', labelIt: '45° (< 90°)' },
      { id: 'a3', sides: 2, angle: 130, svg: 'angle_obtuse', labelIt: '130° (> 90°)' },
      { id: 'a4', sides: 2, angle: 35, svg: 'angle_acute', labelIt: '35° (< 90°)' }
    ],
    labels: [
      { value: 'retto', labelIt: 'Retto (= 90°)', labelZh: '直角 (= 90°)' },
      { value: 'acuto', labelIt: 'Acuto (< 90°)', labelZh: '锐角 (< 90°)' },
      { value: 'ottuso', labelIt: 'Ottuso (> 90°)', labelZh: '钝角 (> 90°)' }
    ],
    goldTrainLabels: { a1: 'retto', a2: 'acuto', a3: 'ottuso', a4: 'acuto' },
    testItems: [
      { id: 'at1', sides: 2, angle: 90, svg: 'angle_right', trueLabel: 'retto' },
      { id: 'at2', sides: 2, angle: 135, svg: 'angle_obtuse', trueLabel: 'ottuso' }
    ],
    promptIt: 'Addestra il tuo amico AI a riconoscere gli angoli: Retto (90°), Acuto (<90°) e Ottuso (>90°)!',
    promptZh: '教 AI 小伙伴分辨三种角：直角 (=90°)、锐角 (<90°) 和钝角 (>90°)！',
    hintIt: 'Angolo a "L" = Retto; più chiuso = Acuto; più aperto = Ottuso.',
    hintZh: '像墙角“L”一样方方正正的是直角，更尖更小是锐角，张得更开是钝角。'
  }
];

export function evaluateGardenAnswer(stateObj, mission) {
  if (mission.kind === 'perimeter_quiz') {
    const passed = Number(stateObj.selectedAnswer) === Number(mission.answer);
    return {
      passed,
      errorTag: passed ? null : 'perimetro_somma_err',
      feedbackIt: passed
        ? `Perfetto! Il perimetro del quadrato è 3 + 3 + 3 + 3 = ${mission.answer} metri!`
        : 'Somma tutti i 4 lati dell’aiuola quadrata (3 + 3 + 3 + 3)!',
      feedbackZh: passed
        ? `太棒啦！正方形花坛周长正好是 3 + 3 + 3 + 3 = ${mission.answer} 米！`
        : '把正方形 4 条边的长度全部加起来再试一次哦！'
    };
  }

  const planted = new Set(stateObj.planted || []);
  const targets = (mission.targets || []).map((t) => `${t.x},${t.y}`);
  const allTargetsPlanted = targets.every((k) => planted.has(k));
  const noExtraWrong = planted.size === targets.length;
  const passed = allTargetsPlanted && noExtraWrong;

  return {
    passed,
    errorTag: passed ? null : mission.showSymmetryAxis ? 'simmetria_err' : 'coordinate_err',
    feedbackIt: passed
      ? 'Fantastico! Ogni fiore è al punto perfetto del giardino!'
      : !allTargetsPlanted
        ? 'Tocca esattamente le caselle giuste (puoi toccare di nuovo un fiore per toglierlo).'
        : 'Hai piantato qualche fiore in più: tocca un fiore extra per toglierlo!',
    feedbackZh: passed
      ? '定位完全准确！花朵开在最美的位置上啦！'
      : !allTargetsPlanted
        ? '还差目标格子没有种花哦（再点一次已种的花可以取消）。'
        : '多点了几个不需要的格子哦，点一下多余的花朵就能收起来！'
  };
}

/**
 * Pure nearest-feature classifier for teaching the AI pet shapes and angles.
 */
export function evaluateShapeTrainer(trainingAssignments, mission) {
  const trainRows = mission.trainingItems
    .filter((item) => trainingAssignments[item.id])
    .map((item) => ({
      item,
      assignedLabel: trainingAssignments[item.id],
      isCorrectlyLabeled: trainingAssignments[item.id] === mission.goldTrainLabels[item.id]
    }));

  const predictions = mission.testItems.map((testItem) => {
    if (!trainRows.length) {
      return { id: testItem.id, predicted: null, trueLabel: testItem.trueLabel, correct: false };
    }
    let best = trainRows[0];
    let bestDist = Infinity;
    for (const row of trainRows) {
      const dist =
        Math.abs(row.item.sides - testItem.sides) * 4 +
        Math.abs(row.item.angle - testItem.angle) / 25;
      if (dist < bestDist) {
        bestDist = dist;
        best = row;
      }
    }
    const predicted = best.assignedLabel;
    return {
      id: testItem.id,
      predicted,
      trueLabel: testItem.trueLabel,
      correct: predicted === testItem.trueLabel
    };
  });

  const correctCount = predictions.filter((p) => p.correct).length;
  const accuracy = mission.testItems.length ? Math.round((correctCount / mission.testItems.length) * 100) : 0;
  const allTrained = trainRows.length === mission.trainingItems.length;
  const passed = allTrained && accuracy === 100;

  return {
    passed,
    allTrained,
    accuracy,
    predictions,
    errorTag: passed ? null : 'geometria_etichette_ai'
  };
}

function shapeSvg(type) {
  switch (type) {
    case 'triangle':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><polygon points="40,8 70,56 10,56" fill="#F2B84B" stroke="#3A2E2A" stroke-width="3"/></svg>`;
    case 'triangle_tall':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><polygon points="40,4 62,58 18,58" fill="#5A9E6F" stroke="#3A2E2A" stroke-width="3"/></svg>`;
    case 'square':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><rect x="16" y="8" width="48" height="48" rx="4" fill="#56A0D3" stroke="#3A2E2A" stroke-width="3"/></svg>`;
    case 'hexagon':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><polygon points="40,6 64,19 64,45 40,58 16,45 16,19" fill="#E6745E" stroke="#3A2E2A" stroke-width="3"/></svg>`;
    case 'angle_right':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><polyline points="20,12 20,52 64,52" fill="none" stroke="#3A2E2A" stroke-width="4" stroke-linecap="round"/><rect x="20" y="38" width="14" height="14" fill="rgba(90,158,111,0.3)" stroke="#5A9E6F" stroke-width="2"/></svg>`;
    case 'angle_acute':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><polyline points="56,16 18,52 66,52" fill="none" stroke="#3A2E2A" stroke-width="4" stroke-linecap="round"/><path d="M 38 52 A 20 20 0 0 0 32 38" fill="none" stroke="#E6745E" stroke-width="3"/></svg>`;
    case 'angle_obtuse':
      return `<svg viewBox="0 0 80 65" width="76" height="62"><polyline points="12,18 38,52 72,52" fill="none" stroke="#3A2E2A" stroke-width="4" stroke-linecap="round"/><path d="M 52 52 A 16 16 0 0 0 28 38" fill="none" stroke="#8B7CC8" stroke-width="3"/></svg>`;
    default:
      return '🔷';
  }
}

export function renderGardenInteractive(containerEl, mission, stateObj, { onUpdate, onSubmit }) {
  if (mission.kind === 'perimeter_quiz') {
    const choices = mission.choices || [6, 9, 12, 16];
    containerEl.innerHTML = `
      <div style="text-align:center;margin-bottom:14px;">
        <svg viewBox="0 0 220 220" width="200" height="200" style="margin:0 auto;">
          <rect x="45" y="45" width="130" height="130" rx="14" fill="#E8F5EC" stroke="#5A9E6F" stroke-width="6" />
          <text x="110" y="116" text-anchor="middle" font-size="30">🌷🌼</text>
          <text x="110" y="33" text-anchor="middle" font-weight="800" font-size="16" fill="#3A2E2A">${escapeHtml(mission.sideLabel || '3 m')}</text>
          <text x="110" y="200" text-anchor="middle" font-weight="800" font-size="16" fill="#3A2E2A">${escapeHtml(mission.sideLabel || '3 m')}</text>
          <text x="24" y="115" text-anchor="middle" font-weight="800" font-size="16" fill="#3A2E2A">${escapeHtml(mission.sideLabel || '3 m')}</text>
          <text x="196" y="115" text-anchor="middle" font-weight="800" font-size="16" fill="#3A2E2A">${escapeHtml(mission.sideLabel || '3 m')}</text>
        </svg>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;">
        ${choices
          .map(
            (c) => `
            <button type="button" class="btn btn-honey" data-gd-perim="${c}" style="font-size:1.2rem;">
              📏 ${c} m
            </button>
          `
          )
          .join('')}
      </div>
    `;
    containerEl.querySelectorAll('[data-gd-perim]').forEach((b) => {
      b.addEventListener('click', () => onSubmit({ selectedAnswer: Number(b.getAttribute('data-gd-perim')) }));
    });
    return;
  }

  // grid_tap
  const planted = new Set(stateObj.planted || []);
  const initialSet = new Set((mission.initialFlowers || []).map((f) => `${f.x},${f.y}`));

  let gridHtml = `<div style="display:grid;grid-template-columns:28px repeat(6,minmax(0,1fr));gap:4px;max-width:360px;margin:0 auto 12px;align-items:center;">`;
  gridHtml += `<div></div>`;
  for (let x = 1; x <= 6; x += 1) {
    gridHtml += `<div style="text-align:center;font-weight:800;font-size:0.82rem;color:var(--ink-muted);">X:${x}</div>`;
  }
  for (let y = 0; y < 6; y += 1) {
    gridHtml += `<div style="text-align:center;font-weight:800;font-size:0.82rem;color:var(--ink-muted);">Y:${y + 1}</div>`;
    for (let x = 0; x < 6; x += 1) {
      const k = `${x},${y}`;
      const hasInit = initialSet.has(k);
      const hasPlanted = planted.has(k);
      const isAxis = mission.showSymmetryAxis && x === 2;
      gridHtml += `
        <button type="button" class="garden-cell ${isAxis ? 'is-symmetry-axis' : ''}" data-gd-cell="${k}"
          style="cursor:pointer;${hasPlanted ? 'background:#FCECE8;border:2px solid var(--coral);' : ''}" ${hasInit ? 'disabled' : ''} aria-label="X:${x + 1}, Y:${y + 1}">
          ${hasInit ? '🌼' : hasPlanted ? '🌸' : ''}
        </button>
      `;
    }
  }
  gridHtml += `</div>`;

  containerEl.innerHTML = `
    <div style="text-align:center;margin-bottom:8px;">
      <span class="badge badge-sage">👆 ${biText('Tocca le caselle per piantare i fiori!', '直接点选草坪格子来种花！', { inline: true })}</span>
    </div>
    ${gridHtml}
    <button type="button" class="btn btn-primary" id="gd-grid-submit" style="width:100%;" ${planted.size === 0 ? 'disabled' : ''}>
      🌷 ${biText('Controlla il Giardino!', '种好啦，检查一下！', { inline: true })}
    </button>
  `;

  containerEl.querySelectorAll('[data-gd-cell]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-gd-cell');
      const next = new Set(planted);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      onUpdate({ planted: [...next] });
    });
  });

  containerEl.querySelector('#gd-grid-submit').addEventListener('click', () => {
    onSubmit({ planted: [...planted] });
  });
}

export function renderGardenShapeTrainerStage(stageEl, mission, stateObj, onAssignLabel, onRunTest) {
  const lang = getLang();
  const labelText = (l) => (lang === 'zh' ? l.labelZh : l.labelIt);

  const cardsHtml = mission.trainingItems
    .map((item) => {
      const chosen = stateObj.assignments[item.id] || '';
      return `
        <div class="gem-card">
          ${shapeSvg(item.svg)}
          <div style="font-size:0.76rem;color:var(--ink-muted);font-weight:700;">${escapeHtml(item.labelIt)}</div>
          <div style="display:flex;flex-direction:column;gap:4px;width:100%;">
            ${mission.labels
              .map(
                (lb) => `
              <button type="button" class="btn btn-sm ${chosen === lb.value ? 'btn-primary' : 'btn-soft'}"
                data-train-item="${item.id}" data-train-label="${lb.value}" style="min-height:34px;font-size:0.78rem;padding:3px 8px;">
                ${escapeHtml(labelText(lb))}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  const testHtml = mission.testItems
    .map((ti) => {
      const pred = stateObj.lastResult?.predictions?.find((p) => p.id === ti.id);
      const predObj = mission.labels.find((l) => l.value === pred?.predicted);
      return `
        <div class="gem-card" style="flex:1;min-width:130px;${pred ? (pred.correct ? 'border-color:var(--sage);background:var(--sage-soft);' : 'border-color:var(--coral);background:var(--coral-soft);') : ''}">
          ${shapeSvg(ti.svg)}
          <div style="font-size:0.84rem;font-weight:800;">
            ${
              pred
                ? `${pred.correct ? '✅' : '🤔'} AI: ${escapeHtml(predObj ? labelText(predObj) : '?')}`
                : '❓ Test AI'
            }
          </div>
        </div>
      `;
    })
    .join('');

  const assignedCount = Object.keys(stateObj.assignments).length;

  stageEl.innerHTML = `
    <div style="font-weight:800;font-size:0.9rem;margin-bottom:8px;">
      1️⃣ ${biText('Etichetta gli esempi per insegnare all’IA:', '先帮样本贴上标签，教会 AI 伙伴：', { inline: true })} (${assignedCount}/${mission.trainingItems.length})
    </div>
    <div class="gem-grid" style="margin-bottom:14px;">${cardsHtml}</div>

    <div style="font-weight:800;font-size:0.9rem;margin-bottom:8px;">
      2️⃣ ${biText('Esame a sorpresa per l’IA:', 'AI 随堂小测验：', { inline: true })}
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">${testHtml}</div>
    <button type="button" class="btn btn-primary" id="garden-test-ai-btn" style="width:100%;" ${assignedCount < mission.trainingItems.length ? 'disabled' : ''}>
      🧪 ${biText('Allena e Metti alla prova l’IA!', '开始训练并测试 AI 小伙伴！', { inline: true })}
    </button>
  `;

  stageEl.querySelectorAll('[data-train-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onAssignLabel(btn.getAttribute('data-train-item'), btn.getAttribute('data-train-label'));
    });
  });

  stageEl.querySelector('#garden-test-ai-btn')?.addEventListener('click', onRunTest);
}
