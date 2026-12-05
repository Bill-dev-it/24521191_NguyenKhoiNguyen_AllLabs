import { useEffect, useState } from 'react';
import { formatRemainingSla, remainingSlaMs } from '../../shared/tribunalContracts.mjs';
import { fetchServerTime } from './tribunalApi.js';

/**
 * Not a setState(previous - 1) counter: calculates from absolute UTC deadline.
 * Offset is periodically refreshed from server when tab becomes visible/focused.
 * Real network latency limits strict clock synchronization; goal is zero TAB drift.
 */
export function useAppealSlaTimer(dueAt, serverNow) {
  const [offsetMs, setOffsetMs] = useState(() => Number.isFinite(Date.parse(serverNow)) ? Date.parse(serverNow) - Date.now() : 0);
  const [wallNow, setWallNow] = useState(Date.now);
  const [syncError, setSyncError] = useState('');

  useEffect(() => {
    if (Number.isFinite(Date.parse(serverNow))) {
      setOffsetMs(Date.parse(serverNow) - Date.now());
    }
  }, [serverNow]);

  useEffect(() => {
    const controllers = new Set();
    let live = true;
    const update = () => setWallNow(Date.now());
    const synchronize = async () => {
      update();
      const controller = new AbortController();
      controllers.add(controller);
      const started = Date.now();
      try {
        const payload = await fetchServerTime(controller.signal);
        const ended = Date.now();
        const remote = Date.parse(payload.serverNow);
        if (live && Number.isFinite(remote)) {
          setOffsetMs(remote + (ended - started) / 2 - ended);
          setSyncError('');
          update();
        }
      } catch (error) {
        if (live && error.name !== 'AbortError') setSyncError('Clock resync unavailable; using last offset.');
      } finally {
        controllers.delete(controller);
      }
    };
    const onVisible = () => {
      update();
      if (document.visibilityState === 'visible') void synchronize();
    };
    const interval = window.setInterval(update, 1000);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      live = false;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
      for (const controller of controllers) controller.abort();
    };
  }, []);

  const remainingMs = remainingSlaMs(dueAt, wallNow, offsetMs);
  return { remainingMs, display: formatRemainingSla(remainingMs), expired: remainingMs <= 0, syncError };
}
