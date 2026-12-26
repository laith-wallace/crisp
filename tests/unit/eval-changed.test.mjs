import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { loadCases, selectCases } from '../../scripts/eval-changed.mjs';

const cases = [
  { name: 'audit-a', tags: ['graded', 'crisp-audit'] },
  { name: 'audit-b', tags: ['graded', 'crisp-audit', 'judgement'] },
  { name: 'copy-a', tags: ['graded', 'crisp-copy'] },
];

test('a changed skill selects its graded cases', () => {
  assert.deepEqual(selectCases(['skills/crisp-audit/references/x.md', 'README.md'], cases), { selected: ['audit-a', 'audit-b'], uncovered: [] });
});

test('a changed case selects itself', () => {
  assert.deepEqual(selectCases(['evals/graded/copy-a/prompt.md'], cases).selected, ['copy-a']);
});

test('a changed skill with no graded case is reported', () => {
  assert.deepEqual(selectCases(['skills/crisp-3d/SKILL.md'], cases), { selected: [], uncovered: ['crisp-3d'] });
});

test('built copies and shared sources select nothing on their own', () => {
  assert.deepEqual(selectCases(['.claude/skills/crisp-audit/SKILL.md', 'skills/_shared/taste.md'], cases), { selected: [], uncovered: [] });
});

test('every real graded case names a skill that exists', () => {
  const real = loadCases();
  assert.ok(real.length > 0);
  for (const c of real) {
    assert.ok(c.tags.some(t => existsSync(new URL(`../../skills/${t}/SKILL.md`, import.meta.url))), `${c.name} has no skill tag`);
  }
});
