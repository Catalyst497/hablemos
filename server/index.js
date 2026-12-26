import express from 'express';
import { fileURLToPath } from 'node:url';
import { askTutor } from './tutor.js';

const { APP_PASSWORD, PORT = 3000 } = process.env;
const app = express();

app.use(express.json({ limit: '50kb' }));

app.post('/api/chat', async (req, res) => {
  if (APP_PASSWORD && req.get('x-app-password') !== APP_PASSWORD) {
    return res.status(401).json({ error: 'Wrong password' });
  }
  const { scenario, messages } = req.body ?? {};
  if (!Array.isArray(messages)) return res.status(400).json({ error: 'messages must be an array' });

  try {
    res.json(await askTutor(scenario, messages));
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: 'The tutor could not reply. Try again.' });
  }
});

app.use(express.static(fileURLToPath(new URL('../dist', import.meta.url))));
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
