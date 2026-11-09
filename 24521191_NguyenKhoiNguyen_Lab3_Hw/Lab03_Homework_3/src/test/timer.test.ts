import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { getRemainingMs, usePubgAirdropTimer } from '../hooks/usePubgAirdropTimer';

describe('usePubgAirdropTimer Anti-drift & Visibility Sync', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('calculates remaining wall-clock time correctly without cumulative drift', () => {
    const baseNow = 1000000;
    const target = baseNow + 15000; // 15 seconds

    expect(getRemainingMs(target, baseNow, 0)).toBe(15000);
    expect(getRemainingMs(target, baseNow + 5000, 0)).toBe(10000);
    expect(getRemainingMs(target, baseNow + 15000, 0)).toBe(0);
    expect(getRemainingMs(target, baseNow + 20000, 0)).toBe(0); // Clamped at 0
  });

  it('respects positive and negative server offsets', () => {
    const baseNow = 1000000;
    const target = baseNow + 10000;

    // Client is 2s behind server: effectiveNow = baseNow + 2000 -> remaining = 8000
    expect(getRemainingMs(target, baseNow, 2000)).toBe(8000);

    // Client is 2s ahead of server: effectiveNow = baseNow - 2000 -> remaining = 12000
    expect(getRemainingMs(target, baseNow, -2000)).toBe(12000);
  });

  it('updates countdown via interval and fires onExpire once on reaching deadline', () => {
    const startTime = 1000000;
    vi.setSystemTime(startTime);
    const target = startTime + 3000; // 3 seconds
    const onExpire = vi.fn();

    const { result } = renderHook(() =>
      usePubgAirdropTimer(target, { intervalMs: 500, onExpire })
    );

    expect(result.current.remainingMs).toBe(3000);
    expect(result.current.isExpired).toBe(false);

    // Advance 1.5s
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(result.current.remainingMs).toBe(1500);
    expect(onExpire).not.toHaveBeenCalled();

    // Advance 1.5s more -> reaches 0
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(result.current.remainingMs).toBe(0);
    expect(result.current.isExpired).toBe(true);
    expect(onExpire).toHaveBeenCalledTimes(1);

    // Further time advance does not call onExpire again
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.remainingMs).toBe(0);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('resynchronizes immediately on visibilitychange to defeat browser background throttling', () => {
    const startTime = 2000000;
    vi.setSystemTime(startTime);
    const target = startTime + 60000; // 60s

    const { result } = renderHook(() =>
      usePubgAirdropTimer(target, { intervalMs: 1000 })
    );

    expect(result.current.remainingMs).toBe(60000);

    // Simulate tab backgrounded for 20 seconds where setInterval was throttled / frozen
    // Advance system clock by 20s without ticking interval
    vi.setSystemTime(startTime + 20000);

    // Simulate visibilitychange event to visible
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      value: 'visible',
    });

    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    // The remaining time must jump accurately to 40000ms immediately!
    expect(result.current.remainingMs).toBe(40000);
  });

  it('cleans up interval and event listeners when unmounted', () => {
    const removeDocSpy = vi.spyOn(document, 'removeEventListener');
    const removeWinSpy = vi.spyOn(window, 'removeEventListener');

    const { unmount } = renderHook(() =>
      usePubgAirdropTimer(Date.now() + 10000)
    );

    unmount();

    expect(removeDocSpy).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
    expect(removeWinSpy).toHaveBeenCalledWith('focus', expect.any(Function));

    removeDocSpy.mockRestore();
    removeWinSpy.mockRestore();
  });
});
