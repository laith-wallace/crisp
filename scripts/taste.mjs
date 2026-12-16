#!/usr/bin/env node
/**
 * scripts/taste.mjs
 *
 * `crisp taste` - the measuring and checking half of /crisp-study --canvas (was /crisp-taste).
 *
 *   crisp taste init <dir> [--title <name>]       copy the canvas runtime and a starter index.html
 *   crisp taste site <url> <outdir>               screens, hover states and a digest of what renders
 *   crisp taste image <file> <outdir>             palette with shares and a labelled grid.png
 *   crisp taste pick <file> x,y [x,y ...]         exact colours at pixels
 *   crisp taste crop <file> x,y,w,h <out.png> [--scale 4]
 *   crisp taste check <canvas.html> [--shots <dir>] [--json]
 *
 * The browser comes from Playwright in the current project or on the machine
 * (playwright or playwright-core). It is not a dependency of this package.
 * Without it, `check` still runs every file check and says the rendered
 * checks did not run; the other measuring commands stop with exit 3.
 *
 * Exit codes: 0 clean, 2 findings, 3 browser unavailable, 1 usage or runtime error.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, copyFileSync } from 'node:fs';
import { join, dirname, resolve, extname, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadPlaywright, launch } from './render-check.mjs';
import { checkStatic } from './taste/check-static.mjs';
import { digestPage, acceptConsent, firstScreenActions, actionStyle, imageWork, inspectSoloPiece } from './taste/browser.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CANVAS_SRC = join(HERE, '..', 'skills', 'crisp-study', 'canvas');

const USAGE = `Usage:
  crisp taste init <dir> [--title <name>]
  crisp taste site <url> <outdir> [--slices 8]
  crisp taste image <file> <outdir>
  crisp taste pick <file> x,y [x,y ...]
  crisp taste crop <file> x,y,w,h <out.png> [--scale 4]
  crisp taste check <canvas.html> [--shots <dir>] [--json]`;

const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif', '.bmp': 'image/bmp' };

function flag(argv, name) {
  const i = argv.indexOf(name);
  return i === -1 ? undefined : argv[i + 1];
}
function positional(argv) {
  const out = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { if (!['--json'].includes(argv[i])) i++; continue; }
    out.push(argv[i]);
  }
  return out;
}
const writeDataUrl = (path, dataUrl) => writeFileSync(path, Buffer.from(dataUrl.split(',')[1], 'base64'));

async function withBrowser(fn) {
  const chromium = await loadPlaywright();
  if (!chromium) {
    console.error('crisp taste: Playwright is not installed here (npm i -D playwright). Read values by eye and mark them ≈ in the header.');
    return 3;
  }
  let browser;
  try {
    browser = await launch(chromium);
    return await fn(browser);
  } catch (err) {
    console.error(`crisp taste: ${err.message}`);
    return 1;
  } finally {
    if (browser) await browser.close();
  }
}

function imageDataUrl(file) {
  const type = MIME[extname(file).toLowerCase()];
  if (!type) throw new Error(`unsupported image type ${extname(file)}; convert to PNG or JPEG first`);
  return `data:${type};base64,${readFileSync(file).toString('base64')}`;
}

// ─── init ───

function init(argv) {
  const [dir] = positional(argv);
  if (!dir) { console.error(USAGE); return 1; }
  mkdirSync(dir, { recursive: true });
  copyFileSync(join(CANVAS_SRC, 'canvas.js'), join(dir, 'canvas.js'));
  const index = join(dir, 'index.html');
  if (existsSync(index)) console.log(`kept ${index} (exists); refreshed canvas.js`);
  else {
    let html = readFileSync(join(CANVAS_SRC, 'index.html'), 'utf8');
    const title = flag(argv, '--title');
    if (title) html = html.replace('SOURCE NAME', title.replace(/[<>&]/g, ''));
    writeFileSync(index, html);
    console.log(`wrote ${index} and canvas.js`);
  }
  const gi = join(dir, '.gitignore');
  const giText = existsSync(gi) ? readFileSync(gi, 'utf8') : '';
  if (!/^source\.\*\s*$/m.test(giText)) writeFileSync(gi, `${giText}${giText && !giText.endsWith('\n') ? '\n' : ''}source.*\n`);
  return 0;
}

// ─── site ───

function digestMarkdown(d, hovers) {
  const list = (title, rows, fmt = r => `${r.value}  (${r.weight})`) => rows.length ? `## ${title}\n${rows.map(r => `- ${fmt(r)}`).join('\n')}\n` : '';
  return [
    `# Digest: ${d.url}`,
    `viewport ${d.viewport}, page ${d.pageHeight}px tall. Weights: characters for type and ink, painted area for fills, count for the rest.`,
    d.warnings.length ? `\n**Warnings**\n${d.warnings.map(w => `- ${w}`).join('\n')}\n` : '',
    list('Fonts loaded', d.fontsLoaded.map(f => ({ value: f, weight: '' })), r => r.value),
    list('Families by use', d.families),
    list('Type styles (role · family · weight · size/line · tracking)', d.typeStyles, r => `${r.value}  (${r.weight} chars)  "${r.sample ?? ''}"`),
    list('Ink', d.ink), list('Fills', d.fills), list('Borders', d.borders), list('Radii', d.radii),
    list('Shadows', d.shadows), list('Gradients', d.gradients), list('Spacing', d.spacing), list('Widths', d.widths),
    list('Transitions', d.transitions), list('Animations in use', d.animations),
    d.keyframes.length ? `## Keyframes in use\n${d.keyframes.map(k => `- \`${k}\``).join('\n')}\n` : '',
    Object.keys(d.rootVars).length ? `## :root variables\n${Object.entries(d.rootVars).slice(0, 60).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n` : '',
    hovers.length ? `## Hover states (first screen)\n${hovers.map(h => `- ${h.label}: ${h.transition}; ${Object.keys(h.changed).length ? Object.entries(h.changed).map(([k, v]) => `${k} ${v[0]} → ${v[1]}`).join('; ') : 'no measurable change'}`).join('\n')}\n` : '',
  ].filter(Boolean).join('\n');
}

async function site(argv) {
  const [url, out] = positional(argv);
  if (!url || !out) { console.error(USAGE); return 1; }
  const slices = Number(flag(argv, '--slices') ?? 8);
  mkdirSync(out, { recursive: true });
  return withBrowser(async browser => {
    const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await desk.goto(url, { waitUntil: 'load', timeout: 45000 });
    await desk.waitForTimeout(1200);
    const consent = await desk.evaluate(acceptConsent);
    if (consent) await desk.waitForTimeout(600);
    await desk.evaluate(() => document.fonts.ready);

    // Hover states of the first screen's actions, before scrolling disturbs anything.
    const actions = await desk.evaluate(firstScreenActions, 6);
    const hovers = [];
    for (const a of actions) {
      const loc = desk.locator(`[data-taste-hover="${a.index}"]`);
      const n = String(a.index + 1).padStart(2, '0');
      try {
        const box = await loc.boundingBox();
        if (!box) continue;
        const clip = { x: Math.max(0, box.x - 12), y: Math.max(0, box.y - 12), width: box.width + 24, height: box.height + 24 };
        await desk.mouse.move(2, 2);
        await desk.waitForTimeout(a.waitMs + 60);
        const rest = await desk.evaluate(actionStyle, a.index);
        await desk.screenshot({ path: join(out, `hover-${n}-rest.png`), clip });
        await loc.hover({ timeout: 2000 });
        await desk.waitForTimeout(a.waitMs + 60);
        const hov = await desk.evaluate(actionStyle, a.index);
        await desk.screenshot({ path: join(out, `hover-${n}-hover.png`), clip });
        const changed = Object.fromEntries(Object.keys(rest ?? {}).filter(k => rest[k] !== hov?.[k]).map(k => [k, [rest[k], hov[k]]]));
        hovers.push({ ...a, changed });
      } catch { /* an action that moves or hides on hover: skip it */ }
    }
    await desk.mouse.move(2, 2);

    const digest = await desk.evaluate(digestPage);
    const total = digest.pageHeight;
    const shots = [];
    for (let i = 0, y = 0; i < slices && y < total; i++, y += 900) {
      await desk.evaluate(top => scrollTo(0, top), y);
      await desk.waitForTimeout(450);
      const name = `desktop-${String(i + 1).padStart(2, '0')}.png`;
      await desk.screenshot({ path: join(out, name) });
      shots.push(name);
    }

    const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await phone.goto(url, { waitUntil: 'load', timeout: 45000 });
    await phone.waitForTimeout(1000);
    await phone.evaluate(acceptConsent);
    const phoneH = await phone.evaluate(() => document.documentElement.scrollHeight);
    for (let i = 0, y = 0; i < 4 && y < phoneH; i++, y += 844) {
      await phone.evaluate(top => scrollTo(0, top), y);
      await phone.waitForTimeout(400);
      const name = `phone-${String(i + 1).padStart(2, '0')}.png`;
      await phone.screenshot({ path: join(out, name) });
      shots.push(name);
    }

    const full = { ...digest, consentClicked: consent, hovers, shots };
    writeFileSync(join(out, 'digest.json'), JSON.stringify(full, null, 2));
    writeFileSync(join(out, 'digest.md'), digestMarkdown(digest, hovers));
    console.log(`${out}: ${shots.length} screens, ${hovers.length} hover pairs, digest.md and digest.json${consent ? ` (clicked consent "${consent}")` : ''}`);
    for (const w of digest.warnings) console.log(`warning: ${w}`);
    console.log('First screen for the Source piece: desktop-01.png');
    return 0;
  });
}

