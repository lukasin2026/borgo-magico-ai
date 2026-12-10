import { biText, escapeHtml } from '../i18n.js';

export const BAKERY_PALETTE = [
  {
    type: 'repeat',
    cat: 'loop',
    isContainer: true,
    labelIt: 'Ripeti {count} volte',
    labelZh: '重复 {count} 次',
    params: [{ key: 'count', default: 3, min: 2, max: 10 }]
  },
  {
    type: 'bake_row',
    cat: 'math',
    labelIt: 'Inforna {amount} biscotti',
    labelZh: '烤一盘 {amount} 块饼干',
    params: [{ key: 'amount', default: 4, min: 1, max: 10 }]
  },
  {
    type: 'add_cookies',
    cat: 'math',
    labelIt: 'Aggiungi +{amount}',
    labelZh: '再加 +{amount} 块',
    params: [{ key: 'amount', default: 2, min: 1, max: 20 }]
  },
  {
    type: 'sub_cookies',
    cat: 'math',
    labelIt: 'Togli −{amount}',
    labelZh: '减去 −{amount} 块',
    params: [{ key: 'amount', default: 2, min: 1, max: 20 }]
  },
  {
    type: 'pack_boxes',
    cat: 'logic',
    labelIt: 'Metti in scatole da {boxSize}',
    labelZh: '装进每盒 {boxSize} 块的礼盒',
    params: [{ key: 'boxSize', default: 4, min: 2, max: 10 }]
  },
  {
    type: 'if_remainder',
    cat: 'logic',
    labelIt: 'Se c’è resto → metti nel piattino',
    labelZh: '如果有余数 → 放进小碟子',
    params: []
  }
];

