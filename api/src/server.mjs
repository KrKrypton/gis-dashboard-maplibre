import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '../data');
const PORT = parseInt(process.env.API_PORT || '4343', 10);

const app = express();
app.use(cors());
app.use(express.json());

/** Catálogo de capas — el GeoJSON vive en api/data/<id>.geojson */
const layers = [
  { id: 'municipios', name: 'Municipios', type: 'circle', color: '#2563eb', active: true },
  { id: 'rutas', name: 'Rutas turísticas', type: 'line', color: '#16a34a', active: true },
  { id: 'zonas', name: 'Zonas protegidas', type: 'fill', color: '#d97706', active: false },
];

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'gis-dash-api' }));

app.get('/api/layers', (_req, res) => res.json(layers));

app.get('/api/layers/:id/geojson', (req, res) => {
  const layer = layers.find((l) => l.id === req.params.id);
  if (!layer) return res.status(404).json({ error: 'layer not found' });
  const file = path.join(DATA_DIR, `${layer.id}.geojson`);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'geojson not found' });
  res.type('application/geo+json').send(fs.readFileSync(file, 'utf8'));
});

app.patch('/api/layers/:id', (req, res) => {
  const layer = layers.find((l) => l.id === req.params.id);
  if (!layer) return res.status(404).json({ error: 'layer not found' });
  if (typeof req.body?.active === 'boolean') layer.active = req.body.active;
  res.json(layer);
});

app.get('/api/stats', (_req, res) => {
  const counts = layers.map((l) => {
    const file = path.join(DATA_DIR, `${l.id}.geojson`);
    if (!fs.existsSync(file)) return 0;
    return JSON.parse(fs.readFileSync(file, 'utf8')).features.length;
  });
  res.json({
    layers: layers.length,
    features: counts.reduce((a, b) => a + b, 0),
  });
});

app.listen(PORT, () => console.log(`[gis-dash-api] :${PORT}`));
