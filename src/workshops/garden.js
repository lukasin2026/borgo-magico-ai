import { biText, getLang, escapeHtml } from '../i18n.js';

export const GARDEN_PALETTE = [
  {
    type: 'move',
    cat: 'geo',
    labelIt: 'Avanza di {steps} passi',
    labelZh: '向前走 {steps} 步',
    params: [{ key: 'steps', default: 1, min: 1, max: 5 }]
  },
  {
    type: 'turn_right',
    cat: 'geo',
    labelIt: 'Gira a Destra 90° ↻',
    labelZh: '向右转 90° ↻',
    params: []
  },
  {
    type: 'turn_left',
    cat: 'geo',
    labelIt: 'Gira a Sinistra 90° ↺',
    labelZh: '向左转 90° ↺',
    params: []
  },
  {
    type: 'repeat',
    cat: 'loop',
    isContainer: true,
    labelIt: 'Ripeti {count} volte',
    labelZh: '重复 {count} 次',
    params: [{ key: 'count', default: 4, min: 2, max: 6 }]
  },
  {
    type: 'plant_flower',
    cat: 'logic',
    labelIt: 'Pianta Fiore 🌸',
    labelZh: '种一朵花 🌸',
    params: []
  },
  {
    type: 'goto_xy',
    cat: 'geo',
    labelIt: 'Vai a (X:{x}, Y:{y})',
    labelZh: '跳到坐标 (X:{x}, Y:{y})',
    params: [
      { key: 'x', default: 3, min: 1, max: 6 },
      { key: 'y', default: 3, min: 1, max: 6 }
    ]
  },
  {
    type: 'mirror_flowers',
    cat: 'ai',
    labelIt: 'Specchia i fiori (Simmetria)',
    labelZh: '轴对称镜像复制花朵',
    params: []
  }
];

