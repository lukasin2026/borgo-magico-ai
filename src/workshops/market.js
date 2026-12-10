import { biText, escapeHtml } from '../i18n.js';

export const MARKET_PALETTE = [
  {
    type: 'slice_pizza',
    cat: 'math',
    labelIt: 'Taglia in {parts} fette uguali',
    labelZh: '把披萨平均切成 {parts} 份',
    params: [{ key: 'parts', default: 4, min: 2, max: 8 }]
  },
  {
    type: 'take_slices',
    cat: 'ai',
    labelIt: 'Prendi {count} fette',
    labelZh: '拿走 {count} 份',
    params: [{ key: 'count', default: 1, min: 1, max: 8 }]
  },
  {
    type: 'repeat',
    cat: 'loop',
    isContainer: true,
    labelIt: 'Ripeti {count} volte',
    labelZh: '重复 {count} 次',
    params: [{ key: 'count', default: 2, min: 2, max: 6 }]
  },
  {
    type: 'add_coin',
    cat: 'logic',
    labelIt: 'Aggiungi moneta {cents}',
    labelZh: '添加硬币 {cents}',
    params: [
      {
        key: 'cents',
        default: 100,
        options: [
          { value: 200, labelIt: '€2', labelZh: '€2 (200c)' },
          { value: 100, labelIt: '€1', labelZh: '€1 (100c)' },
          { value: 50, labelIt: '50c', labelZh: '50 欧分' },
          { value: 20, labelIt: '20c', labelZh: '20 欧分' },
          { value: 10, labelIt: '10c', labelZh: '10 欧分' }
        ]
      }
    ]
  },
  {
    type: 'advance_clock',
    cat: 'geo',
    labelIt: 'Avanza orologio +{mins} min',
    labelZh: '拨快时钟 +{mins} 分钟',
    params: [{ key: 'mins', default: 15, options: [15, 30, 60] }]
  },
  {
    type: 'deliver',
    cat: 'logic',
    labelIt: 'Consegna l’ordine!',
    labelZh: '交付给顾客！',
    params: []
  }
];

export const MARKET_MISSIONS = [
  {
    missionId: 'market_t1_quarter',
    workshopId: 'market',
    atomId: 'frazioni_unita',
    tier: 1,
    kind: 'fraction',
    targetNumerator: 1,
    targetDenominator: 4,
    allowEquivalent: false,
    promptIt: 'Ordine Pizza Stellata! Taglia la pizza in 4 fette uguali e prendine 1/4 (un quarto).',
    promptZh: '星星披萨订单！把披萨平均切成 4 份，并拿走 1/4（四分之一）。',
    hintIt: '1) Taglia in 4 fette uguali  2) Prendi 1 fetta  3) Consegna l’ordine!',
    hintZh: '① 平均切成 4 份 → ② 拿走 1 份 → ③ 交付给顾客！'
  },
  {
    missionId: 'market_t2_three_fifths',
    workshopId: 'market',
    atomId: 'frazioni_proprie',
    tier: 2,
    kind: 'fraction',
    targetNumerator: 3,
    targetDenominator: 5,
    allowEquivalent: false,
    promptIt: 'Prepara 3/5 della crostata ai mirtilli! Attenta a numeratore (3) e denominatore (5).',
    promptZh: '准备 3/5 个蓝莓派！注意分母（切 5 份）和分子（拿 3 份）。',
    hintIt: 'Taglia in 5 fette uguali → Prendi 3 fette → Consegna!',
    hintZh: '先平均切成 5 份 → 再拿走 3 份 → 交付！'
  },
  {
    missionId: 'market_t2_euro_change',
    workshopId: 'market',
    atomId: 'euro_centesimi_resto',
    tier: 2,
    kind: 'euro',
    priceCents: 350,
    paidCents: 500,
    targetCents: 150,
    promptIt: 'Una focaccia costa €3,50 e il cliente paga con €5,00. Prepara il resto giusto (€1,50)!',
    promptZh: '一块佛卡夏面包卖 €3.50，客人付了 €5.00。请凑出正确的找零 €1.50！',
    hintIt: 'Da €3,50 a €4,00 = 50c; poi aggiungi €1! Totale: €1 + 50c.',
    hintZh: '€3.50 凑整到 €4 需要 50 欧分，再加 €1 凑到 €5，一共找零 €1 + 50c！'
  },
  {
    missionId: 'market_t2_clock',
    workshopId: 'market',
    atomId: 'orologio_misure',
    tier: 2,
    kind: 'clock',
    startHour: 9,
    startMinute: 0,
    targetAddMinutes: 45,
    targetTimeStr: '09:45',
    promptIt: 'Il forno parte alle 09:00 e cuoce per 45 minuti. Porta l’orologio alle 09:45!',
    promptZh: '魔法烤箱早上 09:00 开炉，需要烤 45 分钟。把时钟拨到 09:45 吧！',
    hintIt: 'Puoi fare +30 min e +15 min (oppure Ripeti 3 volte +15 min), poi Consegna!',
    hintZh: '可以拨快 +30 分钟再 +15 分钟（或者重复 3 次 +15 分钟），最后交付！'
  },
  {
    missionId: 'market_t3_equiv',
    workshopId: 'market',
    atomId: 'frazioni_equivalenti',
    tier: 3,
    kind: 'fraction',
    targetNumerator: 2,
    targetDenominator: 4,
    allowEquivalent: true,
    requireDenominatorNot: 2,
    promptIt: 'Sfida delle frazioni equivalenti! Servi esattamente mezza pizza (1/2) SENZA tagliare in 2 fette (es. usa 4 o 6 fette)!',
    promptZh: '等值分数大挑战！不能只切 2 份，请切 4 份或 6 份，依然正好卖出“一半 (1/2)”的披萨！',
    hintIt: 'Prova a tagliare in 4 fette e prenderne 2 (2/4 = 1/2), oppure 6 fette e prenderne 3!',
    hintZh: '试试切成 4 份拿 2 份（2/4 = 1/2），或者切成 6 份拿 3 份（3/6 = 1/2）！'
  }
];

