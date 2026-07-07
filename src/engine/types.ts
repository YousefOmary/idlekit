/**
 * Data-driven economy definitions. Every mechanic (buildings, upgrades,
 * prestige, manual tap) is configured here — there are no rule modules.
 */

/** A purchasable generator. Cost of the next unit = baseCost * costGrowth^owned. */
export interface BuildingDef {
  id: string;
  name: string;
  emoji: string;
  /** Cost of the first unit, in currency. */
  baseCost: number;
  /** Cost multiplier per unit owned (e.g. 1.15). Must be >= 1. */
  costGrowth: number;
  /** Currency produced per second per unit owned. */
  baseOutput: number;
  /** One-line flavour text shown by the ui. */
  description: string;
}

/** A one-time purchase that multiplies output. */
export interface UpgradeDef {
  id: string;
  name: string;
  emoji: string;
  /** One-time cost in currency. */
  cost: number;
  /** Building id whose output it multiplies, or 'global' for total output. */
  target: string;
  /** Output multiplier once purchased (e.g. 2). */
  multiplier: number;
  /** One-line flavour text shown by the ui. */
  description: string;
}

/** Manual tap mechanic. Gain per tap = flatAmount + rateScale * currentRate. */
export interface TapConfig {
  enabled: boolean;
  /** Flat currency added per tap. */
  flatAmount: number;
  /** Fraction of the passive per-second rate added per tap (0 to disable). */
  rateScale: number;
}

/**
 * Prestige formula (documented contract):
 *   points gained  = floor((lifetimeThisRun / divisor) ^ exponent), 0 below unlockAt
 *   permanent mult = 1 + totalPoints * bonusPerPoint
 * Prestiging resets currency, buildings and upgrades; points are kept forever.
 */
export interface PrestigeConfig {
  enabled: boolean;
  /** Currency earned this run required before prestige is offered. */
  unlockAt: number;
  /** Lifetime currency worth one point (before the exponent). */
  divisor: number;
  /** Diminishing-returns exponent, typically 0.5. */
  exponent: number;
  /** Extra output multiplier per point (0.1 = +10% per point). */
  bonusPerPoint: number;
}

/** Everything the engine needs. A theme supplies this plus ui-only fields. */
export interface EconomyConfig {
  buildings: BuildingDef[];
  upgrades: UpgradeDef[];
  tapConfig: TapConfig;
  prestige: PrestigeConfig;
  /** Max seconds of offline progress credited on load. */
  offlineCapSeconds: number;
}

/** Full mutable game state. JSON-serialisable as-is. */
export interface GameState {
  currency: number;
  /** Currency earned since the last prestige; drives prestige points. */
  lifetimeThisRun: number;
  /** building id -> count owned. */
  buildings: Record<string, number>;
  /** Ids of purchased one-time upgrades. */
  upgrades: string[];
  /** Total prestige points ever earned. */
  prestigePoints: number;
  /** ms epoch of the last save; used to compute offline elapsed time. */
  lastSaved: number;
}
