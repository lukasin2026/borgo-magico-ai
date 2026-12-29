import { biText, escapeHtml } from '../i18n.js';

const COLOR_MIX_MAP = {
  'blue+yellow': { id: 'green', hex: '#58CC02', labelIt: 'Verde', labelZh: '绿色' },
  'red+yellow': { id: 'orange', hex: '#FF9600', labelIt: 'Arancione', labelZh: '橙色' },
  'blue+red': { id: 'purple', hex: '#9B51E0', labelIt: 'Viola', labelZh: '紫色' }
};

const SWATCH_HEX = {
  red: { hex: '#FF4B4B', it: 'Rosso', zh: '红', dark: false },
  yellow: { hex: '#FFC800', it: 'Giallo', zh: '黄', dark: true },
  blue: { hex: '#1CB0F6', it: 'Blu', zh: '蓝', dark: false }
};

const ML_TRAINING_POOL = [
  { id: 'g1', shape: 'square', color: 'gold', sides: 4, label: 'magic' },
  { id: 'g2', shape: 'hexagon', color: 'gold', sides: 6, label: 'magic' },
  { id: 'g3', shape: 'triangle', color: 'blue', sides: 3, label: 'normal' },
  { id: 'g4', shape: 'pentagon', color: 'blue', sides: 5, label: 'normal' },
  { id: 'g5', shape: 'square', color: 'blue', sides: 4, label: 'magic' },
  { id: 'g6', shape: 'triangle', color: 'gold', sides: 3, label: 'normal' }
];

const ML_TEST_POOL = [
  { id: 'tg1', shape: 'hexagon', color: 'blue', sides: 6, trueLabel: 'magic' },
  { id: 'tg2', shape: 'triangle', color: 'gold', sides: 3, trueLabel: 'normal' },
  { id: 'tg3', shape: 'square', color: 'coral', sides: 4, trueLabel: 'magic' }
];

