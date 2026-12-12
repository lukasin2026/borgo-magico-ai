import { biText, escapeHtml } from '../i18n.js';

export const BAKERY_MISSIONS = [
  {
    missionId: 'bakery_t1_3x4',
    workshopId: 'bakery',
    atomId: 'tabelline_2_5',
    tier: 1,
    kind: 'array',
    rows: 3,
    perRow: 4,
    answer: 12,
    choices: [9, 12, 14, 16],
    promptIt: 'Ordine mattutino! Sistema sul vassoio 3 teglie da 4 biscotti ciascuna (3 × 4) e scegli il totale giusto!',
    promptZh: '清晨订单！在烤盘里摆出 3 排、每排 4 块的星星饼干（3 × 4），再点选总块数！',
    hintIt: 'Imposta 3 teglie e 4 biscotti per teglia: 4 + 4 + 4 = 12!',
    hintZh: '把“排数”调到 3，“每排饼干”调到 4，数一数一共 4 + 4 + 4 = 12 块！'
  },
  {
    missionId: 'bakery_t1_4x5',
    workshopId: 'bakery',
    atomId: 'tabelline_2_5',
    tier: 1,
    kind: 'array',
    rows: 4,
    perRow: 5,
    answer: 20,
    choices: [15, 18, 20, 25],
    promptIt: 'Festa nel borgo! Sistema 4 teglie da 5 biscotti ciascuna (4 × 5) e trova il totale!',
    promptZh: '小镇派对！摆出 4 排、每排 5 块饼干（4 × 5），并选出一共是多少块！',
    hintIt: '4 file da 5 biscotti: conta per 5 → 5, 10, 15, 20!',
    hintZh: '4 排每排 5 块，五个五个地数：5、10、15、20！'
  },
  {
    missionId: 'bakery_t1_place_245',
    workshopId: 'bakery',
    atomId: 'valore_posizionale',
    tier: 1,
    kind: 'place_value',
    target: 245,
    promptIt: 'Il forno magico chiede il numero 245! Componi Centinaia (h), Decine (da) e Unità (u).',
    promptZh: '魔法烤炉需要数字 245！请用百位 (h)、十位 (da) 和个位 (u) 拼出这个数！',
    hintIt: 'Nel 245 ci sono 2 centinaia (h), 4 decine (da) e 5 unità (u)!',
    hintZh: '245 里有 2 个百 (h)、4 个十 (da) 和 5 个一 (u)！'
  },
  {
    missionId: 'bakery_t1_add_cambio',
    workshopId: 'bakery',
    atomId: 'addizione_cambio',
    tier: 1,
    kind: 'add_sub',
    expressionIt: '28 + 15 = ?',
    expressionZh: '28 + 15 = ?',
    visualGroups: [
      { labelIt: 'Prima teglia', labelZh: '第一盘', val: 28, color: '#F2B84B' },
      { labelIt: 'Aggiunti (+)', labelZh: '新烤 (+)', val: 15, color: '#5A9E6F' }
    ],
    answer: 43,
    choices: [33, 41, 43, 53],
    promptIt: 'Abbiamo 28 biscotti al miele e ne sforniamo altri 15. Quanti biscotti ci sono in tutto? (Attenta al cambio!)',
    promptZh: '烤盘里已有 28 块蜂蜜饼干，又新烤了 15 块，一共多少块？（注意进位哦！）',
    hintIt: '8 + 5 = 13 (scrivi 3 e riporti 1 decina!): 20 + 10 + 13 = 43!',
    hintZh: '个位 8 + 5 = 13（满十进一），十位 2 + 1 + 1 = 4，合起来是 43！'
  },
  {
    missionId: 'bakery_t2_6x7',
    workshopId: 'bakery',
    atomId: 'tabelline_6_9',
    tier: 2,
    kind: 'array',
    rows: 6,
    perRow: 7,
    answer: 42,
    choices: [36, 42, 48, 49],
    promptIt: 'Sfida della tabellina del 7! Prepara 6 teglie da 7 biscotti ciascuna (6 × 7).',
    promptZh: '7 的乘法表挑战！在烤盘摆出 6 排 × 7 块饼干（6 × 7），选出正确答案！',
    hintIt: '6 × 7 = (5 × 7) + 7 = 35 + 7 = 42!',
    hintZh: '先想 5 × 7 = 35，再加 1 个 7 就是 42 块！'
  },
  {
    missionId: 'bakery_t2_sub_prestito',
    workshopId: 'bakery',
    atomId: 'sottrazione_cambio',
    tier: 2,
    kind: 'add_sub',
    expressionIt: '42 − 17 = ?',
    expressionZh: '42 − 17 = ?',
    visualGroups: [
      { labelIt: 'Biscotti pronti', labelZh: '原来一共', val: 42, color: '#56A0D3' },
      { labelIt: 'Venduti (−)', labelZh: '卖出 (−)', val: -17, color: '#E6745E' }
    ],
    answer: 25,
    choices: [15, 25, 29, 35],
    promptIt: 'Ci sono 42 biscotti caldi e i clienti ne comprano 17. Quanti biscotti restano sul bancone?',
    promptZh: '店里有 42 块热饼干，客人买走了 17 块，柜台上还剩多少块？（注意退位借十哦！）',
    hintIt: 'Da 42 togli prima 10 (= 32), poi togli 7 (= 25)!',
    hintZh: '42 先减 10 变成 32，再减 7 就是 25！'
  },
  {
    missionId: 'bakery_t3_10x6_minus',
    workshopId: 'bakery',
    atomId: 'tabellina_10_multipli',
    tier: 3,
    kind: 'add_sub',
    expressionIt: '(6 × 10) − 6 = ?',
    expressionZh: '(6 × 10) − 6 = ?',
    visualGroups: [
      { labelIt: '6 teglie da 10', labelZh: '6 盘 × 10 块', val: 60, color: '#F2B84B' },
      { labelIt: 'Assaggio (−)', labelZh: '留作试吃 (−)', val: -6, color: '#E6745E' }
    ],
    answer: 54,
    choices: [48, 54, 60, 66],
    promptIt: 'Gran banchetto! Sforniamo 6 teglie da 10 biscotti e ne togliamo 6 per l’assaggio. Quanti ne restano?',
    promptZh: '盛大茶话会！烤了 6 盘每盘 10 块的饼干，拿走 6 块留作试吃，还剩多少块？',
    hintIt: '6 × 10 = 60, poi 60 − 6 = 54!',
    hintZh: '先算 6 × 10 = 60，再算 60 − 6 = 54！'
  }
];

