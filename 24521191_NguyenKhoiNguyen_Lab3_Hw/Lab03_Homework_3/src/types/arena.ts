export type AirdropPhase = 'WARMUP' | 'AIRDROP_LIVE' | 'LOOTED_OUT' | 'EXPIRED';

export type ClaimStatus = 'IDLE' | 'PENDING' | 'CONFIRMED' | 'ROLLED_BACK' | 'ERROR';

export interface PubgCareDrop {
  id: string;
  title: string;
  description: string;
  priceVnd: number;
  remainingStock: number;
  initialStock: number;
  dropEpochMs: number;
  category: 'vip_pass' | 'gcoin_crate';
  badgeLabel?: string;
}

export interface PubgVnSquadStanding {
  squadId: string; // 'te' | 'ces' | 're' | 'agg'
  squadName: string;
  tag: string;
  recordedWWCDCount: number;
  placementPoints: number;
  killPts: number;
}

export interface ClaimResult {
  success: boolean;
  statusCode: 200 | 409 | 400 | 500;
  message: string;
  itemId: string;
  newRemainingStock?: number;
  transactionId?: string;
}

export interface ClaimState {
  status: ClaimStatus;
  message: string;
  pendingItemId: string | null;
  lastConfirmedId: string | null;
}
