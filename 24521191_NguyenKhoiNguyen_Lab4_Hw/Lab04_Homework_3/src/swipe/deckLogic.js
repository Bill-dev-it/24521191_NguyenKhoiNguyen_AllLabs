export const SWIPE_DIRECTIONS = Object.freeze(['left', 'right', 'up']);
export const SCORE_BY_ACTION = Object.freeze({ LIKE: 10, PASS: -5 });

export function directionToAction(direction) {
  if (!SWIPE_DIRECTIONS.includes(direction)) {
    throw new RangeError('Unknown swipe direction');
  }
  return direction === 'left' ? 'PASS' : 'LIKE';
}

export function calculateScore(history) {
  return history.reduce((total, record) => {
    const action = record.action ?? directionToAction(record.direction);
    return total + (SCORE_BY_ACTION[action] ?? 0);
  }, 0);
}

export function deriveDeckState(profiles, history) {
  const index = Math.min(history.length, profiles.length);
  return {
    activeProfile: profiles[index] ?? null,
    remaining: Math.max(0, profiles.length - index),
    completed: index,
    score: calculateScore(history),
  };
}

export function directionFromDelta(dx, dy, threshold = 60) {
  if (Math.abs(dx) >= threshold && Math.abs(dx) >= Math.abs(dy)) {
    return dx > 0 ? 'right' : 'left';
  }
  if (dy <= -threshold && Math.abs(dy) > Math.abs(dx)) return 'up';
  return null;
}

export function isTextInput(target) {
  return Boolean(target?.closest?.('input, textarea, select, [contenteditable="true"]'));
}
