/**
 * scripts/taste/check-static.mjs
 *
 * The file-only half of `crisp taste check`: everything that can be judged from
 * a taste canvas's HTML and the files beside it, with no browser. Pure apart
 * from the optional directory listing, so it is unit-tested directly.
 *
 * A finding is { id, severity: 'error' | 'warn', message, piece? }.
 * Errors fail the check; warnings are printed and must be looked at.
 */

const REQUIRED_KINDS = ['Palette', 'Fonts', 'Type scale', 'Signature', 'Application'];
const PICTURE_EXT = /\.(png|jpe?g|gif|webp|avif|svg|mp4|webm|mov)$/i;
const FONT_HOSTS = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|fonts\.bunny\.net|api\.fontshare\.com|cdn\.fontshare\.com|rsms\.me)(\/|$)/;
const PLACEHOLDER = /lorem ipsum|\bREPLACE\b|\bTODO\b|\bTBD\b|\bFIXME\b|\{\{|\}\}|SOURCE NAME/;
const COORDINATE = /\b[xy]\s*[=:]\s*\d|\b(left|top|right|bottom)\s*[:=]\s*\d+\s*px|\bat\s+\d+\s*px\b/i;
const MOTION = /@keyframes|animation\s*:|animation-name\s*:|requestAnimationFrame|\.animate\(/;
const INTERACTIVE = /<(button|a\s[^>]*href|input|select|textarea|summary)\b|tabindex\s*=/i;

export const MAX_RULE_CHARS = 130;

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4]) : undefined;
}

