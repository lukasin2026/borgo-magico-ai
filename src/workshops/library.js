import { biText, escapeHtml } from '../i18n.js';

export const LIBRARY_MISSIONS = [
  {
    missionId: 'lib_t1_books',
    workshopId: 'library',
    atomId: 'problemi_1_passo',
    tier: 1,
    kind: 'word_problem',
    clues: [28, 15],
    answer: 43,
    choices: [33, 41, 43, 53],
    barParts: [
      { labelIt: 'Libri già presenti', labelZh: '原有图书', val: 28, color: '#56A0D3' },
      { labelIt: 'Nuovi arrivi (+)', labelZh: '新到图书', val: 15, color: '#5A9E6F' }
    ],
    promptIt: 'Sullo scaffale della Civetta ci sono 28 libri. Oggi ne arrivano 15 nuovi. Quanti libri ci sono in tutto?',
    promptZh: '猫头鹰书架上原本有 28 本书，今天又新到了 15 本。现在一共有多少本书？',
    hintIt: 'Metti insieme i due gruppi: 28 + 15 = 43!',
    hintZh: '把原有和新到的合起来：28 + 15 = 43 本！'
  },
  {
    missionId: 'lib_t1_seq',
    workshopId: 'library',
    atomId: 'sequenze_logiche',
    tier: 1,
    kind: 'sequence',
    sequence: [5, 11, 17, 23, 29],
    expectedRule: '+6',
    ruleChoices: ['+4', '+5', '+6', '+7'],
    answer: 35,
    numChoices: [33, 35, 36, 38],
    promptIt: 'Scopri la regola segreta della pergamena magica:  5 → 11 → 17 → 23 → 29 → ?',
    promptZh: '找出魔法卷轴里的数字规律并填出下一块石头：5 → 11 → 17 → 23 → 29 → ？',
    hintIt: 'Da 5 a 11 si aggiunge 6, e così ogni volta (+6)! Quindi 29 + 6 = 35.',
    hintZh: '从 5 到 11 每次都加 6（+6）！所以最后一块是 29 + 6 = 35。'
  },
  {
    missionId: 'lib_t2_pencils',
    workshopId: 'library',
    atomId: 'modello_a_barre',
    tier: 2,
    kind: 'word_problem',
    clues: [4, 6, 5],
    answer: 19,
    choices: [15, 19, 24, 29],
    barParts: [
      { labelIt: '4 scatole × 6', labelZh: '4 盒 × 6 支', val: 24, color: '#F2A93B' },
      { labelIt: 'Regalate (−5)', labelZh: '送出 5 支', val: -5, color: '#E6745E' }
    ],
    promptIt: 'Il riccio ha 4 scatole da 6 matite ciascuna. Poi regala 5 matite alla volpe. Quante matite gli restano?',
    promptZh: '小刺猬有 4 盒彩色铅笔，每盒 6 支；然后他送给了小狐狸 5 支。还剩多少支？',
    hintIt: 'Prima 4 × 6 = 24 matite, poi togli le 5 regalate: 24 − 5 = 19!',
    hintZh: '先算 4 × 6 = 24 支，再减去送出去的 5 支：24 − 5 = 19！'
  },
  {
    missionId: 'lib_t2_acorns',
    workshopId: 'library',
    atomId: 'problemi_2_passi',
    tier: 2,
    kind: 'word_problem',
    clues: [18, 14, 7],
    answer: 25,
    choices: [21, 25, 32, 39],
    barParts: [
      { labelIt: '18 + 14 raccolte', labelZh: '共捡了 32 颗', val: 32, color: '#56A0D3' },
      { labelIt: 'Merenda (−7)', labelZh: '吃掉 7 颗', val: -7, color: '#E6745E' }
    ],
    promptIt: 'Due scoiattoli raccolgono 18 e 14 ghiande. Poi ne mangiano 7 a merenda. Quante ghiande restano nel cesto?',
    promptZh: '两只小松鼠分别捡了 18 颗和 14 颗橡果，点心时间吃掉了 7 颗。篮子里还剩几颗？',
    hintIt: 'Passo 1: 18 + 14 = 32. Passo 2: 32 − 7 = 25!',
    hintZh: '第一步算总数 18 + 14 = 32 颗，第二步减去吃掉的 7 颗，剩 25 颗！'
  },
  {
    missionId: 'lib_t3_distractor',
    workshopId: 'library',
    atomId: 'lettura_dati_distrattori',
    tier: 3,
    kind: 'word_problem',
    clues: [3, 25, 9],
    answer: 16,
    choices: [12, 16, 19, 22],
    barParts: [
      { labelIt: 'Figurine totali', labelZh: '总贴纸数', val: 25, color: '#8B7CC8' },
      { labelIt: 'Usate (−9)', labelZh: '贴掉 9 张', val: -9, color: '#E6745E' }
    ],
    promptIt: 'Attenta all’intruso! La gattina ha 3 nastri rossi e 25 figurine. Usa 9 figurine sul diario. Quante figurine le restano?',
    promptZh: '小心干扰信息！小猫有 3 条红丝带和 25 张贴纸，她在日记本贴了 9 张贴纸。还剩几张贴纸？',
    hintIt: 'I "3 nastri rossi" non servono per la domanda! Fai solo 25 − 9 = 16.',
    hintZh: '“3 条红丝带”和问题无关哦！只需要算 25 − 9 = 16 即可。'
  },
  {
    missionId: 'lib_t3_seq_mult',
    workshopId: 'library',
    atomId: 'sequenze_logiche',
    tier: 3,
    kind: 'sequence',
    sequence: [2, 6, 18],
    expectedRule: '×3',
    ruleChoices: ['+4', '×2', '×3', '×4'],
    answer: 54,
    numChoices: [36, 48, 54, 60],
    promptIt: 'Codice segreto dei gufi! Trova la regola e completa la sequenza:  2 → 6 → 18 → ?',
    promptZh: '猫头鹰加密规律！先找出翻倍规则，再选出下一个数字：2 → 6 → 18 → ？',
    hintIt: 'Ogni numero viene moltiplicato × 3: 2×3=6, 6×3=18, quindi 18×3 = 54!',
    hintZh: '每个数字都是前一个乘 3（×3）：18 × 3 = 54！'
  }
];

