import { Engine } from '../engine/engine';
import { formatNumber } from '../engine/format';
import { SaveManager } from '../engine/save';
import { createStorage } from '../platform/storage';
import type { IdleGame } from '../theme/theme';
import { createUI } from './render';

/**
 * Boots one game: loads the save, credits offline progress, builds the ui,
 * and runs the timers the engine itself never owns — the rAF tick loop,
 * the autosave interval, and save-on-purchase / save-on-hide hooks.
 */
export async function startGame(theme: IdleGame, root: HTMLElement): Promise<void> {
  const engine = new Engine(theme);
  const saves = new SaveManager(engine, createStorage(), theme.saveKey);
  const credited = await saves.load();

  const ui = createUI(engine, theme, root);
  engine.on('changed', () => ui.update());
  engine.on('purchase', () => void saves.save());
  if (credited > 0) {
    ui.toast(theme.text.offlineToast.replace('{amount}', `${formatNumber(credited)} ${theme.currencyEmoji}`));
  }

  let last = performance.now();
  let hiddenAt = 0;
  const frame = (now: number): void => {
    // Frame gaps are clamped to 1s: long absences are credited via
    // applyOffline (load + visibilitychange below), never through tick.
    engine.tick(Math.min((now - last) / 1000, 1));
    last = now;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  window.setInterval(() => void saves.save(), theme.autosaveSeconds * 1000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenAt = Date.now();
      void saves.save();
    } else if (hiddenAt > 0) {
      engine.applyOffline((Date.now() - hiddenAt) / 1000);
      hiddenAt = 0;
      last = performance.now();
    }
  });
  window.addEventListener('beforeunload', () => void saves.save());
}