export const BAKERY_MISSIONS = [
  {
    missionId: 'bakery_t1_3x4',
    workshopId: 'bakery',
    atomId: 'tabelline_2_5',
    tier: 1,
    kind: 'array',
    rows: 3,
    perRow: 4,
    promptIt: 'Ordine mattutino! Prepara 3 teglie da 4 biscotti alla stella ciascuna (3 × 4).',
    promptZh: '清晨订单！请烤 3 盘星星饼干，每盘 4 块（3 × 4）。',
    hintIt: 'Metti "Inforna 4 biscotti" dentro "Ripeti 3 volte"!',
    hintZh: '把“烤一盘 4 块饼干”拖进“重复 3 次”积木里！'
  },
  {
    missionId: 'bakery_t1_4x5',
    workshopId: 'bakery',
    atomId: 'ciclo_ripeti',
    tier: 1,
    kind: 'array',
    rows: 4,
    perRow: 5,
    promptIt: 'Festa nel borgo! Inforna 4 file da 5 biscotti ciascuna usando un ciclo Ripeti.',
    promptZh: '小镇派对！用“重复循环”积木烤出 4 排饼干，每排 5 块。',
    hintIt: 'Ripeti 4 volte → Inforna 5 biscotti = 20 biscotti!',
    hintZh: '重复 4 次 → 烤一盘 5 块，正好 20 块！'
  },
  {
    missionId: 'bakery_t1_cambio',
    workshopId: 'bakery',
    atomId: 'cambio_add_sub',
    tier: 1,
    kind: 'target_total',
    target: 27,
    promptIt: 'Il Sindaco chiede esattamente 27 biscotti: fai 2 teglie da 10 e poi aggiungi quelli che mancano!',
    promptZh: '镇长订了整整 27 块饼干：先烤 2 盘 10 块的，再加上缺少的块数！',
    hintIt: 'Ripeti 2 × 10 = 20, poi Aggiungi +7!',
    hintZh: '重复 2 次 10 块 = 20，再加 +7 块！'
  },
  {
    missionId: 'bakery_t2_6x7',
    workshopId: 'bakery',
    atomId: 'tabelline_6_9',
    tier: 2,
    kind: 'array',
    rows: 6,
    perRow: 7,
    promptIt: 'Sfida della tabellina del 7! Prepara 6 teglie da 7 biscotti ciascuna (6 × 7).',
    promptZh: '7 的乘法挑战！请烤 6 盘饼干，每盘 7 块（6 × 7）。',
    hintIt: 'Ripeti 6 volte [Inforna 7 biscotti]. Quanto fa 6 × 7?',
    hintZh: '用“重复 6 次”包住“烤一盘 7 块饼干”。'
  },
  {
    missionId: 'bakery_t2_div_exact',
    workshopId: 'bakery',
    atomId: 'divisione_esatta',
    tier: 2,
    kind: 'division',
    targetCookies: 24,
    boxSize: 6,
    expectedBoxes: 4,
    expectedRemainder: 0,
    requireRemainderBlock: false,
    promptIt: 'Prepara 24 biscotti (es. 4 × 6) e dividili esattamente in scatole da 6!',
    promptZh: '先烤出 24 块饼干（例如 4 × 6），再装进每盒 6 块的礼盒里！',
    hintIt: 'Prima inforna 24 biscotti, poi aggiungi "Metti in scatole da 6"!',
    hintZh: '先烤够 24 块，再接上“装进每盒 6 块的礼盒”！'
  },
  {
    missionId: 'bakery_t2_div_resto',
    workshopId: 'bakery',
    atomId: 'divisione_con_resto',
    tier: 2,
    kind: 'division',
    targetCookies: 14,
    boxSize: 4,
    expectedBoxes: 3,
    expectedRemainder: 2,
    requireRemainderBlock: true,
    promptIt: 'Inforna 14 biscotti (es. 3 × 4 + 2), impacchetta in scatole da 4 e metti il resto nel piattino!',
    promptZh: '烤 14 块饼干（比如 3 × 4 + 2），装进每盒 4 块的礼盒，并把余数放进小碟子！',
    hintIt: '14 ÷ 4 = 3 scatole e resto 2! Ricorda il blocco verde "Se c’è resto"!',
    hintZh: '14 ÷ 4 = 3 盒余 2 块！别忘了接上绿色“如果有余数”积木！'
  },
  {
    missionId: 'bakery_t3_10x',
    workshopId: 'bakery',
    atomId: 'tabellina_10_multipli',
    tier: 3,
    kind: 'target_total',
    target: 54,
    promptIt: 'Gran banchetto! Prepara 6 teglie da 10 biscotti e poi togli 6 biscotti per l’assaggio.',
    promptZh: '盛大茶话会！先烤 6 盘每盘 10 块的饼干，再拿走 6 块留作试吃。',
    hintIt: '6 × 10 = 60, poi Togli −6 → 54!',
    hintZh: '6 × 10 = 60，然后“减去 −6”就是 54 块！'
  },
  {
    missionId: 'bakery_t3_resto_hard',
    workshopId: 'bakery',
    atomId: 'divisione_con_resto',
    tier: 3,
    kind: 'division',
    targetCookies: 29,
    boxSize: 4,
    expectedBoxes: 7,
    expectedRemainder: 1,
    requireRemainderBlock: true,
    promptIt: 'Ordine da maestri! Prepara 29 biscotti (es. 4 × 7 + 1), impacchetta da 4 e salva il resto nel piattino.',
    promptZh: '大师订单！做出 29 块饼干（如 4 × 7 + 1），每 4 块装一盒，把剩下的放小碟子！',
    hintIt: '4 × 7 = 28, poi +1 = 29. 29 ÷ 4 = 7 scatole, resto 1!',
    hintZh: '4 × 7 = 28 再 +1 = 29 块，29 ÷ 4 = 7 盒余 1 块！'
  }
];

