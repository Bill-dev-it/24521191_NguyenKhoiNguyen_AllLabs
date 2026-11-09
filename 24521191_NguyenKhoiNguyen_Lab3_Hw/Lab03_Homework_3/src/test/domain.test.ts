import { describe, it, expect } from 'vitest';
import { INITIAL_CARE_DROPS, INITIAL_PVS_STANDINGS } from '../data/arenaFixtures';
import { formatVndCurrency, formatCountdown, validateStock, validatePrice } from '../utils/formatters';

describe('Domain Model & Fixtures Verification', () => {
  it('validates INITIAL_CARE_DROPS contains distinct items with valid prices and stock', () => {
    expect(INITIAL_CARE_DROPS.length).toBeGreaterThanOrEqual(2);
    const ids = new Set(INITIAL_CARE_DROPS.map((d) => d.id));
    expect(ids.size).toBe(INITIAL_CARE_DROPS.length);

    INITIAL_CARE_DROPS.forEach((item) => {
      expect(validatePrice(item.priceVnd)).toBe(true);
      expect(validateStock(item.remainingStock)).toBe(true);
      expect(item.remainingStock).toBeLessThanOrEqual(item.initialStock);
    });

    const vipPass = INITIAL_CARE_DROPS.find((d) => d.id === 'pvs-vip-pass');
    expect(vipPass).toBeDefined();
    expect(vipPass?.category).toBe('vip_pass');

    const crate = INITIAL_CARE_DROPS.find((d) => d.id === 'gcoin-crate-supply');
    expect(crate).toBeDefined();
    expect(crate?.category).toBe('gcoin_crate');
  });

  it('validates INITIAL_PVS_STANDINGS contains ces, te, re, agg squads', () => {
    expect(INITIAL_PVS_STANDINGS).toHaveLength(4);
    const squadIds = INITIAL_PVS_STANDINGS.map((s) => s.squadId);
    expect(squadIds).toContain('ces');
    expect(squadIds).toContain('te');
    expect(squadIds).toContain('re');
    expect(squadIds).toContain('agg');

    INITIAL_PVS_STANDINGS.forEach((squad) => {
      expect(squad.recordedWWCDCount).toBeGreaterThanOrEqual(0);
      expect(squad.placementPoints).toBeGreaterThanOrEqual(0);
      expect(squad.killPts).toBeGreaterThanOrEqual(0);
    });
  });

  it('formats Vietnamese Dong currency properly with symbol', () => {
    const formatted = formatVndCurrency(450000);
    // Should include currency symbol or text
    expect(formatted).toMatch(/450\.000/);
    expect(formatVndCurrency(-100)).toBe('0 ₫');
  });

  it('formats countdown ms into days, hours, minutes, seconds accurately', () => {
    const ms = (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000;
    const res = formatCountdown(ms);
    expect(res.days).toBe('02');
    expect(res.hours).toBe('03');
    expect(res.minutes).toBe('04');
    expect(res.seconds).toBe('05');
  });
});