/** Templates with their attributes and inner HTML, plus any taste.setup code that names them. */
export function parseTemplates(html) {
  const out = [];
  const re = /<template\b([^>]*)>([\s\S]*?)<\/template>/gi;
  let m;
  while ((m = re.exec(html))) {
    const open = `<template${m[1]}>`;
    const id = attr(open, 'id');
    out.push({
      id,
      name: attr(open, 'data-name') ?? '',
      w: attr(open, 'data-w') ? Number(attr(open, 'data-w')) : undefined,
      h: attr(open, 'data-h') ? Number(attr(open, 'data-h')) : undefined,
      body: m[2],
      index: m.index,
    });
  }
  // taste.setup('id', ...) blocks belong to their piece for the motion and reduced-motion checks.
  const setupRe = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
  while ((m = setupRe.exec(html))) {
    const ids = [...m[1].matchAll(/taste\.setup\(\s*['"]([^'"]+)['"]/g)].map(x => x[1]);
    for (const id of ids) {
      const t = out.find(p => p.id === id);
      if (t) t.script = (t.script ?? '') + m[1];
    }
  }
  return out;
}

/** The header block: { raw, fields: { Feels, Rules: [...], Swaps, Avoid, ... } } or null. */
export function parseHeader(html) {
  const m = html.match(/<header\b[^>]*id\s*=\s*["']taste-header["'][^>]*>([\s\S]*?)<\/header>/i);
  if (!m) return null;
  const raw = m[1].replace(/^\s*\n|\s+$/g, '');
  const fields = {};
  let current = null;
  for (const line of raw.split('\n')) {
    const field = line.match(/^\s*([A-Z][A-Za-z ]{1,20}):\s?(.*)$/);
    if (field && !/^\s*-/.test(line)) {
      current = field[1].trim();
      fields[current] = current === 'Rules' ? [] : field[2].trim();
      if (current === 'Rules' && field[2].trim()) fields.Rules.push(field[2].trim().replace(/^-\s*/, ''));
      continue;
    }
    if (current === 'Rules' && /^\s*-\s+/.test(line)) fields.Rules.push(line.trim().replace(/^-\s*/, ''));
    else if (current && current !== 'Rules' && line.trim()) fields[current] += ` ${line.trim()}`;
  }
  return { raw, fields };
}

/** --taste-* custom properties declared in the page's <head>. */
export function parseValues(html) {
  const head = (html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i) ?? [, ''])[1];
  const names = new Set();
  for (const m of head.matchAll(/(--taste-[\w-]+)\s*:/g)) names.add(m[1]);
  return [...names];
}

function visibleText(fragment) {
  return fragment
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&nbsp;/g, ' ')
    .split('\n')
    .map(s => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

const kindOf = name => name.split('·')[0].trim();

/**
 * @param {string} html     the canvas file
 * @param {object} [ctx]
 * @param {string[]} [ctx.files]       names of the files beside it
 * @param {string}   [ctx.gitignore]   contents of the .gitignore beside it, if any
 */
export function checkStatic(html, ctx = {}) {
  const findings = [];
  const add = (id, severity, message, piece) => findings.push({ id, severity, message, ...(piece ? { piece } : {}) });
  const files = ctx.files ?? null;

  // Runtime
  if (!/<script\b[^>]*src\s*=\s*["']canvas\.js["']/i.test(html)) add('no-runtime', 'error', 'canvas.js is not loaded: add <script src="canvas.js"></script> in <head>');
  if (files && !files.includes('canvas.js')) add('no-runtime', 'error', 'canvas.js is missing beside the canvas: run `crisp taste init` again');

  // Placeholders, anywhere outside comments
  const noComments = html.replace(/<!--[\s\S]*?-->/g, '');
  const ph = noComments.match(PLACEHOLDER);
  if (ph) add('placeholder', 'error', `placeholder text left in the file: "${ph[0]}"`);

  // Values
  const values = parseValues(html);
  if (values.length < 4) add('few-values', 'error', `${values.length} --taste-* values in :root; write 4 to 12, named by role`);
  if (values.length > 12) add('many-values', 'warn', `${values.length} --taste-* values; more than 12 usually means near-duplicates were not merged`);

  // Header and rules
  const header = parseHeader(html);
  if (!header) add('no-header', 'error', 'no <header id="taste-header"> with Feels, Rules, Swaps and Avoid');
  else {
    for (const field of ['Feels', 'Rules', 'Swaps', 'Avoid']) {
      if (!(field in header.fields)) add('header-field', 'error', `header has no ${field}: line`);
    }
    const rules = header.fields.Rules ?? [];
    if (rules.length < 3 || rules.length > 6) add('rule-count', 'error', `${rules.length} rules; write 3 to 6`);
    rules.forEach((rule, i) => {
      const n = i + 1;
      if (rule.length > MAX_RULE_CHARS) add('rule-long', 'error', `rule ${n} is ${rule.length} characters; keep each rule to one line of ${MAX_RULE_CHARS} or fewer`);
      if (!/\d/.test(rule)) add('rule-no-number', 'error', `rule ${n} has no number: "${rule.slice(0, 60)}"`);
      if (COORDINATE.test(rule)) add('rule-coordinate', 'error', `rule ${n} pins a coordinate; state layout as shares and relations: "${rule.slice(0, 60)}"`);
    });
  }

  // Pieces
  const pieces = parseTemplates(html);
  const ids = new Map();
  for (const p of pieces) {
    if (!p.id) { add('no-id', 'error', `a template has no id (${p.name || 'unnamed'})`); continue; }
    if (ids.has(p.id)) add('duplicate-id', 'error', `id "${p.id}" is used by more than one template`, p.id);
    ids.set(p.id, p);
    if (!p.name) add('no-name', 'error', `template "${p.id}" has no data-name`, p.id);
    if (!p.w) add('no-width', 'error', `template "${p.id}" has no data-w`, p.id);
  }

  const source = pieces.filter(p => kindOf(p.name) === 'Source');
  const counted = pieces.filter(p => kindOf(p.name) !== 'Source');
  if (counted.length < 6 || counted.length > 14) add('piece-count', 'error', `${counted.length} pieces (Source not counted); make 6 to 14`);
  if (source.length > 1) add('source-count', 'error', `${source.length} Source pieces; show the source once`);

  for (const kind of REQUIRED_KINDS) {
    const n = counted.filter(p => kindOf(p.name) === kind).length;
    if (n === 0) add('missing-kind', 'error', `no "${kind} · …" piece`);
    if (n > 1) add('repeated-kind', 'error', `${n} "${kind} · …" pieces; make one`);
  }
  const layouts = counted.filter(p => kindOf(p.name) === 'Layout');
  if (layouts.length > 1) add('repeated-kind', 'error', `${layouts.length} "Layout · …" pieces; make at most one`);

  for (const p of counted) {
    if (!p.w) continue;
    const kind = kindOf(p.name);
    const limit = kind === 'Signature' ? 960 : kind === 'Layout' ? 1440 : kind === 'Application' ? 640 : 720;
    if (p.w > limit) add('too-wide', 'error', `"${p.name}" is ${p.w} wide; ${kind} pieces stay at or under ${limit}`, p.id);
    if (p.w < 200 && !['Palette', 'Fonts', 'Type scale'].includes(kind)) add('too-narrow', 'warn', `"${p.name}" is ${p.w} wide; under 200 rarely reads on the canvas`, p.id);
  }

  // The same large line in two pieces (the reference cards may quote copy freely, everything else may not repeat)
  const seen = new Map();
  for (const p of counted) {
    if (['Palette', 'Fonts', 'Type scale'].includes(kindOf(p.name))) continue;
    for (const line of new Set(visibleText(p.body))) {
      if (line.length < 16) continue;
      if (seen.has(line) && seen.get(line) !== p.id) add('repeated-line', 'error', `"${line.slice(0, 50)}" appears in "${seen.get(line)}" and "${p.id}"; every piece adds something new`, p.id);
      else seen.set(line, p.id);
    }
  }

  // Motion and focus, per piece
  for (const p of pieces) {
    const code = p.body + (p.script ?? '');
    if (MOTION.test(code) && !/prefers-reduced-motion/.test(code)) add('motion-no-reduced', 'error', `"${p.name}" moves but has no prefers-reduced-motion rule`, p.id);
    if (INTERACTIVE.test(p.body) && !/:focus-visible/.test(p.body)) add('no-focus-style', 'error', `"${p.name}" has interactive elements and no :focus-visible style`, p.id);
    if (!/:host\b/.test(p.body)) add('no-ground', 'warn', `"${p.name}" sets no :host style; paint the source's ground behind it`, p.id);
    if (/getBoundingClientRect/.test(p.script ?? '') && /<canvas\b/i.test(p.body)) add('canvas-rect', 'warn', `"${p.name}" sizes a <canvas> from getBoundingClientRect, which the zoom scales; use clientWidth and clientHeight`, p.id);
  }

  // Remote files: fonts from known open font hosts only
  for (const m of html.matchAll(/\b(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)["']|url\(\s*["']?(https?:\/\/[^"')]+)/gi)) {
    const url = m[1] ?? m[2];
    if (!FONT_HOSTS.test(url)) add('remote-file', 'warn', `remote file ${url}; keep pictures drawn in code and fonts on an open font host`);
  }

  // Pictures and the source
  const sourceRefs = [...html.matchAll(/source\.[a-z0-9]+/gi)].map(m => ({ index: m.index }));
  for (const ref of sourceRefs) {
    const inside = source.some(p => ref.index > p.index && ref.index < p.index + p.body.length + 200);
    const inHeader = header && html.indexOf(header.raw) <= ref.index && ref.index <= html.indexOf(header.raw) + header.raw.length;
    if (!inside && !inHeader) { add('source-outside', 'error', 'source.* is used outside the Source piece; it is shown once, nowhere else'); break; }
  }
  for (const m of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"':]+\.(?:png|jpe?g|gif|webp|avif|svg|mp4|webm|mov))["']|url\(\s*["']?([^"')]+\.(?:png|jpe?g|gif|webp|avif|svg|mp4|webm|mov))/gi)) {
    const file = (m[1] ?? m[2]).split('/').pop();
    if (!/^source\./i.test(file)) add('picture-file', 'error', `picture file ${file}; draw pictures in CSS, SVG or <canvas>, only source.* may be a file`);
  }
  if (files) {
    for (const f of files) {
      if (PICTURE_EXT.test(f) && !/^source\./i.test(f)) add('picture-file', 'error', `picture file ${f} beside the canvas; only source.* may be a file`);
    }
    const hasSource = files.some(f => /^source\./i.test(f));
    if (hasSource && !/^source\.\*\s*$/m.test(ctx.gitignore ?? '')) add('source-not-ignored', 'error', 'source.* sits beside the canvas without a .gitignore line `source.*`');
    if (hasSource && source.length === 0) add('source-unshown', 'warn', 'source.* exists but no "Source · …" piece shows it');
  }

  // CRISP house rule: no em dashes in copy written for the canvas
  const emDash = visibleText(noComments.replace(/<head\b[\s\S]*?<\/head>/i, '')).find(l => l.includes('—'));
  if (emDash) add('em-dash', 'warn', `em dash in copy: "${emDash.slice(0, 50)}"`);

  return { findings, pieces, values, header };
}
