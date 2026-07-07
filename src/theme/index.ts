import type { IdleGame } from './theme';
import { cookieEmpire } from './cookie';
import { asteroidBarons } from './space';

/** All bundled games, keyed for the dev-only ?theme= URL override (e.g. ?theme=space). */
export const THEMES: Record<string, IdleGame> = {
  cookie: cookieEmpire,
  space: asteroidBarons,
};

/** The game this build ships. Swapping this value reskins the whole app. */
export const ACTIVE_THEME: IdleGame = cookieEmpire;
