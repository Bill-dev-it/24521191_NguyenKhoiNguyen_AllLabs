import { PubgCareDrop, PubgVnSquadStanding } from '../types/arena';

// Demo target epoch: 24 hours from now by default, or configurable
export const INITIAL_TARGET_EPOCH_MS = Date.now() + 24 * 60 * 60 * 1000;

export const INITIAL_CARE_DROPS: PubgCareDrop[] = [
  {
    id: 'pvs-vip-pass',
    title: 'PVS Finals VIP Pass + 5,000 G-Coin',
    description: 'Vé VIP tham dự trực tiếp Chung kết PUBG Vietnam Series 2026 kèm gói quà tặng 5,000 G-Coin độc quyền KRAFTON.',
    priceVnd: 450000,
    remainingStock: 5,
    initialStock: 5,
    dropEpochMs: INITIAL_TARGET_EPOCH_MS,
    category: 'vip_pass',
    badgeLabel: 'HOT EXCLUSIVE',
  },
  {
    id: 'gcoin-crate-supply',
    title: 'PVS Championship G-Coin Crate',
    description: 'Hòm tiếp tế quân sự Airdrop chứa 1,500 G-Coin cùng thẻ đổi skin Beryl M762 PVS Champion.',
    priceVnd: 150000,
    remainingStock: 12,
    initialStock: 12,
    dropEpochMs: INITIAL_TARGET_EPOCH_MS,
    category: 'gcoin_crate',
    badgeLabel: 'LIMITED SUPPLY',
  },
];

// Synthetic demo standings for PVS VN Tournament
export const INITIAL_PVS_STANDINGS: PubgVnSquadStanding[] = [
  {
    squadId: 'ces',
    squadName: 'Cerberus Esports',
    tag: 'CES',
    recordedWWCDCount: 4,
    placementPoints: 58,
    killPts: 76,
  },
  {
    squadId: 'te',
    squadName: 'The Expendables',
    tag: 'TE',
    recordedWWCDCount: 3,
    placementPoints: 52,
    killPts: 71,
  },
  {
    squadId: 're',
    squadName: 'Roy Esports',
    tag: 'RE',
    recordedWWCDCount: 2,
    placementPoints: 44,
    killPts: 59,
  },
  {
    squadId: 'agg',
    squadName: 'All Gamers Global',
    tag: 'AGG',
    recordedWWCDCount: 1,
    placementPoints: 36,
    killPts: 48,
  },
];
