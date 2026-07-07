import type { StorageAdapter } from '../engine/save';

/**
 * StorageAdapter backed by window.localStorage (web builds).
 * Failures (private mode, quota) resolve as misses / silent no-ops.
 */
export class WebStorage implements StorageAdapter {
  /** Resolves the stored string for key, or null when absent/unreadable. */
  async get(key: string): Promise<string | null> {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  /** Persists value under key. Swallows quota/security errors. */
  async set(key: string, value: string): Promise<void> {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* best-effort */
    }
  }
}
