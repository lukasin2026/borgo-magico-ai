import { biText, escapeHtml } from '../i18n.js';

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
    promptIt: 'Ordine Pizza Stellata! Taglia la pizza in 4 fette uguali e scegli 1/4 (un quarto).',
    promptZh: '星星披萨订单！把披萨平均切成 4 份，再点选其中的 1/4（四分之一）！',
    hintIt: '1) Tocca "4 fette" per tagliare la pizza  2) Tocca 1 spicchio sulla pizza (1/4)  3) Premi Servi la Pizza!',
    hintZh: '① 点选“切成 4 份” → ② 点击披萨上的 1 块披萨（1/4）→ ③ 点击“端上披萨”！'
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
    promptZh: '准备 3/5 个蓝莓派！注意分母（切成 5 份）和分子（选中 3 份）。',
    hintIt: 'Scegli 5 fette uguali, tocca esattamente 3 spicchi (3/5) e poi servi!',
    hintZh: '先选“切成 5 份”，再在披萨上点击 3 块（凑成 3/5），最后点击交付！'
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
    hintIt: 'Tocca +30 min e poi +15 min (oppure 3 volte +15 min), poi Conferma Orario!',
    hintZh: '点一下 +30 分钟，再点一下 +15 分钟（或者点 3 次 +15 分钟），最后点击确认时间！'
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
    hintIt: 'Prova a tagliare in 4 fette e scegliere 2 spicchi (2/4 = 1/2), oppure 6 fette e sceglierne 3!',
    hintZh: '试试切成 4 份并选中 2 块（2/4 = 1/2），或者切成 6 份选中 3 块（3/6 = 1/2）！'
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

function ensureMarketState(stateObj, mission) {
  if (!stateObj || typeof stateObj !== 'object') return {};
  if (mission.kind === 'fraction') {
    if (!Number.isFinite(stateObj.denominator) || stateObj.denominator < 2) {
      stateObj.denominator = 2;
    }
    if (!Array.isArray(stateObj.selectedIndices)) {
      stateObj.selectedIndices = [];
    }
    // Keep indices valid for current denominator
    stateObj.selectedIndices = [...new Set(stateObj.selectedIndices)].filter(
      (i) => Number.isInteger(i) && i >= 0 && i < stateObj.denominator
    );
  } else if (mission.kind === 'euro') {
    if (!Array.isArray(stateObj.coins)) {
      stateObj.coins = [];
    }
  } else if (mission.kind === 'clock') {
    if (!Number.isFinite(stateObj.addedMinutes)) {
      stateObj.addedMinutes = 0;
    }
  }
  return stateObj;
}

