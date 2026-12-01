import '@fontsource/archivo/500.css';
import '@fontsource/archivo/600.css';
import '@fontsource/archivo/700.css';
import 'katex/dist/katex.min.css';
import './styles/house.css';

import { initialPayload } from 'virtual:notes';
import {
  computeImpact,
  STATUS_META,
  TYPE_META,
} from './lib/parser.mjs';
import {
  buildGraphFromPayload,
  collectCollapsedKeys,
  decodeHash,
  deserializeState,
  encodeHash,
  reconcileState,
  serializeState,
} from './lib/state.mjs';
import {
  chebyshevPsi,
  explicitFormulaPsi,
  findHardyZeros,
  hardyZ,
  riemannSiegelTheta,
} from './lib/math.mjs';
import { escapeHtml, renderInline, renderRichMarkdown, renderTex } from './lib/render.mjs';

const STORAGE_KEY = 'rh-study:state:v1';
const POLL_INTERVAL_MS = 8000;

let currentVersion = initialPayload.version || '';
let graph = buildGraphFromPayload(initialPayload);

// Precompute Chebyshev psi(x) samples once for instant toy updates
const PSI_XS = [];
const PSI_EXACT = [];
for (let x = 2; x <= 80; x += 0.5) {
  PSI_XS.push(x);
  PSI_EXACT.push(chebyshevPsi(x));
}

const HARDY_WINDOWS = [
  { label: '10 to 45', min: 10, max: 45 },
  { label: '45 to 80', min: 45, max: 80 },
  { label: '80 to 115', min: 80, max: 115 },
  { label: '115 to 145', min: 115, max: 145 },
];

function makeInitialCollapsed(g) {
  const set = new Set();
  for (const n of g.notes) {
    for (const k of collectCollapsedKeys('main', n)) set.add(k);
    for (const k of collectCollapsedKeys('pin', n)) set.add(k);
  }
  return set;
}

const defaultActiveId = graph.byId.has('conj-riemann-hypothesis')
  ? 'conj-riemann-hypothesis'
  : graph.notes[0]?.id || '';

const baseState = {
  tab: 'reader', // reader | graph | notation | toys
  activeId: defaultActiveId,
  pinnedId: graph.byId.has('thm-functional-equation') ? 'thm-functional-equation' : '',
  trail: defaultActiveId ? [defaultActiveId] : [],
  inlinePeekId: '',
  collapsedSteps: makeInitialCollapsed(graph),
  dagSelectedId: defaultActiveId,
  dagFilter: 'all',
  // Toy 1 state
  toyNumZeros: 20,
  toyBeta: 0.5,
  // Toy 2 state
  hardyWindow: 0,
  hardyCursorT: 14.13,
};

function loadInitialState() {
  let saved = baseState;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    saved = deserializeState(raw, graph, baseState);
  } catch {
    // sessionStorage unavailable
  }
  const fromHash = decodeHash(window.location.hash, graph);
  const merged = { ...saved, ...fromHash };
  if (merged.pinnedId && merged.pinnedId === merged.activeId) {
    merged.pinnedId = '';
  }
  if (merged.activeId && !merged.trail.includes(merged.activeId)) {
    merged.trail = [...merged.trail, merged.activeId].slice(-8);
  }
  return merged;
}

let state = loadInitialState();

const live = {
  status: 'ok', // ok | checking | blind
  lastCheckedAt: new Date(),
  lastUpdate: null, // { at: Date, diff: { added, updated, removed } }
  errorText: '',
};

function persistState() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, serializeState(state));
  } catch {
    // ignore storage quota / privacy errors
  }
  const nextHash = encodeHash(state);
  if (window.location.hash !== nextHash) {
    try {
      window.history.replaceState(null, '', nextHash || window.location.pathname + window.location.search);
    } catch {
      // ignore
    }
  }
}

