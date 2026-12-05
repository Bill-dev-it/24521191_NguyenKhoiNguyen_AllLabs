import { Router } from 'express';
import { isValidPlayerID, normalizeAppeal, validateAppeal } from '../../../shared/tribunalContracts.mjs';
import { tribunalStore } from './store.js';

export function createTribunalRouter(store = tribunalStore, clock = () => new Date()) {
  const router = Router();

  router.get('/time', (_req, res) => {
    res.set('Cache-Control', 'no-store');
    return res.json({ serverNow: clock().toISOString() });
  });

  router.get('/dossiers', async (_req, res) => {
    res.set('Cache-Control', 'no-store');
    return res.json({ dossiers: await store.listDossiers(), serverNow: clock().toISOString() });
  });

  router.get('/dossiers/:playerID', async (req, res) => {
    const playerID = req.params.playerID.toLowerCase();
    if (!isValidPlayerID(playerID)) return res.status(404).json({ error: 'Dossier not found.' });
    const dossier = await store.getDossier(playerID);
    if (!dossier) return res.status(404).json({ error: 'Dossier not found.' });
    const latestAppeal = await store.getLatestAppeal(playerID);
    res.set('Cache-Control', 'no-store');
    return res.json({ dossier, latestAppeal, serverNow: clock().toISOString() });
  });

  router.post('/dossiers/:playerID/appeals', async (req, res) => {
    const playerID = req.params.playerID.toLowerCase();
    if (!isValidPlayerID(playerID)) return res.status(404).json({ error: 'Dossier not found.' });
    const body = req.body;
    const errors = validateAppeal(body);
    if (Object.keys(errors).length) return res.status(400).json({ errors });
    const allowed = ['reason', 'statement', 'evidenceUrl', 'attest'];
    if (Object.keys(body).some((k) => !allowed.includes(k))) {
      return res.status(400).json({ error: 'Unexpected appeal fields.' });
    }
    const dossier = await store.getDossier(playerID);
    if (!dossier) return res.status(404).json({ error: 'Dossier not found.' });
    const now = clock();
    if (dossier.status !== 'open' || new Date(dossier.dueAt).getTime() <= now.getTime()) {
      return res.status(409).json({ error: 'Appeal window is closed.' });
    }
    // Never trust playerID/caseID/status/submittedAt supplied by a client.
    const appeal = await store.addAppeal({
      ...normalizeAppeal(body), playerID, caseID: dossier.caseID, status: 'submitted', submittedAt: now,
    });
    return res.status(201).json({ appeal, serverNow: clock().toISOString() });
  });
  return router;
}
