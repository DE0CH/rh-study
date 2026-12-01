import { buildKnowledgeGraph } from './parser.mjs';

/**
 * Pure diff + state reconciliation for in-place live note updates.
 * Ensures incoming changes never reset the reader's position, pinned pane,
 * reading trail, expanded proof steps, or interactive toy controls.
 */

export function fingerprintNote(note) {
  return JSON.stringify({
    title: note.title,
    type: note.type,
    status: note.status,
    depends_on: note.depends_on,
    symbols: note.symbols,
    rawBody: note.rawBody,
  });
}

export function diffGraphs(prevGraph, nextGraph) {
  const added = [];
  const updated = [];
  const removed = [];

  for (const nextNote of nextGraph.notes) {
    const prevNote = prevGraph.byId.get(nextNote.id);
    if (!prevNote) {
      added.push(nextNote.id);
    } else if (fingerprintNote(prevNote) !== fingerprintNote(nextNote)) {
      updated.push(nextNote.id);
    }
  }

  for (const prevNote of prevGraph.notes) {
    if (!nextGraph.byId.has(prevNote.id)) {
      removed.push(prevNote.id);
    }
  }

  return { added, updated, removed };
}

/**
 * Collect default collapsed proof-step keys for a single note (skeleton mode).
 */
export function collectCollapsedKeys(pane, note) {
  const keys = [];
  if (!note) return keys;
  const walk = (nodes, prefix, scope = '') => {
    nodes.forEach((node, idx) => {
      const key = `${pane}:${note.id}:${scope}${prefix}${idx}`;
      if (node.children.length > 0) {
        keys.push(key);
      }
      walk(node.children, `${prefix}${idx}.`, scope);
    });
  };
  walk(note.proofTree || [], '');
  (note.sections?.extra || []).forEach((sec, sIdx) => {
    if (sec.tree && sec.tree.length) {
      walk(sec.tree, '', `x${sIdx}:`);
    }
  });
  return keys;
}

/**
 * Reconcile UI state when a newer knowledge graph arrives.
 * Preserves activeId, pinnedId, trail, dagSelectedId, and every existing
 * expanded/collapsed proof step; only falls back if a referenced note was deleted.
 */
export function reconcileState(state, prevGraph, nextGraph) {
  const diff = diffGraphs(prevGraph, nextGraph);
  const changed = diff.added.length > 0 || diff.updated.length > 0 || diff.removed.length > 0;

  const fallbackId = nextGraph.byId.has('conj-riemann-hypothesis')
    ? 'conj-riemann-hypothesis'
    : nextGraph.notes[0]?.id || '';

  const activeId = nextGraph.byId.has(state.activeId) ? state.activeId : fallbackId;
  const pinnedId =
    state.pinnedId && state.pinnedId !== activeId && nextGraph.byId.has(state.pinnedId)
      ? state.pinnedId
      : '';
  const dagSelectedId = nextGraph.byId.has(state.dagSelectedId) ? state.dagSelectedId : activeId;
  const inlinePeekId =
    state.inlinePeekId && nextGraph.byId.has(state.inlinePeekId) ? state.inlinePeekId : '';

  const trail = (state.trail || []).filter((id) => nextGraph.byId.has(id));
  if (activeId && !trail.includes(activeId)) {
    trail.push(activeId);
  }

  // Keep user's existing open/closed proof step choices untouched;
  // only initialize newly added notes to collapsed skeleton mode,
  // and prune keys belonging to removed notes.
  const removedSet = new Set(diff.removed);
  const collapsedSteps = new Set();
  for (const key of state.collapsedSteps || []) {
    const parts = key.split(':');
    const noteId = parts[1];
    if (!removedSet.has(noteId)) {
      collapsedSteps.add(key);
    }
  }
  for (const newId of diff.added) {
    const note = nextGraph.byId.get(newId);
    for (const k of collectCollapsedKeys('main', note)) collapsedSteps.add(k);
    for (const k of collectCollapsedKeys('pin', note)) collapsedSteps.add(k);
  }

  return {
    changed,
    diff,
    nextState: {
      ...state,
      activeId,
      pinnedId,
      dagSelectedId,
      inlinePeekId,
      trail,
      collapsedSteps,
    },
  };
}

const VALID_TABS = new Set(['reader', 'graph', 'notation', 'toys']);

