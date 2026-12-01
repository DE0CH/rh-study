import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { parseNote } from './src/lib/parser.mjs';

const NOTES_DIR = path.resolve(process.cwd(), 'notes');
const VIRTUAL_ID = 'virtual:notes';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;

function loadAllNotes() {
  if (!fs.existsSync(NOTES_DIR)) return [];
  const files = fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort();
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf8');
    return parseNote(raw, file);
  });
}

function notesPlugin() {
  return {
    name: 'rh-study-notes',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return null;
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_ID) {
        const notes = loadAllNotes();
        return `export const rawNotes = ${JSON.stringify(notes)};`;
      }
      return null;
    },
    configureServer(server) {
      server.watcher.add(NOTES_DIR);
      const reload = (file) => {
        if (file.startsWith(NOTES_DIR) && file.endsWith('.md')) {
          const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('change', reload);
      server.watcher.on('add', reload);
      server.watcher.on('unlink', reload);
    },
  };
}

export default defineConfig({
  plugins: [notesPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