function buildWordProblemChoices(mission) {
  if (Array.isArray(mission.choices) && mission.choices.length >= 2) return mission.choices;
  const ans = Number(mission.answer);
  const set = new Set([ans, Math.max(1, ans - 5), ans + 4, ans + 10]);
  return [...set].sort((a, b) => a - b);
}

export function evaluateLibraryAnswer(stateObj, mission) {
  if (mission.kind === 'sequence') {
    const ruleOk = !mission.expectedRule || stateObj.selectedRule === mission.expectedRule;
    const numOk = Number(stateObj.selectedAnswer) === Number(mission.answer);
    const passed = ruleOk && numOk;
    return {
      passed,
      errorTag: passed ? null : !ruleOk ? 'sequenza_regola_err' : 'sequenza_numero_err',
      feedbackIt: passed
        ? `Esatto! La regola è "${mission.expectedRule}" e il numero mancante è ${mission.answer}!`
        : !ruleOk
          ? 'Guarda bene di quanto cresce da un numero al successivo per scegliere la regola giusta!'
          : `Regola giusta! Ora applica "${mission.expectedRule}" all’ultimo numero della fila.`,
      feedbackZh: passed
        ? `太棒啦！数列规律正是“${mission.expectedRule}”，下一块石头是 ${mission.answer}！`
        : !ruleOk
          ? '再仔细对比一下相邻两个数字的变化规律吧！'
          : `规律找对了！用“${mission.expectedRule}”再算一遍最后一个数字哦！`
    };
  }

  const passed = Number(stateObj.selectedAnswer) === Number(mission.answer);
  return {
    passed,
    errorTag: passed
      ? null
      : mission.atomId === 'lettura_dati_distrattori'
        ? 'dato_intruso_usato'
        : 'problema_operazione_err',
    feedbackIt: passed
      ? `Bravissima! La risposta esatta è ${mission.answer}!`
      : `Mmm… controlliamo i dati della storia e il modello a barre!`,
    feedbackZh: passed
      ? `逻辑小侦探！正确答案正是 ${mission.answer}！`
      : `再看一看故事线索和彩条图，我们仔细算一算选哪个答案哦！`
  };
}

