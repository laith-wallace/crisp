/**
 * scripts/taste/browser.mjs
 *
 * Functions that run inside the page (passed to page.evaluate). Each one is
 * self-contained: no closures over this module, because Playwright serialises
 * the function source.
 */

/** Everything a page renders that a taste canvas needs: type, colour, edges, motion. */
export function digestPage() {
  const vw = innerWidth, vh = innerHeight;
  const hex = c => {
    const m = c && c.match(/rgba?\(([^)]+)\)/);
    if (!m) return c;
    const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean);
    const h = [r, g, b].map(v => Math.round(Number(v)).toString(16).padStart(2, '0')).join('');
    const alpha = Number(a);
    return alpha >= 1 ? `#${h}` : `#${h} @ ${Math.round(alpha * 100)}%`;
  };
  const transparent = c => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c) || /\/\s*0\)$/.test(c);
  const tally = () => new Map();
  const bump = (map, key, by = 1, sample) => {
    const cur = map.get(key) ?? { n: 0 };
    cur.n += by;
    if (sample && !cur.sample) cur.sample = sample;
    map.set(key, cur);
  };
  const top = (map, k = 16) => [...map.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, k).map(([key, v]) => ({ value: key, weight: Math.round(v.n), ...(v.sample ? { sample: v.sample } : {}) }));

  const pageH = document.documentElement.scrollHeight;
  const all = [...document.querySelectorAll('body *')];
  const text = tally(), families = tally(), ink = tally(), fills = tally(), borders = tally(), radii = tally(),
    shadows = tally(), gradients = tally(), spacing = tally(), widths = tally(), transitions = tally(), animations = tally();
  const role = el => {
    const t = el.tagName.toLowerCase();
    if (/^h[1-6]$/.test(t)) return t;
    if (el.closest('button, [role=button]')) return 'button';
    if (el.closest('a')) return 'link';
    if (el.closest('nav')) return 'nav';
    if (el.closest('label')) return 'label';
    if (el.closest('code, pre, kbd')) return 'code';
    if (el.closest('footer')) return 'footer';
    return t === 'p' || t === 'li' ? 'body' : t;
  };

  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const area = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, r.height);

    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
    if (own) {
      const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      const key = `${role(el)} · ${fam} · ${cs.fontWeight} · ${cs.fontSize}/${cs.lineHeight} · ${cs.letterSpacing}${cs.textTransform !== 'none' ? ` · ${cs.textTransform}` : ''}`;
      bump(text, key, own.length, own.slice(0, 70));
      bump(families, `${fam} ${cs.fontWeight}${cs.fontStyle === 'italic' ? ' italic' : ''}`, own.length);
      bump(ink, hex(cs.color), own.length);
    }
    if (!transparent(cs.backgroundColor)) bump(fills, hex(cs.backgroundColor), area);
    if (cs.backgroundImage.includes('gradient')) bump(gradients, cs.backgroundImage.slice(0, 220), area);
    for (const side of ['Top', 'Right', 'Bottom', 'Left']) {
      const w = parseFloat(cs[`border${side}Width`]);
      if (w > 0 && cs[`border${side}Style`] !== 'none' && !transparent(cs[`border${side}Color`])) bump(borders, `${cs[`border${side}Width`]} ${cs[`border${side}Style`]} ${hex(cs[`border${side}Color`])}`);
    }
    if (parseFloat(cs.borderTopLeftRadius) > 0) bump(radii, parseFloat(cs.borderTopLeftRadius) > 999 ? 'pill (fully round)' : cs.borderRadius);
    if (cs.boxShadow !== 'none') {
      // Drop the empty layers utility frameworks stack up; keep the ones that paint.
      const layers = cs.boxShadow.split(/,(?![^(]*\))/).map(l => l.trim()).filter(l => !/^(rgba\([^)]*,\s*0\)|transparent)\s/.test(l) && !/\/\s*0\)/.test(l));
      if (layers.length) bump(shadows, layers.join(', ').slice(0, 200));
    }
    for (const p of ['paddingTop', 'paddingLeft', 'rowGap', 'columnGap', 'marginBottom']) {
      const v = parseFloat(cs[p]);
      if (v > 0) bump(spacing, `${Math.round(v)}px`);
    }
    if (cs.maxWidth !== 'none') bump(widths, `max-width ${cs.maxWidth}`);
    if (own && r.width > 200) bump(widths, `text column ${Math.round((r.width / vw) * 100)}% of ${vw}`, own.length);
    if (cs.transitionDuration.split(',').some(d => parseFloat(d) > 0)) bump(transitions, `${cs.transitionProperty} ${cs.transitionDuration} ${cs.transitionTimingFunction}`.slice(0, 200));
    if (cs.animationName && cs.animationName !== 'none') bump(animations, `${cs.animationName} ${cs.animationDuration} ${cs.animationTimingFunction} ${cs.animationIterationCount}`);
  }

  // The ground: body or html, whichever paints.
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const ground = transparent(bodyBg) ? getComputedStyle(document.documentElement).backgroundColor : bodyBg;
  if (!transparent(ground)) bump(fills, hex(ground), vw * pageH * 0.5);

  // Keyframes the page actually uses, and :root variables (same-origin sheets only).
  const used = new Set([...animations.keys()].map(k => k.split(' ')[0]).flatMap(n => n.split(',').map(s => s.trim())));
  const keyframes = [], rootVars = {}, blocked = [];
  const walk = rules => {
    for (const rule of rules) {
      if (rule.type === 7 && used.has(rule.name)) keyframes.push(rule.cssText.replace(/\s+/g, ' ').slice(0, 600));
      else if (rule.selectorText && /(^|,)\s*:root\b/.test(rule.selectorText)) {
        for (const prop of rule.style) if (prop.startsWith('--')) rootVars[prop] = getComputedStyle(document.documentElement).getPropertyValue(prop).trim();
      } else if (rule.cssRules) walk(rule.cssRules);
    }
  };
  for (const sheet of document.styleSheets) {
    try { walk(sheet.cssRules); } catch { blocked.push(sheet.href); }
  }

  const loadedFonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family.replace(/["']/g, '')} ${f.weight} ${f.style}`);

  const warnings = [];
  for (const el of document.querySelectorAll('canvas, video, iframe')) {
    const r = el.getBoundingClientRect();
    const share = (Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) * r.width) / (vw * vh);
    if (share > 0.15) warnings.push(`${el.tagName.toLowerCase()} covers ${Math.round(share * 100)}% of the first screen: measure it from the screenshots as an image`);
  }
  if (blocked.length) warnings.push(`${blocked.length} cross-origin stylesheet(s) unreadable: keyframes and :root values may be incomplete`);

  return {
    url: location.href,
    viewport: `${vw}x${vh}`,
    pageHeight: pageH,
    fontsLoaded: [...new Set(loadedFonts)],
    families: top(families, 12),
    typeStyles: top(text, 24),
    ink: top(ink, 12),
    fills: top(fills, 14),
    borders: top(borders, 10),
    radii: top(radii, 10),
    shadows: top(shadows, 8),
    gradients: top(gradients, 6),
    spacing: top(spacing, 14),
    widths: top(widths, 10),
    transitions: top(transitions, 10),
    animations: top(animations, 10),
    keyframes,
    rootVars,
    counts: { images: document.images.length, svgs: document.querySelectorAll('svg').length, videos: document.querySelectorAll('video').length },
    warnings,
  };
}