export function evaluateMarketAnswer(stateObj = {}, mission) {
  if (mission.kind === 'fraction') {
    const denominator = Math.max(1, Number(stateObj.denominator) || 1);
    const numerator = Array.isArray(stateObj.selectedIndices)
      ? stateObj.selectedIndices.filter((i) => i >= 0 && i < denominator).length
      : Number(stateObj.numerator) || 0;

    const targetRatio = mission.targetNumerator / mission.targetDenominator;
    const actualRatio = numerator / denominator;
    const ratioMatches = Math.abs(actualRatio - targetRatio) < 1e-6;
    const exactMatches = numerator === mission.targetNumerator && denominator === mission.targetDenominator;
    const denomAllowed = !mission.requireDenominatorNot || denominator !== mission.requireDenominatorNot;
    const ok = numerator > 0 && denomAllowed && (mission.allowEquivalent ? ratioMatches : exactMatches);

    return {
      passed: ok,
      numerator,
      denominator,
      errorTag: ok ? null : !denomAllowed ? 'frazione_equivalente_non_valida' : 'frazione_errata',
      feedbackIt: ok
        ? `Perfetto! Hai preparato ${numerator}/${denominator} di pizza!`
        : numerator === 0
          ? 'Tocca almeno uno spicchio della pizza prima di servirla!'
          : !denomAllowed
            ? `In questa sfida speciale non usare ${mission.requireDenominatorNot} fette: scegli 4 o 6 fette (es. 2/4 o 3/6)!`
            : `Hai preparato ${numerator}/${denominator}, ma l'ordine richiede ${mission.targetNumerator}/${mission.targetDenominator}!`,
      feedbackZh: ok
        ? `太棒啦！你切出了完美的 ${numerator}/${denominator} 披萨！`
        : numerator === 0
          ? '请先在披萨上点选至少 1 块披萨再端给客人哦！'
          : !denomAllowed
            ? `这关不能直接切 ${mission.requireDenominatorNot} 份哦，试试切成 4 份拿 2 块（2/4）或 6 份拿 3 块（3/6）！`
            : `你选了 ${numerator}/${denominator}，但客人点的是 ${mission.targetNumerator}/${mission.targetDenominator} 哦！`
    };
  }

  if (mission.kind === 'euro') {
    const coins = Array.isArray(stateObj.coins) ? stateObj.coins : [];
    const totalCents = Number.isFinite(stateObj.totalCents)
      ? stateObj.totalCents
      : coins.reduce((sum, c) => sum + (Number(c) || 0), 0);
    const ok = totalCents === mission.targetCents;
    return {
      passed: ok,
      totalCents,
      errorTag: ok ? null : 'euro_resto_err',
      feedbackIt: ok
        ? `Resto esatto: ${formatEuro(totalCents)}! Ottimo lavoro da cassiera!`
        : totalCents === 0
          ? 'Il vassoio è vuoto! Aggiungi le monete giuste per dare il resto.'
          : `Sul vassoio hai ${formatEuro(totalCents)}, ma il resto giusto è ${formatEuro(mission.targetCents)}.`,
      feedbackZh: ok
        ? `找零完全正确：${formatEuro(totalCents)}！收银小能手！`
        : totalCents === 0
          ? '托盘还是空的哦！点击硬币凑出正确找零吧。'
          : `托盘里现在是 ${formatEuro(totalCents)}，但应该找零 ${formatEuro(mission.targetCents)} 哦！`
    };
  }

  // clock
  const addedMinutes = Number(stateObj.addedMinutes) || 0;
  const ok = addedMinutes === mission.targetAddMinutes;
  const nowStr = formatClock(mission.startHour || 9, mission.startMinute || 0, addedMinutes);
  return {
    passed: ok,
    addedMinutes,
    nowStr,
    errorTag: ok ? null : 'orologio_minuti_err',
    feedbackIt: ok
      ? `Ding! Sono le ${nowStr}, la focaccia è pronta!`
      : `L’orologio segna le ${nowStr} (+${addedMinutes} min), servono +${mission.targetAddMinutes} min!`,
    feedbackZh: ok
      ? `叮咚！现在正好 ${nowStr}，面包烤得香喷喷的！`
      : `现在显示 ${nowStr}（调整了 ${addedMinutes} 分钟），一共需要 +${mission.targetAddMinutes} 分钟哦！`
  };
}

function buildInteractivePizzaSvg(denominator, selectedSet) {
  const cx = 110;
  const cy = 110;
  const r = 90;
  let paths = '';
  for (let i = 0; i < denominator; i += 1) {
    const a1 = (i * 2 * Math.PI) / denominator - Math.PI / 2;
    const a2 = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = (2 * Math.PI) / denominator > Math.PI ? 1 : 0;
    const filled = selectedSet.has(i);
    const mid = (a1 + a2) / 2;
    const pepX = cx + r * 0.56 * Math.cos(mid);
    const pepY = cy + r * 0.56 * Math.sin(mid);
    const cheeseX = cx + r * 0.34 * Math.cos(mid + 0.12);
    const cheeseY = cy + r * 0.34 * Math.sin(mid + 0.12);
    paths += `
      <g data-slice-idx="${i}" role="button" tabindex="0" aria-label="Fetta ${i + 1} di ${denominator}"
        style="cursor:pointer;pointer-events:all;">
        <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
          fill="${filled ? '#F2A93B' : '#F8EBD8'}" stroke="#8A5C0A" stroke-width="3.5" />
        ${
          filled
            ? `<circle cx="${pepX.toFixed(1)}" cy="${pepY.toFixed(1)}" r="7.5" fill="#E6745E" stroke="#8A3224" stroke-width="1.5" />
               <circle cx="${cheeseX.toFixed(1)}" cy="${cheeseY.toFixed(1)}" r="4" fill="#FFF2B2" />`
            : `<text x="${pepX.toFixed(1)}" y="${(pepY + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#B59B7E">+</text>`
        }
      </g>
    `;
  }
  return `<svg viewBox="0 0 220 220" width="210" height="210" style="margin:0 auto;display:block;user-select:none;">${paths}</svg>`;
}

