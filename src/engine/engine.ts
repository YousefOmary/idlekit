import type { EconomyConfig, GameState } from './types';
import { Emitter } from './events';
import {
  buildingCost,
  initialState,
  prestigePointsFor,
  productionRate,
  tapGain,
} from './economy';
import { restoreState } from './serialize';

/** 'changed' fires after any state mutation; 'purchase' additionally after buy/buyUpgrade/prestige. */
export type EngineEvent = 'changed' | 'purchase';

/**
 * Headless, deterministic idle-game engine. Owns no timers and touches no
 * DOM: the ui drives it (tick via rAF/setInterval, methods via input) and
 * re-renders on 'changed'. Same config + same call sequence always
 * reproduces the same numbers, so it is unit-testable under plain Node.
 */
export class Engine {
  readonly config: EconomyConfig;
  private state: GameState;
  private readonly emitter = new Emitter<EngineEvent>();

  constructor(config: EconomyConfig) {
    this.config = config;
    this.state = initialState(config);
  }

  /** Subscribes fn to an engine event. */
  on(event: EngineEvent, fn: () => void): void {
    this.emitter.on(event, fn);
  }

  /** Removes a subscription added with on(). */
  off(event: EngineEvent, fn: () => void): void {
    this.emitter.off(event, fn);
  }

  /** Current state. Treat as read-only; mutate only through engine methods. */
  getState(): Readonly<GameState> {
    return this.state;
  }

  /** Passive currency per second with all multipliers applied. */
  getRate(): number {
    return productionRate(this.config, this.state);
  }

  /** Cost of the next unit of buildingId. Infinity for unknown ids. */
  costOf(buildingId: string): number {
    const def = this.config.buildings.find((b) => b.id === buildingId);
    return def ? buildingCost(def, this.state.buildings[buildingId] ?? 0) : Infinity;
  }

  /** Advances the simulation by dtSeconds, accruing rate * dt currency. */
  tick(dtSeconds: number): void {
    if (dtSeconds <= 0) return;
    this.earn(this.getRate() * dtSeconds);
    this.emitter.emit('changed');
  }

  /** Buys one unit of buildingId if affordable. Returns true on success. */
  buy(buildingId: string): boolean {
    const cost = this.costOf(buildingId);
    if (this.state.currency < cost) return false;
    this.state.currency -= cost;
    this.state.buildings[buildingId] = (this.state.buildings[buildingId] ?? 0) + 1;
    this.emitPurchase();
    return true;
  }

  /** Buys a one-time upgrade if it exists, is unowned and affordable. Returns true on success. */
  buyUpgrade(upgradeId: string): boolean {
    const def = this.config.upgrades.find((u) => u.id === upgradeId);
    if (!def || this.state.upgrades.includes(upgradeId) || this.state.currency < def.cost) {
      return false;
    }
    this.state.currency -= def.cost;
    this.state.upgrades.push(upgradeId);
    this.emitPurchase();
    return true;
  }

  /** Manual tap. Returns currency gained (0 when taps are disabled in the theme). */
  tap(): number {
    const gain = tapGain(this.config.tapConfig, this.getRate());
    if (gain > 0) {
      this.earn(gain);
      this.emitter.emit('changed');
    }
    return gain;
  }

  /** Prestige points that prestiging right now would grant (0 = locked). */
  pendingPrestige(): number {
    return prestigePointsFor(this.config.prestige, this.state.lifetimeThisRun);
  }

  /** Banks pendingPrestige() points and resets the run (currency, buildings, upgrades). Returns true on success. */
  prestige(): boolean {
    const gained = this.pendingPrestige();
    if (gained <= 0) return false;
    const next = initialState(this.config);
    next.prestigePoints = this.state.prestigePoints + gained;
    next.lastSaved = this.state.lastSaved;
    this.state = next;
    this.emitPurchase();
    return true;
  }

  /** Credits up to offlineCapSeconds of elapsed real time at the current rate. Returns currency credited. */
  applyOffline(elapsedSeconds: number): number {
    const seconds = Math.min(Math.max(elapsedSeconds, 0), this.config.offlineCapSeconds);
    const credited = this.getRate() * seconds;
    if (credited > 0) {
      this.earn(credited);
      this.emitter.emit('changed');
    }
    return credited;
  }

  /** JSON snapshot of state with lastSaved stamped to `now` (injectable for tests). */
  serialize(now = Date.now()): string {
    this.state.lastSaved = now;
    return JSON.stringify(this.state);
  }

  /** Restores state from serialize() output (see restoreState for tolerance rules). Returns true if json parsed. */
  load(json: string): boolean {
    const next = restoreState(this.config, json);
    if (next === null) return false;
    this.state = next;
    this.emitter.emit('changed');
    return true;
  }

  private earn(amount: number): void {
    this.state.currency += amount;
    this.state.lifetimeThisRun += amount;
  }

  private emitPurchase(): void {
    this.emitter.emit('changed');
    this.emitter.emit('purchase');
  }
}