export function serializeState(state) {
  return JSON.stringify({
    tab: state.tab,
    activeId: state.activeId,
    pinnedId: state.pinnedId,
    trail: state.trail,
    collapsedSteps: [...state.collapsedSteps],
    dagSelectedId: state.dagSelectedId,
    dagFilter: state.dagFilter,
    toyNumZeros: state.toyNumZeros,
    toyBeta: state.toyBeta,
    hardyWindow: state.hardyWindow,
    hardyCursorT: state.hardyCursorT,
    dirichletSigma: state.dirichletSigma,
    dirichletT: state.dirichletT,
    dirichletN: state.dirichletN,
  });
}

export function deserializeState(rawJson, graph, baseState) {
  if (!rawJson) return baseState;
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object') return baseState;

    const tab = VALID_TABS.has(parsed.tab) ? parsed.tab : baseState.tab;
    const activeId = graph.byId.has(parsed.activeId) ? parsed.activeId : baseState.activeId;
    const pinnedId =
      parsed.pinnedId === ''
        ? ''
        : parsed.pinnedId && parsed.pinnedId !== activeId && graph.byId.has(parsed.pinnedId)
        ? parsed.pinnedId
        : baseState.pinnedId;
    const trail = Array.isArray(parsed.trail)
      ? parsed.trail.filter((id) => graph.byId.has(id)).slice(-8)
      : baseState.trail;
    const collapsedSteps = Array.isArray(parsed.collapsedSteps)
      ? new Set(parsed.collapsedSteps.filter((k) => typeof k === 'string'))
      : baseState.collapsedSteps;
    const dagSelectedId = graph.byId.has(parsed.dagSelectedId)
      ? parsed.dagSelectedId
      : baseState.dagSelectedId;
    const dagFilter = typeof parsed.dagFilter === 'string' ? parsed.dagFilter : baseState.dagFilter;
    const toyNumZeros =
      typeof parsed.toyNumZeros === 'number' && parsed.toyNumZeros >= 0 && parsed.toyNumZeros <= 50
        ? parsed.toyNumZeros
        : baseState.toyNumZeros;
    const toyBeta =
      typeof parsed.toyBeta === 'number' && parsed.toyBeta >= 0.5 && parsed.toyBeta <= 0.9
        ? parsed.toyBeta
        : baseState.toyBeta;
    const hardyWindow =
      typeof parsed.hardyWindow === 'number' && parsed.hardyWindow >= 0 && parsed.hardyWindow <= 3
        ? parsed.hardyWindow
        : baseState.hardyWindow;
    const hardyCursorT =
      typeof parsed.hardyCursorT === 'number' && Number.isFinite(parsed.hardyCursorT)
        ? parsed.hardyCursorT
        : baseState.hardyCursorT;
    const dirichletSigma =
      typeof parsed.dirichletSigma === 'number' && parsed.dirichletSigma >= 0.2 && parsed.dirichletSigma <= 3.0
        ? parsed.dirichletSigma
        : baseState.dirichletSigma;
    const dirichletT =
      typeof parsed.dirichletT === 'number' && parsed.dirichletT >= -2 && parsed.dirichletT <= 30
        ? parsed.dirichletT
        : baseState.dirichletT;
    const dirichletN =
      typeof parsed.dirichletN === 'number' && parsed.dirichletN >= 1 && parsed.dirichletN <= 500
        ? parsed.dirichletN
        : baseState.dirichletN;

    return {
      ...baseState,
      tab,
      activeId,
      pinnedId,
      trail: trail.length ? trail : activeId ? [activeId] : [],
      collapsedSteps,
      dagSelectedId,
      dagFilter,
      toyNumZeros,
      toyBeta,
      hardyWindow,
      hardyCursorT,
      dirichletSigma,
      dirichletT,
      dirichletN,
    };
  } catch {
    return baseState;
  }
}

export function encodeHash(state) {
  const params = new URLSearchParams();
  if (state.tab && state.tab !== 'reader') params.set('tab', state.tab);
  if (state.activeId) params.set('note', state.activeId);
  if (state.pinnedId) params.set('pin', state.pinnedId);
  const str = params.toString();
  return str ? `#${str}` : '';
}

export function decodeHash(hash, graph) {
  const clean = (hash || '').replace(/^#/, '');
  if (!clean) return {};
  const params = new URLSearchParams(clean);
  const out = {};
  const tab = params.get('tab');
  if (tab && VALID_TABS.has(tab)) out.tab = tab;
  const note = params.get('note');
  if (note && graph.byId.has(note)) out.activeId = note;
  const pin = params.get('pin');
  if (pin !== null) {
    if (pin === '') out.pinnedId = '';
    else if (graph.byId.has(pin)) out.pinnedId = pin;
  }
  return out;
}

export function buildGraphFromPayload(payload) {
  const notes = Array.isArray(payload?.notes) ? payload.notes : [];
  return buildKnowledgeGraph(notes);
}