export function evaluateBakeryProgram(blocks = [], mission) {
  let totalCookies = 0;
  const rows = [];
  let boxSize = null;
  let boxes = 0;
  let remainder = 0;
  let handledRemainder = false;
  const trace = [];

  function runList(list) {
    for (const b of list) {
      if (b.type === 'repeat') {
        const n = Math.max(1, Number(b.params?.count) || 1);
        for (let i = 0; i < n; i += 1) {
          trace.push({ blockId: b.id, action: 'loop_tick', totalCookies, rows: rows.map((r) => [...r]), boxes, remainder, handledRemainder });
          if (Array.isArray(b.children)) runList(b.children);
        }
      } else if (b.type === 'bake_row') {
        const amt = Math.max(1, Number(b.params?.amount) || 1);
        totalCookies += amt;
        rows.push(Array(amt).fill('🍪'));
        trace.push({ blockId: b.id, action: 'bake', totalCookies, rows: rows.map((r) => [...r]), boxes, remainder, handledRemainder });
      } else if (b.type === 'add_cookies') {
        const amt = Math.max(1, Number(b.params?.amount) || 1);
        totalCookies += amt;
        rows.push(Array(amt).fill('⭐'));
        trace.push({ blockId: b.id, action: 'add', totalCookies, rows: rows.map((r) => [...r]), boxes, remainder, handledRemainder });
      } else if (b.type === 'sub_cookies') {
        const amt = Math.max(1, Number(b.params?.amount) || 1);
        totalCookies = Math.max(0, totalCookies - amt);
        let toRemove = amt;
        while (toRemove > 0 && rows.length > 0) {
          const last = rows[rows.length - 1];
          if (last.length <= toRemove) {
            toRemove -= last.length;
            rows.pop();
          } else {
            last.splice(last.length - toRemove, toRemove);
            toRemove = 0;
          }
        }
        trace.push({ blockId: b.id, action: 'sub', totalCookies, rows: rows.map((r) => [...r]), boxes, remainder, handledRemainder });
      } else if (b.type === 'pack_boxes') {
        boxSize = Math.max(1, Number(b.params?.boxSize) || 1);
        boxes = Math.floor(totalCookies / boxSize);
        remainder = totalCookies % boxSize;
        trace.push({ blockId: b.id, action: 'pack', totalCookies, rows: rows.map((r) => [...r]), boxes, remainder, handledRemainder });
      } else if (b.type === 'if_remainder') {
        if (boxSize !== null && remainder > 0) {
          handledRemainder = true;
        }
        trace.push({ blockId: b.id, action: 'remainder', totalCookies, rows: rows.map((r) => [...r]), boxes, remainder, handledRemainder });
      }
    }
  }

  runList(blocks);

  if (mission.kind === 'array') {
    const target = mission.rows * mission.perRow;
    const passed = totalCookies === target;
    return {
      passed,
      totalCookies,
      target,
      boxes,
      remainder,
      trace,
      errorTag: passed ? null : Math.abs(totalCookies - target) <= 2 ? 'calcolo_impreciso' : 'tabelline_mismatch',
      feedbackIt: passed
        ? `Perfetto! ${mission.rows} × ${mission.perRow} = ${target} biscotti dorati!`
        : `Abbiamo preparato ${totalCookies} biscotti, ma l'ordine ne vuole ${target}. Controlliamo i numeri!`,
      feedbackZh: passed
        ? `太棒啦！${mission.rows} × ${mission.perRow} = ${target} 块香喷喷的饼干！`
        : `现在做出了 ${totalCookies} 块饼干，但订单要 ${target} 块哦，我们一起检查一下积木数字！`
    };
  }

  if (mission.kind === 'target_total') {
    const passed = totalCookies === mission.target;
    return {
      passed,
      totalCookies,
      target: mission.target,
      boxes,
      remainder,
      trace,
      errorTag: passed ? null : 'cambio_calcolo_err',
      feedbackIt: passed
        ? `Fantastico! Esattamente ${mission.target} biscotti!`
        : `Totale attuale: ${totalCookies} biscotti (obiettivo: ${mission.target}).`,
      feedbackZh: passed
        ? `太厉害了！不多不少正好 ${mission.target} 块饼干！`
        : `当前总数是 ${totalCookies} 块，目标是 ${mission.target} 块哦。`
    };
  }

  // division
  const cookiesOk = totalCookies === mission.targetCookies;
  const packOk = boxSize === mission.boxSize && boxes === mission.expectedBoxes && remainder === mission.expectedRemainder;
  const remOk = !mission.requireRemainderBlock || handledRemainder;
  const passed = cookiesOk && packOk && remOk;

  let errorTag = null;
  let feedbackIt = `Grande! ${totalCookies} ÷ ${mission.boxSize} = ${boxes} scatole` + (remainder ? ` con resto ${remainder}!` : '!');
  let feedbackZh = `完美！${totalCookies} ÷ ${mission.boxSize} = ${boxes} 盒` + (remainder ? `，余 ${remainder} 块！` : '！');

  if (!cookiesOk) {
    errorTag = 'divisione_totale_err';
    feedbackIt = `Prima servono esattamente ${mission.targetCookies} biscotti (ora sono ${totalCookies}).`;
    feedbackZh = `第一步需要正好做出 ${mission.targetCookies} 块饼干（现在是 ${totalCookies} 块）。`;
  } else if (!packOk) {
    errorTag = 'divisione_scatola_err';
    feedbackIt = `Usa "Metti in scatole da ${mission.boxSize}" per dividere i ${mission.targetCookies} biscotti!`;
    feedbackZh = `别忘了用“装进每盒 ${mission.boxSize} 块的礼盒”来平均分配！`;
  } else if (!remOk) {
    errorTag = 'resto_non_gestito';
    feedbackIt = `Avanza il resto di ${remainder}! Aggiungi il blocco "Se c'è resto → metti nel piattino".`;
    feedbackZh = `多出了 ${remainder} 块余数！加上绿色“如果有余数 → 放进小碟子”积木吧。`;
  }

  return { passed, totalCookies, boxes, remainder, handledRemainder, trace, errorTag, feedbackIt, feedbackZh };
}

