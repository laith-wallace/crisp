import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkStatic, parseHeader, parseTemplates, parseValues } from '../../scripts/taste/check-static.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const GOOD = readFileSync(join(HERE, '..', 'fixtures', 'taste', 'good.html'), 'utf8');
const CLI = join(HERE, '..', '..', 'bin', 'crisp.mjs');
const FILES = ['index.html', 'canvas.js', '.gitignore'];

const errorIds = (html, ctx = { files: FILES, gitignore: 'source.*\n' }) =>
  new Set(checkStatic(html, ctx).findings.filter(f => f.severity === 'error').map(f => f.id));

// Rewrite one rule line of the fixture's header.
const withRule = (html, rule) => html.replace(/(Rules:\s+- )[^\n]*/, `$1${rule}`);

test('the fixture canvas passes every file check', () => {
  const { findings, pieces, values, header } = checkStatic(GOOD, { files: FILES, gitignore: 'source.*\n' });
  assert.deepEqual(findings.filter(f => f.severity === 'error'), []);
  assert.equal(pieces.length, 11);
  assert.ok(values.length >= 4 && values.length <= 12);
  assert.equal(header.fields.Rules.length, 6);
});

test('header parsing reads fields and every rule', () => {
  const h = parseHeader(GOOD);
  for (const field of ['Feels', 'Rules', 'Swaps', 'Avoid']) assert.ok(field in h.fields, field);
  assert.match(h.fields.Rules[0], /^Ink #2c3437/);
});

test('templates and values parse', () => {
  const t = parseTemplates(GOOD);
  assert.ok(t.find(p => p.id === 'signature' && p.w === 960));
  assert.ok(parseValues(GOOD).includes('--taste-accent'));
});

test('a missing required piece fails', () => {
  const html = GOOD.replace(/<template id="palette"[\s\S]*?<\/template>/, '');
  assert.ok(errorIds(html).has('missing-kind'));
});

test('rules need a number, one line, and no coordinates', () => {
  assert.ok(errorIds(withRule(GOOD, 'Headings feel tight and confident')).has('rule-no-number'));
  assert.ok(errorIds(withRule(GOOD, 'Hero image at x = 752, 2 columns')).has('rule-coordinate'));
  assert.ok(errorIds(withRule(GOOD, `Radius 4 ${'and more words '.repeat(12)}`)).has('rule-long'));
});

test('width limits by kind', () => {
  assert.ok(errorIds(GOOD.replace('id="buttons" data-name="Button · primary and secondary, rest, hover, focus" data-w="560"', 'id="buttons" data-name="Button · primary and secondary, rest, hover, focus" data-w="900"')).has('too-wide'));
  assert.ok(!errorIds(GOOD).has('too-wide'), 'Signature at 960 is allowed');
});

test('duplicate ids, placeholders and repeated lines fail', () => {
  assert.ok(errorIds(GOOD.replace('id="badges"', 'id="buttons"')).has('duplicate-id'));
  assert.ok(errorIds(GOOD.replace('Ship it on Friday', 'TODO headline')).has('placeholder'));
  const repeated = GOOD.replace('<h3>Runtime for this project</h3>', '<h3>Build where your code already runs</h3>');
  assert.ok(errorIds(repeated).has('repeated-line'));
});

test('motion needs reduced motion; controls need focus styles', () => {
  assert.ok(errorIds(GOOD.replace('@media (prefers-reduced-motion: reduce) { .bar { animation: none; } }', '')).has('motion-no-reduced'));
  assert.ok(errorIds(GOOD.replace('a:focus-visible { outline: 2px solid var(--taste-accent); outline-offset: 1px; }', '')).has('no-focus-style'));
});

test('pictures: only source.*, shown once, and git-ignored', () => {
  assert.ok(errorIds(GOOD, { files: [...FILES, 'hero.png'], gitignore: 'source.*\n' }).has('picture-file'));
  assert.ok(errorIds(GOOD, { files: [...FILES, 'source.png'], gitignore: '' }).has('source-not-ignored'));
  const outside = GOOD.replace('<div class="glow" aria-hidden="true"></div>', '<img src="source.png" alt="">');
  assert.ok(errorIds(outside).has('source-outside'));
});

test('crisp taste init copies the runtime and ignores the source', () => {
  const dir = mkdtempSync(join(tmpdir(), 'taste-'));
  try {
    execFileSync('node', [CLI, 'taste', 'init', join(dir, 'x'), '--title', 'Test'], { encoding: 'utf8' });
    for (const f of ['canvas.js', 'index.html', '.gitignore']) assert.ok(existsSync(join(dir, 'x', f)), f);
    assert.match(readFileSync(join(dir, 'x', '.gitignore'), 'utf8'), /^source\.\*$/m);
    assert.match(readFileSync(join(dir, 'x', 'index.html'), 'utf8'), /<title>Taste · Test<\/title>/);
    // The untouched starter must not pass: it is full of REPLACE markers.
    assert.ok(errorIds(readFileSync(join(dir, 'x', 'index.html'), 'utf8')).has('placeholder'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
