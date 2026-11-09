import { useState, useEffect, useRef, useCallback } from 'react';

export function getRemainingMs(
  targetEpochMs: number,
  nowMs: number = Date.now(),
  serverOffsetMs: number = 0
): number {
  const effectiveNow = nowMs + serverOffsetMs;
  return Math.max(0, targetEpochMs - effectiveNow);
}

export interface UsePubgAirdropTimerOptions {
  serverOffsetMs?: number;
  intervalMs?: number;
  onExpire?: () => void;
}

export interface UsePubgAirdropTimerReturn {
  remainingMs: number;
  isExpired: boolean;
  resync: () => void;
}

export function usePubgAirdropTimer(
  targetEpochMs: number,
  options: UsePubgAirdropTimerOptions = {}
): UsePubgAirdropTimerReturn {
  const { serverOffsetMs = 0, intervalMs = 250, onExpire } = options;
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  const calculateRemaining = useCallback(() => {
    return getRemainingMs(targetEpochMs, Date.now(), serverOffsetMs);
  }, [targetEpochMs, serverOffsetMs]);

  const [remainingMs, setRemainingMs] = useState<number>(calculateRemaining);
  const hasExpiredRef = useRef(remainingMs === 0);

  const resync = useCallback(() => {
    const updated = calculateRemaining();
    setRemainingMs(updated);
    if (updated === 0 && !hasExpiredRef.current) {
      hasExpiredRef.current = true;
      onExpireRef.current?.();
    }
  }, [calculateRemaining]);

  useEffect(() => {
    // Initial sync
    const currentRemaining = calculateRemaining();
    setRemainingMs(currentRemaining);

    if (currentRemaining === 0) {
      if (!hasExpiredRef.current) {
        hasExpiredRef.current = true;
        onExpireRef.current?.();
      }
      return;
    }

    hasExpiredRef.current = false;

    // 1. Regular tick timer based on wall clock
    const timerId = window.setInterval(() => {
      const remaining = calculateRemaining();
      setRemainingMs(remaining);
      if (remaining === 0) {
        window.clearInterval(timerId);
        if (!hasExpiredRef.current) {
          hasExpiredRef.current = true;
          onExpireRef.current?.();
        }
      }
    }, intervalMs);

    // 2. Visibility change resynchronization to defeat tab throttling
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        resync();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleVisibilityChange);

    return () => {
      window.clearInterval(timerId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleVisibilityChange);
    };
  }, [calculateRemaining, intervalMs, resync]);

  return {
    remainingMs,
    isExpired: remainingMs === 0,
    resync,
  };
}