function gemSvg(shape, color, size = 44) {
  const fill = color === 'gold' ? '#FFC800' : color === 'blue' ? '#1CB0F6' : color === 'coral' ? '#FF4B8B' : color;
  if (shape === 'triangle') return `<svg viewBox="0 0 60 60" width="${size}" height="${size}"><polygon points="30,6 54,50 6,50" fill="${fill}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
  if (shape === 'square') return `<svg viewBox="0 0 60 60" width="${size}" height="${size}"><rect x="10" y="10" width="40" height="40" rx="5" fill="${fill}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
  if (shape === 'pentagon') return `<svg viewBox="0 0 60 60" width="${size}" height="${size}"><polygon points="30,6 54,24 45,52 15,52 6,24" fill="${fill}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 60 60" width="${size}" height="${size}"><polygon points="30,5 52,17 52,43 30,55 8,43 8,17" fill="${fill}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
}

export function trainMiniGemClassifier(samples = []) {
  if (!samples.length) return { trained: false, hasColorBias: true, bestFeature: null };
  const norm = samples.map((s) => ({
    ...s,
    even: s.sides % 2 === 0 ? 'even' : 'odd',
    gold: s.color === 'gold' ? 'gold' : 'not_gold'
  }));
  const magic = norm.filter((x) => x.label === 'magic');
  const normal = norm.filter((x) => x.label === 'normal');
  const magicAllGold = magic.length > 0 && magic.every((x) => x.color === 'gold');
  const normalNoGold = normal.length === 0 || normal.every((x) => x.color !== 'gold');
  const hasColorBias = norm.length < 4 || (magicAllGold && normalNoGold);
  return {
    trained: true,
    hasColorBias,
    bestFeature: hasColorBias ? 'gold' : 'even',
    summaryIt: hasColorBias
      ? 'Bias scoperto! Vedo solo gemme d’oro come magiche, quindi penso conti il COLORE!'
      : 'Regola vera imparata: contano i LATI PARI (4 o 6), non il colore!',
    summaryZh: hasColorBias
      ? '发现偏差 (Bias)！只给了金色魔法宝石，AI 误以为“金色=魔法”！'
      : '学到真规律啦：只要边数是偶数（4 或 6）就是魔法宝石！'
  };
}

export function evaluateWidgetAnswer(step, st = {}) {
  const w = step.widget;

  if (w === 'choice_cards') {
    const ok = String(st.selected ?? '') === String(step.answer);
    return { passed: ok, ready: st.selected !== undefined && st.selected !== null && st.selected !== '' };
  }

  if (w === 'keypad') {
    const val = Number(st.inputValue);
    const has = st.inputValue !== undefined && st.inputValue !== null && String(st.inputValue).trim() !== '';
    return { passed: has && val === Number(step.target), ready: has };
  }

  if (w === 'ten_frame') {
    const added = Array.isArray(st.filled) ? st.filled.length : 0;
    const total = (step.prefilled || 0) + added;
    return { passed: total === step.targetTotal, ready: added > 0 };
  }

  if (w === 'array_builder') {
    const r = Number(st.rows) || 1;
    const c = Number(st.perRow) || 1;
    const matchExact = r === step.rows && c === step.perRow;
    const matchSwap = r === step.perRow && c === step.rows;
    return { passed: matchExact || matchSwap, ready: true };
  }

  if (w === 'place_value') {
    const val = (Number(st.h) || 0) * 100 + (Number(st.da) || 0) * 10 + (Number(st.u) || 0);
    return { passed: val === Number(step.target), ready: val > 0 };
  }

  if (w === 'pizza_fraction') {
    const den = Math.max(2, Number(st.denominator) || 2);
    const sel = Array.isArray(st.selectedIndices) ? st.selectedIndices.filter((i) => i >= 0 && i < den) : [];
    const num = sel.length;
    const targetRatio = step.targetNum / step.targetDen;
    const ratioOk = Math.abs(num / den - targetRatio) < 1e-6;
    const exactOk = num === step.targetNum && den === step.targetDen;
    const denAllowed = !step.forbidDen || den !== step.forbidDen;
    return { passed: num > 0 && denAllowed && (step.allowEquiv ? ratioOk : exactOk), ready: num > 0 };
  }

  if (w === 'euro_tray') {
    const coins = Array.isArray(st.coins) ? st.coins : [];
    const sum = coins.reduce((a, b) => a + (Number(b) || 0), 0);
    return { passed: sum === Number(step.targetCents), ready: coins.length > 0 };
  }

  if (w === 'clock_dial') {
    const mins = Number(st.addedMinutes) || 0;
    return { passed: mins === Number(step.targetAddMin), ready: mins > 0 };
  }

  if (w === 'grid_tap') {
    const targets = [...new Set(step.targets || [])].sort();
    const planted = [...new Set(st.planted || [])].sort();
    const ok = targets.length === planted.length && targets.every((v, i) => v === planted[i]);
    return { passed: ok, ready: planted.length > 0 };
  }

  if (w === 'match_pairs') {
    const pairs = step.pairs || [];
    const matched = st.matched || {};
    const allPaired = pairs.every((p) => matched[p.left] !== undefined);
    const allRight = pairs.every((p) => matched[p.left] === p.right);
    return { passed: allPaired && allRight, ready: allPaired };
  }

  if (w === 'order_steps') {
    const order = Array.isArray(st.order) ? st.order : [];
    const target = step.correctOrder || [];
    const ready = order.length === target.length;
    const ok = ready && order.every((id, i) => id === target[i]);
    return { passed: ok, ready };
  }

  if (w === 'color_mixer') {
    const picked = [...new Set(st.mixed || [])].sort().join('+');
    const mixed = COLOR_MIX_MAP[picked];
    return { passed: Boolean(mixed && mixed.id === step.target), ready: (st.mixed || []).length === 2 };
  }

  if (w === 'mosaic_grid') {
    const cells = st.cells || {};
    const count = Object.values(cells).filter((v) => Boolean(v) && v !== '#FFFFFF').length;
    const min = step.minCells || 6;
    return { passed: count >= min, ready: count > 0 };
  }

  if (w === 'mirror_draw') {
    const painted = st.painted || [];
    return { passed: painted.length >= (step.minPainted || 4), ready: painted.length > 0 };
  }

  if (w === 'predict_experiment') {
    const draws = Number(st.drawCount) || 0;
    const predOk = st.prediction === step.expected;
    return { passed: predOk && draws >= (step.minDraws || 10), ready: Boolean(st.prediction) && draws > 0 };
  }

  if (w === 'ai_shape_trainer') {
    const assign = st.assignments || {};
    const allTrained = (step.trainingItems || []).every((it) => assign[it.id]);
    const allMatch = (step.trainingItems || []).every((it) => assign[it.id] === step.goldTrainLabels[it.id]);
    return { passed: allTrained && allMatch, ready: allTrained };
  }

  if (w === 'ai_ml_gems') {
    const ids = Array.isArray(st.selectedIds) ? st.selectedIds : [];
    const samples = ML_TRAINING_POOL.filter((g) => ids.includes(g.id));
    const model = trainMiniGemClassifier(samples);
    const passed = Boolean(st.tested && model.trained && !model.hasColorBias && samples.length >= 4);
    return { passed, ready: Boolean(st.tested) };
  }

  return { passed: false, ready: false };
}

function buildClockSvg(hour, min) {
  const hAngle = (((hour % 12) + min / 60) * 30 - 90) * (Math.PI / 180);
  const mAngle = (min * 6 - 90) * (Math.PI / 180);
  return `
    <svg viewBox="0 0 200 200" width="176" height="176" style="margin:0 auto;">
      <circle cx="100" cy="100" r="84" fill="#FFFFFF" stroke="#3C3C3C" stroke-width="5" />
      <text x="100" y="34" text-anchor="middle" font-weight="800" font-size="14">12</text>
      <text x="168" y="105" text-anchor="middle" font-weight="800" font-size="14">3</text>
      <text x="100" y="176" text-anchor="middle" font-weight="800" font-size="14">6</text>
      <text x="32" y="105" text-anchor="middle" font-weight="800" font-size="14">9</text>
      <line x1="100" y1="100" x2="${(100 + 44 * Math.cos(hAngle)).toFixed(1)}" y2="${(100 + 44 * Math.sin(hAngle)).toFixed(1)}" stroke="#3C3C3C" stroke-width="6" stroke-linecap="round" />
      <line x1="100" y1="100" x2="${(100 + 64 * Math.cos(mAngle)).toFixed(1)}" y2="${(100 + 64 * Math.sin(mAngle)).toFixed(1)}" stroke="#FF4B8B" stroke-width="4" stroke-linecap="round" />
      <circle cx="100" cy="100" r="6" fill="#FFC800" />
    </svg>
  `;
}

function buildPizzaSvg(denom, selectedSet) {
  const cx = 110;
  const cy = 110;
  const r = 90;
  let paths = '';
  for (let i = 0; i < denom; i += 1) {
    const a1 = (i * 2 * Math.PI) / denom - Math.PI / 2;
    const a2 = ((i + 1) * 2 * Math.PI) / denom - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = (2 * Math.PI) / denom > Math.PI ? 1 : 0;
    const filled = selectedSet.has(i);
    const mid = (a1 + a2) / 2;
    const px = cx + r * 0.56 * Math.cos(mid);
    const py = cy + r * 0.56 * Math.sin(mid);
    paths += `
      <g data-pizza-idx="${i}" role="button" tabindex="0" aria-label="Fetta ${i + 1} di ${denom}" style="cursor:pointer;">
        <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
          fill="${filled ? '#FF9600' : '#FFF4DC'}" stroke="#B86B00" stroke-width="3.5" />
        ${
          filled
            ? `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7.5" fill="#FF4B4B" stroke="#9B1C1C" stroke-width="1.5" />`
            : `<text x="${px.toFixed(1)}" y="${(py + 4).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#B59B7E">+</text>`
        }
      </g>
    `;
  }
  return `<svg viewBox="0 0 220 220" width="212" height="212" style="margin:0 auto;">${paths}</svg>`;
}

export function renderWidget(container, step, st, onUpdate) {
  const w = step.widget;

  // 1. Choice Cards
  if (w === 'choice_cards') {
    container.innerHTML = `
      <div class="choice-grid">
        ${(step.options || []).map((opt) => {
          const active = String(st.selected ?? '') === String(opt.id);
          return `
            <button type="button" class="choice-card ${active ? 'selected' : ''}" data-pick-opt="${escapeHtml(opt.id)}">
              <span>${biText(opt.labelIt, opt.labelZh)}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    container.querySelectorAll('[data-pick-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        st.selected = btn.getAttribute('data-pick-opt');
        onUpdate?.();
      });
    });
    return;
  }

  // 2. Numeric Keypad
  if (w === 'keypad') {
    const val = st.inputValue ?? '';
    container.innerHTML = `
      ${step.displayPrompt ? `<div style="text-align:center;font-family:var(--font-display);font-size:1.35rem;font-weight:700;margin-bottom:10px;">${escapeHtml(step.displayPrompt)}</div>` : ''}
      <div class="keypad-display">${val === '' ? '?' : escapeHtml(val)}</div>
      <div class="keypad-grid">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" class="keypad-key" data-kp="${n}">${n}</button>`).join('')}
        <button type="button" class="keypad-key" data-kp="clear" style="color:var(--duo-red);">C</button>
        <button type="button" class="keypad-key" data-kp="0">0</button>
        <button type="button" class="keypad-key" data-kp="back">⌫</button>
      </div>
    `;
    container.querySelectorAll('[data-kp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-kp');
        let cur = String(st.inputValue ?? '');
        if (k === 'clear') cur = '';
        else if (k === 'back') cur = cur.slice(0, -1);
        else if (cur.length < 6) cur += k;
        st.inputValue = cur;
        onUpdate?.();
      });
    });
    return;
  }

  // 3. Ten Frame
  if (w === 'ten_frame') {
    if (!Array.isArray(st.filled)) st.filled = [];
    const pre = step.prefilled || 0;
    const filledSet = new Set(st.filled);
    const cells = [];
    for (let i = 0; i < 10; i += 1) {
      if (i < pre) {
        cells.push(`<div class="ten-frame-cell filled" style="opacity:0.85;">${step.itemIcon || '🥕'}</div>`);
      } else {
        const active = filledSet.has(i);
        cells.push(`<button type="button" class="ten-frame-cell ${active ? 'filled' : ''}" data-tf="${i}">${active ? (step.itemIcon || '🥕') : '+'}</button>`);
      }
    }
    container.innerHTML = `
      <div class="ten-frame-grid">${cells.join('')}</div>
      <div style="text-align:center;margin-top:10px;font-weight:800;font-size:1.1rem;">
        ${pre} + ${filledSet.size} = <span style="color:var(--duo-orange-edge);">${pre + filledSet.size}</span>
      </div>
    `;
    container.querySelectorAll('[data-tf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-tf'));
        if (filledSet.has(idx)) filledSet.delete(idx);
        else filledSet.add(idx);
        st.filled = [...filledSet];
        onUpdate?.();
      });
    });
    return;
  }

  // 4. Array Builder (Multiplication)
  if (w === 'array_builder') {
    st.rows = Number(st.rows) || 1;
    st.perRow = Number(st.perRow) || 1;
    const rowsHtml = Array.from({ length: st.rows }, () =>
      `<div class="cookie-row">${Array.from({ length: st.perRow }, () => `<span style="font-size:1.5rem;">${step.icon || '🍪'}</span>`).join('')}</div>`
    ).join('');
    container.innerHTML = `
      <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:12px;">
        <div class="duo-panel" style="padding:8px 12px;display:flex;align-items:center;gap:8px;">
          <span style="font-weight:800;font-size:0.86rem;">${biText('Righe', '排数', { inline: true })}:</span>
          <button type="button" class="btn btn-soft btn-sm btn-icon" data-arr="r-">−</button>
          <span style="font-family:var(--font-display);font-size:1.25rem;min-width:24px;text-align:center;">${st.rows}</span>
          <button type="button" class="btn btn-orange btn-sm btn-icon" data-arr="r+">+</button>
        </div>
        <div class="duo-panel" style="padding:8px 12px;display:flex;align-items:center;gap:8px;">
          <span style="font-weight:800;font-size:0.86rem;">${biText('Per riga', '每排', { inline: true })}:</span>
          <button type="button" class="btn btn-soft btn-sm btn-icon" data-arr="c-">−</button>
          <span style="font-family:var(--font-display);font-size:1.25rem;min-width:24px;text-align:center;">${st.perRow}</span>
          <button type="button" class="btn btn-orange btn-sm btn-icon" data-arr="c+">+</button>
        </div>
      </div>
      <div class="cookie-tray">${rowsHtml}</div>
      <div style="text-align:center;margin-top:8px;font-family:var(--font-display);font-size:1.25rem;font-weight:700;">
        ${st.rows} × ${st.perRow} = ${st.rows * st.perRow}
      </div>
    `;
    container.querySelectorAll('[data-arr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = btn.getAttribute('data-arr');
        if (a === 'r+') st.rows = Math.min(9, st.rows + 1);
        if (a === 'r-') st.rows = Math.max(1, st.rows - 1);
        if (a === 'c+') st.perRow = Math.min(9, st.perRow + 1);
        if (a === 'c-') st.perRow = Math.max(1, st.perRow - 1);
        onUpdate?.();
      });
    });
    return;
  }

  // 5. Place Value Tray (h / da / u)
  if (w === 'place_value') {
    st.h = Number(st.h) || 0;
    st.da = Number(st.da) || 0;
    st.u = Number(st.u) || 0;
    const total = st.h * 100 + st.da * 10 + st.u;
    const cols = [
      { key: 'h', label: 'h (100)', col: 'var(--duo-orange)', icon: '🟧' },
      { key: 'da', label: 'da (10)', col: 'var(--duo-blue)', icon: '🟦' },
      { key: 'u', label: 'u (1)', col: 'var(--duo-green)', icon: '🟩' }
    ];
    container.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
        ${cols.map((c) => `
          <div class="duo-panel" style="text-align:center;">
            <div style="font-weight:800;font-size:0.85rem;color:${c.col};">${c.label}</div>
            <div style="font-family:var(--font-display);font-size:2rem;margin:6px 0;">${st[c.key]}</div>
            <div style="display:flex;justify-content:center;gap:6px;">
              <button type="button" class="btn btn-soft btn-sm btn-icon" data-pv="${c.key}-">−</button>
              <button type="button" class="btn btn-sky btn-sm btn-icon" data-pv="${c.key}+">+</button>
            </div>
            <div style="margin-top:8px;min-height:24px;font-size:0.9rem;">${c.icon.repeat(st[c.key])}</div>
          </div>
        `).join('')}
      </div>
      <div style="text-align:center;margin-top:12px;font-family:var(--font-display);font-size:1.5rem;font-weight:700;">
        = ${total}
      </div>
    `;
    container.querySelectorAll('[data-pv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const op = btn.getAttribute('data-pv');
        const k = op.slice(0, -1);
        const dir = op.slice(-1);
        st[k] = dir === '+' ? Math.min(9, (st[k] || 0) + 1) : Math.max(0, (st[k] || 0) - 1);
        onUpdate?.();
      });
    });
    return;
  }

  // 6. Clickable SVG Pizza Fraction
  if (w === 'pizza_fraction') {
    if (!Number.isFinite(st.denominator)) st.denominator = 2;
    if (!Array.isArray(st.selectedIndices)) st.selectedIndices = [];
    const selectedSet = new Set(st.selectedIndices.filter((i) => i < st.denominator));
    container.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:10px;">
        ${[2, 3, 4, 5, 6, 8].map((d) => `
          <button type="button" class="btn btn-sm ${st.denominator === d ? 'btn-orange' : 'btn-soft'}" data-pden="${d}">
            ${d} ${biText('fette', '份', { inline: true })}
          </button>
        `).join('')}
      </div>
      ${buildPizzaSvg(st.denominator, selectedSet)}
      <div style="text-align:center;margin-top:8px;font-family:var(--font-display);font-size:1.7rem;font-weight:700;">
        ${selectedSet.size} / ${st.denominator}
      </div>
    `;
    container.querySelectorAll('[data-pden]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = Number(btn.getAttribute('data-pden'));
        st.denominator = d;
        st.selectedIndices = st.selectedIndices.filter((i) => i < d);
        onUpdate?.();
      });
    });
    container.querySelectorAll('[data-pizza-idx]').forEach((g) => {
      const toggle = () => {
        const idx = Number(g.getAttribute('data-pizza-idx'));
        if (selectedSet.has(idx)) selectedSet.delete(idx);
        else selectedSet.add(idx);
        st.selectedIndices = [...selectedSet].sort((a, b) => a - b);
        onUpdate?.();
      };
      g.addEventListener('click', toggle);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
    return;
  }

  // 7. Euro Change Coin Tray (includes 5c for Grade 4 decimals!)
  if (w === 'euro_tray') {
    if (!Array.isArray(st.coins)) st.coins = [];
    const totalCents = st.coins.reduce((a, b) => a + b, 0);
    const fmt = (c) => `€${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
    const defs = [
      { c: 200, l: '€2' }, { c: 100, l: '€1' }, { c: 50, l: '50c' },
      { c: 20, l: '20c' }, { c: 10, l: '10c' }, { c: 5, l: '5c' }
    ];
    container.innerHTML = `
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:10px;">
        <span class="badge badge-sky">Prezzo: ${fmt(step.priceCents)}</span>
        <span class="badge badge-sage">Pagato: ${fmt(step.paidCents)}</span>
        <span class="badge badge-honey">Resto: ${fmt(totalCents)}</span>
      </div>
      <div class="cookie-tray" style="flex-direction:row;flex-wrap:wrap;min-height:74px;margin-bottom:12px;">
        ${st.coins.length
          ? st.coins.map((c, idx) => `<button type="button" class="badge badge-honey" data-rmcoin="${idx}" style="font-size:0.95rem;padding:6px 10px;">🪙 ${c >= 100 ? `€${c / 100}` : `${c}c`} ✕</button>`).join('')
          : `<span style="color:var(--ink-muted);font-weight:700;">${biText('Vassoio vuoto… tocca le monete!', '托盘空空的…点击硬币找零！', { inline: true })}</span>`}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
        ${defs.map((d) => `<button type="button" class="btn btn-honey btn-sm" data-addcoin="${d.c}" style="border-radius:999px;min-width:58px;">+${d.l}</button>`).join('')}
        <button type="button" class="btn btn-soft btn-sm" data-clrcoin="1">🧹</button>
      </div>
    `;
    container.querySelectorAll('[data-addcoin]').forEach((b) => b.addEventListener('click', () => {
      st.coins.push(Number(b.getAttribute('data-addcoin'))); onUpdate?.();
    }));
    container.querySelectorAll('[data-rmcoin]').forEach((b) => b.addEventListener('click', () => {
      st.coins.splice(Number(b.getAttribute('data-rmcoin')), 1); onUpdate?.();
    }));
    container.querySelector('[data-clrcoin]')?.addEventListener('click', () => { st.coins = []; onUpdate?.(); });
    return;
  }

  // 8. Clock Dial
  if (w === 'clock_dial') {
    st.addedMinutes = Number(st.addedMinutes) || 0;
    const tot = (step.startHour || 9) * 60 + (step.startMin || 0) + st.addedMinutes;
    const h = Math.floor(tot / 60) % 24;
    const m = tot % 60;
    const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    container.innerHTML = `
      <div style="text-align:center;">
        ${buildClockSvg(h, m)}
        <div class="hud-stat" style="margin:8px auto;font-size:1.3rem;">🕒 ${timeStr} <span class="badge badge-honey">+${st.addedMinutes}m</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px;">
          ${[5, 15, 30, 60].map((v) => `<button type="button" class="btn btn-honey btn-sm" data-addmin="${v}">+${v === 60 ? '1 ora' : `${v}m`}</button>`).join('')}
          <button type="button" class="btn btn-soft btn-sm" data-rstmin="1">↺</button>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-addmin]').forEach((b) => b.addEventListener('click', () => {
      st.addedMinutes += Number(b.getAttribute('data-addmin')); onUpdate?.();
    }));
    container.querySelector('[data-rstmin]')?.addEventListener('click', () => { st.addedMinutes = 0; onUpdate?.(); });
    return;
  }

  // 9. 6×6 Coordinate / Symmetry / Area Grid Tap
  if (w === 'grid_tap') {
    if (!Array.isArray(st.planted)) st.planted = [];
    const plantedSet = new Set(st.planted);
    const fixedSet = new Set(step.initialFlowers || []);
    let cells = '';
    for (let y = 5; y >= 0; y -= 1) {
      for (let x = 0; x < 6; x += 1) {
        const key = `${x},${y}`;
        const isFixed = fixedSet.has(key);
        const isActive = plantedSet.has(key);
        const axisCls = step.showSymmetryAxis && x === 2 ? 'axis-edge' : '';
        cells += `
          <button type="button" class="coord-cell ${isActive ? 'active' : ''} ${axisCls}"
            data-gcell="${key}" aria-label="X:${x + 1}, Y:${y + 1}" ${isFixed ? 'disabled' : ''}>
            ${isFixed ? '🌸' : isActive ? '🌷' : ''}
          </button>
        `;
      }
    }
    container.innerHTML = `
      <div style="text-align:center;">
        <div class="coord-grid-wrap">${cells}</div>
        <div style="font-size:0.8rem;color:var(--ink-muted);font-weight:700;margin-top:6px;">
          X → (1..6) · Y ↑ (1..6) · ${plantedSet.size} ${biText('caselle selezionate', '格已选', { inline: true })}
        </div>
      </div>
    `;
    container.querySelectorAll('[data-gcell]').forEach((b) => {
      b.addEventListener('click', () => {
        const k = b.getAttribute('data-gcell');
        if (plantedSet.has(k)) plantedSet.delete(k);
        else plantedSet.add(k);
        st.planted = [...plantedSet];
        onUpdate?.();
      });
    });
    return;
  }

  // 10. Two-Column Match Pairs
  if (w === 'match_pairs') {
    const pairs = step.pairs || [];
    if (!st.matched) st.matched = {};
    if (!st.rightOrder) {
      // Deterministic gentle shuffle
      st.rightOrder = pairs.map((p) => p.right).sort((a, b) => a.localeCompare(b));
      if (st.rightOrder.every((r, i) => r === pairs[i].right) && st.rightOrder.length > 1) {
        st.rightOrder = [...st.rightOrder.slice(1), st.rightOrder[0]];
      }
    }
    const usedRights = new Set(Object.values(st.matched));
    container.innerHTML = `
      <div class="match-grid">
        <div class="match-col">
          ${pairs.map((p) => {
            const isSel = st.activeLeft === p.left;
            const isPaired = st.matched[p.left] !== undefined;
            return `<button type="button" class="match-tile ${isSel ? 'selected' : ''} ${isPaired ? 'paired' : ''}" data-ml="${escapeHtml(p.left)}">${escapeHtml(p.left)}${isPaired ? ' ✓' : ''}</button>`;
          }).join('')}
        </div>
        <div class="match-col">
          ${st.rightOrder.map((r) => {
            const isPaired = usedRights.has(r);
            return `<button type="button" class="match-tile ${isPaired ? 'paired' : ''}" data-mr="${escapeHtml(r)}" ${isPaired ? 'disabled' : ''}>${escapeHtml(r)}</button>`;
          }).join('')}
        </div>
      </div>
      <div style="text-align:center;margin-top:10px;">
        <button type="button" class="btn btn-soft btn-sm" data-mrst="1">↺ ${biText('Ricomincia coppie', '重新配对', { inline: true })}</button>
      </div>
    `;
    container.querySelectorAll('[data-ml]').forEach((b) => {
      b.addEventListener('click', () => {
        const lv = b.getAttribute('data-ml');
        if (st.matched[lv]) delete st.matched[lv];
        st.activeLeft = lv;
        onUpdate?.();
      });
    });
    container.querySelectorAll('[data-mr]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!st.activeLeft) return;
        st.matched[st.activeLeft] = b.getAttribute('data-mr');
        st.activeLeft = null;
        onUpdate?.();
      });
    });
    container.querySelector('[data-mrst]')?.addEventListener('click', () => {
      st.matched = {}; st.activeLeft = null; onUpdate?.();
    });
    return;
  }

  // 11. Tap-to-Order Sequencing
  if (w === 'order_steps') {
    if (!Array.isArray(st.order)) st.order = [];
    const items = step.items || [];
    if (!st.shuffled) {
      st.shuffled = [...items].reverse();
    }
    container.innerHTML = `
      <div class="order-list">
        ${st.shuffled.map((it) => {
          const idx = st.order.indexOf(it.id);
          return `
            <button type="button" class="order-tile ${idx >= 0 ? 'picked' : ''}" data-ord="${escapeHtml(it.id)}">
              <span class="order-num">${idx >= 0 ? idx + 1 : '·'}</span>
              <span>${biText(it.labelIt, it.labelZh)}</span>
            </button>
          `;
        }).join('')}
      </div>
      <div style="text-align:center;margin-top:8px;">
        <button type="button" class="btn btn-soft btn-sm" data-ordrst="1">↺ ${biText('Azzera ordine', '重排顺序', { inline: true })}</button>
      </div>
    `;
    container.querySelectorAll('[data-ord]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.getAttribute('data-ord');
        const idx = st.order.indexOf(id);
        if (idx >= 0) st.order.splice(idx, 1);
        else st.order.push(id);
        onUpdate?.();
      });
    });
    container.querySelector('[data-ordrst]')?.addEventListener('click', () => { st.order = []; onUpdate?.(); });
    return;
  }

  // 12. Color Mixer Beaker Lab (Arte)
  if (w === 'color_mixer') {
    if (!Array.isArray(st.mixed)) st.mixed = [];
    const key = [...st.mixed].sort().join('+');
    const result = COLOR_MIX_MAP[key];
    const beakerBg = result ? result.hex : st.mixed.length === 1 ? SWATCH_HEX[st.mixed[0]]?.hex || '#F2F5F8' : '#F2F5F8';
    const beakerTxt = result ? biText(result.labelIt, result.labelZh, { inline: true }) : st.mixed.length === 1 ? '+ ?' : '? + ?';
    container.innerHTML = `
      <div style="text-align:center;">
        <div class="mixer-beaker" style="background:${beakerBg};color:${result || st.mixed[0] === 'red' || st.mixed[0] === 'blue' ? '#FFFFFF' : '#3C3C3C'};">
          ${beakerTxt}
        </div>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
          ${(step.palette || ['red', 'yellow', 'blue']).map((c) => {
            const info = SWATCH_HEX[c];
            const active = st.mixed.includes(c);
            return `<button type="button" class="swatch-btn ${info.dark ? 'light-text-dark' : ''} ${active ? 'selected' : ''}" data-mix="${c}" style="background:${info.hex};">${biText(info.it, info.zh, { inline: true })}</button>`;
          }).join('')}
        </div>
        <button type="button" class="btn btn-soft btn-sm" style="margin-top:10px;" data-mixclr="1">↺ ${biText('Svuota becher', '倒空重调', { inline: true })}</button>
      </div>
    `;
    container.querySelectorAll('[data-mix]').forEach((b) => {
      b.addEventListener('click', () => {
        const c = b.getAttribute('data-mix');
        if (st.mixed.includes(c)) st.mixed = st.mixed.filter((x) => x !== c);
        else if (st.mixed.length < 2) st.mixed.push(c);
        else st.mixed = [st.mixed[1], c];
        onUpdate?.();
      });
    });
    container.querySelector('[data-mixclr]')?.addEventListener('click', () => { st.mixed = []; onUpdate?.(); });
    return;
  }

  // 13. 6×6 Mosaic Pixel Studio (Arte)
  if (w === 'mosaic_grid') {
    if (!st.cells) st.cells = {};
    const palette = step.presetColors || ['#FF4B4B', '#FFC800', '#1CB0F6', '#58CC02'];
    if (!st.activeColor) st.activeColor = palette[0];
    const count = Object.values(st.cells).filter((v) => v && v !== '#FFFFFF').length;
    let html = '';
    for (let i = 0; i < 36; i += 1) {
      const col = st.cells[i] || '#FFFFFF';
      html += `<button type="button" class="mosaic-cell" data-mos="${i}" style="background:${col};" aria-label="Tessera ${i + 1}"></button>`;
    }
    container.innerHTML = `
      <div style="text-align:center;">
        <div style="display:flex;gap:8px;justify-content:center;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
          ${palette.map((hex) => `<button type="button" class="color-dot ${st.activeColor === hex ? 'active' : ''}" data-mpal="${hex}" style="background:${hex};"></button>`).join('')}
          <span class="badge badge-coral">${count} / ${step.minCells || 6}</span>
        </div>
        <div class="mosaic-grid-wrap">${html}</div>
      </div>
    `;
    container.querySelectorAll('[data-mpal]').forEach((b) => b.addEventListener('click', () => {
      st.activeColor = b.getAttribute('data-mpal'); onUpdate?.();
    }));
    container.querySelectorAll('[data-mos]').forEach((b) => b.addEventListener('click', () => {
      const idx = b.getAttribute('data-mos');
      st.cells[idx] = st.cells[idx] === st.activeColor ? '#FFFFFF' : st.activeColor;
      onUpdate?.();
    }));
    return;
  }

  // 14. Mirror Symmetry Draw (Arte)
  if (w === 'mirror_draw') {
    if (!Array.isArray(st.painted)) st.painted = [];
    const set = new Set(st.painted);
    const col = step.color || '#FF4B8B';
    let html = '';
    for (let y = 0; y < 6; y += 1) {
      for (let x = 0; x < 6; x += 1) {
        const isLeft = x < 3;
        const mirrorKey = `${5 - x},${y}`;
        const key = `${x},${y}`;
        const filled = isLeft ? set.has(key) : set.has(mirrorKey);
        const axisCls = x === 2 ? 'axis-edge' : '';
        html += `<button type="button" class="coord-cell ${axisCls}" data-mir="${key}" style="background:${filled ? col : '#FFFFFF'};" ${!isLeft ? 'disabled' : ''}></button>`;
      }
    }
    container.innerHTML = `
      <div style="text-align:center;">
        <div class="coord-grid-wrap" style="background:#FFF0F5;border-color:#FFB4CE;">${html}</div>
        <div style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);margin-top:6px;">
          ${biText('Tocca la metà SINISTRA per creare lo specchio!', '点击左半边格子，右边自动镜像！', { inline: true })} (${set.size}/${step.minPainted || 4})
        </div>
      </div>
    `;
    container.querySelectorAll('[data-mir]').forEach((b) => b.addEventListener('click', () => {
      const k = b.getAttribute('data-mir');
      if (set.has(k)) set.delete(k);
      else set.add(k);
      st.painted = [...set];
      onUpdate?.();
    }));
    return;
  }

  // 15. Probability Marble Experiment
  if (w === 'predict_experiment') {
    if (!st.counts) st.counts = { gold: 0, blue: 0, coral: 0 };
    if (!Number.isFinite(st.drawCount)) st.drawCount = 0;
    const jar = step.jar || { gold: 3, blue: 3, coral: 0 };
    const bag = [
      ...Array(jar.gold || 0).fill('gold'),
      ...Array(jar.blue || 0).fill('blue'),
      ...Array(jar.coral || 0).fill('coral')
    ];
    const marbles = [
      ...Array(jar.gold || 0).fill('🟡'),
      ...Array(jar.blue || 0).fill('🔵'),
      ...Array(jar.coral || 0).fill('🔴')
    ].join(' ');
    const tot = Math.max(1, st.drawCount);
    container.innerHTML = `
      <div style="text-align:center;font-size:1.7rem;padding:10px;background:#FFFFFF;border:2px solid var(--border-light);border-radius:16px;margin-bottom:10px;">${marbles}</div>
      <div class="choice-grid" style="margin-bottom:10px;">
        ${[
          { id: 'certo', it: '🌟 CERTO (100%)', zh: '🌟 必然' },
          { id: 'possibile', it: '🎲 POSSIBILE', zh: '🎲 可能' },
          { id: 'impossibile', it: '🚫 IMPOSSIBILE', zh: '🚫 不可能' }
        ].map((p) => `<button type="button" class="choice-card ${st.prediction === p.id ? 'selected' : ''}" data-ppred="${p.id}">${biText(p.it, p.zh, { inline: true })}</button>`).join('')}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;align-items:center;margin-bottom:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-honey btn-sm" data-pdraw="10">⚡ ${biText('Estrai 10!', '抽 10 次！', { inline: true })}</button>
        <span class="badge badge-lav">${st.drawCount} / ${step.minDraws || 10}</span>
      </div>
      ${['gold', 'blue', 'coral'].map((k) => {
        const col = k === 'gold' ? '#FFC800' : k === 'blue' ? '#1CB0F6' : '#FF4B4B';
        const cnt = st.counts[k] || 0;
        return `<div style="margin-bottom:6px;font-size:0.8rem;font-weight:800;">
          <div style="display:flex;justify-content:space-between;"><span>${k.toUpperCase()}</span><span>${cnt}</span></div>
          <div class="mini-progress-track" style="height:10px;"><div class="mini-progress-fill" style="width:${Math.round((cnt / tot) * 100)}%;background:${col};"></div></div>
        </div>`;
      }).join('')}
    `;
    container.querySelectorAll('[data-ppred]').forEach((b) => b.addEventListener('click', () => {
      st.prediction = b.getAttribute('data-ppred'); onUpdate?.();
    }));
    container.querySelector('[data-pdraw]')?.addEventListener('click', () => {
      for (let i = 0; i < 10; i += 1) {
        const pick = bag[Math.floor(Math.random() * bag.length)];
        st.counts[pick] = (st.counts[pick] || 0) + 1;
        st.drawCount += 1;
      }
      onUpdate?.();
    });
    return;
  }

  // 16. Teach-AI Shape Trainer
  if (w === 'ai_shape_trainer') {
    if (!st.assignments) st.assignments = {};
    const shapeSvg = (sides, col) => {
      if (sides === 3) return `<svg viewBox="0 0 60 60" width="48" height="48"><polygon points="30,6 54,50 6,50" fill="${col}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
      if (sides === 4) return `<svg viewBox="0 0 60 60" width="48" height="48"><rect x="10" y="10" width="40" height="40" rx="4" fill="${col}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
      return `<svg viewBox="0 0 60 60" width="48" height="48"><polygon points="30,5 52,17 52,43 30,55 8,43 8,17" fill="${col}" stroke="#3C3C3C" stroke-width="3"/></svg>`;
    };
    container.innerHTML = `
      <div class="cards-grid-2">
        ${(step.trainingItems || []).map((it) => `
          <div class="gem-card">
            ${shapeSvg(it.sides, it.color)}
            <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;">
              ${(step.labels || []).map((lb) => `<button type="button" class="btn btn-sm ${st.assignments[it.id] === lb ? 'btn-sky' : 'btn-soft'}" data-aitrain="${it.id}|${lb}" style="font-size:0.75rem;min-height:32px;padding:3px 8px;">${lb}</button>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    container.querySelectorAll('[data-aitrain]').forEach((b) => b.addEventListener('click', () => {
      const [id, lb] = b.getAttribute('data-aitrain').split('|');
      st.assignments[id] = lb;
      onUpdate?.();
    }));
    return;
  }

  // 17. Teach-AI Gem Bias ML Lab
  if (w === 'ai_ml_gems') {
    if (!Array.isArray(st.selectedIds)) st.selectedIds = ['g1', 'g2'];
    const set = new Set(st.selectedIds);
    const model = st.tested ? trainMiniGemClassifier(ML_TRAINING_POOL.filter((g) => set.has(g.id))) : null;
    container.innerHTML = `
      <div class="gem-grid" style="margin-bottom:10px;">
        ${ML_TRAINING_POOL.map((g) => {
          const picked = set.has(g.id);
          return `<button type="button" class="gem-card" data-mlg="${g.id}" style="${picked ? 'border-color:var(--duo-green);background:var(--duo-green-pale);' : ''}">
            ${gemSvg(g.shape, g.color)}
            <span class="badge ${g.label === 'magic' ? 'badge-honey' : 'badge-soft'}">${g.label === 'magic' ? '✨ Magica' : 'Normale'} · ${g.sides}</span>
          </button>`;
        }).join('')}
      </div>
      <button type="button" class="btn btn-purple" data-mltest="1" style="width:100%;margin-bottom:10px;">
        🧠 ${biText('Allena e Testa l’IA!', '训练 AI 并检验！', { inline: true })}
      </button>
      ${model ? `<div class="duo-panel" style="background:${model.hasColorBias ? 'var(--duo-orange-soft)' : 'var(--duo-green-pale)'};font-weight:800;">
        ${biText(model.summaryIt, model.summaryZh)}
      </div>` : ''}
    `;
    container.querySelectorAll('[data-mlg]').forEach((b) => b.addEventListener('click', () => {
      const id = b.getAttribute('data-mlg');
      if (set.has(id)) set.delete(id);
      else set.add(id);
      st.selectedIds = [...set];
      st.tested = false;
      onUpdate?.();
    }));
    container.querySelector('[data-mltest]')?.addEventListener('click', () => {
      st.tested = true;
      onUpdate?.();
    });
  }
}
