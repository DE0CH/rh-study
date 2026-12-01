import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildKnowledgeGraph, computeImpact, parseNote, parseProofTree } from '../src/lib/parser.mjs';

test('parseProofTree parses nested collapsible Lamport-style blocks', () => {
  const tree = parseProofTree(`
- Outer claim 1 {
  - Inner detail A
  - Inner detail B {
    - Sub-step i
  }
}
- Outer claim 2
`);
  assert.equal(tree.length, 2);
  assert.equal(tree[0].summary, 'Outer claim 1');
  assert.equal(tree[0].children.length, 2);
  assert.equal(tree[0].children[1].children[0].summary, 'Sub-step i');
  assert.equal(tree[1].summary, 'Outer claim 2');
});

test('buildKnowledgeGraph detects broken wikilinks, cycles, and symbol overloads', () => {
  const n1 = parseNote(
    `---
id: a
title: Node A
type: lemma
status: verified
depends_on: [b]
symbols:
  - "\\\\chi(s): first meaning"
---
## Statement
Uses [[missing-node]].
`,
    'a.md'
  );
  const n2 = parseNote(
    `---
id: b
title: Node B
type: lemma
status: reading
depends_on: [a]
symbols:
  - "\\\\chi(s): second meaning"
---
## Statement
Back to [[a]].
`,
    'b.md'
  );

  const g = buildKnowledgeGraph([n1, n2]);
  assert.equal(g.hasCycle, true);
  assert.ok(g.diagnostics.some((d) => d.code === 'broken-link'));
  assert.ok(g.diagnostics.some((d) => d.code === 'cycle'));
  assert.ok(g.diagnostics.some((d) => d.code === 'symbol-overload'));
});

test('actual notes/ directory validates cleanly with zero errors and accurate impact tracing', () => {
  const notesDir = path.resolve(process.cwd(), 'notes');
  const files = fs.readdirSync(notesDir).filter((f) => f.endsWith('.md')).sort();
  assert.ok(files.length >= 10, 'expected at least 10 skeleton notes');

  const notes = files.map((f) => parseNote(fs.readFileSync(path.join(notesDir, f), 'utf8'), f));
  const g = buildKnowledgeGraph(notes);
  const errors = g.diagnostics.filter((d) => d.severity === 'error');
  assert.deepEqual(errors, []);
  assert.equal(g.hasCycle, false);

  const impact = computeImpact(g, 'thm-functional-equation');
  assert.ok(impact.upstream.includes('lem-theta-modular'));
  assert.ok(impact.upstream.includes('def-zeta-dirichlet'));
  assert.ok(impact.downstream.includes('conj-riemann-hypothesis'));
  assert.ok(impact.downstream.includes('cor-trivial-zeros'));
});