function formatEuro(cents) {
  const e = Math.floor(cents / 100);
  const c = String(cents % 100).padStart(2, '0');
  return `€${e},${c}`;
}

function formatClock(startH, startM, addMins) {
  const tot = startH * 60 + startM + addMins;
  const h = Math.floor(tot / 60) % 24;
  const m = tot % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function evaluateMarketProgram(blocks = [], mission) {
  let denominator = 1;
  let numerator = 0;
  let totalCents = 0;
  const coins = [];
  let addedMinutes = 0;
  let delivered = false;
  const trace = [];

  const snap = () => ({
    denominator,
    numerator,
    totalCents,
    coins: [...coins],
    addedMinutes,
    delivered
  });

  function runList(list) {
    for (const b of list) {
      if (b.type === 'repeat') {
        const n = Math.max(1, Number(b.params?.count) || 1);
        for (let i = 0; i < n; i += 1) {
          trace.push({ blockId: b.id, ...snap() });
          if (Array.isArray(b.children)) runList(b.children);
        }
      } else if (b.type === 'slice_pizza') {
        denominator = Math.max(1, Number(b.params?.parts) || 2);
        numerator = Math.min(numerator, denominator);
        trace.push({ blockId: b.id, ...snap() });
      } else if (b.type === 'take_slices') {
        const cnt = Math.max(1, Number(b.params?.count) || 1);
        numerator = Math.min(denominator, numerator + cnt);
        trace.push({ blockId: b.id, ...snap() });
      } else if (b.type === 'add_coin') {
        const c = Number(b.params?.cents) || 100;
        totalCents += c;
        coins.push(c);
        trace.push({ blockId: b.id, ...snap() });
      } else if (b.type === 'advance_clock') {
        addedMinutes += Number(b.params?.mins) || 15;
        trace.push({ blockId: b.id, ...snap() });
      } else if (b.type === 'deliver') {
        delivered = true;
        trace.push({ blockId: b.id, ...snap() });
      }
    }
  }

  runList(blocks);

  if (mission.kind === 'fraction') {
    const targetRatio = mission.targetNumerator / mission.targetDenominator;
    const actualRatio = numerator / denominator;
    const ratioMatches = Math.abs(actualRatio - targetRatio) < 1e-6;
    const exactMatches = numerator === mission.targetNumerator && denominator === mission.targetDenominator;
    const denomAllowed = !mission.requireDenominatorNot || denominator !== mission.requireDenominatorNot;
    const ok = delivered && denomAllowed && (mission.allowEquivalent ? ratioMatches : exactMatches);

    return {
      passed: ok,
      numerator,
      denominator,
      trace,
      errorTag: ok ? null : !delivered ? 'ordine_non_consegnato' : 'frazione_errata',
      feedbackIt: ok
        ? `Perfetto! Hai preparato ${numerator}/${denominator} di pizza!`
        : !delivered
          ? 'Ricorda di aggiungere il blocco "Consegna l’ordine!" alla fine!'
          : !denomAllowed
            ? `In questa sfida speciale non usare ${mission.requireDenominatorNot} fette: usa frazioni equivalenti come 2/4 o 3/6!`
            : `Hai preparato ${numerator}/${denominator}, ma l'ordine richiede ${mission.targetNumerator}/${mission.targetDenominator}!`,
      feedbackZh: ok
        ? `太棒啦！你切出了完美的 ${numerator}/${denominator} 披萨！`
        : !delivered
          ? '别忘了加上“交付给顾客！”积木哦！'
          : !denomAllowed
            ? `这关不能直接切 ${mission.requireDenominatorNot} 份哦，试试等值分数 2/4 或 3/6 吧！`
            : `目前是 ${numerator}/${denominator}，目标要求是 ${mission.targetNumerator}/${mission.targetDenominator} 哦！`
    };
  }

  if (mission.kind === 'euro') {
    const ok = delivered && totalCents === mission.targetCents;
    return {
      passed: ok,
      totalCents,
      trace,
      errorTag: ok ? null : !delivered ? 'ordine_non_consegnato' : 'euro_resto_err',
      feedbackIt: ok
        ? `Resto esatto: ${formatEuro(totalCents)}! Ottimo lavoro da cassiera!`
        : !delivered
          ? 'Aggiungi "Consegna l’ordine!" per dare il resto al cliente!'
          : `Sul vassoio hai ${formatEuro(totalCents)}, ma il resto giusto è ${formatEuro(mission.targetCents)}.`,
      feedbackZh: ok
        ? `找零完全正确：${formatEuro(totalCents)}！收银小能手！`
        : !delivered
          ? '别忘了加上“交付给顾客！”积木哦！'
          : `托盘里现在是 ${formatEuro(totalCents)}，但应该找零 ${formatEuro(mission.targetCents)}。`
    };
  }

  // clock
  const ok = delivered && addedMinutes === mission.targetAddMinutes;
  const nowStr = formatClock(mission.startHour || 9, mission.startMinute || 0, addedMinutes);
  return {
    passed: ok,
    addedMinutes,
    nowStr,
    trace,
    errorTag: ok ? null : !delivered ? 'ordine_non_consegnato' : 'orologio_minuti_err',
    feedbackIt: ok
      ? `Ding! Sono le ${nowStr}, la focaccia è pronta!`
      : !delivered
        ? 'Aggiungi "Consegna l’ordine!" quando l’orologio è pronto!'
        : `L’orologio segna le ${nowStr} (+${addedMinutes} min), servono +${mission.targetAddMinutes} min!`,
    feedbackZh: ok
      ? `叮咚！现在正好 ${nowStr}，面包烤得香喷喷的！`
      : !delivered
        ? '调好时间后，别忘了加“交付给顾客！”积木！'
        : `现在显示 ${nowStr}（只加了 ${addedMinutes} 分钟），一共需要 +${mission.targetAddMinutes} 分钟！`
  };
}

function buildPizzaSvg(numerator, denominator) {
  const cx = 100;
  const cy = 100;
  const r = 82;
  if (denominator <= 1) {
    return `
      <svg viewBox="0 0 200 200" width="180" height="180" style="margin:0 auto;">
        <circle cx="100" cy="100" r="${r}" fill="${numerator > 0 ? '#F2B84B' : '#F4DFC2'}" stroke="#8A5C0A" stroke-width="5" />
      </svg>
    `;
  }
  let paths = '';
  for (let i = 0; i < denominator; i += 1) {
    const a1 = ((i * 2 * Math.PI) / denominator) - Math.PI / 2;
    const a2 = (((i + 1) * 2 * Math.PI) / denominator) - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = (2 * Math.PI) / denominator > Math.PI ? 1 : 0;
    const filled = i < numerator;
    paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
      fill="${filled ? '#F2A93B' : '#F6E7D1'}" stroke="#8A5C0A" stroke-width="3" />`;
    if (filled) {
      const mid = (a1 + a2) / 2;
      const px = cx + (r * 0.56) * Math.cos(mid);
      const py = cy + (r * 0.56) * Math.sin(mid);
      paths += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="#E6745E" />`;
    }
  }
  return `<svg viewBox="0 0 200 200" width="180" height="180" style="margin:0 auto;">${paths}</svg>`;
}