function buildChoices(mission) {
  if (Array.isArray(mission.choices) && mission.choices.length >= 2) return mission.choices;
  const ans = Number(mission.answer ?? (mission.rows || 1) * (mission.perRow || 1));
  const set = new Set([ans, Math.max(1, ans - 4), ans + 4, ans + 6]);
  return [...set].sort((a, b) => a - b);
}

export function evaluateBakeryAnswer(stateObj, mission) {
  if (mission.kind === 'array') {
    const expected = Number(mission.answer ?? mission.rows * mission.perRow);
    const trayMatches =
      Number(stateObj.rows) === Number(mission.rows) &&
      Number(stateObj.perRow) === Number(mission.perRow);
    const ansMatches = Number(stateObj.selectedAnswer) === expected;

    if (!trayMatches) {
      return {
        passed: false,
        errorTag: 'array_dimensioni_err',
        feedbackIt: `Sistema prima il vassoio su ${mission.rows} teglie da ${mission.perRow} biscotti!`,
        feedbackZh: `先用按钮把烤盘摆成 ${mission.rows} 排 × ${mission.perRow} 块哦！`
      };
    }
    return {
      passed: ansMatches,
      errorTag: ansMatches ? null : 'tabelline_mismatch',
      feedbackIt: ansMatches
        ? `Perfetto! ${mission.rows} × ${mission.perRow} = ${expected} biscotti dorati!`
        : `Conta bene i biscotti sul vassoio: ${mission.rows} file da ${mission.perRow} fanno ${expected}!`,
      feedbackZh: ansMatches
        ? `太棒啦！${mission.rows} × ${mission.perRow} = ${expected} 块香喷喷的饼干！`
        : `看看上面的烤盘再数一数：${mission.rows} 排 × ${mission.perRow} 块一共有多少块呢？`
    };
  }

  if (mission.kind === 'place_value') {
    const val = (Number(stateObj.h) || 0) * 100 + (Number(stateObj.da) || 0) * 10 + (Number(stateObj.u) || 0);
    const passed = val === mission.target;
    return {
      passed,
      errorTag: passed ? null : 'valore_posizionale_err',
      feedbackIt: passed
        ? `Bravissima! Hai composto esattamente ${mission.target}!`
        : `Ora il tuo numero vale ${val}, ma il forno chiede ${mission.target}. Controlla h, da e u!`,
      feedbackZh: passed
        ? `太厉害了！百十个位拼出的正好是 ${mission.target}！`
        : `你现在拼出的是 ${val}，目标数字是 ${mission.target}，检查一下百位、十位、个位吧！`
    };
  }

  const passed = Number(stateObj.selectedAnswer) === Number(mission.answer);
  return {
    passed,
    errorTag: passed ? null : mission.atomId === 'sottrazione_cambio' ? 'prestito_sottrazione_err' : 'cambio_calcolo_err',
    feedbackIt: passed
      ? `Fantastico! Risposta esatta: ${mission.answer} biscotti!`
      : `Mmm… riprova con calma! Controlla bene il cambio tra decine e unità.`,
    feedbackZh: passed
      ? `心算小能手！正确答案就是 ${mission.answer} 块！`
      : `差一点点哦，仔细算一下十位和个位的进位/退位再选一次！`
  };
}

