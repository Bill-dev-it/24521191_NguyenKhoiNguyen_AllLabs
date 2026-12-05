async function parseResponse(response) {
  let data;
  try { data = await response.json(); } catch { data = null; }
  if (!response.ok) {
    throw new Error(data?.error || `Request failed: HTTP ${response.status}`);
  }
  return data;
}

export async function fetchProfiles(signal) {
  return parseResponse(await fetch('/api/profiles', { signal }));
}

export async function fetchSwipes(sessionId, signal) {
  return parseResponse(await fetch(`/api/swipes?sessionId=${encodeURIComponent(sessionId)}`, { signal }));
}

export async function createSwipe(payload) {
  return parseResponse(await fetch('/api/swipe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }));
}

export async function deleteLastSwipe(id, sessionId) {
  return parseResponse(await fetch(`/api/swipes/${encodeURIComponent(id)}?sessionId=${encodeURIComponent(sessionId)}`, {
    method: 'DELETE',
  }));
}
