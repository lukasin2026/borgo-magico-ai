import { biText, escapeHtml } from '../i18n.js';

export const LIBRARY_MISSIONS = [
  {
    missionId: 'lib_t1_books',
    workshopId: 'library',
    atomId: 'problemi_1_passo',
    tier: 1,
    kind: 'word_problem',
    clueOptions: [28, 15, 10],
    answer: 43,
    barParts: [
      { labelIt: 'Libri già presenti', labelZh: '原有图书', val: 28, color: '#56A0D3' },
      { labelIt: 'Nuovi arrivi (+)', labelZh: '新到图书', val: 15, color: '#5A9E6F' }
    ],
    promptIt: 'Sullo scaffale della Civetta ci sono 28 libri. Oggi ne arrivano 15 nuovi. Quanti libri ci sono in tutto?',
    promptZh: '猫头鹰书架上原本有 28 本书，今天又新到了 15 本。现在一共有多少本书？',
    hintIt: '1) Prendi il numero 28  2) Calcola + 15  3) Dai risposta!',
    hintZh: '① 提取数字 28 → ② 计算 + 15 → ③ 给出答案！'
  },
  {
    missionId: 'lib_t1_seq',
    workshopId: 'library',
    atomId: 'sequenze_logiche',
    tier: 1,
    kind: 'sequence',
    sequence: [5, 11, 17, 23, 29],
    expectedOp: '+',
    expectedStep: 6,
    promptIt: 'Scopri la regola segreta della pergamena magica:  5 → 11 → 17 → 23 → 29 → ?',
    promptZh: '找出魔法卷轴里的数字规律：5 → 11 → 17 → 23 → 29 → ？',
    hintIt: 'Da 5 a 11 aggiungi sempre lo stesso numero: usa "Regola sequenza: + 6"!',
    hintZh: '从 5 到 11 每次都增加同一个数：试试“数列规律：+ 6”！'
  },
  {
    missionId: 'lib_t2_pencils',
    workshopId: 'library',
    atomId: 'modello_a_barre',
    tier: 2,
    kind: 'word_problem',
    clueOptions: [4, 6, 5, 24],
    answer: 19,
    barParts: [
      { labelIt: '4 scatole × 6', labelZh: '4 盒 × 6 支', val: 24, color: '#F2A93B' },
      { labelIt: 'Regalate (−5)', labelZh: '送出 5 支', val: -5, color: '#E6745E' }
    ],
    promptIt: 'Il riccio ha 4 scatole da 6 matite ciascuna. Poi regala 5 matite alla volpe. Quante matite gli restano?',
    promptZh: '小刺猬有 4 盒彩色铅笔，每盒 6 支；然后他送给了小狐狸 5 支。还剩多少支？',
    hintIt: 'Prendi 4 → Calcola × 6 → Calcola − 5 → Dai risposta!',
    hintZh: '提取 4 → 计算 × 6 → 计算 − 5 → 提交答案！'
  },
  {
    missionId: 'lib_t2_div',
    workshopId: 'library',
    atomId: 'problemi_2_passi',
    tier: 2,
    kind: 'word_problem',
    clueOptions: [18, 12, 5, 30],
    answer: 6,
    barParts: [
      { labelIt: '18 + 12 ghiande', labelZh: '共 30 颗橡果', val: 30, color: '#56A0D3' },
      { labelIt: 'Divise in 5 sacchetti', labelZh: '平均分进 5 袋', val: 6, color: '#5A9E6F' }
    ],
    promptIt: 'Due scoiattoli raccolgono 18 e 12 ghiande. Le dividono in parti uguali in 5 sacchetti. Quante ghiande in ogni sacchetto?',
    promptZh: '两只小松鼠分别捡了 18 颗和 12 颗橡果，把它们平均装进 5 个袋子里，每袋有几颗？',
    hintIt: 'Prima somma 18 + 12 (= 30), poi Calcola ÷ 5!',
    hintZh: '先算 18 + 12（得 30），再计算 ÷ 5！'
  },
  {
    missionId: 'lib_t3_distractor',
    workshopId: 'library',
    atomId: 'lettura_dati_distrattori',
    tier: 3,
    kind: 'word_problem',
    clueOptions: [9, 3, 25, 11],
    answer: 16,
    barParts: [
      { labelIt: 'Biglietti totali', labelZh: '总贴纸数', val: 25, color: '#8B7CC8' },
      { labelIt: 'Usati (−9)', labelZh: '贴掉 9 张', val: -9, color: '#E6745E' }
    ],
    promptIt: 'Attento all’intruso! La gattina ha 3 nastri rossi e 25 figurine. Usa 9 figurine sul diario. Quante figurine le restano?',
    promptZh: '小心干扰信息！小猫有 3 条红丝带和 25 张贴纸，她在日记本贴了 9 张贴纸。还剩几张贴纸？',
    hintIt: 'Il "3 nastri" è un dato intruso! Fai solo 25 − 9.',
    hintZh: '“3 条红丝带”和问题无关哦！只需要算 25 − 9 即可。'
  },
  {
    missionId: 'lib_t3_seq_mult',
    workshopId: 'library',
    atomId: 'sequenze_logiche',
    tier: 3,
    kind: 'sequence',
    sequence: [2, 6, 18, 54],
    expectedOp: '*',
    expectedStep: 3,
    promptIt: 'Codice segreto dei gufi! Trova la regola di questa crescita veloce:  2 → 6 → 18 → 54',
    promptZh: '猫头鹰加密规律！看看这串快速变大的数字：2 → 6 → 18 → 54',
    hintIt: 'Ogni numero viene moltiplicato per… prova "Regola sequenza: × 3"!',
    hintZh: '每个数字都是前一个乘以同一个数：试试“数列规律：× 3”！'
  }
];

