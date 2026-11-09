import { INITIAL_CARE_DROPS } from '../data/arenaFixtures';
import { ClaimResult } from '../types/arena';

export class ClaimService {
  private authoritativeStock: Map<string, number> = new Map();
  private conflictSimulations: Set<string> = new Set();
  private latencyMs: number = 300;

  constructor() {
    this.reset();
  }

  reset() {
    this.authoritativeStock.clear();
    this.conflictSimulations.clear();
    INITIAL_CARE_DROPS.forEach((item) => {
      this.authoritativeStock.set(item.id, item.remainingStock);
    });
  }

  setSimulatedLatency(ms: number) {
    this.latencyMs = ms;
  }

  setSimulateConflict(itemId: string, enabled: boolean) {
    if (enabled) {
      this.conflictSimulations.add(itemId);
    } else {
      this.conflictSimulations.delete(itemId);
    }
  }

  getAuthoritativeStock(itemId: string): number {
    return this.authoritativeStock.get(itemId) ?? 0;
  }

  async claimItem(
    itemId: string,
    options: { forceConflict?: boolean; signal?: AbortSignal } = {}
  ): Promise<ClaimResult> {
    const { forceConflict = false, signal } = options;

    // Simulate network delay
    if (this.latencyMs > 0) {
      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(resolve, this.latencyMs);
        if (signal) {
          signal.addEventListener(
            'abort',
            () => {
              clearTimeout(timer);
              reject(new DOMException('Aborted', 'AbortError'));
            },
            { once: true }
          );
        }
      });
    }

    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    const currentStock = this.authoritativeStock.get(itemId);
    if (currentStock === undefined) {
      return {
        success: false,
        statusCode: 400,
        message: 'Mã vật phẩm không tồn tại trong hệ thống Airdrop.',
        itemId,
      };
    }

    // Check simulated conflict or genuine out of stock
    if (forceConflict || this.conflictSimulations.has(itemId) || currentStock <= 0) {
      return {
        success: false,
        statusCode: 409,
        message: 'Xung đột phiên giao dịch (409 Conflict): Vật phẩm vừa được người chơi khác nhận trước hoặc hết hàng.',
        itemId,
        newRemainingStock: currentStock,
      };
    }

    // Deduct authoritative stock
    const newStock = currentStock - 1;
    this.authoritativeStock.set(itemId, newStock);

    return {
      success: true,
      statusCode: 200,
      message: 'Nhận vật phẩm Airdrop thành công! Đã ghi nhận vào kho trang bị.',
      itemId,
      newRemainingStock: newStock,
      transactionId: `TX-PVS-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
    };
  }
}

export const claimService = new ClaimService();
