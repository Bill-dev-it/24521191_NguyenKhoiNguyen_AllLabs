import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { createTribunalRouter } from '../src/tribunal/routes.js';

const now = new Date('2026-12-05T10:00:00.000Z');
const dossier = {
  playerID: 'himass', displayName: 'Himass', caseID: 'FAIR-HM-001', status: 'open',
  dueAt: new Date('2026-12-07T10:00:00.000Z'), matchesReviewed: 100,
  penaltiesIssued: 10, peerMedianPenaltiesPer100: 5,
};
function makeStore() {
  const appeals = [];
  return {
    appeals,
    async listDossiers() { return [dossier]; },
    async getDossier(id) { return id === 'himass' ? dossier : null; },
    async getLatestAppeal(id) { return appeals.filter((a) => a.playerID === id).at(-1) || null; },
    async addAppeal(input) { const appeal = { ...input, _id: `a${appeals.length + 1}` }; appeals.push(appeal); return appeal; },
  };
}
async function withApp(fn, overrideClock = () => now) {
  const store = makeStore();
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  app.use('/api', createTribunalRouter(store, overrideClock));
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  try { return await fn(`http://127.0.0.1:${server.address().port}`, store); }
  finally { await new Promise((resolve) => server.close(resolve)); }
}
const good = { reason: 'context-missing', statement: 'Please examine the match recording and original chat context.', evidenceUrl: 'https://example.com/evidence', attest: true };
const post = (url, input) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) });

test('GET /api/time returns server UTC timestamp', () => withApp(async (base) => {
  const response = await fetch(`${base}/api/time`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { serverNow: now.toISOString() });
}));
test('GET dossiers and one dossier', () => withApp(async (base) => {
  assert.equal((await fetch(`${base}/api/dossiers`)).status, 200);
  const response = await fetch(`${base}/api/dossiers/himass`);
  assert.equal((await response.json()).dossier.playerID, 'himass');
}));
test('unknown dossier returns 404', () => withApp(async (base) => {
  assert.equal((await fetch(`${base}/api/dossiers/unknown`)).status, 404);
}));
test('POST valid appeal returns 201 and server-assigned fields', () => withApp(async (base, store) => {
  const response = await post(`${base}/api/dossiers/himass/appeals`, good);
  assert.equal(response.status, 201);
  const { appeal } = await response.json();
  assert.equal(appeal.playerID, 'himass');
  assert.equal(appeal.caseID, dossier.caseID);
  assert.equal(store.appeals.length, 1);
}));
test('POST short statement 400; does not save', () => withApp(async (base, store) => {
  const response = await post(`${base}/api/dossiers/himass/appeals`, { ...good, statement: 'bad' });
  assert.equal(response.status, 400);
  assert.equal(store.appeals.length, 0);
}));
test('POST unexpected fields blocked to prevent mass assignment', () => withApp(async (base, store) => {
  const response = await post(`${base}/api/dossiers/himass/appeals`, { ...good, status: 'resolved' });
  assert.equal(response.status, 400);
  assert.equal(store.appeals.length, 0);
}));
test('POST after SLA deadline returns 409', () => withApp(async (base) => {
  const response = await post(`${base}/api/dossiers/himass/appeals`, good);
  assert.equal(response.status, 409);
}, () => new Date('2026-12-09T10:00:00.000Z')));
