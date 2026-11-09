import { describe, it, expect } from 'vitest';
import {
  calculateTotalPoints,
  compareStandingsDeterministic,
  getDerivedStandings,
} from '../utils/leaderboard';
import { INITIAL_PVS_STANDINGS } from '../data/arenaFixtures';
import { PubgVnSquadStanding } from '../types/arena';

describe('PVS Standings Calculation & Filters Verification', () => {
  it('calculates total points as placementPoints + killPts correctly', () => {
    const team = INITIAL_PVS_STANDINGS[0]; // CES: 58 + 76 = 134
    expect(calculateTotalPoints(team)).toBe(team.placementPoints + team.killPts);
  });

  it('ranks squads with deterministic tie-breaker (Total -> WWCD -> Kills -> Name)', () => {
    const tiedSquads: PubgVnSquadStanding[] = [
      {
        squadId: 'team-b',
        squadName: 'Beta Gaming',
        tag: 'BG',
        recordedWWCDCount: 2,
        placementPoints: 40,
        killPts: 60, // Total: 100, WWCD: 2
      },
      {
        squadId: 'team-a',
        squadName: 'Alpha Clan',
        tag: 'AC',
        recordedWWCDCount: 3,
        placementPoints: 50,
        killPts: 50, // Total: 100, WWCD: 3 (Should win tie!)
      },
    ];

    const sorted = [...tiedSquads].sort(compareStandingsDeterministic);
    expect(sorted[0].squadId).toBe('team-a');
    expect(sorted[1].squadId).toBe('team-b');
  });

  it('filters standings by search query case-insensitively', () => {
    const resultCes = getDerivedStandings(INITIAL_PVS_STANDINGS, {
      searchQuery: 'cerberus',
    });
    expect(resultCes).toHaveLength(1);
    expect(resultCes[0].squadId).toBe('ces');

    const resultTag = getDerivedStandings(INITIAL_PVS_STANDINGS, {
      searchQuery: 'TE',
    });
    expect(resultTag).toHaveLength(1);
    expect(resultTag[0].squadId).toBe('te');
  });

  it('filters standings by minimum kill points threshold', () => {
    // Standings kills: CES=76, TE=71, RE=59, AGG=48
    const resultHighKills = getDerivedStandings(INITIAL_PVS_STANDINGS, {
      minKills: 70,
    });
    expect(resultHighKills).toHaveLength(2); // CES and TE
    expect(resultHighKills.map((s) => s.squadId)).toEqual(['ces', 'te']);
  });

  it('handles empty results gracefully when filters match no squads', () => {
    const noResults = getDerivedStandings(INITIAL_PVS_STANDINGS, {
      searchQuery: 'NonExistentTeam',
    });
    expect(noResults).toHaveLength(0);
  });
});
