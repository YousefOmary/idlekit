import type { Engine } from '../engine/engine';
import { prestigeMultiplier } from '../engine/economy';
import { formatNumber } from '../engine/format';
import type { BuildingDef, UpgradeDef } from '../engine/types';
import type { IdleGame } from '../theme/theme';
import { el } from './dom';

/** A built DOM fragment plus its refresh function, called on every 'changed'. */
export interface Row {
  root: HTMLElement;
  update(): void;
}

/** Builds one building line: name/description/owned count on the left, buy button on the right. */
export function buildingRow(engine: Engine, theme: IdleGame, def: BuildingDef): Row {
  const root = el('div', 'row');
  const info = el('div', 'row-info');
  const meta = el('div', 'row-desc');
  info.append(el('div', 'row-name', `${def.emoji} ${def.name}`), el('div', 'row-desc', def.description), meta);
  const btn = el('button', 'buy-btn');
  btn.addEventListener('click', () => engine.buy(def.id));
  root.append(info, btn);
  return {
    root,
    update() {
      const state = engine.getState();
      const owned = state.buildings[def.id] ?? 0;
      const cost = engine.costOf(def.id);
      meta.textContent = `${owned} ${theme.text.ownedLabel} · +${formatNumber(def.baseOutput)}${theme.text.perSecond}`;
      btn.textContent = `${formatNumber(cost)} ${theme.currencyEmoji}`;
      btn.disabled = state.currency < cost;
    },
  };
}

/** Builds one upgrade line. Hides itself once purchased. */
export function upgradeRow(engine: Engine, theme: IdleGame, def: UpgradeDef): Row {
  const targetName =
    def.target === 'global'
      ? theme.text.globalLabel
      : (theme.buildings.find((b) => b.id === def.target)?.name ?? def.target);
  const root = el('div', 'row');
  const info = el('div', 'row-info');
  info.append(
    el('div', 'row-name', `${def.emoji} ${def.name}`),
    el('div', 'row-desc', def.description),
    el('div', 'row-desc', `×${def.multiplier} ${targetName}`),
  );
  const btn = el('button', 'buy-btn', `${formatNumber(def.cost)} ${theme.currencyEmoji}`);
  btn.addEventListener('click', () => engine.buyUpgrade(def.id));
  root.append(info, btn);
  return {
    root,
    update() {
      const state = engine.getState();
      root.hidden = state.upgrades.includes(def.id);
      btn.disabled = state.currency < def.cost;
    },
  };
}

/** Builds the prestige section: owned points/multiplier status plus the reset button. */
export function prestigePanel(engine: Engine, theme: IdleGame): Row {
  const root = el('section', 'panel');
  const status = el('div', 'row-desc');
  const btn = el('button', 'buy-btn prestige-btn');
  btn.addEventListener('click', () => engine.prestige());
  root.append(el('h2', 'section-h', `${theme.prestigeCurrencyEmoji} ${theme.text.prestigeHeader}`), status, btn);
  return {
    root,
    update() {
      const state = engine.getState();
      const mult = prestigeMultiplier(theme.prestige, state.prestigePoints);
      status.textContent = theme.text.prestigeStatus
        .replace('{points}', `${formatNumber(state.prestigePoints)} ${theme.prestigeCurrencyEmoji}`)
        .replace('{mult}', mult.toFixed(2));
      const pending = engine.pendingPrestige();
      if (pending > 0) {
        btn.textContent = theme.text.prestigeButton.replace(
          '{points}',
          `${formatNumber(pending)} ${theme.prestigeCurrencyEmoji}`,
        );
        btn.disabled = false;
      } else {
        btn.textContent = theme.text.prestigeLocked.replace(
          '{threshold}',
          `${formatNumber(theme.prestige.unlockAt)} ${theme.currencyEmoji}`,
        );
        btn.disabled = true;
      }
    },
  };
}
