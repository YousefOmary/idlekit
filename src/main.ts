import './ui/style.css';
import { ACTIVE_THEME, THEMES } from './theme';
import { startGame } from './ui/app';

// ?theme=<key> overrides the shipped theme so both bundled games can be
// tried from one build (e.g. ?theme=space). Production ships ACTIVE_THEME.
const override = new URLSearchParams(window.location.search).get('theme');
const theme = (override && THEMES[override]) || ACTIVE_THEME;

void startGame(theme, document.querySelector<HTMLElement>('#app')!);
