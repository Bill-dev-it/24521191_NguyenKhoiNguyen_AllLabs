export const VALID_DIRECTIONS = Object.freeze(['left', 'right', 'up']);
export const SESSION_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isValidSessionId(value) {
  return typeof value === 'string' && SESSION_PATTERN.test(value);
}
export function validateSwipePayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return 'Invalid JSON payload';
  if (!isValidSessionId(payload.sessionId)) return 'Valid sessionId is required';
  if (typeof payload.profileId !== 'string' || !/^p\d{2}$/.test(payload.profileId)) return 'Invalid profileId';
  if (!VALID_DIRECTIONS.includes(payload.direction)) return 'Invalid swipe direction';
  return null;
}
export function toAction(direction) {
  if (!VALID_DIRECTIONS.includes(direction)) throw new RangeError('Invalid direction');
  return direction === 'left' ? 'PASS' : 'LIKE';
}
