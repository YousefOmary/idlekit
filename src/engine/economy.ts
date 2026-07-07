/** Pure economy math. No state, no DOM, no time — trivially unit-testable. */

import type {
  BuildingDef,
  EconomyConfig,
  GameState,
  PrestigeConfig,
  TapConfig,
} from './types';

/** Returns a fresh zeroed GameState for the given config. */
export function initialState(config: EconomyConfig): GameState {
  const buildings: Record<string, number> = {};
  for (const b of config.buildings) buildings[b.id] = 0;
  return {
    currency: 0,
    lifetimeThisRun: 0,
    buildings,
    upgrades: [],
    prestigePoints: 0,
    lastSaved: 0,
  };
}

/** Cost of the next unit of def when `owned` are already owned: baseCost * costGrowth^owned. */
export function buildingCost(def: BuildingDef, owned: number): number {
  return def.baseCost * Math.pow(def.costGrowth, owned);
}

/** Permanent output multiplier granted by `points` prestige points: 1 + points * bonusPerPoint. */
export function prestigeMultiplier(cfg: PrestigeConfig, points: number): number {
  return 1 + points * cfg.bonusPerPoint;
}

/**
 * Prestige points a run worth `lifetime` currency would grant:
 * floor((lifetime / divisor) ^ exponent). Returns 0 when prestige is
 * disabled or lifetime is below unlockAt.
 */
export function prestigePointsFor(cfg: PrestigeConfig, lifetime: number): number {
  if (!cfg.enabled || lifetime < cfg.unlockAt) return 0;
  return Math.floor(Math.pow(lifetime / cfg.divisor, cfg.exponent));
}

/**
 * Passive currency per second for state:
 * sum(building baseOutput * count * its upgrade multipliers)
 * * global upgrade multipliers * prestige multiplier.
 */
export function productionRate(config: EconomyConfig, state: GameState): number {
  let total = 0;
  for (const b of config.buildings) {
    let output = b.baseOutput * (state.buildings[b.id] ?? 0);
    for (const u of config.upgrades) {
      if (u.target === b.id && state.upgrades.includes(u.id)) output *= u.multiplier;
    }
    total += output;
  }
  for (const u of config.upgrades) {
    if (u.target === 'global' && state.upgrades.includes(u.id)) total *= u.multiplier;
  }
  return total * prestigeMultiplier(config.prestige, state.prestigePoints);
}

/** Currency gained by one manual tap at the given passive rate. 0 when disabled. */
export function tapGain(cfg: TapConfig, rate: number): number {
  if (!cfg.enabled) return 0;
  return cfg.flatAmount + cfg.rateScale * rate;
}
