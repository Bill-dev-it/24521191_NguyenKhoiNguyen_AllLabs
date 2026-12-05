/** Pure validation + derived metrics shared by React and Express. */
export const PLAYER_IDS = Object.freeze(['himass', 'tanvuu']);
export const APPEAL_REASONS = Object.freeze({
  'false-positive': 'False positive or mistaken identity',
  'context-missing': 'Missing match context',
  'procedural-error': 'Review procedure was not followed',
});

export function isValidPlayerID(playerID) {
  return typeof playerID === 'string' && PLAYER_IDS.includes(playerID.toLowerCase());
}

export function validateAppeal(values) {
  const errors = {};
  if (!values || typeof values !== 'object' || Array.isArray(values)) {
    return { form: 'A valid appeal object is required.' };
  }
  if (!Object.hasOwn(APPEAL_REASONS, values.reason)) {
    errors.reason = 'Choose one of the listed reasons.';
  }
  const statement = typeof values.statement === 'string' ? values.statement.trim() : '';
  if (statement.length < 30 || statement.length > 1200) {
    errors.statement = 'Statement must contain 30–1200 characters.';
  }
  const evidenceUrl = typeof values.evidenceUrl === 'string' ? values.evidenceUrl.trim() : '';
  if (evidenceUrl) {
    try {
      const url = new URL(evidenceUrl);
      if (url.protocol !== 'https:' || url.username || url.password || evidenceUrl.length > 500) {
        errors.evidenceUrl = 'Use an HTTPS evidence URL of at most 500 characters.';
      }
    } catch {
      errors.evidenceUrl = 'Enter a valid HTTPS evidence URL.';
    }
  }
  if (values.attest !== true) {
    errors.attest = 'Confirm that the information is accurate.';
  }
  return errors;
}

export function normalizeAppeal(values) {
  return {
    reason: values.reason,
    statement: values.statement.trim(),
    evidenceUrl: typeof values.evidenceUrl === 'string' ? values.evidenceUrl.trim() : '',
    attest: true,
  };
}

/** Data is illustrative; peer benchmark is not based on real tournament records. */
export function computeDisproportionality(dossier) {
  if (!dossier || typeof dossier !== 'object') return null;
  const matches = Number(dossier.matchesReviewed);
  const penalties = Number(dossier.penaltiesIssued);
  const peerRate = Number(dossier.peerMedianPenaltiesPer100);
  if (!Number.isFinite(matches) || matches <= 0 || !Number.isFinite(penalties)
      || penalties < 0 || !Number.isFinite(peerRate) || peerRate <= 0) return null;
  const ratePer100 = (penalties / matches) * 100;
  const ratio = ratePer100 / peerRate;
  return { ratePer100, peerRate, ratio, threshold: 1.5, flagged: ratio >= 1.5 };
}

/** Always compare absolute UTC deadline with absolute adjusted epoch time. */
export function remainingSlaMs(dueAt, nowEpochMs, serverOffsetMs = 0) {
  const deadline = Date.parse(dueAt);
  if (!Number.isFinite(deadline) || !Number.isFinite(nowEpochMs)
      || !Number.isFinite(serverOffsetMs)) return 0;
  return Math.max(0, deadline - (nowEpochMs + serverOffsetMs));
}

export function formatRemainingSla(milliseconds) {
  const seconds = Math.ceil(Math.max(0, milliseconds) / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(secs)}s`;
}
