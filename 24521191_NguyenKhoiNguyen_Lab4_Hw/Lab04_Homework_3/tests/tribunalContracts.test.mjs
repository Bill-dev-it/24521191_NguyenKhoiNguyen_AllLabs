import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeDisproportionality, formatRemainingSla, isValidPlayerID,
  normalizeAppeal, remainingSlaMs, validateAppeal,
} from '../shared/tribunalContracts.mjs';

const good = { reason: 'false-positive', statement: 'The penalty lacks supporting match context and needs further review.', evidenceUrl: '', attest: true };

test('only specified player IDs accepted', () => {
  assert.equal(isValidPlayerID('himass'), true);
  assert.equal(isValidPlayerID('tanvuu'), true);
  assert.equal(isValidPlayerID('other'), false);
});
test('valid appeal has no synchronous validation errors', () => assert.deepEqual(validateAppeal(good), {}));
test('invalid reason is rejected', () => assert.ok(validateAppeal({ ...good, reason: 'delete-db' }).reason));
test('short statement is rejected', () => assert.ok(validateAppeal({ ...good, statement: 'short' }).statement));
test('HTTP evidence URL is rejected', () => assert.ok(validateAppeal({ ...good, evidenceUrl: 'http://example.com/a' }).evidenceUrl));
test('attestation must be explicit', () => assert.ok(validateAppeal({ ...good, attest: false }).attest));
test('normalization trims statement and evidence', () => {
  const output = normalizeAppeal({ ...good, statement: `  ${good.statement}  ` });
  assert.equal(output.statement, good.statement);
});
test('matrix is purely derived from demo case metrics', () => {
  const matrix = computeDisproportionality({ matchesReviewed: 100, penaltiesIssued: 12, peerMedianPenaltiesPer100: 5 });
  assert.equal(matrix.ratio, 2.4);
  assert.equal(matrix.flagged, true);
});
test('matrix handles invalid benchmark without NaN/Infinity', () => {
  assert.equal(computeDisproportionality({ matchesReviewed: 0, penaltiesIssued: 2, peerMedianPenaltiesPer100: 5 }), null);
});
test('absolute deadline avoids counter drift on large tab inactivity', () => {
  const dueAt = '2026-12-06T12:00:00.000Z';
  assert.equal(remainingSlaMs(dueAt, Date.parse('2026-12-06T10:00:00.000Z')), 7200000);
  assert.equal(remainingSlaMs(dueAt, Date.parse('2026-12-06T13:00:00.000Z')), 0);
});
test('server offset compensates local clock skew', () => {
  assert.equal(remainingSlaMs('2026-12-06T12:00:00.000Z', Date.parse('2026-12-06T10:00:00.000Z'), 60000), 7140000);
});
test('countdown string contains days and padded clock', () => assert.equal(formatRemainingSla(90061000), '1d 01h 01m 01s'));