export function renderBakeryStage(stageEl, mission, snap = { totalCookies: 0, rows: [], boxes: 0, remainder: 0, handledRemainder: false }) {
  const rowsHtml = (snap.rows || []).length
    ? snap.rows
        .map(
          (r) =>
            `<div class="cookie-row">${r.map((ic) => `<span class="cookie-item">${ic}</span>`).join('')}</div>`
        )
        .join('')
    : `<div style="color:#735638;font-weight:700;text-align:center;padding:24px 8px;">🥐 In attesa della tua ricetta… / 等待小老师的烘焙指令…</div>`;

  const boxesHtml = snap.boxes > 0
    ? Array(snap.boxes)
        .fill(0)
        .map(() => `<span class="badge badge-honey" style="font-size:1rem;padding:6px 12px;">🎁 ×${mission.boxSize || '?'}</span>`)
        .join(' ')
    : '';

  stageEl.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
      <span class="badge badge-honey">🍪 Totale: <strong>${snap.totalCookies || 0}</strong></span>
      ${mission.kind === 'division' ? `<span class="badge badge-sage">🎁 ${snap.boxes || 0} scatole · 🍽️ Resto: ${snap.remainder || 0}</span>` : ''}
    </div>
    <div class="cookie-tray">${rowsHtml}</div>
    ${
      boxesHtml || snap.remainder > 0
        ? `<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${boxesHtml}
            ${
              snap.remainder > 0
                ? `<span class="badge ${snap.handledRemainder ? 'badge-sage' : 'badge-coral'}" style="font-size:0.95rem;padding:6px 12px;">
                    🍽️ ${biText('Piattino resto:', '余数小碟:', { inline: true })} ${'🍪'.repeat(snap.remainder)}
                  </span>`
                : ''
            }
          </div>`
        : ''
    }
  `;
}
