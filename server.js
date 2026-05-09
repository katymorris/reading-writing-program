import express from 'express';
import cors from 'cors';
import { readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, 'data');
const DATA_FILE = join(DATA_DIR, 'reading-program-data.json');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Ensure data directory and file exist
async function ensureDataFile() {
  if (!existsSync(DATA_DIR)) {
    await mkdir(DATA_DIR, { recursive: true });
  }
  if (!existsSync(DATA_FILE)) {
    const initial = { notes: {}, tasks: {}, progress: [], dayPlans: {}, assessments: {} };
    await writeFile(DATA_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    console.log('Created new data file:', DATA_FILE);
  }
}

async function readData() {
  const text = await readFile(DATA_FILE, 'utf-8');
  const data = JSON.parse(text);
  return {
    notes: data.notes || {},
    tasks: data.tasks || {},
    progress: data.progress || [],
    dayPlans: data.dayPlans || {},
    assessments: data.assessments || {},
  };
}

async function writeData(data) {
  await writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// --- GET all data ---
app.get('/api/data', async (_req, res) => {
  try {
    const data = await readData();
    res.json(data);
  } catch (err) {
    console.error('Read error:', err);
    res.status(500).json({ error: 'Failed to read data file' });
  }
});

// --- PUT full replace ---
app.put('/api/data', async (req, res) => {
  try {
    await writeData(req.body);
    res.json({ ok: true });
  } catch (err) {
    console.error('Write error:', err);
    res.status(500).json({ error: 'Failed to write data file' });
  }
});

// --- PATCH merge (partial update) ---
app.patch('/api/data', async (req, res) => {
  try {
    const existing = await readData();
    const patch = req.body;

    if (patch.notes) existing.notes = { ...existing.notes, ...patch.notes };
    if (patch.tasks) existing.tasks = { ...existing.tasks, ...patch.tasks };
    if (patch.dayPlans) existing.dayPlans = { ...existing.dayPlans, ...patch.dayPlans };
    if (patch.assessments) existing.assessments = { ...existing.assessments, ...patch.assessments };
    if (patch.progress) existing.progress = [...existing.progress, ...patch.progress];

    await writeData(existing);
    res.json(existing);
  } catch (err) {
    console.error('Patch error:', err);
    res.status(500).json({ error: 'Failed to update data file' });
  }
});

// --- Individual field endpoints for granular saves ---

app.patch('/api/notes/:key', async (req, res) => {
  try {
    const data = await readData();
    data.notes[req.params.key] = req.body;
    await writeData(data);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/tasks/:key', async (req, res) => {
  try {
    const data = await readData();
    data.tasks[req.params.key] = req.body;
    await writeData(data);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/dayplans/:key', async (req, res) => {
  try {
    const data = await readData();
    data.dayPlans[req.params.key] = req.body;
    await writeData(data);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/assessments/:key', async (req, res) => {
  try {
    const data = await readData();
    data.assessments[req.params.key] = req.body;
    await writeData(data);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/progress', async (req, res) => {
  try {
    const data = await readData();
    data.progress.push(req.body);
    await writeData(data);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

await ensureDataFile();

app.listen(PORT, () => {
  console.log(`\nReading Program API running at http://localhost:${PORT}`);
  console.log(`Data file: ${DATA_FILE}\n`);
});
