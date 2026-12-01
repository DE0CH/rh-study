import test from 'node:test';
import assert from 'node:assert/strict';
import { buildKnowledgeGraph, parseNote } from '../src/lib/parser.mjs';
import {
  collectCollapsedKeys,
  decodeHash,
  deserializeState,
  diffGraphs,
  encodeHash,
  reconcileState,
  serializeState,
} from '../src/lib/state.mjs';

function makeNote(id, title, body, deps = []) {
  return parseNote(
    `---
id: ${id}
title: ${title}
type: lemma
status: verified
depends_on: [${deps.join(', ')}]
symbols: []
---
## Statement
${body}

## Proof
- Step one {
  - Substep A
}
`,
    `${id}.md`
  );
}

test('reconcileState preserves activeId, pinnedId, trail, and expanded proof steps across live updates', () => {
  const g1 = buildKnowledgeGraph([
    makeNote('lem-a', 'Lemma A', 'Original statement A.'),
    makeNote('lem-b', 'Lemma B', 'Original statement B.', ['lem-a']),
  ]);

  const initialCollapsed = new Set([
    ...collectCollapsedKeys('main', g1.byId.get('lem-a')),
    ...collectCollapsedKeys('pin', g1.byId.get('lem-a')),
    ...collectCollapsedKeys('pin', g1.byId.get('lem-b')),
    // Notice: user intentionally expanded main:lem-b:0 by removing it from collapsedSteps!
  ]);

  const state = {
    tab: 'reader',
    activeId: 'lem-b',
    pinnedId: 'lem-a',
    trail: ['lem-a', 'lem-b'],
    inlinePeekId: '',
    collapsedSteps: initialCollapsed,
    dagSelectedId: 'lem-b',
    dagFilter: 'all',
    toyNumZeros: 25,
    toyBeta: 0.7,
    hardyWindow: 1,
    hardyCursorT: 52.5,
  };

  // Live update: lem-a edited, lem-c added!
  const g2 = buildKnowledgeGraph([
    makeNote('lem-a', 'Lemma A', 'Edited statement A.'),
    makeNote('lem-b', 'Lemma B', 'Original statement B.', ['lem-a']),
    makeNote('lem-c', 'Lemma C', 'Brand new note C.', ['lem-b']),
  ]);

  const { changed, diff, nextState } = reconcileState(state, g1, g2);
  assert.equal(changed, true);
  assert.deepEqual(diff.added, ['lem-c']);
  assert.deepEqual(diff.updated, ['lem-a']);
  assert.deepEqual(diff.removed, []);

  // Reader position and pinned side preserved
  assert.equal(nextState.activeId, 'lem-b');
  assert.equal(nextState.pinnedId, 'lem-a');
  assert.deepEqual(nextState.trail, ['lem-a', 'lem-b']);

  // User's expanded step on lem-b stays expanded; newly added lem-c starts collapsed
  assert.equal(nextState.collapsedSteps.has('main:lem-b:0'), false);
  assert.equal(nextState.collapsedSteps.has('main:lem-c:0'), true);
  assert.equal(nextState.collapsedSteps.has('pin:lem-c:0'), true);
});

test('reconcileState falls back cleanly if a pinned note is deleted', () => {
  const g1 = buildKnowledgeGraph([
    makeNote('lem-a', 'Lemma A', 'A'),
    makeNote('lem-b', 'Lemma B', 'B', ['lem-a']),
  ]);
  const g2 = buildKnowledgeGraph([makeNote('lem-a', 'Lemma A', 'A')]);

  const state = {
    tab: 'reader',
    activeId: 'lem-a',
    pinnedId: 'lem-b',
    trail: ['lem-a', 'lem-b'],
    inlinePeekId: 'lem-b',
    collapsedSteps: new Set(['pin:lem-b:0']),
    dagSelectedId: 'lem-b',
  };

  const { diff, nextState } = reconcileState(state, g1, g2);
  assert.deepEqual(diff.removed, ['lem-b']);
  assert.equal(nextState.activeId, 'lem-a');
  assert.equal(nextState.pinnedId, '');
  assert.equal(nextState.inlinePeekId, '');
  assert.equal(nextState.dagSelectedId, 'lem-a');
  assert.deepEqual(nextState.trail, ['lem-a']);
  assert.equal(nextState.collapsedSteps.has('pin:lem-b:0'), false);
});

test('serializeState / deserializeState and URL hash round-trip cleanly', () => {
  const g = buildKnowledgeGraph([
    makeNote('lem-a', 'Lemma A', 'A'),
    makeNote('lem-b', 'Lemma B', 'B', ['lem-a']),
  ]);

  const base = {
    tab: 'reader',
    activeId: 'lem-a',
    pinnedId: '',
    trail: ['lem-a'],
    collapsedSteps: new Set(['main:lem-a:0']),
    dagSelectedId: 'lem-a',
    dagFilter: 'all',
    toyNumZeros: 20,
    toyBeta: 0.5,
    hardyWindow: 0,
    hardyCursorT: 14.13,
  };

  const saved = {
    ...base,
    tab: 'graph',
    activeId: 'lem-b',
    pinnedId: 'lem-a',
    trail: ['lem-a', 'lem-b'],
    collapsedSteps: new Set(),
    dagSelectedId: 'lem-b',
    toyNumZeros: 40,
    toyBeta: 0.75,
  };

  const restored = deserializeState(serializeState(saved), g, base);
  assert.equal(restored.tab, 'graph');
  assert.equal(restored.activeId, 'lem-b');
  assert.equal(restored.pinnedId, 'lem-a');
  assert.equal(restored.toyNumZeros, 40);
  assert.equal(restored.toyBeta, 0.75);
  assert.equal(restored.collapsedSteps.size, 0);

  const hash = encodeHash(saved);
  const parsedHash = decodeHash(hash, g);
  assert.deepEqual(parsedHash, { tab: 'graph', activeId: 'lem-b', pinnedId: 'lem-a' });
});

test('diffGraphs returns empty diff for identical payloads', () => {
  const g1 = buildKnowledgeGraph([makeNote('lem-a', 'Lemma A', 'Same')]);
  const g2 = buildKnowledgeGraph([makeNote('lem-a', 'Lemma A', 'Same')]);
  assert.deepEqual(diffGraphs(g1, g2), { added: [], updated: [], removed: [] });
});
