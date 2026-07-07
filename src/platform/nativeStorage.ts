import { Preferences } from '@capacitor/preferences';
import type { StorageAdapter } from '../engine/save';

/** StorageAdapter backed by Capacitor Preferences (iOS UserDefaults / Android SharedPreferences). */
export class NativeStorage implements StorageAdapter {
  /** Resolves the stored string for key, or null when absent. */
  async get(key: string): Promise<string | null> {
    const { value } = await Preferences.get({ key });
    return value;
  }

  /** Persists value under key. */
  async set(key: string, value: string): Promise<void> {
    await Preferences.set({ key, value });
  }
}
