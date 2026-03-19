import express from 'express';
import cors from 'cors';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, 'db.json');

const DEFAULT_DATA = {
  notes: [],
  categories: [
    { id: 'default', name: '未分类', color: '#6b7280' },
    { id: 'work', name: '工作', color: '#3b82f6' },
    { id: 'study', name: '学习', color: '#10b981' },
    { id: 'life', name: '生活', color: '#f59e0b' },
  ],
  tags: [
    { id: 'important', name: '重要', color: '#ef4444' },
    { id: 'todo', name: '待办', color: '#f97316' },
    { id: 'idea', name: '想法', color: '#8b5cf6' },
  ],
};

function readDB() {
  if (!existsSync(DB_PATH)) {
    writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DATA, null, 2), 'utf-8');
    console.log('Created db.json with default data');
  }
  return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
}

function writeDB(data) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

const app = express();
app.use(cors());
app.use(express.json());

// --- Notes ---
app.get('/api/notes', (_req, res) => {
  res.json(readDB().notes);
});

app.post('/api/notes', (req, res) => {
  const db = readDB();
  db.notes.push(req.body);
  writeDB(db);
  res.json(req.body);
});

app.put('/api/notes/:id', (req, res) => {
  const db = readDB();
  const idx = db.notes.findIndex(n => n.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.notes[idx] = { ...db.notes[idx], ...req.body };
  writeDB(db);
  res.json(db.notes[idx]);
});

app.delete('/api/notes/:id', (_req, res) => {
  const db = readDB();
  db.notes = db.notes.filter(n => n.id !== _req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

// --- Categories ---
app.get('/api/categories', (_req, res) => {
  res.json(readDB().categories);
});

app.post('/api/categories', (req, res) => {
  const db = readDB();
  db.categories.push(req.body);
  writeDB(db);
  res.json(req.body);
});

app.delete('/api/categories/:id', (req, res) => {
  const db = readDB();
  db.categories = db.categories.filter(c => c.id !== req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

// --- Tags ---
app.get('/api/tags', (_req, res) => {
  res.json(readDB().tags);
});

app.post('/api/tags', (req, res) => {
  const db = readDB();
  db.tags.push(req.body);
  writeDB(db);
  res.json(req.body);
});

app.delete('/api/tags/:id', (req, res) => {
  const db = readDB();
  db.tags = db.tags.filter(t => t.id !== req.params.id);
  writeDB(db);
  res.json({ ok: true });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`NoteFlow server running on http://localhost:${PORT}`);
});
