import YAML from 'yaml';

export const VALID_TYPES = ['def', 'lemma', 'prop', 'thm', 'cor', 'conj', 'estimate', 'heuristic', 'question'];
export const VALID_STATUSES = ['verified', 'reading', 'blackbox', 'question', 'suspicious', 'gap'];

export const STATUS_META = {
  verified: { label: 'Verified', order: 0 },
  blackbox: { label: 'Blackbox', order: 1 },
  reading: { label: 'Reading', order: 2 },
  question: { label: 'Question', order: 3 },
  suspicious: { label: 'Suspicious', order: 4 },
  gap: { label: 'Gap', order: 5 },
};

export const TYPE_META = {
  def: 'Definition',
  lemma: 'Lemma',
  prop: 'Proposition',
  thm: 'Theorem',
  cor: 'Corollary',
  conj: 'Conjecture',
  estimate: 'Estimate',
  heuristic: 'Heuristic',
  question: 'Question',
};

/**
 * Parse a single markdown note with YAML frontmatter into a structured object.
 */
export function parseNote(raw, filename = '') {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in ${filename || 'note'}`);
  }
  const meta = YAML.parse(match[1]) || {};
  const body = match[2].trim();

  const id = String(meta.id || filename.replace(/\.md$/, '')).trim();
  const title = String(meta.title || id).trim();
  const type = String(meta.type || 'lemma').trim();
  const status = String(meta.status || 'reading').trim();
  const depends_on = Array.isArray(meta.depends_on)
    ? meta.depends_on.map((d) => String(d).trim()).filter(Boolean)
    : [];

  const symbols = parseSymbols(meta.symbols || [], id);
  const sections = splitSections(body);
  const links = extractWikiLinks(body);
  const proofTree = sections.proof ? parseProofTree(sections.proof) : [];
  const extraSections = (sections.extra || []).map((sec) => ({
    ...sec,
    tree: /\{\s*$/m.test(sec.body) ? parseProofTree(sec.body) : [],
  }));

  return {
    id,
    filename,
    title,
    type,
    status,
    depends_on,
    symbols,
    links,
    sections: { ...sections, extra: extraSections },
    proofTree,
    rawBody: body,
  };
}

/**
 * Parse YAML symbols entries of the form "symbol: meaning".
 */
export function parseSymbols(entries, noteId) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map((entry) => {
      if (typeof entry === 'string') {
        const idx = entry.indexOf(':');
        if (idx === -1) return { symbol: entry.trim(), meaning: '', noteId };
        return {
          symbol: entry.slice(0, idx).trim(),
          meaning: entry.slice(idx + 1).trim(),
          noteId,
        };
      }
      if (entry && typeof entry === 'object') {
        const [k, v] = Object.entries(entry)[0] || ['', ''];
        return { symbol: String(k).trim(), meaning: String(v).trim(), noteId };
      }
      return null;
    })
    .filter((s) => s && s.symbol);
}

/**
 * Split markdown body by level-2 headings (## Heading).
 */
export function splitSections(body) {
  const sections = {
    intro: '',
    intuition: '',
    statement: '',
    proof: '',
    notes: '',
    extra: [],
  };

  const lines = body.split('\n');
  let currentKey = 'intro';
  let currentTitle = '';
  let buf = [];

  const flush = () => {
    const text = buf.join('\n').trim();
    if (!text) return;
    if (currentKey === 'extra') {
      sections.extra.push({ title: currentTitle, body: text });
    } else {
      sections[currentKey] = sections[currentKey] ? `${sections[currentKey]}\n\n${text}` : text;
    }
  };

  for (const line of lines) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) {
      flush();
      buf = [];
      const heading = h[1].trim();
      const lower = heading.toLowerCase();
      if (lower === 'intuition') currentKey = 'intuition';
      else if (lower === 'statement') currentKey = 'statement';
      else if (lower === 'proof' || lower === 'proof sketch' || lower === 'argument') currentKey = 'proof';
      else if (lower === 'notes' || lower === 'remarks') currentKey = 'notes';
      else {
        currentKey = 'extra';
        currentTitle = heading;
      }
    } else {
      buf.push(line);
    }
  }
  flush();
  return sections;
}

/**
 * Extract unique [[target]] wikilink IDs from markdown text.
 */
export function extractWikiLinks(text) {
  const out = new Set();
  const re = /\[\[([a-zA-Z0-9_-]+)(?:\|[^\]]+)?\]\]/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    out.add(m[1]);
  }
  return [...out];
}

/**
 * Parse Lamport-style collapsible proof blocks:
 *   - Top-level claim {
 *     - Detail 1
 *     - Detail 2 {
 *       - Sub-detail
 *     }
 *   }
 * Also handles plain bullet items without braces.
 */
export function parseProofTree(proofText) {
  const lines = proofText.split('\n');
  const root = { children: [] };
  const stack = [root];

  let i = 0;
  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    i += 1;

    if (!trimmed) continue;

    if (trimmed === '}') {
      if (stack.length > 1) stack.pop();
      continue;
    }

    const bulletMatch = trimmed.match(/^-\s+(.*)$/);
    if (bulletMatch) {
      let content = bulletMatch[1];
      const opensBlock = content.endsWith('{');
      if (opensBlock) {
        content = content.slice(0, -1).trim();
      }
      const node = { summary: content, details: [], children: [] };
      stack[stack.length - 1].children.push(node);
      if (opensBlock) {
        stack.push(node);
      }
      continue;
    }

    // Continuation line (e.g. display math $$...$$ inside a bullet)
    const parent = stack[stack.length - 1];
    const target = parent.children.length > 0 ? parent.children[parent.children.length - 1] : null;
    if (target) {
      target.details.push(trimmed);
    } else {
      parent.children.push({ summary: trimmed, details: [], children: [] });
    }
  }

  return root.children;
}

/**
 * Build full graph structure: lookup map, backlinks, topological layers, validation diagnostics.
 */
export function buildKnowledgeGraph(notes) {
  const byId = new Map();
  const diagnostics = [];

  for (const note of notes) {
    if (byId.has(note.id)) {
      diagnostics.push({ severity: 'error', code: 'duplicate-id', noteId: note.id, message: `Duplicate note id "${note.id}"` });
    }
    if (!VALID_TYPES.includes(note.type)) {
      diagnostics.push({ severity: 'error', code: 'invalid-type', noteId: note.id, message: `Invalid type "${note.type}"` });
    }
    if (!VALID_STATUSES.includes(note.status)) {
      diagnostics.push({ severity: 'error', code: 'invalid-status', noteId: note.id, message: `Invalid status "${note.status}"` });
    }
    byId.set(note.id, note);
  }

  // Edges & backlinks
  const dependents = new Map(); // id -> array of child ids that depend_on id
  const backlinks = new Map(); // id -> array of note ids referencing id via [[wikilink]]
  for (const note of notes) {
    dependents.set(note.id, []);
    backlinks.set(note.id, []);
  }

  for (const note of notes) {
    for (const dep of note.depends_on) {
      if (!byId.has(dep)) {
        diagnostics.push({
          severity: 'error',
          code: 'missing-dep',
          noteId: note.id,
          message: `depends_on references missing note "${dep}"`,
        });
      } else {
        dependents.get(dep).push(note.id);
      }
    }
    for (const target of note.links) {
      if (!byId.has(target)) {
        diagnostics.push({
          severity: 'error',
          code: 'broken-link',
          noteId: note.id,
          message: `Wikilink [[${target}]] points to missing note`,
        });
      } else if (target !== note.id) {
        backlinks.get(target).push(note.id);
      }
    }
  }

  // Cycle detection & topological layer computation (longest path from roots)
  const visitState = new Map(); // 0=unvisited, 1=visiting, 2=done
  const depth = new Map();
  let hasCycle = false;

  const dfs = (id, trail) => {
    const state = visitState.get(id) || 0;
    if (state === 1) {
      hasCycle = true;
      diagnostics.push({
        severity: 'error',
        code: 'cycle',
        noteId: id,
        message: `Dependency cycle detected: ${[...trail, id].join(' -> ')}`,
      });
      return 0;
    }
    if (state === 2) return depth.get(id);

    visitState.set(id, 1);
    const note = byId.get(id);
    let maxParentDepth = -1;
    for (const dep of note.depends_on) {
      if (byId.has(dep)) {
        const d = dfs(dep, [...trail, id]);
        if (d > maxParentDepth) maxParentDepth = d;
      }
    }
    const myDepth = maxParentDepth + 1;
    depth.set(id, myDepth);
    visitState.set(id, 2);
    return myDepth;
  };

  for (const note of notes) {
    dfs(note.id, []);
  }

  // Symbol ledger & overload detection
  const symbolMap = new Map();
  for (const note of notes) {
    for (const sym of note.symbols) {
      const key = sym.symbol.replace(/\s+/g, '');
      if (!symbolMap.has(key)) {
        symbolMap.set(key, { key, symbol: sym.symbol, entries: [] });
      }
      symbolMap.get(key).entries.push({
        symbol: sym.symbol,
        meaning: sym.meaning,
        noteId: note.id,
        noteTitle: note.title,
      });
    }
  }

  const symbols = [...symbolMap.values()].map((item) => {
    const overloaded = item.entries.length > 1;
    if (overloaded) {
      diagnostics.push({
        severity: 'warn',
        code: 'symbol-overload',
        noteId: item.entries[0].noteId,
        message: `Symbol "${item.symbol}" defined in multiple notes: ${item.entries.map((e) => e.noteId).join(', ')}`,
      });
    }
    return { ...item, overloaded };
  });

  // Order notes topologically (by depth, then by id)
  const orderedNotes = [...notes]
    .map((n) => ({
      ...n,
      layer: depth.get(n.id) ?? 0,
      dependents: dependents.get(n.id) || [],
      backlinks: [...new Set([...(backlinks.get(n.id) || []), ...(dependents.get(n.id) || [])])],
    }))
    .sort((a, b) => a.layer - b.layer || a.id.localeCompare(b.id));

  // Build deterministic layered DAG layout coordinates
  const layers = [];
  for (const n of orderedNotes) {
    if (!layers[n.layer]) layers[n.layer] = [];
    layers[n.layer].push(n);
  }

  const edges = [];
  for (const n of orderedNotes) {
    for (const dep of n.depends_on) {
      if (byId.has(dep)) {
        edges.push({ from: dep, to: n.id });
      }
    }
  }

  return {
    notes: orderedNotes,
    byId: new Map(orderedNotes.map((n) => [n.id, n])),
    layers,
    edges,
    symbols,
    hasCycle,
    diagnostics,
  };
}

/**
 * Compute upstream prerequisites and downstream dependents (blast radius) for a node id.
 */
export function computeImpact(graph, rootId) {
  const upstream = new Set();
  const downstream = new Set();

  const walkUp = (id) => {
    const node = graph.byId.get(id);
    if (!node) return;
    for (const dep of node.depends_on) {
      if (!upstream.has(dep) && graph.byId.has(dep)) {
        upstream.add(dep);
        walkUp(dep);
      }
    }
  };

  const walkDown = (id) => {
    const node = graph.byId.get(id);
    if (!node) return;
    for (const child of node.dependents) {
      if (!downstream.has(child) && graph.byId.has(child)) {
        downstream.add(child);
        walkDown(child);
      }
    }
  };

  walkUp(rootId);
  walkDown(rootId);

  return {
    upstream: [...upstream],
    downstream: [...downstream],
  };
}