export function getLibraryPalette(mission) {
  const nums = mission?.clueOptions || mission?.nums || [2, 4, 5, 6, 9, 12, 15, 18, 25, 28];
  const opsVals = [...new Set([...nums, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15])].sort((a, b) => a - b);
  return [
    {
      type: 'read_num',
      cat: 'ai',
      labelIt: 'Prendi il numero {val}',
      labelZh: '提取线索数字 {val}',
      params: [{ key: 'val', default: nums[0], options: nums }]
    },
    {
      type: 'apply_op',
      cat: 'math',
      labelIt: 'Calcola {op} {val}',
      labelZh: '计算 {op} {val}',
      params: [
        { key: 'op', default: '+', options: ['+', '−', '×', '÷'] },
        { key: 'val', default: opsVals[1] ?? 5, options: opsVals }
      ]
    },
    {
      type: 'find_rule',
      cat: 'geo',
      labelIt: 'Regola sequenza: {op} {step}',
      labelZh: '数列规律：{op} {step}',
      params: [
        { key: 'op', default: '+', options: ['+', '×'] },
        { key: 'step', default: 6, min: 1, max: 12 }
      ]
    },
    {
      type: 'submit_answer',
      cat: 'logic',
      labelIt: 'Dai risposta all’amico',
      labelZh: '把答案交给小动物',
      params: []
    }
  ];
}

function normalizeOp(op) {
  if (op === '−' || op === '-') return '-';
  if (op === '×' || op === '*') return '*';
  if (op === '÷' || op === '/') return '/';
  return '+';
}

