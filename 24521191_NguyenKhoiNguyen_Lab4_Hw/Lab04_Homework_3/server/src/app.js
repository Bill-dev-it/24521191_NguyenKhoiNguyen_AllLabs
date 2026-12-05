import { createTribunalRouter } from './tribunal/routes.js';
import express from 'express';
import cors from 'cors';
import { mongooseStore } from './store/mongooseStore.js';
import { isValidSessionId, validateSwipePayload } from './core/swipeContracts.js';

export function createApp(store = mongooseStore) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.get('/api/profiles', async (_req, res) => {
    res.json(await store.listProfiles());
  });
  app.get('/api/swipes', async (req, res) => {
    if (!isValidSessionId(req.query.sessionId)) return res.status(400).json({ error: 'Valid sessionId is required' });
    return res.json(await store.listSwipes(req.query.sessionId));
  });
  app.post('/api/swipe', async (req, res) => {
    const error = validateSwipePayload(req.body);
    if (error) return res.status(400).json({ error });
    const saved = await store.addSwipe(req.body);
    return res.status(201).json(saved);
  });
  app.delete('/api/swipes/:id', async (req, res) => {
    if (!isValidSessionId(req.query.sessionId)) return res.status(400).json({ error: 'Valid sessionId is required' });
    const removed = await store.undoLastSwipe(req.params.id, req.query.sessionId);
    return res.status(200).json({ deletedId: String(removed._id) });
  });
  app.use('/api', createTribunalRouter());
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON' });
    const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error('[Swipe API]', err);
    return res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message });
  });
  return app;
}