function buildClockSvg(hour, min) {
  const hAngle = (((hour % 12) + min / 60) * 30 - 90) * (Math.PI / 180);
  const mAngle = (min * 6 - 90) * (Math.PI / 180);
  const hx = 100 + 44 * Math.cos(hAngle);
  const hy = 100 + 44 * Math.sin(hAngle);
  const mx = 100 + 64 * Math.cos(mAngle);
  const my = 100 + 64 * Math.sin(mAngle);
  return `
    <svg viewBox="0 0 200 200" width="170" height="170" style="margin:0 auto;">
      <circle cx="100" cy="100" r="82" fill="#FFFDF9" stroke="#3A2E2A" stroke-width="5" />
      <text x="100" y="34" text-anchor="middle" font-weight="800" font-size="14">12</text>
      <text x="168" y="105" text-anchor="middle" font-weight="800" font-size="14">3</text>
      <text x="100" y="176" text-anchor="middle" font-weight="800" font-size="14">6</text>
      <text x="32" y="105" text-anchor="middle" font-weight="800" font-size="14">9</text>
      <line x1="100" y1="100" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#3A2E2A" stroke-width="6" stroke-linecap="round" />
      <line x1="100" y1="100" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#E6745E" stroke-width="4" stroke-linecap="round" />
      <circle cx="100" cy="100" r="6" fill="#F2B84B" />
    </svg>
  `;
}

