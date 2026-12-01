import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { parseNote } from './src/lib/parser.mjs';

const NOTES_DIR = path.resolve(process.cwd(), 'notes');
const VIRTUAL_ID = 'virtual:notes';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;

function buildNotesPayload() {
  const files = fs.existsSync(NOTES_DIR)
    ? fs
        .readdirSync(NOTES_DIR)
        .filter((f) => f.endsWith('.md'))
        .sort()
    : [];

  const notes = files.map((file) => {
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), 'utf8');
    return parseNote(raw, file);
  });

  const version = crypto
    .createHash('sha256')
    .update(JSON.stringify(notes))
    .digest('hex')
    .slice(0, 16);

  return {
    version,
    generatedAt: new Date().toISOString(),
    notes,
  };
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
        const payload = buildNotesPayload();
        return `export const initialPayload = ${JSON.stringify(payload)};\nexport const rawNotes = initialPayload.notes;`;
      }
      return null;
    },
    generateBundle() {
      const payload = buildNotesPayload();
      this.emitFile({
        type: 'asset',
        fileName: 'notes.json',
        source: JSON.stringify(payload),
      });
    },
    configureServer(server) {
      server.watcher.add(NOTES_DIR);

      // Serve /notes.json dynamically in dev mode (same contract as static dist/notes.json)
      server.middlewares.use('/notes.json', (_req, res) => {
        try {
          const payload = buildNotesPayload();
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(payload));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: String(err) }));
        }
      });

      const notify = (file) => {
        if (!file.startsWith(NOTES_DIR) || !file.endsWith('.md')) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        try {
          const payload = buildNotesPayload();
          // Push incremental notes payload over HMR so open tabs update in-place without losing state
          server.ws.send({
            type: 'custom',
            event: 'rh:notes-updated',
            data: payload,
          });
        } catch (err) {
          server.ws.send({
            type: 'custom',
            event: 'rh:notes-error',
            data: { message: String(err) },
          });
        }
      };

      server.watcher.on('change', notify);
      server.watcher.on('add', notify);
      server.watcher.on('unlink', notify);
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
