import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = p => readFileSync(join(ROOT, p), 'utf8');
const audit = read('skills/crisp-audit/SKILL.md');

// Ids are permanent: saved reports refer to them. Add new ids at the end; never edit this list otherwise.
const EXPECTED_IDS = [
  'C-01', 'C-02', 'C-03', 'C-04', 'C-05',
  'R-01', 'R-02', 'R-03', 'R-04', 'R-05', 'R-06',
  'I-01', 'I-02', 'I-03', 'I-04',
  'S-01', 'S-02', 'S-03', 'S-04', 'S-05',
  'P-01', 'P-02', 'P-03', 'P-04',
];

test('every fail indicator carries one permanent pattern id', () => {
  const ids = [...audit.matchAll(/^- \*\*([CRISP]-\d{2})\*\* /gm)].map(m => m[1]);
  assert.deepEqual(ids, EXPECTED_IDS);
  const blocks = [...audit.matchAll(/Fail indicators:\n((?:- .*\n)+)/g)];
  assert.equal(blocks.length, 5);
  for (const [, block] of blocks) {
    for (const line of block.trim().split('\n')) assert.match(line, /^- \*\*[CRISP]-\d{2}\*\* /);
  }
});

test('the graded payment fixture matches its source copy', () => {
  assert.equal(
    read('evals/graded/audit-payment-approval/fixture/payment-approval.md'),
    read('tests/fixtures/payment-approval.md'),
  );
});
