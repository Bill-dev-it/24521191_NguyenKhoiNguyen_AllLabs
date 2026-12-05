import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScore, deriveDeckState, directionFromDelta,
  directionToAction, isTextInput,
} from '../src/swipe/deckLogic.js';
const people = [{ id: 'p01' }, { id: 'p02' }, { id: 'p03' }];

test('maps directions to scoring actions', () => {
  assert.equal(directionToAction('left'), 'PASS');
  assert.equal(directionToAction('right'), 'LIKE');
  assert.equal(directionToAction('up'), 'LIKE');
  assert.throws(() => directionToAction('down'), RangeError);
});
test('calculates asymmetric score without mutation', () => {
  const history = Object.freeze([
    Object.freeze({ direction: 'right', action: 'LIKE' }),
    Object.freeze({ direction: 'left', action: 'PASS' }),
    Object.freeze({ direction: 'up', action: 'LIKE' }),
  ]);
  assert.equal(calculateScore(history), 15);
  assert.equal(history.length, 3);
});
test('LIFO undo derives prior card and score', () => {
  const history = [{ direction: 'right', action: 'LIKE' }, { direction: 'left', action: 'PASS' }];
  assert.deepEqual(deriveDeckState(people, history), {
    activeProfile: people[2], remaining: 1, completed: 2, score: 5,
  });
  assert.deepEqual(deriveDeckState(people, history.slice(0,-1)), {
    activeProfile: people[1], remaining: 2, completed: 1, score: 10,
  });
});
test('handles all cards completed', () => {
  const s = deriveDeckState(people, Array(3).fill({direction:'left'}));
  assert.equal(s.activeProfile, null);
  assert.equal(s.remaining, 0);
  assert.equal(s.score, -15);
});
test('recognizes pointer gesture thresholds', () => {
  assert.equal(directionFromDelta(70, 2), 'right');
  assert.equal(directionFromDelta(-71, 0), 'left');
  assert.equal(directionFromDelta(4, -90), 'up');
  assert.equal(directionFromDelta(30, -20), null);
  assert.equal(directionFromDelta(0, 89), null);
});
test('ignores shortcuts when typing in editable controls', () => {
  assert.equal(isTextInput({closest:()=>({})}),true);
  assert.equal(isTextInput({closest:()=>null}),false);
});
