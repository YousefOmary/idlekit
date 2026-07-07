import type { EconomyConfig } from '../engine/types';

/** Color set. Each key becomes a CSS custom property (--bg, --panel, ...). */
export interface Palette {
  /** Page background. */
  bg: string;
  /** Card/section background. */
  panel: string;
  /** Primary text color. */
  text: string;
  /** Secondary text color (descriptions, rates). */
  muted: string;
  /** Buttons and highlights. */
  accent: string;
  /** Text color on top of accent. */
  accentText: string;
}

/** Every user-facing string. {placeholders} are substituted by the ui. */
export interface ThemeText {
  /** Label on the manual tap button. */
  tapButton: string;
  buildingsHeader: string;
  upgradesHeader: string;
  prestigeHeader: string;
  /** Prestige status line. {points} = owned points, {mult} = current multiplier. */
  prestigeStatus: string;
  /** Prestige button when unlocked. {points} = points gained now. */
  prestigeButton: string;
  /** Prestige button while locked. {threshold} = formatted unlock amount. */
  prestigeLocked: string;
  /** Suffix after per-second rates, e.g. '/s'. */
  perSecond: string;
  /** Suffix after a building's owned count, e.g. 'owned'. */
  ownedLabel: string;
  /** Name shown for upgrades that target 'global'. */
  globalLabel: string;
  /** Toast shown after offline progress. {amount} = formatted currency credited. */
  offlineToast: string;
}

/**
 * One IdleGame object = one complete game. This is the ONLY reskin surface:
 * every economy number, string, emoji and color lives here. The engine reads
 * the EconomyConfig part; the ui reads the rest. See THEME.md for a guide.
 */
export interface IdleGame extends EconomyConfig {
  /** Game title (also becomes the browser tab title). */
  name: string;
  currencyName: string;
  currencyEmoji: string;
  prestigeCurrencyName: string;
  prestigeCurrencyEmoji: string;
  palette: Palette;
  text: ThemeText;
  /** Seconds between autosaves. */
  autosaveSeconds: number;
  /** Unique storage key so different games' saves never collide. */
  saveKey: string;
}