function buildClockSvg(hour, min) {
  const hAngle = (((hour % 12) + min / 60) * 30 - 90) * (Math.PI / 180);
  const mAngle = (min * 6 - 90) * (Math.PI / 180);
  const hx = 100 + 44 * Math.cos(hAngle);
  const hy = 100 + 44 * Math.sin(hAngle);
  const mx = 100 + 64 * Math.cos(mAngle);
  const my = 100 + 64 * Math.sin(mAngle);
  return `
    <svg viewBox="0 0 200 200" width="180" height="180" style="margin:0 auto;display:block;">
      <circle cx="100" cy="100" r="84" fill="#FFFDF9" stroke="#3A2E2A" stroke-width="5" />
      <circle cx="100" cy="100" r="76" fill="none" stroke="#F0E3CC" stroke-width="2" />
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

export function renderMarketInteractive(containerEl, mission, stateObj, { onUpdate, onSubmit }) {
  ensureMarketState(stateObj, mission);

  if (mission.kind === 'fraction') {
    const denom = stateObj.denominator || 2;
    const selectedSet = new Set(stateObj.selectedIndices || []);
    const num = selectedSet.size;
    const sliceOptions = [2, 3, 4, 5, 6, 8];

    containerEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="background:#FFFDF9;border:2px solid var(--border-sand);border-radius:18px;padding:12px;">
          <div style="font-size:0.86rem;font-weight:800;color:var(--ink-muted);margin-bottom:8px;">
            1️⃣ ${biText('Scegli in quante fette uguali tagliare la pizza (Denominatore):', '选择把披萨平均切成几份（分母）：', { inline: true })}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            ${sliceOptions
              .map(
                (p) => `
                <button type="button" class="btn btn-sm ${denom === p ? 'btn-honey' : 'btn-soft'}"
                  data-market-denom="${p}" style="min-height:42px;padding:6px 14px;font-weight:800;">
                  🍕 ${p} ${biText('fette', '份', { inline: true })}
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <div style="text-align:center;background:#FFFDF9;border:2px solid var(--border-sand);border-radius:20px;padding:14px;">
          <div style="font-size:0.86rem;font-weight:800;color:var(--ink-muted);margin-bottom:6px;">
            2️⃣ ${biText('Tocca gli spicchi della pizza per sceglierli (Numeratore):', '直接点击披萨切块来选份数（分子）：', { inline: true })}
          </div>
          ${buildInteractivePizzaSvg(denom, selectedSet)}
          <div style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
            <div style="font-family:var(--font-display);font-size:1.9rem;font-weight:800;background:#FFF8EC;padding:6px 22px;border-radius:16px;border:2px solid #E5CFA8;">
              <span style="color:var(--coral-dark);">${num}</span> / <span style="color:var(--sky-dark);">${denom}</span>
            </div>
            <button type="button" class="btn btn-soft btn-sm" id="market-frac-clear">🧹 ${biText('Azzera', '清空重选', { inline: true })}</button>
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="market-submit-btn" style="width:100%;font-size:1.05rem;min-height:52px;">
          🍕 ${biText('Servi la Pizza!', '端上披萨！', { inline: true })}
        </button>
      </div>
    `;

    containerEl.querySelectorAll('[data-market-denom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextDenom = Number(btn.getAttribute('data-market-denom'));
        stateObj.denominator = nextDenom;
        stateObj.selectedIndices = stateObj.selectedIndices.filter((i) => i < nextDenom);
        onUpdate?.();
      });
    });

    containerEl.querySelectorAll('[data-slice-idx]').forEach((wedge) => {
      const toggle = () => {
        const idx = Number(wedge.getAttribute('data-slice-idx'));
        const set = new Set(stateObj.selectedIndices || []);
        if (set.has(idx)) set.delete(idx);
        else set.add(idx);
        stateObj.selectedIndices = [...set].sort((a, b) => a - b);
        onUpdate?.();
      };
      wedge.addEventListener('click', toggle);
      wedge.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    containerEl.querySelector('#market-frac-clear')?.addEventListener('click', () => {
      stateObj.selectedIndices = [];
      onUpdate?.();
    });

    containerEl.querySelector('#market-submit-btn')?.addEventListener('click', () => onSubmit?.());
    return;
  }

  if (mission.kind === 'euro') {
    const coins = stateObj.coins || [];
    const totalCents = coins.reduce((sum, c) => sum + c, 0);
    const coinDefs = [
      { cents: 200, label: '€2', bg: '#F2C14E', ring: '#B7841C' },
      { cents: 100, label: '€1', bg: '#F7D275', ring: '#C18F24' },
      { cents: 50, label: '50c', bg: '#FFE08A', ring: '#C7922E' },
      { cents: 20, label: '20c', bg: '#FFE69D', ring: '#C7922E' },
      { cents: 10, label: '10c', bg: '#FFF0B8', ring: '#C7922E' }
    ];

    containerEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-sky" style="font-size:0.95rem;padding:6px 12px;">🏷️ ${biText('Prezzo:', '售价:', { inline: true })} ${formatEuro(mission.priceCents)}</span>
          <span class="badge badge-sage" style="font-size:0.95rem;padding:6px 12px;">💶 ${biText('Pagato:', '实付:', { inline: true })} ${formatEuro(mission.paidCents)}</span>
          <span class="badge badge-honey" style="font-size:0.95rem;padding:6px 12px;">🪙 ${biText('Sul vassoio:', '当前托盘:', { inline: true })} ${formatEuro(totalCents)}</span>
        </div>

        <div class="cookie-tray" style="min-height:112px;flex-direction:row;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:12px;">
          ${
            coins.length
              ? coins
                  .map(
                    (c, idx) => `
                    <button type="button" class="badge badge-honey" data-remove-coin="${idx}"
                      title="${biText('Tocca per togliere', '点击移走这枚硬币', { inline: true })}"
                      style="font-size:1rem;padding:8px 13px;cursor:pointer;border:2px solid #D99B26;">
                      🪙 ${c >= 100 ? `€${c / 100}` : `${c}c`} ✕
                    </button>
                  `
                  )
                  .join('')
              : `<span style="color:var(--ink-muted);font-weight:700;">🪙 ${biText('Vassoio vuoto… tocca le monete qui sotto!', '托盘空空的…点击下面硬币放上来！', { inline: true })}</span>`
          }
        </div>

        <div style="background:#FFFDF9;border:2px solid var(--border-sand);border-radius:18px;padding:12px;text-align:center;">
          <div style="font-size:0.85rem;font-weight:800;color:var(--ink-muted);margin-bottom:8px;">
            💰 ${biText('Tocca le monete da dare come resto:', '点选要找零的硬币：', { inline: true })}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            ${coinDefs
              .map(
                (cd) => `
                <button type="button" class="btn btn-sm" data-add-coin="${cd.cents}"
                  style="min-width:64px;min-height:54px;border-radius:999px;background:${cd.bg};border:3px solid ${cd.ring};font-weight:800;font-size:1rem;color:#3A2E2A;">
                  +${cd.label}
                </button>
              `
              )
              .join('')}
          </div>
          <div style="display:flex;gap:8px;justify-content:center;margin-top:10px;">
            <button type="button" class="btn btn-soft btn-sm" id="market-coin-undo" ${coins.length === 0 ? 'disabled' : ''}>
              ↩️ ${biText('Togli ultima', '撤回一枚', { inline: true })}
            </button>
            <button type="button" class="btn btn-soft btn-sm" id="market-coin-clear" ${coins.length === 0 ? 'disabled' : ''}>
              🧹 ${biText('Svuota', '清空托盘', { inline: true })}
            </button>
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="market-submit-btn" style="width:100%;font-size:1.05rem;min-height:52px;">
          🪙 ${biText('Consegna Resto!', '确认找零！', { inline: true })}
        </button>
      </div>
    `;

    containerEl.querySelectorAll('[data-add-coin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stateObj.coins.push(Number(btn.getAttribute('data-add-coin')));
        onUpdate?.();
      });
    });

    containerEl.querySelectorAll('[data-remove-coin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-remove-coin'));
        stateObj.coins.splice(idx, 1);
        onUpdate?.();
      });
    });

    containerEl.querySelector('#market-coin-undo')?.addEventListener('click', () => {
      stateObj.coins.pop();
      onUpdate?.();
    });

    containerEl.querySelector('#market-coin-clear')?.addEventListener('click', () => {
      stateObj.coins = [];
      onUpdate?.();
    });

    containerEl.querySelector('#market-submit-btn')?.addEventListener('click', () => onSubmit?.());
    return;
  }

  // Clock mission
  const startH = mission.startHour || 9;
  const startM = mission.startMinute || 0;
  const addMins = stateObj.addedMinutes || 0;
  const tot = startH * 60 + startM + addMins;
  const h = Math.floor(tot / 60) % 24;
  const m = tot % 60;
  const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  const startStr = `${String(startH).padStart(2, '0')}:${String(startM).padStart(2, '0')}`;

  containerEl.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:14px;">
      <div style="text-align:center;background:#FFFDF9;border:2px solid var(--border-sand);border-radius:20px;padding:14px;">
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="badge badge-sky">⏰ ${biText('Partenza:', '起点:', { inline: true })} ${startStr}</span>
          <span class="badge badge-honey">➕ ${addMins} min</span>
        </div>
        ${buildClockSvg(h, m)}
        <div class="hud-pill" style="margin-top:8px;font-size:1.45rem;display:inline-flex;">🕒 ${timeStr}</div>
      </div>

      <div style="background:#FFFDF9;border:2px solid var(--border-sand);border-radius:18px;padding:12px;text-align:center;">
        <div style="font-size:0.85rem;font-weight:800;color:var(--ink-muted);margin-bottom:8px;">
          👆 ${biText('Sposta le lancette avanti:', '点击按钮拨动时钟：', { inline: true })}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
          <button type="button" class="btn btn-honey btn-sm" data-add-mins="5" style="min-height:44px;font-weight:800;">+5 min</button>
          <button type="button" class="btn btn-honey btn-sm" data-add-mins="15" style="min-height:44px;font-weight:800;">+15 min</button>
          <button type="button" class="btn btn-honey btn-sm" data-add-mins="30" style="min-height:44px;font-weight:800;">+30 min</button>
          <button type="button" class="btn btn-honey btn-sm" data-add-mins="60" style="min-height:44px;font-weight:800;">+1 ora (60m)</button>
        </div>
        <div style="margin-top:10px;">
          <button type="button" class="btn btn-soft btn-sm" id="market-clock-reset">↺ ${biText('Torna a', '重置回', { inline: true })} ${startStr}</button>
        </div>
      </div>

      <button type="button" class="btn btn-primary" id="market-submit-btn" style="width:100%;font-size:1.05rem;min-height:52px;">
        🕒 ${biText('Conferma Orario!', '确认时间！', { inline: true })}
      </button>
    </div>
  `;

  containerEl.querySelectorAll('[data-add-mins]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stateObj.addedMinutes = (stateObj.addedMinutes || 0) + Number(btn.getAttribute('data-add-mins'));
      onUpdate?.();
    });
  });

  containerEl.querySelector('#market-clock-reset')?.addEventListener('click', () => {
    stateObj.addedMinutes = 0;
    onUpdate?.();
  });

  containerEl.querySelector('#market-submit-btn')?.addEventListener('click', () => onSubmit?.());
}

// Keep stage helper alias in case external previews use it
export function renderMarketStage(stageEl, mission, snap = {}) {
  renderMarketInteractive(stageEl, mission, { ...snap }, {});
}
