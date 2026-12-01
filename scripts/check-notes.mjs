import fs from 'node:fs';
import path from 'node:path';
import { buildKnowledgeGraph, parseNote } from '../src/lib/parser.mjs';

const notesDir = path.resolve(process.cwd(), 'notes');
const files = fs
  .readdirSync(notesDir)
  .filter((f) => f.endsWith('.md'))
  .sort();

const notes = files.map((file) => parseNote(fs.readFileSync(path.join(notesDir, file), 'utf8'), file));
const graph = buildKnowledgeGraph(notes);

const errors = graph.diagnostics.filter((d) => d.severity === 'error');
const warns = graph.diagnostics.filter((d) => d.severity === 'warn');

console.log(
  `Checked ${graph.notes.length} notes, ${graph.edges.length} edges, ${graph.layers.length} layers, ${graph.symbols.length} symbols.`
);

for (const w of warns) {
  console.warn(`WARN  [${w.code}] ${w.noteId}: ${w.message}`);
}
for (const e of errors) {
  console.error(`ERROR [${e.code}] ${e.noteId}: ${e.message}`);
}

if (errors.length > 0) {
  process.exit(1);
}