/** Click an obvious consent button, once. Returns the label clicked or null. */
export function acceptConsent() {
  const words = /^(accept( all)?|agree|allow all|i agree|got it|ok(ay)?|accept cookies|allow cookies)$/i;
  for (const b of document.querySelectorAll('button, [role=button], a')) {
    const label = (b.innerText || '').trim();
    if (!words.test(label)) continue;
    const box = b.closest('[class*=cookie i], [id*=cookie i], [class*=consent i], [id*=consent i], [aria-label*=cookie i], [role=dialog]');
    if (box) { b.click(); return label; }
  }
  return null;
}

/** First-screen actions to capture at rest and hovered. */
export function firstScreenActions(max) {
  const vh = innerHeight;
  const out = [];
  document.querySelectorAll('[data-taste-hover]').forEach(n => n.removeAttribute('data-taste-hover'));
  for (const el of document.querySelectorAll('a[href], button, [role=button]')) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width < 24 || r.height < 16 || r.top < 0 || r.bottom > vh || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
    if (!(el.innerText || el.getAttribute('aria-label') || '').trim()) continue;
    el.setAttribute('data-taste-hover', String(out.length));
    const durs = (cs.transitionDuration + ',' + cs.transitionDelay).split(',').map(s => parseFloat(s) * (s.includes('ms') ? 1 : 1000)).filter(n => !Number.isNaN(n));
    out.push({
      index: out.length,
      label: (el.innerText || el.getAttribute('aria-label')).trim().slice(0, 40),
      transition: `${cs.transitionProperty} ${cs.transitionDuration} ${cs.transitionTimingFunction}`,
      waitMs: Math.min(1200, Math.max(0, ...durs)),
    });
    if (out.length >= max) break;
  }
  return out;
}

