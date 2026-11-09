import { PubgVnSquadStanding } from '../types/arena';

export interface EnrichedSquadStanding extends PubgVnSquadStanding {
  totalPoints: number;
  rank: number;
}

export type SortField = 'rank' | 'totalPoints' | 'killPts' | 'placementPoints' | 'recordedWWCDCount';
export type SortOrder = 'asc' | 'desc';

export function calculateTotalPoints(standing: PubgVnSquadStanding): number {
  return standing.placementPoints + standing.killPts;
}

/**
 * Deterministic tie-breaker:
 * 1. Total Points (descending)
 * 2. WWCD count (descending)
 * 3. Kill points (descending)
 * 4. Placement points (descending)
 * 5. Squad name (alphabetical ascending)
 */
export function compareStandingsDeterministic(
  a: PubgVnSquadStanding,
  b: PubgVnSquadStanding
): number {
  const totalA = calculateTotalPoints(a);
  const totalB = calculateTotalPoints(b);

  if (totalB !== totalA) {
    return totalB - totalA;
  }
  if (b.recordedWWCDCount !== a.recordedWWCDCount) {
    return b.recordedWWCDCount - a.recordedWWCDCount;
  }
  if (b.killPts !== a.killPts) {
    return b.killPts - a.killPts;
  }
  if (b.placementPoints !== a.placementPoints) {
    return b.placementPoints - a.placementPoints;
  }
  return a.squadName.localeCompare(b.squadName);
}

export interface FilterOptions {
  searchQuery?: string;
  minKills?: number;
  sortField?: SortField;
  sortOrder?: SortOrder;
}

export function getDerivedStandings(
  standings: PubgVnSquadStanding[],
  options: FilterOptions = {}
): EnrichedSquadStanding[] {
  const { searchQuery = '', minKills = 0, sortField = 'rank', sortOrder = 'asc' } = options;
  const query = searchQuery.trim().toLowerCase();

  // 1. Immutable sort to determine base rank
  const rankedBase = [...standings].sort(compareStandingsDeterministic).map((squad, index) => ({
    ...squad,
    totalPoints: calculateTotalPoints(squad),
    rank: index + 1,
  }));

  // 2. Filter
  const filtered = rankedBase.filter((item) => {
    const matchesQuery =
      query === '' ||
      item.squadName.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query) ||
      item.squadId.toLowerCase().includes(query);

    const matchesKills = item.killPts >= minKills;
    return matchesQuery && matchesKills;
  });

  // 3. User sort if custom column chosen
  if (sortField === 'rank') {
    return sortOrder === 'asc' ? filtered : [...filtered].reverse();
  }

  return [...filtered].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    }
    return 0;
  });
}
