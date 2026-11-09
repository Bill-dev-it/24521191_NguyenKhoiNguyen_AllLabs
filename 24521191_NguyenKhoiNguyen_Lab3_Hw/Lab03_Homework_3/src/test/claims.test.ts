import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useOptimisticClaims } from '../hooks/useOptimisticClaims';
import { claimService } from '../services/claimService';
import { INITIAL_CARE_DROPS } from '../data/arenaFixtures';

describe('useOptimisticClaims Invariants & Rollback Verification', () => {
  beforeEach(() => {
    claimService.reset();
    claimService.setSimulatedLatency(50);
  });

  it('optimistically decrements stock immediately before promise settlement', async () => {
    const { result } = renderHook(() => useOptimisticClaims(INITIAL_CARE_DROPS));

    const initialVipStock = result.current.drops.find((d) => d.id === 'pvs-vip-pass')!.remainingStock;
    expect(initialVipStock).toBe(5);

    // Trigger claim without awaiting completion yet
    let claimPromise: Promise<void>;
    act(() => {
      claimPromise = result.current.handleClaim('pvs-vip-pass');
    });

    // Synchronous immediate inspection: stock MUST be decremented to 4 and status PENDING
    const optimisticVipStock = result.current.drops.find((d) => d.id === 'pvs-vip-pass')!.remainingStock;
    expect(optimisticVipStock).toBe(4);
    expect(result.current.claimState.status).toBe('PENDING');
    expect(result.current.isItemPending('pvs-vip-pass')).toBe(true);

    // Wait for resolution
    await act(async () => {
      await claimPromise;
    });

    // Confirmed state
    const confirmedVipStock = result.current.drops.find((d) => d.id === 'pvs-vip-pass')!.remainingStock;
    expect(confirmedVipStock).toBe(4);
    expect(result.current.claimState.status).toBe('CONFIRMED');
    expect(result.current.isItemPending('pvs-vip-pass')).toBe(false);
  });

  it('rolls back stock to authoritative snapshot and updates status on simulated 409 Conflict', async () => {
    const { result } = renderHook(() => useOptimisticClaims(INITIAL_CARE_DROPS));

    // Force conflict
    await act(async () => {
      await result.current.handleClaim('pvs-vip-pass', true);
    });

    const rolledBackVipStock = result.current.drops.find((d) => d.id === 'pvs-vip-pass')!.remainingStock;
    expect(rolledBackVipStock).toBe(5); // Restored to 5
    expect(result.current.claimState.status).toBe('ROLLED_BACK');
    expect(result.current.claimState.message).toContain('409 Conflict');
    expect(result.current.isItemPending('pvs-vip-pass')).toBe(false);
  });

  it('ignores repeated clicks while in-flight lock is active (prevents double decrement)', async () => {
    claimService.setSimulatedLatency(100);
    const { result } = renderHook(() => useOptimisticClaims(INITIAL_CARE_DROPS));

    let promise1: Promise<void>;
    let promise2: Promise<void>;

    act(() => {
      promise1 = result.current.handleClaim('pvs-vip-pass');
      promise2 = result.current.handleClaim('pvs-vip-pass'); // Immediate second click
    });

    // Stock should be decremented ONCE, not twice!
    expect(result.current.drops.find((d) => d.id === 'pvs-vip-pass')!.remainingStock).toBe(4);

    await act(async () => {
      await Promise.all([promise1, promise2]);
    });

    // Final stock remains 4 (single claim succeeded)
    expect(result.current.drops.find((d) => d.id === 'pvs-vip-pass')!.remainingStock).toBe(4);
  });

  it('aborts pending claim cleanly on unmount without throwing unhandled exceptions', () => {
    claimService.setSimulatedLatency(200);
    const { result, unmount } = renderHook(() => useOptimisticClaims(INITIAL_CARE_DROPS));

    act(() => {
      result.current.handleClaim('pvs-vip-pass');
    });

    expect(() => {
      unmount();
    }).not.toThrow();
  });
});