// ─── image, pick, crop ───

async function imageOp(arg) {
  return withBrowser(async browser => {
    const page = await browser.newPage();
    await page.setContent('<!doctype html><body></body>');
    return { result: await page.evaluate(imageWork, arg) };
  });
}

async function image(argv) {
  const [file, out] = positional(argv);
  if (!file || !out) { console.error(USAGE); return 1; }
  mkdirSync(out, { recursive: true });
  const r = await imageOp({ src: imageDataUrl(file), mode: 'analyse' });
  if (typeof r === 'number') return r;
  const { width, height, gridStep, palette, grid } = r.result;
  writeDataUrl(join(out, 'grid.png'), grid);
  const summary = { file: basename(file), width, height, gridStep, palette };
  writeFileSync(join(out, 'image.json'), JSON.stringify(summary, null, 2));
  console.log(`${basename(file)}: ${width}x${height}, grid every ${gridStep}px -> ${join(out, 'grid.png')}`);
  console.log('palette (share of pixels):');
  for (const p of palette) console.log(`  ${p.hex}  ${p.share}%`);
  return 0;
}

async function pick(argv) {
  const [file, ...pts] = positional(argv);
  const points = pts.map(p => p.split(',').map(Number)).filter(p => p.length === 2 && p.every(Number.isFinite));
  if (!file || !points.length) { console.error(USAGE); return 1; }
  const r = await imageOp({ src: imageDataUrl(file), mode: 'pick', points });
  if (typeof r === 'number') return r;
  for (const p of r.result) console.log(`${p.x},${p.y}  ${p.hex}${p.alpha < 1 ? ` alpha ${p.alpha}` : ''}`);
  return 0;
}

