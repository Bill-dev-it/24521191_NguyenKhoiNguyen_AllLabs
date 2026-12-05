async function getJSON(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload.error || Object.values(payload.errors || {}).join(' ') || `HTTP ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return payload;
}

export const fetchDossiers = (signal) => getJSON('/api/dossiers', { signal });
export const fetchDossier = (playerID, signal) => getJSON(`/api/dossiers/${encodeURIComponent(playerID)}`, { signal });
export const fetchServerTime = (signal) => getJSON('/api/time', { signal });
export const submitAppeal = (playerID, payload, signal) => getJSON(
  `/api/dossiers/${encodeURIComponent(playerID)}/appeals`,
  { method: 'POST', body: JSON.stringify(payload), signal },
);