export function renderMarketStage(stageEl, mission, snap = { denominator: 1, numerator: 0, totalCents: 0, coins: [], addedMinutes: 0 }) {
  if (mission.kind === 'fraction') {
    const denom = snap.denominator || 1;
    const num = snap.numerator || 0;
    stageEl.innerHTML = `
      <div style="text-align:center;">
        ${buildPizzaSvg(num, denom)}
        <div style="margin-top:10px;display:inline-flex;align-items:center;gap:14px;">
          <div style="font-family:var(--font-display);font-size:1.8rem;font-weight:700;background:#FFFDF9;padding:6px 20px;border-radius:16px;border:2px solid var(--border-sand);">
            ${num} / ${denom}
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (mission.kind === 'euro') {
    const coinsHtml = (snap.coins || []).length
      ? snap.coins
          .map((c) => `<span class="badge badge-honey" style="font-size:1rem;padding:6px 12px;">🪙 ${c >= 100 ? `€${c / 100}` : `${c}c`}</span>`)
          .join(' ')
      : `<span style="color:var(--ink-muted);font-weight:700;">🪙 ${biText('Vassoio vuoto…', '找零托盘空空的…', { inline: true })}</span>`;
    stageEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <span class="badge badge-sky">Prezzo: ${formatEuro(mission.priceCents)}</span>
        <span class="badge badge-sage">Pagato: ${formatEuro(mission.paidCents)}</span>
        <span class="badge badge-honey">Resto sul vassoio: ${formatEuro(snap.totalCents || 0)}</span>
      </div>
      <div class="cookie-tray" style="min-height:110px;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;">
        ${coinsHtml}
      </div>
    `;
    return;
  }

  const tot = (mission.startHour || 9) * 60 + (mission.startMinute || 0) + (snap.addedMinutes || 0);
  const h = Math.floor(tot / 60) % 24;
  const m = tot % 60;
  const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  stageEl.innerHTML = `
    <div style="text-align:center;">
      ${buildClockSvg(h, m)}
      <div class="hud-pill" style="margin-top:8px;font-size:1.35rem;">🕒 ${timeStr}</div>
    </div>
  `;
}