async function crop(argv) {
  const [file, rectArg, out] = positional(argv);
  const rect = rectArg?.split(',').map(Number);
  if (!file || !out || rect?.length !== 4 || !rect.every(Number.isFinite)) { console.error(USAGE); return 1; }
  const r = await imageOp({ src: imageDataUrl(file), mode: 'crop', rect, scale: Number(flag(argv, '--scale') ?? 1) });
  if (typeof r === 'number') return r;
  writeDataUrl(out, r.result.png);
  console.log(`${out}: ${r.result.width}x${r.result.height}`);
  return 0;
}

// ─── check ───

async function renderedChecks(file, pieces, shots) {
  const chromium = await loadPlaywright();
  if (!chromium) return { ran: false, reason: 'Playwright not installed', findings: [] };
  const findings = [];
  const add = (id, severity, message, piece) => findings.push({ id, severity, message, ...(piece ? { piece } : {}) });
  let browser;
  try {
    browser = await launch(chromium);
    const url = pathToFileURL(resolve(file)).href;
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);

    // Fonts named in --taste-* values that never loaded (system and generic faces are fine).
    const fonts = await page.evaluate(() => {
      const generic = /^(ui-[\w-]+|system-ui|-apple-system|blinkmacsystemfont|serif|sans-serif|monospace|cursive|fantasy|arial|helvetica( neue)?|georgia|times( new roman)?|courier( new)?|menlo|consolas|sf mono|segoe ui|verdana|tahoma)$/i;
      const rs = getComputedStyle(document.documentElement);
      const names = new Set();
      for (const sheet of document.styleSheets) {
        let rules; try { rules = sheet.cssRules; } catch { continue; }
        for (const r of rules) if (r.style) for (const p of r.style) if (p.startsWith('--taste-')) {
          const v = rs.getPropertyValue(p).trim();
          if (/["']|,/.test(v) && !/^(#|rgb|hsl|oklch|cubic|\d)/.test(v)) names.add(v.split(',')[0].replace(/["']/g, '').trim());
        }
      }
      const loaded = new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '').toLowerCase()));
      return [...names].filter(n => !generic.test(n) && !loaded.has(n.toLowerCase()));
    });
    for (const f of fonts) add('font-not-loaded', 'error', `font "${f}" is named in the values but never loaded: add it to the <link> in <head>`);
    for (const e of [...new Set(errors)].slice(0, 5)) add('console-error', 'error', `console error: ${e.slice(0, 160)}`);

    if (shots) mkdirSync(shots, { recursive: true });
    for (const p of pieces.filter(x => x.id)) {
      // Reduced motion: every piece is judged at rest, in the end state its reduced-motion rule shows.
      const solo = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      const pieceErrors = [];
      solo.on('pageerror', e => pieceErrors.push(e.message));
      await solo.goto(`${url}?solo=${encodeURIComponent(p.id)}`, { waitUntil: 'load' });
      await solo.evaluate(() => document.fonts.ready);
      await solo.waitForTimeout(300);
      const r = await solo.evaluate(inspectSoloPiece);
      if (r.missing) add('not-rendered', 'error', `"${p.name}" did not render`, p.id);
      else {
        if (r.cut) add('cut-off', 'warn', `"${p.name}" has content past its ${r.w}x${r.h} frame; raise data-h or drop it to fit`, p.id);
        if (r.touching.length) add('text-touching', 'warn', `"${p.name}" has text within 4px of the frame ("${r.touching[0]}"); widen data-w or pad :host`, p.id);
        if (!r.ground) add('no-ground', 'warn', `"${p.name}" renders on a transparent ground`, p.id);
        if (r.greyBoxes) add('grey-box', 'warn', `"${p.name}" has ${r.greyBoxes} flat grey box(es) where a picture should be drawn`, p.id);
        if (shots) await solo.locator('.tc-host').screenshot({ path: join(shots, `${p.id}.png`) });
      }
      for (const e of pieceErrors.slice(0, 2)) add('console-error', 'error', `"${p.name}": ${e.slice(0, 160)}`, p.id);
      await solo.close();
    }
    return { ran: true, findings };
  } catch (err) {
    return { ran: false, reason: err.message, findings };
  } finally {
    if (browser) await browser.close();
  }
}