export function evaluateLibraryProgram(blocks = [], mission) {
  let acc = null;
  let ruleFound = null;
  let submitted = false;
  const steps = [];
  const trace = [];

  for (const b of blocks) {
    if (b.type === 'read_num') {
      acc = Number(b.params?.val) || 0;
      steps.push({ label: `${acc}`, op: 'start', val: acc });
      trace.push({ blockId: b.id, acc, steps: [...steps], ruleFound, submitted });
    } else if (b.type === 'apply_op') {
      const op = normalizeOp(b.params?.op);
      const val = Number(b.params?.val) || 0;
      if (acc === null) acc = 0;
      if (op === '+') acc += val;
      else if (op === '-') acc -= val;
      else if (op === '*') acc *= val;
      else if (op === '/' && val !== 0) acc = Math.round((acc / val) * 100) / 100;
      steps.push({ label: `${b.params?.op || op} ${val} → ${acc}`, op, val, result: acc });
      trace.push({ blockId: b.id, acc, steps: [...steps], ruleFound, submitted });
    } else if (b.type === 'find_rule') {
      ruleFound = { op: normalizeOp(b.params?.op), step: Number(b.params?.step) || 1 };
      steps.push({ label: `${b.params?.op} ${ruleFound.step}`, op: ruleFound.op, val: ruleFound.step });
      trace.push({ blockId: b.id, acc, steps: [...steps], ruleFound, submitted });
    } else if (b.type === 'submit_answer') {
      submitted = true;
      trace.push({ blockId: b.id, acc, steps: [...steps], ruleFound, submitted });
    }
  }

  if (mission.kind === 'sequence') {
    const seq = mission.sequence || [];
    const ruleOk =
      ruleFound &&
      seq.length >= 2 &&
      seq.every((v, idx) => {
        if (idx === 0) return true;
        const prev = seq[idx - 1];
        return ruleFound.op === '+' ? prev + ruleFound.step === v : prev * ruleFound.step === v;
      });
    const passed = Boolean(ruleOk && submitted);
    return {
      passed,
      acc,
      ruleFound,
      trace,
      errorTag: passed ? null : !submitted ? 'risposta_non_inviata' : 'sequenza_regola_err',
      feedbackIt: passed
        ? `Esatto! La regola segreta della sequenza è "${ruleFound.op === '*' ? '×' : '+'}${ruleFound.step}"!`
        : !submitted
          ? 'Ricorda il blocco verde "Dai risposta all’amico" alla fine!'
          : 'Confronta due numeri vicini della sequenza per trovare il salto giusto!',
      feedbackZh: passed
        ? `太棒啦！数列隐藏规律就是“${ruleFound.op === '*' ? '×' : '+'}${ruleFound.step}”！`
        : !submitted
          ? '别忘了最后接上绿色“把答案交给小动物”积木！'
          : '再仔细对比一下相邻两个数字的变化幅度吧！'
    };
  }

  const passed = acc === mission.answer && submitted;
  let errorTag = null;
  if (!passed) {
    errorTag = !submitted ? 'risposta_non_inviata' : mission.atomId === 'lettura_dati_distrattori' ? 'dato_intruso_usato' : 'problema_operazione_err';
  }
  return {
    passed,
    acc,
    trace,
    errorTag,
    feedbackIt: passed
      ? `Bravissima! La risposta esatta è ${mission.answer}!`
      : !submitted
        ? `Il calcolo fa ${acc ?? '?'}, ma devi aggiungere "Dai risposta all’amico"!`
        : `Il tuo programma dà ${acc ?? '?'}, ma la risposta richiesta è ${mission.answer}. Rileggiamo gli indizi!`,
    feedbackZh: passed
      ? `逻辑小侦探！正确答案正是 ${mission.answer}！`
      : !submitted
        ? `算出了 ${acc ?? '?'}，记得在最后加上“把答案交给小动物”积木哦！`
        : `目前算出的结果是 ${acc ?? '?'}，和目标 ${mission.answer} 还有一点差距，再读一遍故事线索吧！`
  };
}

export function renderLibraryStage(stageEl, mission, snap = { acc: null, steps: [], ruleFound: null }) {
  const numsHtml = (mission.clueOptions || mission.nums || mission.sequence || [])
    .map((n) => `<span class="badge badge-sky" style="font-size:0.95rem;padding:5px 12px;">${n}</span>`)
    .join(' ');

  const barHtml = (mission.barParts || [])
    .map((p) => {
      const w = Math.min(100, Math.max(25, Math.abs(p.val) * 3));
      return `
        <div style="margin-bottom:6px;">
          <div style="font-size:0.78rem;font-weight:700;margin-bottom:2px;">${biText(p.labelIt, p.labelZh, { inline: true })}</div>
          <div style="height:20px;width:${w}%;background:${p.color};border-radius:8px;color:#FFFDF9;font-size:0.8rem;font-weight:800;display:flex;align-items:center;padding:0 8px;">
            ${p.val}
          </div>
        </div>
      `;
    })
    .join('');

  const pipelineHtml = (snap.steps || []).length
    ? snap.steps.map((s) => `<span class="badge badge-honey">${escapeHtml(s.label)}</span>`).join(' → ')
    : `<span style="color:var(--ink-muted);font-size:0.86rem;">📜 Costruisci i passaggi coi blocchi / 用积木拼出推理步骤</span>`;

  stageEl.innerHTML = `
    <div style="background:#FFF8EC;border:2px solid #E5CFA8;border-radius:16px;padding:14px;margin-bottom:12px;">
      <div style="font-weight:800;font-size:0.86rem;color:var(--ink-muted);margin-bottom:6px;">
        🦉 ${biText('Numeri chiave / Sequenza:', '线索数字 / 数列:', { inline: true })}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">${numsHtml}</div>
      ${barHtml ? `<div style="margin-top:8px;">${barHtml}</div>` : ''}
    </div>

    <div style="background:var(--bg-card);border:2px solid var(--border-sand);border-radius:14px;padding:12px;">
      <div style="font-weight:800;font-size:0.84rem;color:var(--ink-muted);margin-bottom:6px;">
        ⚙️ ${biText('Ragionamento del tuo programma:', '你的思维链条:', { inline: true })}
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">${pipelineHtml}</div>
      ${
        snap.acc !== null && snap.acc !== undefined
          ? `<div style="margin-top:10px;font-family:var(--font-display);font-size:1.25rem;">= <strong>${snap.acc}</strong></div>`
          : ''
      }
    </div>
  `;
}
