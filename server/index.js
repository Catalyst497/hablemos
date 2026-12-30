import express from 'express';
import { fileURLToPath } from 'node:url';
import { checkUser } from './auth.js';
import { askTutor } from './tutor.js';

const { PORT = 3000 } = process.env;
const app = express();

app.use(express.json({ limit: '50kb' }));

app.post('/api/chat', async (req, res) => {
  try {
    const denied = await checkUser(req.get('authorization'));
    if (denied) return res.status(denied.status).json({ error: denied.error });

    const { scenario, messages } = req.body ?? {};
    if (!Array.isArray(messages)) return res.status(400).json({ error: 'messages must be an array' });

    res.json(await askTutor(scenario, messages));
  } catch (error) {
    console.error(error);
    res.status(502).json({ error: 'The tutor could not reply. Try again.' });
  }
});

app.use(express.static(fileURLToPath(new URL('../dist', import.meta.url))));
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
