import { useCallback, useEffect, useRef, useState } from 'react';
import { createSwipe, deleteLastSwipe, fetchProfiles, fetchSwipes } from './api.js';
import { deriveDeckState, directionToAction } from './deckLogic.js';

let volatileSessionId;
function getSessionId() {
  const key = 'lab04-homework2-swipe-session';
  try {
    const stored = window.localStorage.getItem(key);
    if (stored && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(stored)) return stored;
    const created = crypto.randomUUID();
    window.localStorage.setItem(key, created);
    return created;
  } catch {
    volatileSessionId ??= crypto.randomUUID();
    return volatileSessionId;
  }
}

export function useSwipeSession() {
  const [sessionId] = useState(getSessionId);
  const [profiles, setProfiles] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const busyRef = useRef(false);

  const load = useCallback((signal) => Promise.all([
    fetchProfiles(signal), fetchSwipes(sessionId, signal),
  ]), [sessionId]);

  useEffect(() => {
    const controller = new AbortController();
    let live = true;
    setLoading(true);
    load(controller.signal).then(([people, swipes]) => {
      if (!live) return;
      setProfiles(people);
      setHistory(swipes);
      setError('');
    }).catch((err) => {
      if (live && err.name !== 'AbortError') setError(err.message);
    }).finally(() => { if (live) setLoading(false); });
    return () => { live = false; controller.abort(); };
  }, [load]);

  const swipe = useCallback(async (direction) => {
    if (busyRef.current || loading) return;
    const candidate = deriveDeckState(profiles, history).activeProfile;
    if (!candidate) return;
    busyRef.current = true;
    setBusy(true); setError('');
    try {
      const saved = await createSwipe({ sessionId, profileId: candidate.id, direction });
      setHistory((prior) => [...prior, saved]);
      setNotice(`${candidate.name}: ${directionToAction(direction)} saved`);
    } catch (err) {
      setError(err.message);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [history, loading, profiles, sessionId]);

  const undo = useCallback(async () => {
    if (busyRef.current || history.length === 0 || loading) return;
    const last = history.at(-1);
    busyRef.current = true;
    setBusy(true); setError('');
    try {
      await deleteLastSwipe(last._id, sessionId);
      setHistory((prior) => prior.slice(0, -1));
      setNotice('Latest swipe undone');
    } catch (err) {
      setError(err.message);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [history, loading, sessionId]);

  return {
    profiles, history, loading, busy, error, notice,
    ...deriveDeckState(profiles, history), swipe, undo,
  };
}