async function check(argv) {
  const [file] = positional(argv);
  if (!file || !existsSync(file)) { console.error(file ? `crisp taste: ${file} not found` : USAGE); return 1; }
  const json = argv.includes('--json');
  const dir = dirname(resolve(file));
  const html = readFileSync(file, 'utf8');
  const gi = join(dir, '.gitignore');
  const stat = checkStatic(html, { files: readdirSync(dir), gitignore: existsSync(gi) ? readFileSync(gi, 'utf8') : '' });
  const rendered = await renderedChecks(file, stat.pieces, flag(argv, '--shots'));
  const findings = [...stat.findings, ...rendered.findings];
  const errors = findings.filter(f => f.severity === 'error').length;
  const report = {
    file,
    pieces: stat.pieces.length,
    values: stat.values.length,
    rules: stat.header?.fields.Rules?.length ?? 0,
    rendered: rendered.ran ? 'ran' : `not run (${rendered.reason})`,
    errors,
    warnings: findings.length - errors,
    findings,
  };
  if (json) console.log(JSON.stringify(report, null, 2));
  else {
    console.log(`${file}: ${report.pieces} pieces, ${report.values} values, ${report.rules} rules; rendered checks ${report.rendered}`);
    for (const f of findings) console.log(`[${f.severity}] ${f.id}${f.piece ? ` (${f.piece})` : ''} - ${f.message}`);
    console.log(`${errors} errors, ${report.warnings} warnings`);
  }
  if (errors) return 2;
  return rendered.ran ? 0 : 3;
}

export async function runTaste(argv) {
  const [cmd, ...rest] = argv;
  try {
    switch (cmd) {
      case 'init': return init(rest);
      case 'site': return await site(rest);
      case 'image': return await image(rest);
      case 'pick': return await pick(rest);
      case 'crop': return await crop(rest);
      case 'check': return await check(rest);
      default: console.error(USAGE); return cmd ? 1 : 0;
    }
  } catch (err) {
    console.error(`crisp taste: ${err.message}`);
    return 1;
  }
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) process.exitCode = await runTaste(process.argv.slice(2));
