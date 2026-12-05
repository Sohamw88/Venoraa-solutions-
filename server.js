import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distDir = path.join(__dirname, 'dist');

app.use(express.json());
app.use(express.static(distDir));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'venoraa-technologies' });
});

// Express 5 compatible SPA fallback
app.use((_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Venoraa Technologies running at http://localhost:${PORT}`);
});
