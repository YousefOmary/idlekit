import { Capacitor } from '@capacitor/core';
import type { StorageAdapter } from '../engine/save';
import { NativeStorage } from './nativeStorage';
import { WebStorage } from './webStorage';

/**
 * Returns the StorageAdapter for the current platform: Capacitor
 * Preferences inside a native iOS/Android shell, localStorage on the web.
 */
export function createStorage(): StorageAdapter {
  return Capacitor.isNativePlatform() ? new NativeStorage() : new WebStorage();
}