/** The computed styles that change on hover, for one marked action. */
export function actionStyle(index) {
  const el = document.querySelector(`[data-taste-hover="${index}"]`);
  if (!el) return null;
  const cs = getComputedStyle(el);
  const pick = ['color', 'backgroundColor', 'borderColor', 'boxShadow', 'transform', 'opacity', 'textDecorationLine', 'backgroundImage'];
  return Object.fromEntries(pick.map(p => [p, cs[p]]));
}

/**
 * Image work in a blank page: palette with shares, a labelled grid, picks and crops.
 * arg: { src: dataURL, mode: 'analyse' | 'pick' | 'crop', points?, rect?, scale? }
 */
export async function imageWork(arg) {
  const img = new Image();
  img.src = arg.src;
  await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  cx.drawImage(img, 0, 0);
  const toHex = (r, g, b) => `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;

  if (arg.mode === 'pick') {
    return arg.points.map(([x, y]) => {
      const [r, g, b, a] = cx.getImageData(Math.min(W - 1, x), Math.min(H - 1, y), 1, 1).data;
      return { x, y, hex: toHex(r, g, b), alpha: +(a / 255).toFixed(2) };
    });
  }

  if (arg.mode === 'crop') {
    const [x, y, w, h] = arg.rect;
    const s = arg.scale || 1;
    const out = document.createElement('canvas');
    out.width = w * s; out.height = h * s;
    const ox = out.getContext('2d');
    ox.imageSmoothingEnabled = false;
    ox.drawImage(cv, x, y, w, h, 0, 0, w * s, h * s);
    return { png: out.toDataURL('image/png'), width: w * s, height: h * s };
  }

  // Palette: 5-bit buckets over a sample, then merge buckets closer than 28 in RGB.
  const data = cx.getImageData(0, 0, W, H).data;
  const step = Math.max(1, Math.floor(Math.sqrt((W * H) / 250000)));
  const buckets = new Map();
  let total = 0;
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      const i = (y * W + x) * 4;
      if (data[i + 3] < 128) continue;
      const key = ((data[i] >> 3) << 10) | ((data[i + 1] >> 3) << 5) | (data[i + 2] >> 3);
      const b = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
      b.n++; b.r += data[i]; b.g += data[i + 1]; b.b += data[i + 2];
      buckets.set(key, b);
      total++;
    }
  }
  const sorted = [...buckets.values()].map(b => ({ n: b.n, r: b.r / b.n, g: b.g / b.n, b: b.b / b.n })).sort((a, b) => b.n - a.n);
  const clusters = [];
  for (const c of sorted) {
    const near = clusters.find(k => Math.hypot(k.r - c.r, k.g - c.g, k.b - c.b) < 28);
    if (near) {
      const n = near.n + c.n;
      near.r = (near.r * near.n + c.r * c.n) / n; near.g = (near.g * near.n + c.g * c.n) / n; near.b = (near.b * near.n + c.b * c.n) / n;
      near.n = n;
    } else clusters.push({ ...c });
  }
  const palette = clusters.sort((a, b) => b.n - a.n).filter(c => c.n / total >= 0.003).slice(0, 16)
    .map(c => ({ hex: toHex(Math.round(c.r), Math.round(c.g), Math.round(c.b)), share: +((c.n / total) * 100).toFixed(1) }));

  // Grid: lines every `g` px with labels on the top and left edges.
  const nice = [10, 20, 25, 50, 100, 200, 250, 500, 1000];
  const g = nice.find(n => Math.max(W, H) / n <= 16) ?? 1000;
  const grid = document.createElement('canvas');
  grid.width = W; grid.height = H;
  const gx = grid.getContext('2d');
  gx.drawImage(img, 0, 0);
  const fs = Math.max(10, Math.round(Math.max(W, H) / 120));
  gx.font = `${fs}px ui-monospace, monospace`;
  gx.lineWidth = Math.max(1, Math.round(fs / 12));
  for (let x = g; x < W; x += g) {
    gx.strokeStyle = 'rgba(255,0,128,.55)'; gx.beginPath(); gx.moveTo(x + .5, 0); gx.lineTo(x + .5, H); gx.stroke();
    gx.fillStyle = 'rgba(0,0,0,.75)'; gx.fillRect(x + 2, 2, gx.measureText(String(x)).width + 6, fs + 4);
    gx.fillStyle = '#fff'; gx.fillText(String(x), x + 5, fs + 2);
  }
  for (let y = g; y < H; y += g) {
    gx.strokeStyle = 'rgba(0,160,255,.55)'; gx.beginPath(); gx.moveTo(0, y + .5); gx.lineTo(W, y + .5); gx.stroke();
    gx.fillStyle = 'rgba(0,0,0,.75)'; gx.fillRect(2, y + 2, gx.measureText(String(y)).width + 6, fs + 4);
    gx.fillStyle = '#fff'; gx.fillText(String(y), 5, y + fs + 2);
  }
  return { width: W, height: H, gridStep: g, palette, grid: grid.toDataURL('image/png') };
}

/** Rendered checks on one solo piece: overflow, text against the frame, ground, flat grey boxes. */
export function inspectSoloPiece() {
  const host = document.querySelector('.tc-host');
  if (!host || !host.shadowRoot) return { missing: true };
  const hr = host.getBoundingClientRect();
  const root = host.shadowRoot;
  const out = { w: Math.round(hr.width), h: Math.round(hr.height), cut: false, touching: [], ground: true, greyBoxes: 0 };

  const nodes = [...root.querySelectorAll('*')].filter(n => !['STYLE', 'SCRIPT', 'TEMPLATE'].includes(n.tagName));
  let maxRight = 0, maxBottom = 0;
  for (const n of nodes) {
    const r = n.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cs = getComputedStyle(n);
    if (cs.position === 'fixed' || cs.visibility === 'hidden') continue;
    const hasText = [...n.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
    // Only content counts as cut off: decorative layers (aria-hidden) may bleed past the frame on purpose.
    if (!n.closest('[aria-hidden="true"]') && (hasText || /^(IMG|SVG|CANVAS|VIDEO|BUTTON|INPUT|A)$/i.test(n.tagName))) {
      maxRight = Math.max(maxRight, r.right - hr.left);
      maxBottom = Math.max(maxBottom, r.bottom - hr.top);
    }
    if (hasText) {
      // Measure the glyphs, not the box: a full-bleed band with centred text is fine.
      for (const c of n.childNodes) {
        if (c.nodeType !== 3 || !c.textContent.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(c);
        const t = range.getBoundingClientRect();
        if (!t.width) continue;
        const gap = Math.min(t.left - hr.left, t.top - hr.top, hr.right - t.right, hr.bottom - t.bottom);
        if (gap < 4 && out.touching.length < 3) out.touching.push(c.textContent.trim().slice(0, 30));
      }
    }
    if (!n.children.length && !hasText && r.width * r.height > 6000 && cs.backgroundImage === 'none' && n.tagName !== 'CANVAS' && n.tagName !== 'svg') {
      const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/);
      if (m) {
        const [r0, g0, b0, a0 = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
        if (a0 > 0.5 && Math.max(r0, g0, b0) - Math.min(r0, g0, b0) < 6 && r0 > 60 && r0 < 235) out.greyBoxes++;
      }
    }
  }
  out.cut = maxRight > hr.width + 1 || maxBottom > hr.height + 1;

  const hostBg = getComputedStyle(host).backgroundColor;
  const first = nodes[0] ? getComputedStyle(nodes[0]).backgroundColor : 'transparent';
  const clear = c => !c || c === 'transparent' || /,\s*0\)$/.test(c);
  out.ground = !(clear(hostBg) && clear(first));
  return out;
}
