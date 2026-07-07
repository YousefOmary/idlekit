/** Pure (de)serialisation of GameState. No DOM, no clock, no engine. */

import { initialState } from './economy';
import type { EconomyConfig, GameState } from './types';

/**
 * Rebuilds a valid GameState from a JSON snapshot produced by
 * Engine.serialize(). Tolerant by contract: unknown building/upgrade ids
 * are dropped, missing or invalid fields default to 0, so old saves
 * survive theme retunes. Returns null when json is not a JSON object.
 */
export function restoreState(config: EconomyConfig, json: string): GameState | null {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return null;
  }
  if (typeof raw !== 'object' || raw === null) return null;
  const src = raw as Partial<GameState>;
  const next = initialState(config);
  next.currency = num(src.currency);
  next.lifetimeThisRun = num(src.lifetimeThisRun);
  next.prestigePoints = num(src.prestigePoints);
  next.lastSaved = num(src.lastSaved);
  for (const id of Object.keys(next.buildings)) next.buildings[id] = num(src.buildings?.[id]);
  next.upgrades = (src.upgrades ?? []).filter((id) => config.upgrades.some((u) => u.id === id));
  return next;
}

/** Coerces a possibly-missing save field to a finite non-negative number, else 0. */
function num(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : 0;
}
