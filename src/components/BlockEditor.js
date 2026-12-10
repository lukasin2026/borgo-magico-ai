import { biText, t, getLang, escapeHtml } from '../i18n.js';
import { playSfx } from '../audio.js';

let uidSeq = 1;
function nextUid() {
  uidSeq += 1;
  return `blk_${Date.now().toString(36)}_${uidSeq}`;
}

/**
 * Summarize program AST for learning telemetry.
 */
export function summarizeBlockAst(blocks = []) {
  let blockCount = 0;
  let usedLoop = false;
  let usedCondition = false;
  const types = new Set();

  function walk(list) {
    for (const b of list) {
      blockCount += 1;
      types.add(b.type);
      if (b.type === 'repeat' || b.isContainer) usedLoop = true;
      if (String(b.type).startsWith('if_') || b.cat === 'logic') usedCondition = true;
      if (Array.isArray(b.children) && b.children.length) walk(b.children);
    }
  }
  walk(blocks);
  return {
    blockCount,
    usedLoop,
    usedCondition,
    uniqueTypes: [...types]
  };
}

/**
 * Touch-first Scratch-style Visual Block Editor
 * Supports 1-tap add, Pointer Events drag-and-drop, nested loop container,
 * accessible ↑/↓/× buttons, and tap-stepper parameter pills.
 */
