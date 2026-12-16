/*
 * crisp-study canvas runtime (canvas mode, was crisp-taste). Copied beside every taste canvas; never edited there.
 *
 * Reads every <template id data-name data-w [data-h] [data-x data-y]> in the page,
 * mounts each one in its own shadow root and lays the pieces out on a board you
 * can pan and zoom. The page's <header id="taste-header"> sits above the pieces.
 *
 *   Pan       drag empty space, Space + drag, middle-drag, or scroll
 *   Zoom      Ctrl/Cmd + scroll, pinch, + and -
 *   Fit       1        Reset 0
 *   Move      drag a piece's handle; arrow keys nudge the selected piece (Shift = 1px)
 *   Copy name click a piece's name
 *   Solo      ?solo=<id> shows one piece alone at 1:1 (used by `crisp taste check`)
 *
 * Pieces may register code:  taste.setup('id', (root, host) => cleanup?)
 * Motion pauses with the Pause button: hosts get [data-paused], CSS animations stop,
 * and window receives a `taste:pause` event ({ detail: { paused } }) for JS loops.
 */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const SOLO = params.get('solo');
  const dirKey = location.pathname.replace(/[^/]*$/, '');
  const fileKey = location.pathname;
  const GAP_X = 64, GAP_Y = 88, MAX_ROW = 2200;

  const setups = new Map();
  const mounted = new Map(); // id -> { piece, host, root, cleanup }
  const state = { s: 1, tx: 48, ty: 48, paused: false, selected: null };

  const taste = {
    get paused() { return state.paused; },
    setup(id, fn) {
      setups.set(id, fn);
      if (mounted.has(id)) runSetup(id);
    },
    pieces: () => [...mounted.keys()],
  };
  window.taste = taste;

  function runSetup(id) {
    const m = mounted.get(id), fn = setups.get(id);
    if (!m || !fn) return;
    if (typeof m.cleanup === 'function') m.cleanup();
    try { m.cleanup = fn(m.root, m.host); } catch (err) { console.error(`taste.setup('${id}')`, err); }
  }

  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  const CHROME_CSS = `
    :root { --canvas: #ececec; --canvas-ink: #77777c; --canvas-ink-strong: #1b1b1f; --canvas-panel: rgba(255,255,255,.92); --canvas-line: rgba(0,0,0,.09); }
    html, body { margin: 0; height: 100%; }
    body.tc { background: var(--canvas); overflow: hidden; font: 12px/1.4 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; color: var(--canvas-ink); }
    body.tc > template { display: none; }
    .tc-viewport { position: fixed; inset: 0; overflow: hidden; cursor: default; touch-action: none; }
    .tc-viewport.tc-panning { cursor: grabbing; }
    body.tc-space .tc-viewport { cursor: grab; }
    .tc-board { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
    .tc-header { position: absolute; left: 0; top: 0; width: max-content; max-width: 1180px; padding: 18px 22px; background: var(--canvas-panel); border: 1px solid var(--canvas-line); border-radius: 10px; color: var(--canvas-ink-strong); }
    .tc-header pre { margin: 0; font: 12px/1.6 ui-monospace, "SF Mono", Menlo, Consolas, monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
    .tc-header h1 { margin: 0 0 10px; font-size: 13px; font-weight: 600; letter-spacing: 0; }
    .tc-piece { position: absolute; }
    .tc-label { position: absolute; left: 0; bottom: 100%; display: flex; align-items: center; gap: 6px; height: 28px; white-space: nowrap; }
    .tc-handle { width: 14px; height: 14px; border-radius: 3px; cursor: grab; background: radial-gradient(circle, var(--canvas-ink) 1px, transparent 1.4px) 0 0 / 4px 4px; opacity: .55; }
    .tc-handle:hover, .tc-piece.tc-selected .tc-handle { opacity: 1; }
    .tc-name { all: unset; cursor: copy; color: var(--canvas-ink); }
    .tc-name:hover, .tc-name:focus-visible { color: var(--canvas-ink-strong); text-decoration: underline; }
    .tc-name.tc-copied::after { content: '  copied'; color: var(--canvas-ink-strong); }
    /* Outer styles beat a piece's own :host rules, so the runtime sets nothing on the host a piece might: no display, background, size or padding. */
    .tc-host { position: relative; overflow: hidden; }
    .tc-piece { outline: 1px solid var(--canvas-line); }
    .tc-piece.tc-selected { outline: 2px solid var(--canvas-ink-strong); }
    .tc-bar { position: fixed; right: 16px; bottom: 16px; display: flex; gap: 2px; align-items: center; padding: 4px; background: var(--canvas-panel); border: 1px solid var(--canvas-line); border-radius: 8px; backdrop-filter: blur(8px); z-index: 2; }
    .tc-bar button, .tc-bar a { all: unset; padding: 5px 9px; border-radius: 5px; cursor: pointer; color: var(--canvas-ink-strong); }
    .tc-bar button:hover, .tc-bar a:hover, .tc-bar button:focus-visible, .tc-bar a:focus-visible { background: var(--canvas-line); }
    .tc-bar .tc-zoom { min-width: 44px; text-align: center; color: var(--canvas-ink); }
    .tc-bar .tc-sep { width: 1px; height: 16px; background: var(--canvas-line); margin: 0 4px; }
    .tc-bar .tc-current { text-decoration: underline; }
    body.tc-solo { overflow: auto; }
    body.tc-solo #taste-header { display: none; }
  `;

  const PAUSE_CSS = `:host([data-paused]) *, :host([data-paused]) *::before, :host([data-paused]) *::after { animation-play-state: paused !important; }`;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function makeHost(tpl) {
    const host = el('div', 'tc-host');
    host.dataset.piece = tpl.id;
    host.style.width = `${Number(tpl.dataset.w) || 480}px`;
    if (tpl.dataset.h) host.style.height = `${Number(tpl.dataset.h)}px`;
    const root = host.attachShadow({ mode: 'open' });
    const pause = document.createElement('style');
    pause.textContent = PAUSE_CSS;
    root.append(pause, tpl.content.cloneNode(true));
    return { host, root };
  }

  function mountSolo(templates) {
    document.body.classList.add('tc-solo');
    const tpl = templates.find(t => t.id === SOLO);
    if (!tpl) {
      document.body.append(el('p', null, `No piece with id "${SOLO}".`));
      console.error(`taste: no piece with id "${SOLO}"`);
      return;
    }
    const { host, root } = makeHost(tpl);
    document.body.append(host);
    mounted.set(tpl.id, { piece: host, host, root, cleanup: null });
    runSetup(tpl.id);
  }

  function mountBoard(templates) {
    const viewport = el('div', 'tc-viewport');
    const board = el('div', 'tc-board');
    viewport.append(board);
    document.body.append(viewport);

    // Header: the values and rules, shown as a panel above the pieces.
    const header = document.getElementById('taste-header');
    let top = 0;
    if (header) {
      const panel = el('div', 'tc-header');
      const title = el('h1', null, document.title || 'Taste');
      const pre = el('pre', null, header.textContent.replace(/^\s*\n|\n\s*$/g, ''));
      panel.append(title, pre);
      board.append(panel);
      header.hidden = true;
      top = panel.offsetHeight + GAP_Y + 24;
    }

    for (const tpl of templates) {
      const piece = el('section', 'tc-piece');
      piece.dataset.id = tpl.id;
      const label = el('div', 'tc-label');
      const handle = el('span', 'tc-handle');
      handle.title = 'Drag to move';
      const name = el('button', 'tc-name', tpl.dataset.name || tpl.id);
      name.type = 'button';
      name.title = 'Copy name';
      name.addEventListener('click', () => copyName(name, tpl.dataset.name || tpl.id));
      label.append(handle, name);
      const { host, root } = makeHost(tpl);
      piece.append(label, host);
      board.append(piece);
      mounted.set(tpl.id, { piece, host, root, cleanup: null, tpl });
      handle.addEventListener('pointerdown', e => startMove(e, tpl.id));
      piece.addEventListener('pointerdown', () => select(tpl.id));
    }

    layout(top);
    // Web fonts change piece heights; lay out again once they have loaded.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => layout(top));
    for (const id of mounted.keys()) runSetup(id);
    buildBar();
    wireView(viewport, board);
    const saved = store.get(`taste:view:${dirKey}`, null);
    if (saved) Object.assign(state, { s: saved.s, tx: saved.tx, ty: saved.ty });
    else fit();
    apply();
  }

  function layout(top) {
    const saved = store.get(`taste:pos:${fileKey}`, null) || store.get(`taste:pos:last:${dirKey}`, {});
    let x = 0, y = top, rowH = 0;
    for (const [id, m] of mounted) {
      const w = m.host.offsetWidth, h = m.host.offsetHeight;
      let px, py;
      if (saved[id]) ({ x: px, y: py } = saved[id]);
      else if (m.tpl.dataset.x != null && m.tpl.dataset.y != null) { px = Number(m.tpl.dataset.x); py = Number(m.tpl.dataset.y) + top; }
      else {
        if (x > 0 && x + w > MAX_ROW) { x = 0; y += rowH + GAP_Y; rowH = 0; }
        px = x; py = y;
        x += w + GAP_X;
        rowH = Math.max(rowH, h);
      }
      m.piece.style.left = `${px}px`;
      m.piece.style.top = `${py}px`;
    }
  }

  function savePositions() {
    const pos = {};
    for (const [id, m] of mounted) pos[id] = { x: parseFloat(m.piece.style.left), y: parseFloat(m.piece.style.top) };
    store.set(`taste:pos:${fileKey}`, pos);
    store.set(`taste:pos:last:${dirKey}`, pos); // a new version starts from the last arrangement
  }

  function select(id) {
    if (state.selected) mounted.get(state.selected)?.piece.classList.remove('tc-selected');
    state.selected = id;
    mounted.get(id)?.piece.classList.add('tc-selected');
  }

  async function copyName(btn, text) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = el('textarea'); t.value = text; document.body.append(t); t.select();
      try { document.execCommand('copy'); } catch { /* nothing else to try */ }
      t.remove();
    }
    btn.classList.add('tc-copied');
    setTimeout(() => btn.classList.remove('tc-copied'), 900);
  }

  function startMove(e, id) {
    e.preventDefault(); e.stopPropagation();
    select(id);
    const m = mounted.get(id);
    const sx = e.clientX, sy = e.clientY;
    const ox = parseFloat(m.piece.style.left), oy = parseFloat(m.piece.style.top);
    const move = ev => {
      m.piece.style.left = `${Math.round(ox + (ev.clientX - sx) / state.s)}px`;
      m.piece.style.top = `${Math.round(oy + (ev.clientY - sy) / state.s)}px`;
    };
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); savePositions(); };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
  }

  let boardEl, zoomLabel;
  function apply() {
    if (!boardEl) return;
    boardEl.style.transform = `translate(${state.tx}px, ${state.ty}px) scale(${state.s})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(state.s * 100)}%`;
    store.set(`taste:view:${dirKey}`, { s: state.s, tx: state.tx, ty: state.ty });
  }

  function zoomAt(factor, cx = innerWidth / 2, cy = innerHeight / 2) {
    const s = Math.min(4, Math.max(0.05, state.s * factor));
    state.tx = cx - (cx - state.tx) * (s / state.s);
    state.ty = cy - (cy - state.ty) * (s / state.s);
    state.s = s;
    apply();
  }

  function bounds() {
    let w = 0, h = 0;
    for (const child of boardEl.children) {
      w = Math.max(w, child.offsetLeft + child.offsetWidth);
      h = Math.max(h, child.offsetTop + child.offsetHeight);
    }
    return { w, h };
  }

  function fit() {
    const { w, h } = bounds();
    if (!w || !h) return;
    const pad = 56;
    state.s = Math.min(1, (innerWidth - pad * 2) / w, (innerHeight - pad * 2) / h);
    state.tx = Math.max(pad, (innerWidth - w * state.s) / 2);
    state.ty = pad;
    apply();
  }

  function reset() { Object.assign(state, { s: 1, tx: 48, ty: 48 }); apply(); }

  function setPaused(paused) {
    state.paused = paused;
    for (const m of mounted.values()) m.host.toggleAttribute('data-paused', paused);
    dispatchEvent(new CustomEvent('taste:pause', { detail: { paused } }));
    if (pauseBtn) pauseBtn.textContent = paused ? 'Play motion' : 'Pause motion';
  }

  let pauseBtn;
  function buildBar() {
    const bar = el('div', 'tc-bar');
    const btn = (text, fn, title) => { const b = el('button', null, text); b.type = 'button'; if (title) b.title = title; b.addEventListener('click', fn); return b; };
    zoomLabel = el('span', 'tc-zoom');
    pauseBtn = btn('Pause motion', () => setPaused(!state.paused));
    bar.append(btn('−', () => zoomAt(1 / 1.2), 'Zoom out (-)'), zoomLabel, btn('+', () => zoomAt(1.2), 'Zoom in (+)'),
      el('span', 'tc-sep'), btn('Fit', fit, 'Fit (1)'), btn('100%', reset, 'Reset (0)'), el('span', 'tc-sep'), pauseBtn);

    // Versions, when refine mode has made some: <meta name="taste-versions" content="v1.html,v2.html">
    const meta = document.querySelector('meta[name="taste-versions"]');
    if (meta && meta.content.trim()) {
      bar.append(el('span', 'tc-sep'));
      const here = location.pathname.split('/').pop() || 'index.html';
      for (const file of meta.content.split(',').map(s => s.trim()).filter(Boolean)) {
        const a = el('a', file === here ? 'tc-current' : null, file.replace(/\.html$/, ''));
        a.href = file;
        bar.append(a);
      }
    }
    document.body.append(bar);
  }

  function wireView(viewport, board) {
    boardEl = board;
    let space = false;
    addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input, textarea, [contenteditable]')) return;
      if (e.composedPath().some(n => n.classList && n.classList.contains('tc-host'))) return; // keys inside a piece belong to it
      if (e.code === 'Space') { space = true; document.body.classList.add('tc-space'); e.preventDefault(); return; }
      if (e.key === '+' || e.key === '=') zoomAt(1.2);
      else if (e.key === '-' || e.key === '_') zoomAt(1 / 1.2);
      else if (e.key === '1') fit();
      else if (e.key === '0') reset();
      else if (state.selected && e.key.startsWith('Arrow')) {
        const m = mounted.get(state.selected), d = e.shiftKey ? 1 : 8;
        const dx = e.key === 'ArrowLeft' ? -d : e.key === 'ArrowRight' ? d : 0;
        const dy = e.key === 'ArrowUp' ? -d : e.key === 'ArrowDown' ? d : 0;
        m.piece.style.left = `${parseFloat(m.piece.style.left) + dx}px`;
        m.piece.style.top = `${parseFloat(m.piece.style.top) + dy}px`;
        savePositions();
        e.preventDefault();
      }
    });
    addEventListener('keyup', e => { if (e.code === 'Space') { space = false; document.body.classList.remove('tc-space'); } });

    viewport.addEventListener('pointerdown', e => {
      const onPiece = e.target.closest('.tc-host, .tc-label, .tc-header');
      if (!(e.button === 1 || space || (e.button === 0 && !onPiece))) return;
      e.preventDefault();
      if (!onPiece && state.selected) { mounted.get(state.selected)?.piece.classList.remove('tc-selected'); state.selected = null; }
      viewport.classList.add('tc-panning');
      const sx = e.clientX - state.tx, sy = e.clientY - state.ty;
      const move = ev => { state.tx = ev.clientX - sx; state.ty = ev.clientY - sy; apply(); };
      const up = () => { viewport.classList.remove('tc-panning'); removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
      addEventListener('pointermove', move);
      addEventListener('pointerup', up);
    });

    viewport.addEventListener('wheel', e => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY); // pinch arrives as ctrl+wheel
      else { state.tx -= e.deltaX; state.ty -= e.deltaY; apply(); }
    }, { passive: false });
  }

  function start() {
    const style = document.createElement('style');
    style.textContent = CHROME_CSS;
    document.head.prepend(style);
    document.body.classList.add('tc');
    const templates = [...document.querySelectorAll('template[id]')];
    if (SOLO) mountSolo(templates);
    else mountBoard(templates);
    document.documentElement.dataset.tasteReady = 'true';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