export function renderLibraryInteractive(containerEl, mission, stateObj, { onUpdate, onSubmit }) {
  const nums = mission.clues || mission.nums || mission.sequence || [];
  const numsHtml = nums
    .map((n) => `<span class="badge badge-sky" style="font-size:1rem;padding:5px 12px;">${n}</span>`)
    .join(' ');

  const barHtml = (mission.barParts || [])
    .map((p) => {
      const w = Math.min(100, Math.max(25, Math.abs(p.val) * 3));
      return `
        <div style="margin-bottom:6px;">
          <div style="font-size:0.8rem;font-weight:700;margin-bottom:2px;">${biText(p.labelIt, p.labelZh, { inline: true })}</div>
          <div style="height:22px;width:${w}%;background:${p.color};border-radius:8px;color:#FFFDF9;font-size:0.82rem;font-weight:800;display:flex;align-items:center;padding:0 10px;">
            ${p.val}
          </div>
        </div>
      `;
    })
    .join('');

  if (mission.kind === 'sequence') {
    const seqHtml = (mission.sequence || [])
      .map((n) => `<span class="hud-pill" style="font-size:1.15rem;">${n}</span>`)
      .join(' <span style="font-weight:800;">→</span> ') + ` <span style="font-weight:800;">→</span> <span class="hud-pill" style="background:var(--honey-soft);border-color:var(--honey-dark);">${stateObj.selectedAnswer ?? '?'}</span>`;

    containerEl.innerHTML = `
      <div style="background:#FFF8EC;border:2px solid #E5CFA8;border-radius:16px;padding:16px;margin-bottom:14px;text-align:center;">
        <div style="display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;">${seqHtml}</div>
      </div>

      <div style="font-weight:800;margin-bottom:8px;">1️⃣ ${biText('Scegli la regola segreta:', '第一步：选出数字规律：', { inline: true })}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        ${(mission.ruleChoices || ['+4', '+5', '+6', '×3'])
          .map(
            (r) => `
            <button type="button" class="btn ${stateObj.selectedRule === r ? 'btn-primary' : 'btn-soft'}" data-lib-rule="${escapeHtml(r)}">
              ${escapeHtml(r)}
            </button>
          `
          )
          .join('')}
      </div>

      <div style="font-weight:800;margin-bottom:8px;">2️⃣ ${biText('Scegli il numero mancante:', '第二步：选出最后的问号数字：', { inline: true })}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:10px;margin-bottom:14px;">
        ${(mission.numChoices || [])
          .map(
            (n) => `
            <button type="button" class="btn ${Number(stateObj.selectedAnswer) === n ? 'btn-honey' : 'btn-soft'}" data-lib-seqnum="${n}" style="font-size:1.2rem;">
              ${n}
            </button>
          `
          )
          .join('')}
      </div>

      <button type="button" class="btn btn-primary" id="lib-seq-submit" style="width:100%;" ${!stateObj.selectedRule || stateObj.selectedAnswer === undefined ? 'disabled' : ''}>
        🦉 ${biText('Controlla risposta!', '确认规律和答案！', { inline: true })}
      </button>
    `;

    containerEl.querySelectorAll('[data-lib-rule]').forEach((b) => {
      b.addEventListener('click', () => onUpdate({ selectedRule: b.getAttribute('data-lib-rule') }));
    });
    containerEl.querySelectorAll('[data-lib-seqnum]').forEach((b) => {
      b.addEventListener('click', () => onUpdate({ selectedAnswer: Number(b.getAttribute('data-lib-seqnum')) }));
    });
    containerEl.querySelector('#lib-seq-submit').addEventListener('click', () => onSubmit({ ...stateObj }));
    return;
  }

  const choices = buildWordProblemChoices(mission);
  containerEl.innerHTML = `
    <div style="background:#FFF8EC;border:2px solid #E5CFA8;border-radius:16px;padding:14px;margin-bottom:14px;">
      <div style="font-weight:800;font-size:0.88rem;color:var(--ink-muted);margin-bottom:8px;">
        🦉 ${biText('Numeri presenti nella storia:', '故事里的数字线索:', { inline: true })}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">${numsHtml}</div>
      ${barHtml ? `<div style="margin-top:8px;">${barHtml}</div>` : ''}
    </div>

    <div style="font-weight:800;margin-bottom:8px;">
      👇 ${biText('Tocca la risposta giusta:', '点选正确答案：', { inline: true })}
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:10px;">
      ${choices
        .map(
          (c) => `
          <button type="button" class="btn btn-honey" data-lib-choice="${c}" style="font-size:1.25rem;">
            🦉 ${c}
          </button>
        `
        )
        .join('')}
    </div>
  `;

  containerEl.querySelectorAll('[data-lib-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSubmit({ selectedAnswer: Number(btn.getAttribute('data-lib-choice')) });
    });
  });
}
