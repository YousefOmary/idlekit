import type { Engine } from './engine';

/**
 * Key/value string storage contract implemented per platform
 * (web localStorage, native Capacitor Preferences).
 */
export interface StorageAdapter {
  /** Resolves the stored string for key, or null when absent/unreadable. */
  get(key: string): Promise<string | null>;
  /** Persists value under key. Best-effort; must not throw on quota errors. */
  set(key: string, value: string): Promise<void>;
}

/**
 * Persists engine state through a StorageAdapter. Owns no timers — the ui
 * layer decides when to call save() (autosave interval, every purchase,
 * page hide).
 */
export class SaveManager {
  constructor(
    private readonly engine: Engine,
    private readonly storage: StorageAdapter,
    private readonly key: string,
  ) {}

  /**
   * Loads the save if present, then credits offline progress for the time
   * elapsed since lastSaved (capped by the theme's offlineCapSeconds).
   * `now` is injectable for tests. Returns currency credited (0 if no save).
   */
  async load(now = Date.now()): Promise<number> {
    const raw = await this.storage.get(this.key);
    if (raw === null || !this.engine.load(raw)) return 0;
    const elapsedSeconds = (now - this.engine.getState().lastSaved) / 1000;
    return this.engine.applyOffline(elapsedSeconds);
  }

  /** Serialises current state (stamping lastSaved = now) and writes it. */
  async save(now = Date.now()): Promise<void> {
    await this.storage.set(this.key, this.engine.serialize(now));
  }
}
