import { useState, useRef, useEffect, useCallback } from 'react';
import { PubgCareDrop, ClaimState } from '../types/arena';
import { INITIAL_CARE_DROPS } from '../data/arenaFixtures';
import { claimService } from '../services/claimService';

export function useOptimisticClaims(initialDrops: PubgCareDrop[] = INITIAL_CARE_DROPS) {
  const [drops, setDrops] = useState<PubgCareDrop[]>(initialDrops);
  const [claimState, setClaimState] = useState<ClaimState>({
    status: 'IDLE',
    message: 'Hệ thống Airdrop Arena sẵn sàng tiếp tế.',
    pendingItemId: null,
    lastConfirmedId: null,
  });

  // Track in-flight requests per item to prevent double claims
  const inFlightLockRef = useRef<Set<string>>(new Set());
  const abortControllersRef = useRef<Map<string, AbortController>>(new Map());

  const handleClaim = useCallback(
    async (itemId: string, forceConflict: boolean = false) => {
      // 1. Guard against duplicate in-flight requests
      if (inFlightLockRef.current.has(itemId)) {
        return;
      }

      // 2. Check current optimistic stock
      const targetItem = drops.find((d) => d.id === itemId);
      if (!targetItem || targetItem.remainingStock <= 0) {
        setClaimState({
          status: 'ERROR',
          message: 'Vật phẩm đã hết hàng hoặc không khả dụng.',
          pendingItemId: null,
          lastConfirmedId: null,
        });
        return;
      }

      // 3. Acquire synchronous lock
      inFlightLockRef.current.add(itemId);

      // 4. Optimistically decrement stock immediately
      const savedPreviousStock = targetItem.remainingStock;
      setDrops((prev) =>
        prev.map((item) =>
          item.id === itemId
            ? { ...item, remainingStock: Math.max(0, item.remainingStock - 1) }
            : item
        )
      );

      setClaimState({
        status: 'PENDING',
        message: `Đang gửi yêu cầu nhận ${targetItem.title}...`,
        pendingItemId: itemId,
        lastConfirmedId: null,
      });

      const abortController = new AbortController();
      abortControllersRef.current.set(itemId, abortController);

      try {
        const result = await claimService.claimItem(itemId, {
          forceConflict,
          signal: abortController.signal,
        });

        if (result.success && result.statusCode === 200) {
          // Reconcile with authoritative stock
          if (result.newRemainingStock !== undefined) {
            setDrops((prev) =>
              prev.map((item) =>
                item.id === itemId
                  ? { ...item, remainingStock: result.newRemainingStock! }
                  : item
              )
            );
          }
          setClaimState({
            status: 'CONFIRMED',
            message: `${result.message} (Mã giao dịch: ${result.transactionId})`,
            pendingItemId: null,
            lastConfirmedId: itemId,
          });
        } else if (result.statusCode === 409) {
          // Rollback stock to authoritative count
          const authoritative = claimService.getAuthoritativeStock(itemId);
          setDrops((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? { ...item, remainingStock: authoritative }
                : item
            )
          );
          setClaimState({
            status: 'ROLLED_BACK',
            message: result.message,
            pendingItemId: null,
            lastConfirmedId: null,
          });
        } else {
          // Other error -> rollback to saved stock
          setDrops((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? { ...item, remainingStock: savedPreviousStock }
                : item
            )
          );
          setClaimState({
            status: 'ERROR',
            message: result.message,
            pendingItemId: null,
            lastConfirmedId: null,
          });
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') {
          return;
        }
        // Rollback on unexpected exception
        setDrops((prev) =>
          prev.map((item) =>
            item.id === itemId
              ? { ...item, remainingStock: savedPreviousStock }
              : item
          )
        );
        setClaimState({
          status: 'ERROR',
          message: 'Lỗi kết nối khi gửi yêu cầu nhận vật phẩm.',
          pendingItemId: null,
          lastConfirmedId: null,
        });
      } finally {
        inFlightLockRef.current.delete(itemId);
        abortControllersRef.current.delete(itemId);
      }
    },
    [drops]
  );

  const resetAll = useCallback(() => {
    claimService.reset();
    setDrops(INITIAL_CARE_DROPS);
    setClaimState({
      status: 'IDLE',
      message: 'Hệ thống Airdrop Arena sẵn sàng tiếp tế.',
      pendingItemId: null,
      lastConfirmedId: null,
    });
    inFlightLockRef.current.clear();
    abortControllersRef.current.forEach((c) => c.abort());
    abortControllersRef.current.clear();
  }, []);

  // Unmount cleanup
  useEffect(() => {
    const controllers = abortControllersRef.current;
    return () => {
      controllers.forEach((c) => c.abort());
      controllers.clear();
    };
  }, []);

  return {
    drops,
    claimState,
    handleClaim,
    resetAll,
    isItemPending: (id: string) => inFlightLockRef.current.has(id),
  };
}