function formatClock(date) {
  if (!date) return '';
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function collapseAllForNote(pane, note) {
  for (const k of collectCollapsedKeys(pane, note)) {
    state.collapsedSteps.add(k);
  }
}

function expandAllForNote(pane, note) {
  if (!note) return;
  const prefix = `${pane}:${note.id}:`;
  for (const k of [...state.collapsedSteps]) {
    if (k.startsWith(prefix)) state.collapsedSteps.delete(k);
  }
}

// ---------- In-Place Live Update Engine ----------

function applyIncomingPayload(payload) {
  if (!payload || !Array.isArray(payload.notes)) return false;
  live.lastCheckedAt = new Date();
  live.status = 'ok';
  live.errorText = '';

  if (payload.version && payload.version === currentVersion) {
    updateSyncPillOnly();
    return false;
  }

  const nextGraph = buildGraphFromPayload(payload);
  const { changed, diff, nextState } = reconcileState(state, graph, nextGraph);

  currentVersion = payload.version || currentVersion;
  if (!changed) {
    updateSyncPillOnly();
    return false;
  }

  // Preserve exact scroll position across the in-place DOM update
  const savedScrollY = window.scrollY;
  graph = nextGraph;
  state = nextState;
  live.lastUpdate = { at: new Date(), diff };
  persistState();
  renderApp({ preserveScrollY: savedScrollY });
  return true;
}

let fetchInFlight = false;

async function pollForUpdates({ manual = false } = {}) {
  if (fetchInFlight) return;
  if (!manual && document.visibilityState === 'hidden') return;
  fetchInFlight = true;
  if (manual) {
    live.status = 'checking';
    updateSyncPillOnly();
  }
  try {
    const res = await fetch('/notes.json', {
      cache: 'no-store',
      credentials: 'same-origin',
      headers: { Accept: 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error(res.ok ? 'Session expired or non-JSON response' : `HTTP ${res.status}`);
    }
    const payload = await res.json();
    applyIncomingPayload(payload);
  } catch (err) {
    live.status = 'blind';
    live.errorText = err instanceof Error ? err.message : 'Cannot check updates';
    updateSyncPillOnly();
  } finally {
    fetchInFlight = false;
  }
}

function updateSyncPillOnly() {
  const pill = document.getElementById('sync-pill');
  if (!pill) return;
  pill.className = `sync-pill${live.status === 'blind' ? ' is-blind' : ''}`;
  pill.innerHTML = syncPillInnerHtml();
}

// ---------- SVG Icons (square stroke, zero Unicode glyphs) ----------

function statusIconSvg(status, size = 14) {
  const s = `width="${size}" height="${size}" viewBox="0 0 16 16" class="st-icon" aria-hidden="true"`;
  switch (status) {
    case 'verified':
      return `<svg ${s}><rect x="2" y="2" width="12" height="12" fill="var(--st-ok)" /></svg>`;
    case 'blackbox':
      return `<svg ${s}><rect x="2.5" y="2.5" width="11" height="11" fill="none" stroke="var(--muted)" stroke-width="2" /></svg>`;
    case 'reading':
      return `<svg ${s}><rect x="2.5" y="2.5" width="11" height="11" fill="none" stroke="var(--st-info)" stroke-width="2" /><polygon points="2,2 14,2 2,14" fill="var(--st-info)" /></svg>`;
    case 'question':
    case 'suspicious':
      return `<svg ${s}><rect x="2" y="2" width="12" height="12" fill="var(--st-warn)" /><line x1="8" y1="4.5" x2="8" y2="9" stroke="#14171a" stroke-width="2" /><rect x="7" y="10.5" width="2" height="2" fill="#14171a" /></svg>`;
    case 'gap':
      return `<svg ${s}><rect x="2" y="2" width="12" height="12" fill="var(--st-bad)" /><line x1="5" y1="5" x2="11" y2="11" stroke="var(--on-line)" stroke-width="2" /><line x1="11" y1="5" x2="5" y2="11" stroke="var(--on-line)" stroke-width="2" /></svg>`;
    default:
      return `<svg ${s}><rect x="2.5" y="2.5" width="11" height="11" fill="none" stroke="var(--ink)" stroke-width="2" /></svg>`;
  }
}

function syncPillInnerHtml() {
  if (live.status === 'blind') {
    return `<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" fill="var(--st-blind)" /><line x1="3" y1="13" x2="13" y2="3" stroke="var(--on-line)" stroke-width="2" /></svg><span>Sync offline — Retry</span>`;
  }
  if (live.status === 'checking') {
    return `<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="2" width="8" height="8" fill="var(--st-info)" /></svg><span>Checking</span>`;
  }
  return `<svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="2" width="8" height="8" fill="var(--st-ok)" /></svg><span>Live ${escapeHtml(formatClock(live.lastCheckedAt))}</span>`;
}

function plusMinusIcon(collapsed) {
  if (collapsed) {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
  }
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
}

function leafIcon() {
  return `<svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="4" y="4" width="4" height="4"/></svg>`;
}

function statusBadge(status) {
  const meta = STATUS_META[status] || { label: status };
  return `<span class="st-pill st-${escapeHtml(status)}">${statusIconSvg(status)}${escapeHtml(meta.label)}</span>`;
}

// ---------- Proof Tree Renderer ----------

function renderProofNodes(nodes, pane, noteId, keyPrefix = '', numPrefix = '', scope = '') {
  if (!nodes.length) return '';
  return nodes
    .map((node, idx) => {
      const keyPath = `${keyPrefix}${idx}`;
      const key = `${pane}:${noteId}:${scope}${keyPath}`;
      const numLabel = `${numPrefix}${idx + 1}`;
      const hasChildren = node.children.length > 0;
      const isCollapsed = hasChildren && state.collapsedSteps.has(key);

      const toggleBtn = hasChildren
        ? `<button type="button" class="proof-toggle" data-toggle-step="${escapeHtml(key)}" aria-expanded="${!isCollapsed}" aria-label="${isCollapsed ? 'Expand step' : 'Collapse step'}">${plusMinusIcon(isCollapsed)}</button>`
        : `<span class="proof-leaf-mark">${leafIcon()}</span>`;

      const extraHtml = node.details.length
        ? `<div class="proof-extra-lines prose">${renderRichMarkdown(node.details.join('\n'), graph.byId)}</div>`
        : '';

      const childrenHtml = hasChildren
        ? `<div class="proof-children">${renderProofNodes(node.children, pane, noteId, `${keyPath}.`, `${numLabel}.`, scope)}</div>`
        : '';

      return `
        <div class="proof-step${isCollapsed ? ' is-collapsed' : ''}">
          <div class="proof-step-head">
            ${toggleBtn}
            <span class="proof-step-num">${escapeHtml(numLabel)}</span>
            <div class="proof-step-text prose">${renderInline(node.summary, graph.byId)}${extraHtml}</div>
          </div>
          ${childrenHtml}
        </div>
      `;
    })
    .join('');
}

// ---------- Single Note Sheet Renderer ----------

function renderNoteSheet(note, pane) {
  if (!note) {
    return `<section class="sheet"><div class="sheet-body"><p>No note selected.</p></div></section>`;
  }

  const isPinnedPane = pane === 'pin';
  const typeLabel = TYPE_META[note.type] || note.type;
  const hasCollapsible = note.proofTree.some((n) => n.children.length > 0);

  const extraSectionsHtml = (note.sections.extra || [])
    .map((sec, sIdx) => {
      if (sec.tree && sec.tree.length) {
        const secHasCollapsible = sec.tree.some((n) => n.children.length > 0);
        return `
          <div class="section-block">
            <div class="section-head">
              <h2 class="section-title">${escapeHtml(sec.title)}</h2>
              ${
                secHasCollapsible
                  ? `<div class="seg-group">
                      <button type="button" class="seg-btn" data-collapse-all="${pane}:${escapeHtml(note.id)}">Skeleton</button>
                      <button type="button" class="seg-btn" data-expand-all="${pane}:${escapeHtml(note.id)}">Expand all</button>
                    </div>`
                  : ''
              }
            </div>
            <div class="proof-tree">${renderProofNodes(sec.tree, pane, note.id, '', '', `x${sIdx}:`)}</div>
          </div>
        `;
      }
      return `
        <div class="section-block">
          <div class="section-head"><h2 class="section-title">${escapeHtml(sec.title)}</h2></div>
          <div class="prose">${renderRichMarkdown(sec.body, graph.byId)}</div>
        </div>
      `;
    })
    .join('');

  const pinnedHeader = isPinnedPane
    ? `<div class="pinned-bar"><span>Reference pane</span><div style="display:flex;gap:8px;"><button type="button" class="pinned-close" data-promote-pin="${escapeHtml(note.id)}">Open in main</button><button type="button" class="pinned-close" data-unpin="1">Close</button></div></div>`
    : '';

  const depsHtml = note.depends_on.length
    ? `<div class="ruled-list">${note.depends_on
        .map((depId) => {
          const dep = graph.byId.get(depId);
          if (!dep) return `<div class="ruled-row"><span>Missing: ${escapeHtml(depId)}</span></div>`;
          return `
            <div class="ruled-row">
              <button type="button" class="ruled-row-btn" data-open-note="${escapeHtml(dep.id)}">
                ${statusIconSvg(dep.status)}
                <span>${escapeHtml(dep.title)}</span>
              </button>
              <button type="button" class="pin-mini" data-pin-note="${escapeHtml(dep.id)}">Pin</button>
            </div>
          `;
        })
        .join('')}</div>`
    : `<p style="color:var(--muted);font-size:var(--t-label);">Root node (no prerequisites).</p>`;

  const usedByHtml = note.dependents.length
    ? `<div class="ruled-list">${note.dependents
        .map((childId) => {
          const child = graph.byId.get(childId);
          if (!child) return '';
          return `
            <div class="ruled-row">
              <button type="button" class="ruled-row-btn" data-open-note="${escapeHtml(child.id)}">
                ${statusIconSvg(child.status)}
                <span>${escapeHtml(child.title)}</span>
              </button>
              <button type="button" class="pin-mini" data-pin-note="${escapeHtml(child.id)}">Pin</button>
            </div>
          `;
        })
        .join('')}</div>`
    : `<p style="color:var(--muted);font-size:var(--t-label);">Leaf node (not yet cited downstream).</p>`;

  const inlinePeekNote = !isPinnedPane && state.inlinePeekId ? graph.byId.get(state.inlinePeekId) : null;
  const inlinePeekHtml = inlinePeekNote
    ? `
      <div class="inline-peek">
        <div class="section-head">
          <div class="note-kicker" style="margin:0;">
            <span class="type-tag">${escapeHtml(TYPE_META[inlinePeekNote.type] || inlinePeekNote.type)}</span>
            ${statusBadge(inlinePeekNote.status)}
            <span class="note-id">${escapeHtml(inlinePeekNote.id)}</span>
          </div>
          <button type="button" class="pin-mini" data-close-inline-peek="1">Dismiss</button>
        </div>
        <div class="peek-title">${escapeHtml(inlinePeekNote.title)}</div>
        <div class="prose">${renderRichMarkdown(inlinePeekNote.sections.statement || inlinePeekNote.sections.intuition, graph.byId)}</div>
        <div class="peek-actions">
          <button type="button" class="btn btn-primary" data-open-note="${escapeHtml(inlinePeekNote.id)}">Open note</button>
          <button type="button" class="btn" data-pin-note="${escapeHtml(inlinePeekNote.id)}">Pin beside</button>
        </div>
      </div>
    `
    : '';

  return `
    <article class="sheet" data-pane="${pane}" data-note-id="${escapeHtml(note.id)}">
      ${pinnedHeader}
      <header class="sheet-header">
        <div>
          <div class="note-kicker">
            <span class="type-tag">${escapeHtml(typeLabel)}</span>
            ${statusBadge(note.status)}
            <span class="note-id">${escapeHtml(note.id)}</span>
            <span>Layer ${note.layer}</span>
          </div>
          <h1 class="note-title">${escapeHtml(note.title)}</h1>
        </div>
        ${
          !isPinnedPane
            ? `<button type="button" class="btn" data-inspect-dag="${escapeHtml(note.id)}">Inspect in Graph</button>`
            : ''
        }
      </header>

      ${
        note.sections.intuition
          ? `
        <div class="section-block">
          <div class="section-head"><h2 class="section-title">Intuition</h2></div>
          <div class="prose">${renderRichMarkdown(note.sections.intuition, graph.byId)}</div>
          ${inlinePeekHtml}
        </div>`
          : inlinePeekHtml
          ? `<div class="section-block">${inlinePeekHtml}</div>`
          : ''
      }

      ${
        note.sections.statement
          ? `
        <div class="section-block">
          <div class="section-head"><h2 class="section-title">Statement</h2></div>
          <div class="statement-box prose">${renderRichMarkdown(note.sections.statement, graph.byId)}</div>
        </div>`
          : ''
      }

      ${
        note.proofTree.length
          ? `
        <div class="section-block">
          <div class="section-head">
            <h2 class="section-title">Proof (structured outline)</h2>
            ${
              hasCollapsible
                ? `<div class="seg-group">
                    <button type="button" class="seg-btn" data-collapse-all="${pane}:${escapeHtml(note.id)}">Skeleton</button>
                    <button type="button" class="seg-btn" data-expand-all="${pane}:${escapeHtml(note.id)}">Expand all</button>
                  </div>`
                : ''
            }
          </div>
          <div class="proof-tree">${renderProofNodes(note.proofTree, pane, note.id)}</div>
        </div>`
          : ''
      }

      ${extraSectionsHtml}

      ${
        note.sections.notes
          ? `
        <div class="section-block">
          <div class="section-head"><h2 class="section-title">Working notes</h2></div>
          <div class="prose">${renderRichMarkdown(note.sections.notes, graph.byId)}</div>
        </div>`
          : ''
      }

      <div class="section-block">
        <div class="dep-grid">
          <div>
            <div class="section-head"><h2 class="section-title">Depends on (${note.depends_on.length})</h2></div>
            ${depsHtml}
          </div>
          <div>
            <div class="section-head"><h2 class="section-title">Used by (${note.dependents.length})</h2></div>
            ${usedByHtml}
          </div>
        </div>
      </div>
    </article>
  `;
}

// ---------- Reader View ----------

function renderReaderView() {
  const active = graph.byId.get(state.activeId);
  const pinned = state.pinnedId && state.pinnedId !== state.activeId ? graph.byId.get(state.pinnedId) : null;
  const idx = graph.notes.findIndex((n) => n.id === state.activeId);
  const prev = idx > 0 ? graph.notes[idx - 1] : null;
  const next = idx >= 0 && idx < graph.notes.length - 1 ? graph.notes[idx + 1] : null;

  const optionsHtml = graph.notes
    .map(
      (n) =>
        `<option value="${escapeHtml(n.id)}"${n.id === state.activeId ? ' selected' : ''}>[L${n.layer}] ${escapeHtml(n.title)} (${escapeHtml(n.status)})</option>`
    )
    .join('');

  const trailHtml = state.trail.length
    ? `
      <div class="trail-bar" aria-label="Reading trail">
        <span class="trail-label">Trail</span>
        ${state.trail
          .map((id) => {
            const n = graph.byId.get(id);
            if (!n) return '';
            return `<button type="button" class="trail-btn${id === state.activeId ? ' is-current' : ''}" data-open-note="${escapeHtml(id)}">${escapeHtml(n.id)}</button>`;
          })
          .join('')}
      </div>
    `
    : '';

  return `
    <div class="reader-toolbar">
      <div class="picker-row">
        <label for="note-picker" class="section-title">Note</label>
        <select id="note-picker" class="note-select">${optionsHtml}</select>
      </div>
      <div class="seg-group">
        <button type="button" class="seg-btn" ${prev ? `data-open-note="${escapeHtml(prev.id)}"` : 'disabled'}>Prev</button>
        <button type="button" class="seg-btn" ${next ? `data-open-note="${escapeHtml(next.id)}"` : 'disabled'}>Next</button>
      </div>
    </div>
    ${trailHtml}
    <div class="reader-grid${pinned ? ' has-pinned' : ''}">
      <div>${renderNoteSheet(active, 'main')}</div>
      ${pinned ? `<div>${renderNoteSheet(pinned, 'pin')}</div>` : ''}
    </div>
  `;
}

// ---------- Graph (DAG) View ----------

function renderGraphView() {
  const selectedId = state.dagSelectedId;
  const impact = selectedId ? computeImpact(graph, selectedId) : { upstream: [], downstream: [] };
  const upstreamSet = new Set(impact.upstream);
  const downstreamSet = new Set(impact.downstream);

  const counts = { all: graph.notes.length };
  for (const n of graph.notes) {
    counts[n.status] = (counts[n.status] || 0) + 1;
  }

  const filterKeys = ['all', 'verified', 'blackbox', 'reading', 'question', 'suspicious', 'gap'].filter(
    (k) => k === 'all' || counts[k] > 0
  );

  const svgWidth = 1180;
  const padX = 24;
  const padY = 24;
  const nodeH = 62;
  const rowGap = 52;
  const colGap = 16;

  const nodePos = new Map();
  let maxY = padY;

  graph.layers.forEach((layerNodes, layerIdx) => {
    const count = layerNodes.length;
    const availW = svgWidth - 2 * padX - (count - 1) * colGap;
    const nodeW = Math.min(280, Math.floor(availW / count));
    const totalRowW = count * nodeW + (count - 1) * colGap;
    const startX = Math.floor((svgWidth - totalRowW) / 2);
    const y = padY + layerIdx * (nodeH + rowGap);

    layerNodes.forEach((n, i) => {
      nodePos.set(n.id, {
        x: startX + i * (nodeW + colGap),
        y,
        w: nodeW,
        h: nodeH,
      });
    });
    maxY = y + nodeH + padY;
  });

  const matchesFilter = (n) => state.dagFilter === 'all' || n.status === state.dagFilter;

  const edgesSvg = graph.edges
    .map((e) => {
      const from = nodePos.get(e.from);
      const to = nodePos.get(e.to);
      if (!from || !to) return '';

      const x1 = from.x + from.w / 2;
      const y1 = from.y + from.h;
      const x2 = to.x + to.w / 2;
      const y2 = to.y;
      const midY = Math.round((y1 + y2) / 2);

      let cls = 'dag-edge';
      if (selectedId) {
        const isUp = (e.to === selectedId || upstreamSet.has(e.to)) && upstreamSet.has(e.from);
        const isDown = (e.from === selectedId || downstreamSet.has(e.from)) && downstreamSet.has(e.to);
        if (isUp) cls += ' is-upstream';
        else if (isDown) cls += ' is-downstream';
        else cls += ' is-dimmed';
      }

      return `<path class="${cls}" d="M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}" />`;
    })
    .join('');

  const nodesSvg = graph.notes
    .map((n) => {
      const pos = nodePos.get(n.id);
      if (!pos) return '';
      const isSelected = n.id === selectedId;
      const isUp = upstreamSet.has(n.id);
      const isDown = downstreamSet.has(n.id);
      const dimmedByFilter = !matchesFilter(n);
      const dimmedBySel = selectedId && !isSelected && !isUp && !isDown;

      const classes = ['dag-node-group'];
      if (isSelected) classes.push('is-selected');
      if (isUp) classes.push('is-upstream');
      if (isDown) classes.push('is-downstream');
      if (dimmedByFilter || dimmedBySel) classes.push('is-dimmed');

      const maxChars = Math.max(16, Math.floor((pos.w - 30) / 7.5));
      const shortTitle = n.title.length > maxChars ? `${n.title.slice(0, maxChars - 1)}…` : n.title;

      let markerColor = 'var(--muted)';
      if (n.status === 'verified') markerColor = 'var(--st-ok)';
      else if (n.status === 'reading') markerColor = 'var(--st-info)';
      else if (n.status === 'question' || n.status === 'suspicious') markerColor = 'var(--st-warn)';
      else if (n.status === 'gap') markerColor = 'var(--st-bad)';

      const markerSvg =
        n.status === 'blackbox'
          ? `<rect x="${pos.x + 10}" y="${pos.y + 12}" width="10" height="10" fill="none" stroke="var(--muted)" stroke-width="2" />`
          : `<rect x="${pos.x + 10}" y="${pos.y + 12}" width="10" height="10" fill="${markerColor}" />`;

      return `
        <g class="${classes.join(' ')}" data-dag-select="${escapeHtml(n.id)}" role="button" tabindex="0">
          <rect class="dag-node-rect" x="${pos.x}" y="${pos.y}" width="${pos.w}" height="${pos.h}" />
          ${markerSvg}
          <text x="${pos.x + 26}" y="${pos.y + 21}" fill="var(--muted)" font-family="var(--num)" font-size="11" font-weight="600">${escapeHtml(TYPE_META[n.type] || n.type)}</text>
          <text x="${pos.x + pos.w - 10}" y="${pos.y + 21}" text-anchor="end" fill="var(--muted)" font-family="var(--num)" font-size="11" font-weight="600">${escapeHtml(STATUS_META[n.status]?.label || n.status)}</text>
          <text x="${pos.x + 10}" y="${pos.y + 44}" fill="var(--ink)" font-family="var(--num)" font-size="13" font-weight="700">${escapeHtml(shortTitle)}</text>
        </g>
      `;
    })
    .join('');

  const mobileLayersHtml = graph.layers
    .map((layerNodes, layerIdx) => {
      const visible = layerNodes.filter(matchesFilter);
      if (!visible.length) return '';
      return `
        <div class="layer-group">
          <div class="layer-label">Layer ${layerIdx}</div>
          <div>
            ${visible
              .map((n) => {
                const cls = ['mobile-node-card'];
                if (n.id === selectedId) cls.push('is-selected');
                else if (upstreamSet.has(n.id)) cls.push('is-upstream');
                else if (downstreamSet.has(n.id)) cls.push('is-downstream');
                return `
                  <button type="button" class="${cls.join(' ')}" data-dag-select="${escapeHtml(n.id)}">
                    <span style="display:flex;align-items:center;gap:8px;min-width:0;">
                      ${statusIconSvg(n.status)}
                      <span>${escapeHtml(n.title)}</span>
                    </span>
                    <span class="note-id">${n.depends_on.length}/${n.dependents.length}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  const selNote = graph.byId.get(selectedId);
  const inspectorHtml = selNote
    ? `
      <section class="sheet">
        <div class="sheet-header">
          <div>
            <div class="note-kicker">
              <span class="type-tag">${escapeHtml(TYPE_META[selNote.type] || selNote.type)}</span>
              ${statusBadge(selNote.status)}
              <span class="note-id">${escapeHtml(selNote.id)}</span>
            </div>
            <h2 class="note-title">${escapeHtml(selNote.title)}</h2>
            <div class="impact-bar">
              <span><strong style="color:var(--st-info);">${impact.upstream.length}</strong> upstream prerequisites</span>
              <span><strong style="color:var(--st-warn-text);">${impact.downstream.length}</strong> downstream dependents (blast radius)</span>
            </div>
          </div>
          <div class="seg-group">
            <button type="button" class="seg-btn is-active" data-open-note="${escapeHtml(selNote.id)}">Open in Reader</button>
            <button type="button" class="seg-btn" data-pin-and-read="${escapeHtml(selNote.id)}">Pin beside</button>
          </div>
        </div>
        <div class="sheet-body prose">
          ${renderRichMarkdown(selNote.sections.statement || selNote.sections.intuition, graph.byId)}
        </div>
      </section>
    `
    : '';

  return `
    <section class="sheet">
      <div class="dag-toolbar">
        <div class="seg-group" role="group" aria-label="Filter by status">
          ${filterKeys
            .map((k) => {
              const label = k === 'all' ? 'All' : STATUS_META[k]?.label || k;
              return `<button type="button" class="seg-btn${state.dagFilter === k ? ' is-active' : ''}" data-dag-filter="${k}">${escapeHtml(label)} (${counts[k] || 0})</button>`;
            })
            .join('')}
        </div>
        <div style="font-size:var(--t-label);color:var(--muted);">
          Click a node to trace prerequisites (blue) and blast radius (amber).
        </div>
      </div>

      <div class="dag-desktop">
        <svg class="dag-svg" viewBox="0 0 ${svgWidth} ${maxY}" role="img" aria-label="Proof dependency graph">
          ${edgesSvg}
          ${nodesSvg}
        </svg>
      </div>

      <div class="dag-mobile">
        ${mobileLayersHtml}
      </div>
    </section>
    ${inspectorHtml}
  `;
}

// ---------- Notation Ledger View ----------

function renderNotationView() {
  const overloadedCount = graph.symbols.filter((s) => s.overloaded).length;
  const rows = graph.symbols
    .map((item) => {
      return item.entries
        .map(
          (entry) => `
          <div class="symbol-row">
            <div class="symbol-cell">${renderTex(entry.symbol, false)}</div>
            <div class="prose">
              ${item.overloaded ? `<span class="overload-flag">Overloaded</span> ` : ''}
              ${renderInline(entry.meaning, graph.byId)}
            </div>
            <div>
              <button type="button" class="ruled-row-btn" data-open-note="${escapeHtml(entry.noteId)}">
                <span>${escapeHtml(entry.noteTitle)}</span>
              </button>
            </div>
          </div>
        `
        )
        .join('');
    })
    .join('');

  return `
    <section class="sheet">
      <div class="sheet-header">
        <div>
          <h1 class="note-title">Notation ledger</h1>
          <p style="font-size:var(--t-label);color:var(--muted);margin-top:4px;">
            Auto-extracted from frontmatter symbols across all notes. Duplicate symbol keys are flagged for collision checks.
          </p>
        </div>
        <div class="plate-row" style="margin:0;">
          <div class="plate">
            <span class="plate-label">Symbols</span>
            <span class="plate-val">${graph.symbols.length}</span>
          </div>
          <div class="plate${overloadedCount > 0 ? ' is-alert' : ''}">
            <span class="plate-label">Overloaded</span>
            <span class="plate-val">${overloadedCount}</span>
          </div>
        </div>
      </div>
      <div class="sheet-body">
        <div class="ruled-list">${rows}</div>
      </div>
    </section>
  `;
}

// ---------- Toys View (Interactive Math Widgets) ----------

function renderExplicitFormulaPlot() {
  const N = state.toyNumZeros;
  const beta = state.toyBeta;

  const approx = PSI_XS.map((x) => explicitFormulaPsi(x, N, beta));
  let maxErr = 0;
  for (let i = 0; i < PSI_XS.length; i += 1) {
    const err = Math.abs(PSI_EXACT[i] - approx[i]);
    if (err > maxErr) maxErr = err;
  }

  const W = 900;
  const H = 340;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;

  const xMin = 2;
  const xMax = 80;
  const allVals = [...PSI_EXACT, ...approx, 0, 85];
  const yMin = Math.min(-10, Math.floor(Math.min(...allVals) / 10) * 10);
  const yMax = Math.max(85, Math.ceil(Math.max(...allVals) / 10) * 10);

  const sx = (x) => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
  const sy = (y) => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

  const exactPts = PSI_XS.map((x, i) => `${sx(x).toFixed(1)},${sy(PSI_EXACT[i]).toFixed(1)}`).join(' ');
  const approxPts = PSI_XS.map((x, i) => `${sx(x).toFixed(1)},${sy(approx[i]).toFixed(1)}`).join(' ');
  const mainLine = `${sx(xMin).toFixed(1)},${sy(xMin).toFixed(1)} ${sx(xMax).toFixed(1)},${sy(xMax).toFixed(1)}`;

  const gridLines = [];
  for (let x = 10; x <= 80; x += 10) {
    const px = sx(x).toFixed(1);
    gridLines.push(
      `<line x1="${px}" y1="${padT}" x2="${px}" y2="${H - padB}" stroke="var(--rule)" stroke-width="1" />`,
      `<text x="${px}" y="${H - 12}" text-anchor="middle" fill="var(--muted)" font-family="var(--num)" font-size="11">${x}</text>`
    );
  }
  const yStep = yMax - yMin > 160 ? 40 : 20;
  for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
    const py = sy(y).toFixed(1);
    gridLines.push(
      `<line x1="${padL}" y1="${py}" x2="${W - padR}" y2="${py}" stroke="var(--rule)" stroke-width="1" />`,
      `<text x="${padL - 8}" y="${Number(py) + 4}" text-anchor="end" fill="var(--muted)" font-family="var(--num)" font-size="11">${y}</text>`
    );
  }

  const offLine = Math.abs(beta - 0.5) > 1e-6;

  return {
    maxErr,
    offLine,
    svg: `
      <svg class="plot-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Explicit formula plot comparing Chebyshev psi(x) with zero sum approximation">
        ${gridLines.join('')}
        <polyline fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4" points="${mainLine}" />
        <polyline fill="none" stroke="var(--ink)" stroke-width="2" points="${exactPts}" />
        <polyline fill="none" stroke="${offLine ? 'var(--st-bad)' : 'var(--st-info)'}" stroke-width="2" points="${approxPts}" />
      </svg>
    `,
  };
}

function renderHardyZPlot() {
  const win = HARDY_WINDOWS[state.hardyWindow] || HARDY_WINDOWS[0];
  const cursorT = Math.min(win.max, Math.max(win.min, state.hardyCursorT));

  const samples = 260;
  const pts = [];
  let maxAbs = 1;
  for (let i = 0; i <= samples; i += 1) {
    const t = win.min + (i / samples) * (win.max - win.min);
    const z = hardyZ(t);
    pts.push({ t, z });
    if (Math.abs(z) > maxAbs) maxAbs = Math.abs(z);
  }

  const zeros = findHardyZeros(win.min, win.max, 360);
  const yLim = Math.ceil(maxAbs * 1.15);

  const W = 900;
  const H = 300;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;

  const sx = (t) => padL + ((t - win.min) / (win.max - win.min)) * (W - padL - padR);
  const sy = (z) => H - padB - ((z + yLim) / (2 * yLim)) * (H - padT - padB);

  const curvePts = pts.map((p) => `${sx(p.t).toFixed(1)},${sy(p.z).toFixed(1)}`).join(' ');
  const zeroY = sy(0).toFixed(1);

  const zeroMarks = zeros
    .map((z) => {
      const px = sx(z).toFixed(1);
      return `<rect x="${Number(px) - 4}" y="${Number(zeroY) - 4}" width="8" height="8" fill="var(--st-ok)" />`;
    })
    .join('');

  const curZ = hardyZ(cursorT);
  const curTheta = riemannSiegelTheta(cursorT);
  const curX = sx(cursorT).toFixed(1);
  const curY = sy(curZ).toFixed(1);

  const xTicks = [];
  for (let t = Math.ceil(win.min / 5) * 5; t <= win.max; t += 5) {
    const px = sx(t).toFixed(1);
    xTicks.push(
      `<line x1="${px}" y1="${padT}" x2="${px}" y2="${H - padB}" stroke="var(--rule)" stroke-width="1" />`,
      `<text x="${px}" y="${H - 12}" text-anchor="middle" fill="var(--muted)" font-family="var(--num)" font-size="11">${t}</text>`
    );
  }

  return {
    win,
    cursorT,
    curZ,
    curTheta,
    zeros,
    svg: `
      <svg class="plot-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hardy Z(t) along the critical line Re(s)=1/2">
        ${xTicks.join('')}
        <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="var(--ink)" stroke-width="1.5" />
        <polyline fill="none" stroke="var(--st-info)" stroke-width="2" points="${curvePts}" />
        ${zeroMarks}
        <line x1="${curX}" y1="${padT}" x2="${curX}" y2="${H - padB}" stroke="var(--st-bad)" stroke-width="1.5" stroke-dasharray="3 3" />
        <rect x="${Number(curX) - 4}" y="${Number(curY) - 4}" width="8" height="8" fill="var(--st-bad)" />
      </svg>
    `,
  };
}

function renderToysView() {
  const ef = renderExplicitFormulaPlot();
  const hz = renderHardyZPlot();

  return `
    <section class="sheet">
      <div class="sheet-header">
        <div>
          <h1 class="note-title">Toy 1: Explicit formula &amp; off-line zero stress test</h1>
          <p style="font-size:var(--t-label);color:var(--muted);margin-top:4px;">
            Compare exact Chebyshev ${renderTex('\\psi(x)')} with ${renderTex('x - \\sum_{n=1}^{N} (x^{\\rho_n}/\\rho_n + x^{\\bar{\\rho}_n}/\\bar{\\rho}_n)')}.
            Drag ${renderTex('\\beta_1')} away from ${renderTex('0.50')} to see how a single off-line zero quadruple wrecks the square-root error bound.
          </p>
        </div>
        <button type="button" class="btn" data-open-note="thm-explicit-formula">Open note</button>
      </div>
      <div class="sheet-body">
        <div class="plate-row">
          <div class="plate">
            <span class="plate-label">Zero pairs N</span>
            <span class="plate-val">${state.toyNumZeros}</span>
          </div>
          <div class="plate${ef.offLine ? ' is-alert' : ''}">
            <span class="plate-label">First zero Re(ρ₁)</span>
            <span class="plate-val">${state.toyBeta.toFixed(2)}</span>
          </div>
          <div class="plate${ef.offLine ? ' is-alert' : ''}">
            <span class="plate-label">Max |ψ(x) − approx|</span>
            <span class="plate-val">${ef.maxErr.toFixed(2)}</span>
          </div>
          <div class="plate">
            <span class="plate-label">√80 baseline</span>
            <span class="plate-val">${Math.sqrt(80).toFixed(2)}</span>
          </div>
        </div>

        <div class="controls-grid">
          <div class="control-field">
            <label class="control-label" for="slider-zeros">
              <span>Zero pairs included (N)</span>
              <strong>${state.toyNumZeros} / 50</strong>
            </label>
            <input id="slider-zeros" class="range-input" type="range" min="0" max="50" step="1" value="${state.toyNumZeros}" />
            <div class="seg-group">
              ${[0, 1, 5, 15, 30, 50]
                .map(
                  (v) =>
                    `<button type="button" class="seg-btn${state.toyNumZeros === v ? ' is-active' : ''}" data-set-zeros="${v}">${v}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="control-field">
            <label class="control-label" for="slider-beta">
              <span>Hypothetical Re(ρ₁) perturbation</span>
              <strong>β₁ = ${state.toyBeta.toFixed(2)}${ef.offLine ? ' (violates RH)' : ' (RH)'}</strong>
            </label>
            <input id="slider-beta" class="range-input" type="range" min="0.50" max="0.90" step="0.02" value="${state.toyBeta.toFixed(2)}" />
            <div class="seg-group">
              ${[0.5, 0.65, 0.75, 0.85]
                .map(
                  (v) =>
                    `<button type="button" class="seg-btn${Math.abs(state.toyBeta - v) < 0.005 ? ' is-active' : ''}" data-set-beta="${v}">${v.toFixed(2)}</button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="plot-frame">
          ${ef.svg}
          <div class="plot-legend">
            <span><span class="swatch" style="background:var(--ink);"></span>Exact ψ(x)</span>
            <span><span class="swatch" style="background:${ef.offLine ? 'var(--st-bad)' : 'var(--st-info)'};"></span>Explicit formula (N=${state.toyNumZeros}, β₁=${state.toyBeta.toFixed(2)})</span>
            <span><span class="swatch" style="background:var(--muted);"></span>Main term y = x</span>
          </div>
        </div>
      </div>
    </section>

    <section class="sheet">
      <div class="sheet-header">
        <div>
          <h1 class="note-title">Toy 2: Hardy's Z(t) critical-line zero detector</h1>
          <p style="font-size:var(--t-label);color:var(--muted);margin-top:4px;">
            ${renderTex('Z(t) = e^{i\\theta(t)}\\zeta(\\tfrac{1}{2} + it)')} is real for real ${renderTex('t')}, so every sign change (green square) certifies a zero on ${renderTex('\\operatorname{Re}(s) = \\tfrac{1}{2}')}.
          </p>
        </div>
        <button type="button" class="btn" data-open-note="conj-riemann-hypothesis">Open RH note</button>
      </div>
      <div class="sheet-body">
        <div class="plate-row">
          <div class="plate">
            <span class="plate-label">Cursor t</span>
            <span class="plate-val">${hz.cursorT.toFixed(2)}</span>
          </div>
          <div class="plate">
            <span class="plate-label">Z(t)</span>
            <span class="plate-val">${hz.curZ.toFixed(4)}</span>
          </div>
          <div class="plate">
            <span class="plate-label">|ζ(½+it)|</span>
            <span class="plate-val">${Math.abs(hz.curZ).toFixed(4)}</span>
          </div>
          <div class="plate">
            <span class="plate-label">Sign changes in window</span>
            <span class="plate-val">${hz.zeros.length}</span>
          </div>
        </div>

        <div class="controls-grid">
          <div class="control-field">
            <span class="control-label"><span>Critical-line window</span><strong>t ∈ [${hz.win.min}, ${hz.win.max}]</strong></span>
            <div class="seg-group">
              ${HARDY_WINDOWS.map(
                (w, idx) =>
                  `<button type="button" class="seg-btn${state.hardyWindow === idx ? ' is-active' : ''}" data-hardy-win="${idx}">${escapeHtml(w.label)}</button>`
              ).join('')}
            </div>
          </div>

          <div class="control-field">
            <label class="control-label" for="slider-t">
              <span>Scrub height t</span>
              <strong>θ(t) = ${hz.curTheta.toFixed(3)} rad</strong>
            </label>
            <input id="slider-t" class="range-input" type="range" min="${hz.win.min}" max="${hz.win.max}" step="0.05" value="${hz.cursorT.toFixed(2)}" />
          </div>
        </div>

        <div class="plot-frame">
          ${hz.svg}
          <div class="plot-legend">
            <span><span class="swatch" style="background:var(--st-info);"></span>Z(t) via Riemann–Siegel</span>
            <span><span class="swatch" style="background:var(--st-ok);height:8px;width:8px;"></span>Detected critical-line zero</span>
            <span><span class="swatch" style="background:var(--st-bad);"></span>Cursor t</span>
          </div>
        </div>

        <div style="margin-top:14px;">
          <div class="section-title" style="margin-bottom:8px;">Detected zeros in [${hz.win.min}, ${hz.win.max}] (click to jump cursor)</div>
          <div class="seg-group">
            ${hz.zeros
              .map(
                (z) =>
                  `<button type="button" class="seg-btn" data-jump-t="${z.toFixed(4)}">${z.toFixed(4)}</button>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

// ---------- Banners (Diagnostics + Live Update) ----------

function renderDiagnostics() {
  if (!graph.diagnostics.length) return '';
  const hasErr = graph.diagnostics.some((d) => d.severity === 'error');
  return `
    <div class="diag-banner${hasErr ? ' is-error' : ''}">
      <strong>Note graph check (${graph.diagnostics.length}):</strong>
      ${graph.diagnostics.map((d) => `${escapeHtml(d.noteId)}: ${escapeHtml(d.message)}`).join('; ')}
    </div>
  `;
}

function renderLiveUpdateBanner() {
  if (!live.lastUpdate) return '';
  const { at, diff } = live.lastUpdate;
  const parts = [];
  if (diff.added.length) parts.push(`+${diff.added.length} added`);
  if (diff.updated.length) parts.push(`${diff.updated.length} updated`);
  if (diff.removed.length) parts.push(`${diff.removed.length} removed`);

  const spotlightId = diff.added[0] || diff.updated[0] || '';
  const spotlightNote = spotlightId ? graph.byId.get(spotlightId) : null;

  return `
    <div class="update-banner" role="status" aria-live="polite">
      <div class="update-banner-text">
        <strong>Synced ${escapeHtml(formatClock(at))}</strong>
        <span>${escapeHtml(parts.join(', '))}</span>
        ${spotlightNote ? `<span class="note-id">${escapeHtml(spotlightNote.id)}</span>` : ''}
      </div>
      <div class="update-banner-actions">
        ${
          spotlightNote && spotlightNote.id !== state.activeId
            ? `<button type="button" class="pin-mini" data-open-note="${escapeHtml(spotlightNote.id)}">Open ${escapeHtml(spotlightNote.id)}</button>`
            : ''
        }
        ${
          spotlightNote && spotlightNote.id !== state.activeId && spotlightNote.id !== state.pinnedId
            ? `<button type="button" class="pin-mini" data-pin-note="${escapeHtml(spotlightNote.id)}">Pin beside</button>`
            : ''
        }
        <button type="button" class="pin-mini" data-dismiss-update="1">Dismiss</button>
      </div>
    </div>
  `;
}

// ---------- Root Render ----------

function renderApp({ preserveScrollY = null } = {}) {
  const app = document.getElementById('app');
  if (!app) return;

  const verifiedCount = graph.notes.filter((n) => n.status === 'verified').length;

  let bodyHtml = '';
  if (state.tab === 'reader') bodyHtml = renderReaderView();
  else if (state.tab === 'graph') bodyHtml = renderGraphView();
  else if (state.tab === 'notation') bodyHtml = renderNotationView();
  else if (state.tab === 'toys') bodyHtml = renderToysView();

  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="topbar-inner">
          <div class="brand">
            <span class="brand-mark">ζ</span>
            <span class="brand-title">Riemann Hypothesis — Study Scaffold</span>
          </div>
          <div class="topbar-meta">
            <span>${graph.notes.length} notes</span>
            <span>${verifiedCount} verified</span>
            <span>${graph.edges.length} edges</span>
            <button type="button" id="sync-pill" class="sync-pill${live.status === 'blind' ? ' is-blind' : ''}" data-manual-sync="1" title="Check for note updates now">
              ${syncPillInnerHtml()}
            </button>
          </div>
        </div>
        <nav class="nav-bar" aria-label="Primary views">
          <div class="nav-tabs">
            <button type="button" class="nav-tab${state.tab === 'reader' ? ' is-active' : ''}" data-tab="reader">Reader</button>
            <button type="button" class="nav-tab${state.tab === 'graph' ? ' is-active' : ''}" data-tab="graph">Graph <span class="nav-count">${graph.notes.length}</span></button>
            <button type="button" class="nav-tab${state.tab === 'notation' ? ' is-active' : ''}" data-tab="notation">Notation <span class="nav-count">${graph.symbols.length}</span></button>
            <button type="button" class="nav-tab${state.tab === 'toys' ? ' is-active' : ''}" data-tab="toys">Toys <span class="nav-count">2</span></button>
          </div>
        </nav>
        <div class="status-legend" aria-label="Status key">
          <span class="legend-item">${statusIconSvg('verified')} Verified</span>
          <span class="legend-item">${statusIconSvg('blackbox')} Blackbox</span>
          <span class="legend-item">${statusIconSvg('reading')} Reading</span>
          <span class="legend-item">${statusIconSvg('question')} Question / Caution</span>
          <span class="legend-item">${statusIconSvg('gap')} Gap</span>
        </div>
      </header>

      <main class="main">
        ${renderLiveUpdateBanner()}
        ${renderDiagnostics()}
        ${bodyHtml}
      </main>
    </div>

    <div id="peek-popover" class="peek-popover" role="dialog" aria-label="Note preview"></div>
  `;

  bindEvents();

  if (typeof preserveScrollY === 'number') {
    window.scrollTo({ top: preserveScrollY });
  }
}

// ---------- Navigation Helpers ----------

function openNote(id) {
  if (!graph.byId.has(id)) return;
  state.activeId = id;
  if (state.pinnedId === id) state.pinnedId = '';
  state.tab = 'reader';
  state.inlinePeekId = '';
  if (state.trail[state.trail.length - 1] !== id) {
    state.trail.push(id);
    if (state.trail.length > 8) state.trail.shift();
  }
  persistState();
  hidePopover();
  renderApp();
  window.scrollTo({ top: 0 });
}

function pinNote(id) {
  if (!graph.byId.has(id)) return;
  if (id === state.activeId) return;
  const savedY = window.scrollY;
  state.pinnedId = id;
  state.inlinePeekId = '';
  persistState();
  hidePopover();
  renderApp({ preserveScrollY: savedY });
}

// ---------- Hover Peek Popover (Desktop) ----------

let popoverHideTimer = null;

function showPopover(targetBtn, noteId) {
  const note = graph.byId.get(noteId);
  const pop = document.getElementById('peek-popover');
  if (!note || !pop || window.innerWidth < 900) return;

  clearTimeout(popoverHideTimer);
  pop.innerHTML = `
    <div class="note-kicker" style="margin:0;">
      <span class="type-tag">${escapeHtml(TYPE_META[note.type] || note.type)}</span>
      ${statusBadge(note.status)}
    </div>
    <div class="peek-title">${escapeHtml(note.title)}</div>
    <div class="prose" style="font-size:14px;">${renderRichMarkdown(note.sections.statement || note.sections.intuition, graph.byId)}</div>
    <div class="peek-actions">
      <button type="button" class="btn btn-primary" data-open-note="${escapeHtml(note.id)}">Open</button>
      <button type="button" class="btn" data-pin-note="${escapeHtml(note.id)}">Pin beside</button>
    </div>
  `;
  pop.classList.add('is-open');

  const rect = targetBtn.getBoundingClientRect();
  const popRect = pop.getBoundingClientRect();
  const left = Math.min(window.innerWidth - popRect.width - 12, Math.max(12, rect.left));
  let top = rect.bottom + 6;
  if (top + popRect.height > window.innerHeight - 12) {
    top = Math.max(12, rect.top - popRect.height - 6);
  }
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function scheduleHidePopover() {
  clearTimeout(popoverHideTimer);
  popoverHideTimer = setTimeout(hidePopover, 180);
}

function hidePopover() {
  const pop = document.getElementById('peek-popover');
  if (pop) pop.classList.remove('is-open');
}

// ---------- Event Binding ----------

function bindEvents() {
  const app = document.getElementById('app');
  if (!app) return;

  // Manual sync check
  app.querySelectorAll('[data-manual-sync]').forEach((el) => {
    el.addEventListener('click', () => pollForUpdates({ manual: true }));
  });

  app.querySelectorAll('[data-dismiss-update]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      live.lastUpdate = null;
      renderApp({ preserveScrollY: savedY });
    });
  });

  // Tabs
  app.querySelectorAll('[data-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      state.tab = el.getAttribute('data-tab');
      persistState();
      hidePopover();
      renderApp();
    });
  });

  // Note dropdown
  const picker = app.querySelector('#note-picker');
  if (picker) {
    picker.addEventListener('change', (e) => openNote(e.target.value));
  }

  // Open note buttons
  app.querySelectorAll('[data-open-note]').forEach((el) => {
    el.addEventListener('click', () => openNote(el.getAttribute('data-open-note')));
  });

  // Pin note buttons
  app.querySelectorAll('[data-pin-note]').forEach((el) => {
    el.addEventListener('click', () => pinNote(el.getAttribute('data-pin-note')));
  });

  app.querySelectorAll('[data-pin-and-read]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-pin-and-read');
      if (id !== state.activeId) state.pinnedId = id;
      state.tab = 'reader';
      persistState();
      renderApp();
    });
  });

  app.querySelectorAll('[data-promote-pin]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-promote-pin');
      state.pinnedId = state.activeId;
      openNote(id);
    });
  });

  app.querySelectorAll('[data-unpin]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.pinnedId = '';
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  app.querySelectorAll('[data-close-inline-peek]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.inlinePeekId = '';
      renderApp({ preserveScrollY: savedY });
    });
  });

  // Jump to Graph tab inspecting this note
  app.querySelectorAll('[data-inspect-dag]').forEach((el) => {
    el.addEventListener('click', () => {
      state.dagSelectedId = el.getAttribute('data-inspect-dag');
      state.tab = 'graph';
      persistState();
      renderApp();
    });
  });

  // Wikilinks
  app.querySelectorAll('[data-note-link]').forEach((el) => {
    const targetId = el.getAttribute('data-note-link');
    el.addEventListener('mouseenter', () => showPopover(el, targetId));
    el.addEventListener('mouseleave', scheduleHidePopover);
    el.addEventListener('click', (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey) {
        pinNote(targetId);
      } else if (window.innerWidth < 900) {
        const savedY = window.scrollY;
        state.inlinePeekId = state.inlinePeekId === targetId ? '' : targetId;
        renderApp({ preserveScrollY: savedY });
      } else {
        openNote(targetId);
      }
    });
  });

  const pop = document.getElementById('peek-popover');
  if (pop) {
    pop.addEventListener('mouseenter', () => clearTimeout(popoverHideTimer));
    pop.addEventListener('mouseleave', scheduleHidePopover);
    pop.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-note]');
      const pinBtn = e.target.closest('[data-pin-note]');
      if (openBtn) openNote(openBtn.getAttribute('data-open-note'));
      else if (pinBtn) pinNote(pinBtn.getAttribute('data-pin-note'));
    });
  }

  // Proof step expand/collapse (preserving scroll)
  app.querySelectorAll('[data-toggle-step]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      const key = el.getAttribute('data-toggle-step');
      if (state.collapsedSteps.has(key)) state.collapsedSteps.delete(key);
      else state.collapsedSteps.add(key);
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  app.querySelectorAll('[data-collapse-all]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      const [pane, id] = el.getAttribute('data-collapse-all').split(':');
      collapseAllForNote(pane, graph.byId.get(id));
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  app.querySelectorAll('[data-expand-all]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      const [pane, id] = el.getAttribute('data-expand-all').split(':');
      expandAllForNote(pane, graph.byId.get(id));
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  // DAG interactions
  app.querySelectorAll('[data-dag-select]').forEach((el) => {
    const select = () => {
      const savedY = window.scrollY;
      const id = el.getAttribute('data-dag-select');
      state.dagSelectedId = state.dagSelectedId === id ? '' : id;
      persistState();
      renderApp({ preserveScrollY: savedY });
    };
    el.addEventListener('click', select);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select();
      }
    });
  });

  app.querySelectorAll('[data-dag-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.dagFilter = el.getAttribute('data-dag-filter');
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  // Toys interactions
  const sliderZeros = app.querySelector('#slider-zeros');
  if (sliderZeros) {
    sliderZeros.addEventListener('input', (e) => {
      const savedY = window.scrollY;
      state.toyNumZeros = Number(e.target.value);
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  }

  const sliderBeta = app.querySelector('#slider-beta');
  if (sliderBeta) {
    sliderBeta.addEventListener('input', (e) => {
      const savedY = window.scrollY;
      state.toyBeta = Number(e.target.value);
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  }

  app.querySelectorAll('[data-set-zeros]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.toyNumZeros = Number(el.getAttribute('data-set-zeros'));
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  app.querySelectorAll('[data-set-beta]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.toyBeta = Number(el.getAttribute('data-set-beta'));
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  app.querySelectorAll('[data-hardy-win]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.hardyWindow = Number(el.getAttribute('data-hardy-win'));
      const win = HARDY_WINDOWS[state.hardyWindow];
      state.hardyCursorT = win.min + 4;
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });

  const sliderT = app.querySelector('#slider-t');
  if (sliderT) {
    sliderT.addEventListener('input', (e) => {
      const savedY = window.scrollY;
      state.hardyCursorT = Number(e.target.value);
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  }

  app.querySelectorAll('[data-jump-t]').forEach((el) => {
    el.addEventListener('click', () => {
      const savedY = window.scrollY;
      state.hardyCursorT = Number(el.getAttribute('data-jump-t'));
      persistState();
      renderApp({ preserveScrollY: savedY });
    });
  });
}

// ---------- Boot + Live Subscriptions ----------

persistState();
renderApp();

// 1. Instant incremental updates in Vite dev mode (no full page reload!)
if (import.meta.hot) {
  import.meta.hot.on('rh:notes-updated', (payload) => {
    applyIncomingPayload(payload);
  });
  import.meta.hot.on('rh:notes-error', (err) => {
    live.status = 'blind';
    live.errorText = err?.message || 'Parse error';
    updateSyncPillOnly();
  });
}

// 2. Live polling of /notes.json for deployed static builds (Cloudflare Workers)
setInterval(() => {
  pollForUpdates({ manual: false });
}, POLL_INTERVAL_MS);

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    pollForUpdates({ manual: false });
  }
});

window.addEventListener('focus', () => {
  pollForUpdates({ manual: false });
});

window.addEventListener('hashchange', () => {
  const fromHash = decodeHash(window.location.hash, graph);
  let changed = false;
  for (const [k, v] of Object.entries(fromHash)) {
    if (state[k] !== v) {
      state[k] = v;
      changed = true;
    }
  }
  if (changed) {
    persistState();
    renderApp();
  }
});