export const GARDEN_MISSIONS = [
  {
    missionId: 'garden_t1_coord',
    workshopId: 'garden',
    atomId: 'coordinate_griglia',
    tier: 1,
    kind: 'grid',
    goalType: 'plant_targets',
    startX: 0,
    startY: 0,
    startDir: 0, // 0=Right,1=Down,2=Left,3=Up
    targets: [{ x: 3, y: 2 }], // 0-indexed -> X=4, Y=3 in 1-indexed display
    promptIt: 'Pianta un fiore esattamente sulla casella stellata (X:4, Y:3)!',
    promptZh: '在有金色虚线标记的坐标点 (X:4, Y:3) 种上一朵花吧！',
    hintIt: 'Puoi usare "Vai a (X:4, Y:3)" e poi "Pianta Fiore", oppure camminare passo dopo passo!',
    hintZh: '可以用“跳到坐标 (X:4, Y:3)”再接“种一朵花”，也可以用前进+右转走过去！'
  },
  {
    missionId: 'garden_t1_ai_shapes',
    workshopId: 'garden',
    atomId: 'classificazione_poligoni',
    tier: 1,
    kind: 'shape_trainer',
    topic: 'polygons',
    trainingItems: [
      { id: 's1', sides: 3, angle: 60, svg: 'triangle', labelIt: 'Triangolo (3 lati)', labelZh: '三角形 (3条边)' },
      { id: 's2', sides: 4, angle: 90, svg: 'square', labelIt: 'Quadrilatero (4 lati)', labelZh: '四边形 (4条边)' },
      { id: 's3', sides: 6, angle: 120, svg: 'hexagon', labelIt: 'Esagono (6 lati)', labelZh: '六边形 (6条边)' },
      { id: 's4', sides: 3, angle: 45, svg: 'triangle_tall', labelIt: 'Triangolo (3 lati)', labelZh: '三角形 (3条边)' }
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
    promptIt: 'Insegna al tuo amico AI i poligoni! Etichetta gli esempi di allenamento e poi premi "Metti alla prova l’IA".',
    promptZh: '教 AI 小伙伴认识多边形！先给下面几张样本贴上标签，再点“测试 AI”看它学会了没有！',
    hintIt: 'Conta bene i lati di ogni figura: 3 = Triangolo, 4 = Quadrilatero, 6 = Esagono.',
    hintZh: '数一数每张图形有几条边：3 条=三角形，4 条=四边形，6 条=六边形。'
  },
  {
    missionId: 'garden_t2_perimeter',
    workshopId: 'garden',
    atomId: 'perimetro_poligoni',
    tier: 2,
    kind: 'grid',
    goalType: 'perimeter',
    startX: 1,
    startY: 1,
    startDir: 0,
    expectedPerimeter: 12,
    minFlowers: 4,
    targets: [
      { x: 4, y: 1 },
      { x: 4, y: 4 },
      { x: 1, y: 4 },
      { x: 1, y: 1 }
    ],
    promptIt: 'Disegna un’aiuola quadrata di lato 3 (Perimetro = 12)! Usa Ripeti 4 volte [Avanza 3, Pianta Fiore, Gira Destra 90°].',
    promptZh: '用花朵围出一个边长 3 步的正方形花坛（周长 = 12）！用“重复 4 次”循环最酷啦。',
    hintIt: 'Ripeti 4 volte → Avanza 3 → Pianta Fiore → Gira a Destra 90°!',
    hintZh: '放进“重复 4 次”里：向前走 3 步 → 种一朵花 → 向右转 90°！'
  },
  {
    missionId: 'garden_t2_symmetry',
    workshopId: 'garden',
    atomId: 'simmetria_assiale',
    tier: 2,
    kind: 'grid',
    goalType: 'symmetry',
    showSymmetryAxis: true,
    startX: 0,
    startY: 0,
    startDir: 0,
    initialFlowers: [{ x: 1, y: 1 }, { x: 0, y: 3 }],
    targets: [{ x: 4, y: 1 }, { x: 5, y: 3 }],
    promptIt: 'Guarda l’asse viola al centro! Usa "Specchia i fiori" oppure pianta le copie simmetriche a destra.',
    promptZh: '看花园中间的紫色对称轴！用“轴对称镜像复制花朵”积木，或自己跳到对称位置种花！',
    hintIt: 'Basta il blocco rosa "Specchia i fiori (Simmetria)"!',
    hintZh: '直接使用粉色“轴对称镜像复制花朵”积木试试看！'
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
      { id: 'a2', sides: 2, angle: 45, svg: 'angle_acute', labelIt: '45° (Minore di 90°)' },
      { id: 'a3', sides: 2, angle: 130, svg: 'angle_obtuse', labelIt: '130° (Maggiore di 90°)' },
      { id: 'a4', sides: 2, angle: 35, svg: 'angle_acute', labelIt: '35° (Minore di 90°)' }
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

const DX = [1, 0, -1, 0];
const DY = [0, 1, 0, -1];
const DIR_ARROWS = ['➡️', '⬇️', '⬅️', '⬆️'];

export function evaluateGardenProgram(blocks = [], mission) {
  let x = mission.startX ?? 0;
  let y = mission.startY ?? 0;
  let dir = mission.startDir ?? 0;
  let stepsWalked = 0;
  const flowers = new Map();
  for (const f of mission.initialFlowers || []) {
    flowers.set(`${f.x},${f.y}`, '🌼');
  }
  const trace = [];

  const snapState = () => ({
    x,
    y,
    dir,
    stepsWalked,
    flowers: Array.from(flowers.entries()).map(([k, icon]) => {
      const [fx, fy] = k.split(',').map(Number);
      return { x: fx, y: fy, icon };
    })
  });

  function runList(list) {
    for (const b of list) {
      if (b.type === 'repeat') {
        const n = Math.max(1, Number(b.params?.count) || 1);
        for (let i = 0; i < n; i += 1) {
          trace.push({ blockId: b.id, ...snapState() });
          if (Array.isArray(b.children)) runList(b.children);
        }
      } else if (b.type === 'move') {
        const s = Math.max(1, Number(b.params?.steps) || 1);
        for (let i = 0; i < s; i += 1) {
          const nx = x + DX[dir];
          const ny = y + DY[dir];
          if (nx >= 0 && nx <= 5 && ny >= 0 && ny <= 5) {
            x = nx;
            y = ny;
            stepsWalked += 1;
          }
          trace.push({ blockId: b.id, ...snapState() });
        }
      } else if (b.type === 'turn_right') {
        dir = (dir + 1) % 4;
        trace.push({ blockId: b.id, ...snapState() });
      } else if (b.type === 'turn_left') {
        dir = (dir + 3) % 4;
        trace.push({ blockId: b.id, ...snapState() });
      } else if (b.type === 'plant_flower') {
        flowers.set(`${x},${y}`, '🌸');
        trace.push({ blockId: b.id, ...snapState() });
      } else if (b.type === 'goto_xy') {
        const tx = Math.max(1, Math.min(6, Number(b.params?.x) || 1)) - 1;
        const ty = Math.max(1, Math.min(6, Number(b.params?.y) || 1)) - 1;
        x = tx;
        y = ty;
        trace.push({ blockId: b.id, ...snapState() });
      } else if (b.type === 'mirror_flowers') {
        const current = [...flowers.entries()];
        for (const [k] of current) {
          const [fx, fy] = k.split(',').map(Number);
          flowers.set(`${5 - fx},${fy}`, '🌸');
        }
        trace.push({ blockId: b.id, ...snapState() });
      }
    }
  }

  runList(blocks);

  const targetsHit = (mission.targets || []).every((t) => flowers.has(`${t.x},${t.y}`));

  if (mission.goalType === 'perimeter') {
    const passed = targetsHit && stepsWalked === mission.expectedPerimeter && flowers.size >= (mission.minFlowers || 4);
    return {
      passed,
      stepsWalked,
      flowersCount: flowers.size,
      trace,
      errorTag: passed ? null : 'perimetro_passi_err',
      feedbackIt: passed
        ? `Meraviglioso! Aiuola completata con Perimetro = ${stepsWalked} passi!`
        : `Passi percorsi: ${stepsWalked} (obiettivo perimetro: ${mission.expectedPerimeter}) e fiori sulle punte!`,
      feedbackZh: passed
        ? `太漂亮了！正方形花坛周长正好 = ${stepsWalked} 步！`
        : `目前走了 ${stepsWalked} 步（目标周长 ${mission.expectedPerimeter} 步），记得把 4 个角都种上花哦！`
    };
  }

  const passed = targetsHit;
  return {
    passed,
    stepsWalked,
    flowersCount: flowers.size,
    trace,
    errorTag: passed ? null : mission.goalType === 'symmetry' ? 'simmetria_err' : 'coordinate_err',
    feedbackIt: passed
      ? 'Fantastico! Ogni fiore è al punto giusto sulla griglia!'
      : 'Controlla le coordinate (X, Y) e assicurati di usare "Pianta Fiore" sulle caselle giuste!',
    feedbackZh: passed
      ? '定位精准！每一朵花都种在完美的坐标点上啦！'
      : '请检查坐标 (X, Y) 和别忘了加“种一朵花”或“轴对称镜像”积木哦！'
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
    // Nearest neighbor in (sides, angle/30) feature space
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

export function renderGardenGridStage(stageEl, mission, snap = null) {
  const s = snap || {
    x: mission.startX ?? 0,
    y: mission.startY ?? 0,
    dir: mission.startDir ?? 0,
    stepsWalked: 0,
    flowers: (mission.initialFlowers || []).map((f) => ({ ...f, icon: '🌼' }))
  };

  const targetSet = new Set((mission.targets || []).map((t) => `${t.x},${t.y}`));
  const flowerMap = new Map((s.flowers || []).map((f) => [`${f.x},${f.y}`, f.icon]));

  let cellsHtml = '';
  for (let y = 0; y < 6; y += 1) {
    for (let x = 0; x < 6; x += 1) {
      const key = `${x},${y}`;
      const isTarget = targetSet.has(key);
      const isAxis = mission.showSymmetryAxis && x === 2;
      const isPet = s.x === x && s.y === y;
      const flower = flowerMap.get(key);
      cellsHtml += `
        <div class="garden-cell ${isTarget ? 'is-target' : ''} ${isAxis ? 'is-symmetry-axis' : ''}" title="X:${x + 1}, Y:${y + 1}">
          ${isPet ? `<span>${DIR_ARROWS[s.dir || 0]}</span>` : flower ? `<span>${flower}</span>` : isTarget ? '<span style="opacity:0.45;">✨</span>' : ''}
        </div>
      `;
    }
  }

  stageEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
      <span class="badge badge-sage">📍 (X:${(s.x ?? 0) + 1}, Y:${(s.y ?? 0) + 1})</span>
      <span class="badge badge-honey">👣 ${biText('Passi:', '步数:', { inline: true })} ${s.stepsWalked || 0}</span>
    </div>
    <div class="garden-grid">${cellsHtml}</div>
    <div style="text-align:center;font-size:0.78rem;color:var(--ink-muted);margin-top:8px;">
      X: 1 → 6 (${biText('sinistra → destra', '从左到右', { inline: true })}) · Y: 1 → 6 (${biText('alto → basso', '从上到下', { inline: true })})
    </div>
  `;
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