export function createBlockEditor({
  mountEl,
  palette = [],
  initialProgram = [],
  onRun,
  onHint,
  onEdit,
  onProgramChange
}) {
  let program = structuredClone(initialProgram);
  let activeLoopId = null;
  let running = false;
  let activeRunningBlockId = null;
  let dragState = null;

  const paletteMap = Object.fromEntries(palette.map((p) => [p.type, p]));

  function notifyEdit(kind) {
    if (onEdit) onEdit(kind, program);
    if (onProgramChange) onProgramChange(program);
  }

  function instantiateBlock(def) {
    const params = {};
    for (const p of def.params || []) {
      params[p.key] = p.default;
    }
    return {
      id: nextUid(),
      type: def.type,
      cat: def.cat,
      isContainer: Boolean(def.isContainer),
      params,
      children: def.isContainer ? [] : undefined
    };
  }

  function addBlock(def, targetLoopId = activeLoopId) {
    if (running) return;
    const node = instantiateBlock(def);
    if (targetLoopId && !node.isContainer) {
      const loopNode = program.find((b) => b.id === targetLoopId && b.isContainer);
      if (loopNode) {
        loopNode.children = loopNode.children || [];
        loopNode.children.push(node);
        playSfx('snap');
        notifyEdit('add_inside_loop');
        render();
        return;
      }
    }
    program.push(node);
    if (node.isContainer) {
      activeLoopId = node.id;
    }
    playSfx('snap');
    notifyEdit('add');
    render();
  }

  function findListAndIndex(id, list = program) {
    for (let i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return { list, index: i, parent: null };
      if (Array.isArray(list[i].children)) {
        const subIdx = list[i].children.findIndex((c) => c.id === id);
        if (subIdx !== -1) return { list: list[i].children, index: subIdx, parent: list[i] };
      }
    }
    return null;
  }

  function moveBlock(id, dir) {
    if (running) return;
    const found = findListAndIndex(id);
    if (!found) return;
    const { list, index } = found;
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= list.length) return;
    const [item] = list.splice(index, 1);
    list.splice(nextIdx, 0, item);
    playSfx('pop');
    notifyEdit('reorder');
    render();
  }

  function removeBlock(id) {
    if (running) return;
    const found = findListAndIndex(id);
    if (!found) return;
    found.list.splice(found.index, 1);
    if (activeLoopId === id) activeLoopId = null;
    playSfx('pop');
    notifyEdit('delete');
    render();
  }

  function openParamPicker(block, paramDef) {
    if (running) return;
    playSfx('pop');
    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;

    const currentVal = block.params[paramDef.key];
    let chipsHtml = '';
    if (Array.isArray(paramDef.options)) {
      chipsHtml = paramDef.options
        .map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const label = typeof opt === 'object'
            ? (getLang() === 'zh' ? opt.labelZh : opt.labelIt)
            : String(opt);
          const sel = String(val) === String(currentVal) ? 'selected' : '';
          return `<button type="button" class="param-chip ${sel}" data-val="${escapeHtml(val)}">${escapeHtml(label)}</button>`;
        })
        .join('');
    } else {
      const min = paramDef.min ?? 1;
      const max = paramDef.max ?? 12;
      const step = paramDef.step ?? 1;
      const vals = [];
      for (let v = min; v <= max; v += step) vals.push(v);
      chipsHtml = vals
        .map((v) => {
          const sel = Number(v) === Number(currentVal) ? 'selected' : '';
          return `<button type="button" class="param-chip ${sel}" data-val="${v}">${v}</button>`;
        })
        .join('');
    }

    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="param-backdrop">
        <div class="modal-card" style="max-width:420px;text-align:center;">
          <h3>${escapeHtml(t('chooseValue'))}</h3>
          <div class="param-chips-grid">${chipsHtml}</div>
          <button type="button" class="btn btn-soft btn-sm" id="param-close-btn">${escapeHtml(t('closeBtn'))}</button>
        </div>
      </div>
    `;

    modalRoot.querySelectorAll('.param-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.getAttribute('data-val');
        const parsed = Array.isArray(paramDef.options) && typeof paramDef.options[0] === 'object'
          ? (typeof paramDef.options[0].value === 'number' ? Number(raw) : raw)
          : (typeof paramDef.default === 'number' ? Number(raw) : raw);
        block.params[paramDef.key] = parsed;
        modalRoot.innerHTML = '';
        playSfx('snap');
        notifyEdit('param_change');
        render();
      });
    });

    const close = () => { modalRoot.innerHTML = ''; };
    modalRoot.querySelector('#param-close-btn').addEventListener('click', close);
    modalRoot.querySelector('#param-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'param-backdrop') close();
    });
  }

  function renderBlockLabel(def, params, interactive = false, blockInstance = null) {
    const lang = getLang();
    let tpl = lang === 'zh' ? def.labelZh : def.labelIt;
    if (lang === 'both') {
      tpl = `${def.labelIt} <span class="bi-sub" style="color:inherit;opacity:0.86;">(${def.labelZh})</span>`;
    }
    return tpl.replace(/\{(\w+)\}/g, (_, key) => {
      const pDef = (def.params || []).find((p) => p.key === key);
      let displayVal = params?.[key] ?? pDef?.default ?? '';
      if (pDef && Array.isArray(pDef.options) && typeof pDef.options[0] === 'object') {
        const match = pDef.options.find((o) => String(o.value) === String(displayVal));
        if (match) displayVal = lang === 'zh' ? match.labelZh : match.labelIt;
      }
      if (!interactive) {
        return `<span class="param-pill" style="pointer-events:none;min-height:26px;min-width:28px;font-size:0.85rem;">${escapeHtml(displayVal)}</span>`;
      }
      return `<button type="button" class="param-pill" data-param-key="${escapeHtml(key)}" data-block-id="${escapeHtml(blockInstance.id)}">${escapeHtml(displayVal)}</button>`;
    });
  }

  function renderPlacedBlock(block, list, idx) {
    const def = paletteMap[block.type];
    if (!def) return '';
    const runningCls = activeRunningBlockId === block.id ? 'is-running' : '';
    const controls = `
      <div class="block-controls">
        <button type="button" class="blk-mini-btn" data-act="up" data-id="${block.id}" ${idx === 0 || running ? 'disabled' : ''} aria-label="Move up">↑</button>
        <button type="button" class="blk-mini-btn" data-act="down" data-id="${block.id}" ${idx === list.length - 1 || running ? 'disabled' : ''} aria-label="Move down">↓</button>
        <button type="button" class="blk-mini-btn" data-act="del" data-id="${block.id}" ${running ? 'disabled' : ''} aria-label="Remove">×</button>
      </div>
    `;

    if (block.isContainer) {
      const isTarget = activeLoopId === block.id;
      const childrenHtml = (block.children || []).length
        ? block.children.map((ch, cIdx) => renderPlacedBlock(ch, block.children, cIdx)).join('')
        : `<div style="font-size:0.85rem;color:var(--ink-muted);padding:6px 4px;">${escapeHtml(t('insideLoopHint'))}</div>`;

      return `
        <div class="loop-container ${isTarget ? 'active-target' : ''}" data-loop-id="${block.id}">
          <div class="workspace-row">
            <div class="code-block ${runningCls}" data-cat="${def.cat}" data-placed-id="${block.id}">
              <span>${renderBlockLabel(def, block.params, true, block)}</span>
            </div>
            <div class="block-controls">
              <button type="button" class="btn btn-sm ${isTarget ? 'btn-honey' : 'btn-soft'}" data-act="targetLoop" data-id="${block.id}" style="min-height:34px;padding:2px 10px;font-size:0.78rem;">
                ${isTarget ? '✓ +' : '+'}
              </button>
              ${controls}
            </div>
          </div>
          <div class="loop-children" data-loop-drop="${block.id}">
            ${childrenHtml}
          </div>
        </div>
      `;
    }

    return `
      <div class="workspace-row">
        <div class="code-block ${runningCls}" data-cat="${def.cat}" data-placed-id="${block.id}" style="flex:1;justify-content:space-between;">
          <span>${renderBlockLabel(def, block.params, true, block)}</span>
        </div>
        ${controls}
      </div>
    `;
  }

  function setupPointerDrag() {
    mountEl.querySelectorAll('[data-palette-type]').forEach((el) => {
      el.addEventListener('pointerdown', (e) => {
        if (running) return;
        if (e.button !== undefined && e.button !== 0) return;
        const type = el.getAttribute('data-palette-type');
        const def = paletteMap[type];
        if (!def) return;

        const startX = e.clientX;
        const startY = e.clientY;
        let dragging = false;
        let ghost = null;

        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          if (!dragging && Math.hypot(dx, dy) > 9) {
            dragging = true;
            ghost = el.cloneNode(true);
            ghost.classList.add('drag-ghost');
            document.body.appendChild(ghost);
          }
          if (dragging && ghost) {
            ghost.style.left = `${ev.clientX}px`;
            ghost.style.top = `${ev.clientY}px`;
            const wsEl = mountEl.querySelector('.workspace-area');
            if (wsEl) {
              const rect = wsEl.getBoundingClientRect();
              const over = ev.clientX >= rect.left && ev.clientX <= rect.right && ev.clientY >= rect.top && ev.clientY <= rect.bottom;
              wsEl.classList.toggle('drop-hover', over);
            }
          }
        };

        const onUp = (ev) => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          const wsEl = mountEl.querySelector('.workspace-area');
          if (wsEl) wsEl.classList.remove('drop-hover');
          if (ghost) ghost.remove();

          if (!dragging) {
            // Simple 1-tap add
            addBlock(def);
            return;
          }

          // Check if dropped inside a loop container or workspace
          const targetEl = document.elementFromPoint(ev.clientX, ev.clientY);
          const loopEl = targetEl?.closest?.('[data-loop-id]');
          if (loopEl && !def.isContainer) {
            addBlock(def, loopEl.getAttribute('data-loop-id'));
          } else if (targetEl?.closest?.('.workspace-area')) {
            addBlock(def, null);
          }
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    });
  }

  function render() {
    const paletteHtml = palette
      .map((def) => {
        const defaults = {};
        for (const p of def.params || []) defaults[p.key] = p.default;
        return `
          <button type="button" class="code-block" data-cat="${def.cat}" data-palette-type="${def.type}" ${running ? 'disabled' : ''}>
            <span>${renderBlockLabel(def, defaults, false)}</span>
          </button>
        `;
      })
      .join('');

    const workspaceHtml = program.length
      ? program.map((b, i) => renderPlacedBlock(b, program, i)).join('')
      : `<div style="text-align:center;color:var(--ink-muted);padding:34px 12px;font-weight:600;">${escapeHtml(t('workspaceEmpty'))}</div>`;

    mountEl.innerHTML = `
      <div class="palette-box">
        <div style="font-weight:800;font-size:0.9rem;color:var(--ink-muted);">${escapeHtml(t('paletteHeader'))}</div>
        <div class="palette-grid">${paletteHtml}</div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
        <div style="font-weight:800;font-size:0.92rem;">${escapeHtml(t('workspaceHeader'))}</div>
        <span class="badge badge-honey">${program.length} ${program.length === 1 ? 'blocco' : 'blocchi'}</span>
      </div>

      <div class="workspace-area" id="block-workspace-area">
        ${workspaceHtml}
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
        <button type="button" class="btn btn-primary" id="blk-run-btn" style="flex:1;min-width:170px;" ${running || program.length === 0 ? 'disabled' : ''}>
          ▶ ${escapeHtml(running ? t('runningBtn') : t('runBtn'))}
        </button>
        <button type="button" class="btn btn-soft" id="blk-clear-btn" ${running || program.length === 0 ? 'disabled' : ''}>
          🔄 ${escapeHtml(t('clearBtn'))}
        </button>
        <button type="button" class="btn btn-honey" id="blk-hint-btn" ${running ? 'disabled' : ''}>
          💡 ${escapeHtml(t('hintBtn'))}
        </button>
      </div>
    `;

    // Wire events
    setupPointerDrag();

    mountEl.querySelectorAll('[data-param-key]').forEach((pill) => {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        const blkId = pill.getAttribute('data-block-id');
        const pKey = pill.getAttribute('data-param-key');
        const found = findListAndIndex(blkId);
        if (!found) return;
        const blk = found.list[found.index];
        const def = paletteMap[blk.type];
        const pDef = (def?.params || []).find((p) => p.key === pKey);
        if (pDef) openParamPicker(blk, pDef);
      });
    });

    mountEl.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = btn.getAttribute('data-act');
        const id = btn.getAttribute('data-id');
        if (act === 'up') moveBlock(id, -1);
        else if (act === 'down') moveBlock(id, 1);
        else if (act === 'del') removeBlock(id);
        else if (act === 'targetLoop') {
          activeLoopId = activeLoopId === id ? null : id;
          playSfx('pop');
          render();
        }
      });
    });

    mountEl.querySelector('#blk-run-btn')?.addEventListener('click', () => {
      if (!running && program.length > 0 && onRun) {
        onRun(structuredClone(program), summarizeBlockAst(program));
      }
    });

    mountEl.querySelector('#blk-clear-btn')?.addEventListener('click', () => {
      if (running) return;
      program = [];
      activeLoopId = null;
      playSfx('pop');
      notifyEdit('clear');
      render();
    });

    mountEl.querySelector('#blk-hint-btn')?.addEventListener('click', () => {
      playSfx('pop');
      if (onHint) onHint();
    });
  }

  render();

  return {
    getProgram: () => structuredClone(program),
    setProgram: (next) => {
      program = structuredClone(next || []);
      activeLoopId = null;
      render();
    },
    setRunning: (flag) => {
      running = Boolean(flag);
      if (!running) activeRunningBlockId = null;
      render();
    },
    highlightBlock: (blockId) => {
      activeRunningBlockId = blockId;
      mountEl.querySelectorAll('.code-block.is-running').forEach((el) => el.classList.remove('is-running'));
      if (blockId) {
        const el = mountEl.querySelector(`[data-placed-id="${blockId}"]`);
        if (el) el.classList.add('is-running');
      }
    },
    refreshLanguage: () => render()
  };
}
