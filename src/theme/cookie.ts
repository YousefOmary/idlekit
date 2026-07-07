import type { IdleGame } from './theme';

/**
 * Theme 1: warm bakery clicker. Copy this file to start a new reskin —
 * every number, string, emoji and color a game needs is in this object.
 */
export const cookieEmpire: IdleGame = {
  name: 'Cookie Empire',
  currencyName: 'Cookies',
  currencyEmoji: '🍪',
  prestigeCurrencyName: 'Golden Crumbs',
  prestigeCurrencyEmoji: '✨',
  saveKey: 'idlekit.cookie-empire',
  autosaveSeconds: 15,
  offlineCapSeconds: 8 * 3600,
  palette: {
    bg: '#2b1a12',
    panel: '#3d2a1e',
    text: '#ffe9d0',
    muted: '#b89a7f',
    accent: '#f5a623',
    accentText: '#2b1a12',
  },
  text: {
    tapButton: 'Bake a cookie',
    buildingsHeader: 'Bakery',
    upgradesHeader: 'Recipes',
    prestigeHeader: 'Golden Crumbs',
    prestigeStatus: '{points} · ×{mult} to all output',
    prestigeButton: 'Ascend for {points}',
    prestigeLocked: 'Bake {threshold} in one run to ascend',
    perSecond: '/s',
    ownedLabel: 'owned',
    globalLabel: 'everything',
    offlineToast: 'While you were away: +{amount}',
  },
  tapConfig: { enabled: true, flatAmount: 1, rateScale: 0.02 },
  buildings: [
    { id: 'whisk', name: 'Whisk', emoji: '🥄', baseCost: 15, costGrowth: 1.15, baseOutput: 0.2, description: 'Stirs batter all by itself.' },
    { id: 'oven', name: 'Oven', emoji: '🔥', baseCost: 120, costGrowth: 1.15, baseOutput: 1.5, description: 'Bakes around the clock.' },
    { id: 'bakery', name: 'Bakery', emoji: '🏪', baseCost: 1300, costGrowth: 1.14, baseOutput: 9, description: 'A storefront with loyal regulars.' },
    { id: 'factory', name: 'Cookie Factory', emoji: '🏭', baseCost: 14000, costGrowth: 1.13, baseOutput: 48, description: 'Industrial-scale dough.' },
    { id: 'cookieMoon', name: 'Cookie Moon', emoji: '🌕', baseCost: 160000, costGrowth: 1.12, baseOutput: 260, description: 'Mined nightly for chips.' },
  ],
  upgrades: [
    { id: 'steelWhisks', name: 'Steel Whisks', emoji: '🔩', cost: 400, target: 'whisk', multiplier: 2, description: 'Whisks whisk twice as fast.' },
    { id: 'convectionOvens', name: 'Convection Ovens', emoji: '🌀', cost: 3000, target: 'oven', multiplier: 2, description: 'Hot air, evenly angry.' },
    { id: 'franchiseDeal', name: 'Franchise Deal', emoji: '📜', cost: 25000, target: 'bakery', multiplier: 2, description: 'Your logo on every corner.' },
    { id: 'robotBakers', name: 'Robot Bakers', emoji: '🤖', cost: 200000, target: 'factory', multiplier: 2, description: 'They never sleep. Or snack.' },
    { id: 'moonSugar', name: 'Moon Sugar', emoji: '🌠', cost: 1500000, target: 'cookieMoon', multiplier: 2, description: 'Zero-gravity sweetness.' },
    { id: 'secretRecipe', name: 'Secret Recipe', emoji: '🔒', cost: 5000000, target: 'global', multiplier: 1.5, description: 'Grandma made you swear.' },
  ],
  prestige: { enabled: true, unlockAt: 1e6, divisor: 1e6, exponent: 0.5, bonusPerPoint: 0.1 },
};
