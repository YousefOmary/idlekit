# IdleKit — Reskin Guide

One theme file = one complete game. The engine (`src/engine/`) and ui (`src/ui/`) never change between games; **everything** a player sees or earns — names, emoji, colors, buildings, upgrades, tap, prestige, offline cap — lives in a single `IdleGame` object. The contract is [`src/theme/theme.ts`](src/theme/theme.ts) (ui fields) + [`src/engine/types.ts`](src/engine/types.ts) (economy fields).

## Make a new reskin (non-coder + LLM workflow)

1. Copy `src/theme/cookie.ts` to `src/theme/mygame.ts`.
2. Rename the export (`cookieEmpire` → `myGame`) and rewrite every field: `name`, currency name/emoji, palette hex colors, every string in `text`, all buildings and upgrades (ids, names, emoji, descriptions), prestige currency.
3. Give it a unique `saveKey` (e.g. `idlekit.my-game`) — saves collide otherwise.
4. Register it in `src/theme/index.ts`: add it to `THEMES` and set `ACTIVE_THEME = myGame`.
5. `npm run dev`, play 10 minutes, retune numbers (see balance rules below).

No other file needs to be touched. If it typechecks, it runs.

## Add a building

Append to `buildings[]`:

```ts
{ id: 'lab', name: 'Cookie Lab', emoji: '🧪', baseCost: 2_000_000, costGrowth: 1.12, baseOutput: 1500, description: 'Peer-reviewed dough.' },
```

- `id` must be unique within the theme. Existing saves pick it up automatically (missing ids default to 0 owned).
- Cost of the next unit = `baseCost * costGrowth^owned`.

## Add an upgrade

Append to `upgrades[]`:

```ts
{ id: 'labGrants', name: 'Research Grants', emoji: '💰', cost: 50_000_000, target: 'lab', multiplier: 2, description: 'Other people pay for it.' },
```

- `target` is a building `id` (multiplies that building) or `'global'` (multiplies total output).
- Upgrades are one-time purchases; the ui hides them once bought.

## Enable / tune prestige

```ts
prestige: { enabled: true, unlockAt: 1e6, divisor: 1e6, exponent: 0.5, bonusPerPoint: 0.1 },
```

Formula (implemented in `src/engine/economy.ts`):

- **Points gained on prestige** = `floor((currencyEarnedThisRun / divisor) ^ exponent)`, and always 0 until `unlockAt` is reached.
- **Permanent multiplier** = `1 + totalPoints * bonusPerPoint`, applied to all output forever.
- Prestiging resets currency, buildings and upgrades; points accumulate across runs.

Tuning: set `unlockAt` = currency a player earns in ~30–60 min; set `divisor = unlockAt` so the first prestige grants exactly 1 point; keep `exponent` at 0.5 (each next point needs ~2× more lifetime); `bonusPerPoint` 0.1–0.15. Set `enabled: false` to ship without prestige — the ui hides the whole section.

## Tap and offline

- `tapConfig`: gain per tap = `flatAmount + rateScale * currentRate`. `rateScale` 0.02–0.05 keeps tapping relevant late-game; `enabled: false` removes the button.
- `offlineCapSeconds`: max real time credited on return (8–12 h typical). Credited at the rate active on load.

## Balance rules of thumb

- 5–7 buildings. Each next building: `baseCost` ≈ 10–12× the previous, `baseOutput` ≈ 6–8× the previous.
- `costGrowth` 1.15 for early buildings down to 1.12 for late ones.
- Payback time (`baseCost / baseOutput`) should climb from ~75 s (first building) to ~600 s (last).
- One ×2 upgrade per building priced ≈ 25× that building's `baseCost`; one global ×1.5 priced just past the last building.

## LLM prompt template for a new economy

Paste this (plus the `IdleGame` interface from `src/theme/theme.ts` and `src/engine/types.ts`) into any LLM:

```text
You are balancing an idle/incremental game. Produce ONE TypeScript object of
type IdleGame (interface pasted below) for this premise: <PREMISE, e.g. "a
deep-sea fish empire">. Output only the .ts file, modeled on the example below.

Hard rules:
- 5 buildings, 6 upgrades (one ×2 per building + one global ×1.5), all with
  unique camelCase ids, a fitting emoji, and one-line playful descriptions.
- Building N+1: baseCost ≈ 10–12× building N, baseOutput ≈ 6–8× building N.
  First building baseCost ≈ 15, baseOutput ≈ 0.2. costGrowth from 1.15 (first)
  to 1.12 (last).
- Upgrade for building B costs ≈ 25× B.baseCost. Global upgrade costs ≈ 30×
  the last building's baseCost.
- tapConfig: enabled, flatAmount 1, rateScale 0.02–0.05.
- prestige: enabled, unlockAt = divisor ≈ 6× the last building's baseCost,
  exponent 0.5, bonusPerPoint 0.1. Themed prestige currency name + emoji.
- palette: 6 hex colors (bg, panel, text, muted, accent, accentText) — dark
  background, readable text, accentText must contrast on accent.
- Rewrite EVERY string in `text` to match the premise. Keep the {points},
  {mult}, {threshold}, {amount} placeholders exactly as-is.
- saveKey: 'idlekit.<kebab-case-name>'. autosaveSeconds: 15.
  offlineCapSeconds: 28800.

Example for style and shape:
<PASTE src/theme/cookie.ts>
```

## Run, build, ship

```bash
npm install
npm run dev                      # web dev server (append ?theme=space to try theme 2)
npm run build                    # typecheck + production build into dist/
npm run preview                  # serve the production build locally

# Web deploy: publish dist/ anywhere static. base './' is preset, so it works
# from a GitHub Pages project subpath (e.g. push dist/ to the gh-pages branch).

# Android (once: install platform, then per release: sync + open)
npm i @capacitor/android && npx cap add android
npm run sync && npx cap open android    # build/run from Android Studio

# iOS (requires Xcode)
npm i @capacitor/ios && npx cap add ios
npm run sync && npx cap open ios        # build/run from Xcode
```

Before shipping a new skin, update `appId`/`appName` in `capacitor.config.ts` and the fallback `<title>` in `index.html`.