export function renderBakeryInteractive(containerEl, mission, stateObj, { onUpdate, onSubmit }) {
  if (mission.kind === 'array') {
    const rows = stateObj.rows ?? 2;
    const perRow = stateObj.perRow ?? 2;
    const choices = buildChoices(mission);

    const rowsHtml = Array.from({ length: rows })
      .map(
        () =>
          `<div class="cookie-row">${Array.from({ length: perRow })
            .map(() => `<span class="cookie-item">🍪</span>`)
            .join('')}</div>`
      )
      .join('');

    containerEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:8px;background:var(--bg-card);padding:6px 12px;border-radius:14px;border:2px solid var(--border-sand);">
          <strong>${biText('Teglie:', '排数:', { inline: true })}</strong>
          <button type="button" class="btn btn-soft btn-sm" id="bk-row-minus" style="min-height:36px;padding:2px 12px;">−</button>
          <span style="font-family:var(--font-display);font-size:1.15rem;min-width:24px;text-align:center;">${rows}</span>
          <button type="button" class="btn btn-soft btn-sm" id="bk-row-plus" style="min-height:36px;padding:2px 12px;">+</button>
        </div>

        <div style="display:flex;align-items:center;gap:8px;background:var(--bg-card);padding:6px 12px;border-radius:14px;border:2px solid var(--border-sand);">
          <strong>${biText('Biscotti / teglia:', '每排块数:', { inline: true })}</strong>
          <button type="button" class="btn btn-soft btn-sm" id="bk-col-minus" style="min-height:36px;padding:2px 12px;">−</button>
          <span style="font-family:var(--font-display);font-size:1.15rem;min-width:24px;text-align:center;">${perRow}</span>
          <button type="button" class="btn btn-soft btn-sm" id="bk-col-plus" style="min-height:36px;padding:2px 12px;">+</button>
        </div>

        <span class="badge badge-honey" style="font-size:0.95rem;">${rows} × ${perRow}</span>
      </div>

      <div class="cookie-tray" style="margin-bottom:16px;">${rowsHtml}</div>

      <div style="font-weight:800;margin-bottom:8px;">
        👇 ${biText('Quanti biscotti sono in tutto?', '一共有多少块饼干？点选答案：', { inline: true })}
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;">
        ${choices
          .map(
            (c) => `
            <button type="button" class="btn btn-honey" data-bk-choice="${c}" style="font-size:1.25rem;">
              🍪 ${c}
            </button>
          `
          )
          .join('')}
      </div>
    `;

    containerEl.querySelector('#bk-row-minus').addEventListener('click', () => onUpdate({ rows: Math.max(1, rows - 1) }));
    containerEl.querySelector('#bk-row-plus').addEventListener('click', () => onUpdate({ rows: Math.min(10, rows + 1) }));
    containerEl.querySelector('#bk-col-minus').addEventListener('click', () => onUpdate({ perRow: Math.max(1, perRow - 1) }));
    containerEl.querySelector('#bk-col-plus').addEventListener('click', () => onUpdate({ perRow: Math.min(10, perRow + 1) }));
    containerEl.querySelectorAll('[data-bk-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSubmit({ rows, perRow, selectedAnswer: Number(btn.getAttribute('data-bk-choice')) });
      });
    });
    return;
  }

  if (mission.kind === 'place_value') {
    const h = stateObj.h ?? 0;
    const da = stateObj.da ?? 0;
    const u = stateObj.u ?? 0;
    const total = h * 100 + da * 10 + u;

    const colCard = (key, title, badgeCol, val, icon) => `
      <div class="gem-card" style="padding:14px;border-color:${badgeCol};">
        <span class="badge" style="background:${badgeCol};color:#FFFDF9;">${escapeHtml(title)}</span>
        <div style="font-size:1.4rem;min-height:34px;">${val > 0 ? icon.repeat(Math.min(9, val)) : '·'}</div>
        <div style="display:flex;align-items:center;gap:10px;">
          <button type="button" class="btn btn-soft btn-sm" data-pv-dec="${key}">−</button>
          <span style="font-family:var(--font-display);font-size:1.5rem;min-width:26px;">${val}</span>
          <button type="button" class="btn btn-soft btn-sm" data-pv-inc="${key}">+</button>
        </div>
      </div>
    `;

    containerEl.innerHTML = `
      <div style="text-align:center;margin-bottom:12px;">
        <span class="hud-pill" style="font-size:1.4rem;">🔢 ${biText('Numero attuale:', '当前数字:', { inline: true })} <strong>${total}</strong></span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:16px;">
        ${colCard('h', 'h · Centinaia (100)', '#E6745E', h, '🟥')}
        ${colCard('da', 'da · Decine (10)', '#56A0D3', da, '🟦')}
        ${colCard('u', 'u · Unità (1)', '#D99B26', u, '🟡')}
      </div>
      <button type="button" class="btn btn-primary" id="bk-pv-submit" style="width:100%;">
        🍪 ${biText('Inforna questo numero!', '确认数字并出炉！', { inline: true })}
      </button>
    `;

    containerEl.querySelectorAll('[data-pv-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.getAttribute('data-pv-dec');
        onUpdate({ [k]: Math.max(0, (stateObj[k] ?? 0) - 1) });
      });
    });
    containerEl.querySelectorAll('[data-pv-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.getAttribute('data-pv-inc');
        onUpdate({ [k]: Math.min(9, (stateObj[k] ?? 0) + 1) });
      });
    });
    containerEl.querySelector('#bk-pv-submit').addEventListener('click', () => {
      onSubmit({ h, da, u });
    });
    return;
  }

  // add_sub
  const choices = buildChoices(mission);
  containerEl.innerHTML = `
    <div style="background:#FFF8EC;border:2px solid #E5CFA8;border-radius:16px;padding:16px;text-align:center;margin-bottom:14px;">
      <div style="font-family:var(--font-display);font-size:1.75rem;margin-bottom:10px;">
        ${escapeHtml(mission.expressionIt || '')}
      </div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
        ${(mission.visualGroups || [])
          .map(
            (g) => `
            <span class="badge" style="background:${g.color};color:#FFFDF9;font-size:0.95rem;padding:6px 14px;">
              ${biText(g.labelIt, g.labelZh, { inline: true })}: ${g.val}
            </span>
          `
          )
          .join('')}
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:10px;">
      ${choices
        .map(
          (c) => `
          <button type="button" class="btn btn-honey" data-bk-choice="${c}" style="font-size:1.25rem;">
            🍪 ${c}
          </button>
        `
        )
        .join('')}
    </div>
  `;

  containerEl.querySelectorAll('[data-bk-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSubmit({ selectedAnswer: Number(btn.getAttribute('data-bk-choice')) });
    });
  });
}
