import type { Engine } from '../engine/engine';
import { formatNumber } from '../engine/format';
import type { IdleGame, Palette } from '../theme/theme';
import { el } from './dom';
import { buildingRow, prestigePanel, upgradeRow, type Row } from './rows';

/** Handle the app layer uses to refresh the screen and show toasts. */
export interface UI {
  /** Re-renders every dynamic value from current engine state. */
  update(): void;
  /** Shows a transient message (e.g. offline earnings) for a few seconds. */
  toast(message: string): void;
}

/**
 * Builds the whole screen for a theme inside root and wires inputs to
 * engine methods. Structure is created once; update() only patches text
 * and disabled states. Returns the UI handle.
 */
export function createUI(engine: Engine, theme: IdleGame, root: HTMLElement): UI {
  applyPalette(theme.palette);
  document.title = theme.name;
  root.innerHTML = '';

  const counter = el('div', 'counter');
  const rateLine = el('div', 'rate');
  const header = el('header', 'header');
  header.append(el('h1', 'title', theme.name), counter, rateLine);
  root.append(header);

  const rows: Row[] = [];

  if (theme.tapConfig.enabled) {
    const tapBtn = el('button', 'tap-btn', `${theme.currencyEmoji} ${theme.text.tapButton}`);
    tapBtn.addEventListener('click', () => engine.tap());
    root.append(tapBtn);
  }

  root.append(
    section(theme.text.buildingsHeader, theme.buildings.map((b) => buildingRow(engine, theme, b)), rows),
    section(theme.text.upgradesHeader, theme.upgrades.map((u) => upgradeRow(engine, theme, u)), rows),
  );

  if (theme.prestige.enabled) {
    const panel = prestigePanel(engine, theme);
    rows.push(panel);
    root.append(panel.root);
  }

  const toastBox = el('div', 'toast');
  toastBox.hidden = true;
  root.append(toastBox);
  let toastTimer = 0;

  function update(): void {
    const state = engine.getState();
    counter.textContent = `${theme.currencyEmoji} ${formatNumber(state.currency)} ${theme.currencyName}`;
    rateLine.textContent = `${formatNumber(engine.getRate())}${theme.text.perSecond}`;
    for (const row of rows) row.update();
  }

  function toast(message: string): void {
    toastBox.textContent = message;
    toastBox.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastBox.hidden = true;
    }, 4000);
  }

  update();
  return { update, toast };
}

/** Wraps rows in a titled panel and registers them in the shared update list. */
function section(title: string, built: Row[], rows: Row[]): HTMLElement {
  const panel = el('section', 'panel');
  panel.append(el('h2', 'section-h', title));
  for (const row of built) {
    rows.push(row);
    panel.append(row.root);
  }
  return panel;
}

/** Copies palette entries onto :root as CSS custom properties (--bg, --accent, ...). */
function applyPalette(palette: Palette): void {
  for (const [key, value] of Object.entries(palette)) {
    document.documentElement.style.setProperty(`--${key}`, value);
  }
}
