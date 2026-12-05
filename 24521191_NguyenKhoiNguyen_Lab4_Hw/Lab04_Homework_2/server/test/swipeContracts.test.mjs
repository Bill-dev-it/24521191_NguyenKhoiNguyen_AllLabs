import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidSessionId, toAction, validateSwipePayload } from '../src/core/swipeContracts.js';
const sessionId = 'a5c912e8-2728-4e13-b8a1-348dec81454d';
test('accepts well-formed UUID session', () => {
  assert.equal(isValidSessionId(sessionId), true);
  assert.equal(isValidSessionId('abc'), false);
});
test('rejects missing, malformed and unsupported payloads', () => {
  assert.match(validateSwipePayload(null), /Invalid/);
  assert.match(validateSwipePayload({sessionId, profileId:'p01', direction:'down'}), /direction/);
  assert.match(validateSwipePayload({sessionId:'bad', profileId:'p01', direction:'left'}), /sessionId/);
  assert.match(validateSwipePayload({sessionId, profileId:'bad', direction:'left'}), /profileId/);
});
test('validates supported directions and maps asymmetric actions', () => {
  for (const dir of ['left','right','up']) assert.equal(validateSwipePayload({sessionId, profileId:'p01', direction:dir}), null);
  assert.equal(toAction('left'), 'PASS');
  assert.equal(toAction('up'), 'LIKE');
  assert.throws(() => toAction('down'));
});
