import type { IdleGame } from './theme';

/**
 * Theme 2: dark space-mining empire. Exists to prove the reskin surface:
 * same engine and ui as Cookie Empire, entirely different game.
 */
export const asteroidBarons: IdleGame = {
  name: 'Asteroid Barons',
  currencyName: 'Ore',
  currencyEmoji: '🪨',
  prestigeCurrencyName: 'Dark Matter',
  prestigeCurrencyEmoji: '🌌',
  saveKey: 'idlekit.asteroid-barons',
  autosaveSeconds: 15,
  offlineCapSeconds: 12 * 3600,
  palette: {
    bg: '#0b0f1e',
    panel: '#151b31',
    text: '#dbe4ff',
    muted: '#7c88b0',
    accent: '#5eead4',
    accentText: '#0b0f1e',
  },
  text: {
    tapButton: 'Swing the pick',
    buildingsHeader: 'Fleet',
    upgradesHeader: 'Research',
    prestigeHeader: 'Dark Matter',
    prestigeStatus: '{points} · ×{mult} to all output',
    prestigeButton: 'Collapse the belt for {points}',
    prestigeLocked: 'Haul {threshold} in one run to transcend',
    perSecond: '/s',
    ownedLabel: 'deployed',
    globalLabel: 'the whole fleet',
    offlineToast: 'Mined while you slept: +{amount}',
  },
  tapConfig: { enabled: true, flatAmount: 1, rateScale: 0.03 },
  buildings: [
    { id: 'probe', name: 'Survey Probe', emoji: '🛰️', baseCost: 12, costGrowth: 1.15, baseOutput: 0.15, description: 'Pings rocks, skims dust.' },
    { id: 'miningRig', name: 'Mining Rig', emoji: '⛏️', baseCost: 130, costGrowth: 1.15, baseOutput: 1.2, description: 'Anchored to a spinning asteroid.' },
    { id: 'refinery', name: 'Orbital Refinery', emoji: '🏭', baseCost: 1500, costGrowth: 1.14, baseOutput: 8, description: 'Slag in, ingots out.' },
    { id: 'freighter', name: 'Freighter', emoji: '🚀', baseCost: 16000, costGrowth: 1.13, baseOutput: 45, description: 'Hauls the belt to market.' },
    { id: 'dysonSwarm', name: 'Dyson Swarm', emoji: '☀️', baseCost: 200000, costGrowth: 1.12, baseOutput: 280, description: 'The star pays the power bill.' },
  ],
  upgrades: [
    { id: 'deepScan', name: 'Deep Scan Arrays', emoji: '📡', cost: 350, target: 'probe', multiplier: 2, description: 'Probes see through rock.' },
    { id: 'plasmaDrills', name: 'Plasma Drills', emoji: '🔥', cost: 3500, target: 'miningRig', multiplier: 2, description: 'Rock offers no opinion.' },
    { id: 'autoSmelters', name: 'Auto-Smelters', emoji: '⚙️', cost: 30000, target: 'refinery', multiplier: 2, description: 'Foremen replaced by firmware.' },
    { id: 'warpLanes', name: 'Warp Lanes', emoji: '🌀', cost: 250000, target: 'freighter', multiplier: 2, description: 'The long way, deleted.' },
    { id: 'swarmAI', name: 'Swarm AI', emoji: '🧠', cost: 2e6, target: 'dysonSwarm', multiplier: 2, description: 'It dreams in kilowatts.' },
    { id: 'galacticUnion', name: 'Galactic Union', emoji: '🏛️', cost: 8e6, target: 'global', multiplier: 1.5, description: 'Tariffs, abolished at gunpoint.' },
  ],
  prestige: { enabled: true, unlockAt: 2e6, divisor: 2e6, exponent: 0.5, bonusPerPoint: 0.15 },
};
