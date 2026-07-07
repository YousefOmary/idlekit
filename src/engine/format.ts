/** Big-number formatting shared by the ui. Pure, locale-independent. */

const SUFFIXES = ['', 'K', 'M', 'B', 'T'];

/**
 * Formats n for display: plain below 1000 (up to 2 decimals under 10, 1
 * under 100), then K/M/B/T, then two-letter suffixes aa, ab, ac, ... for
 * every further power of 1000. Negative values keep their sign; non-finite
 * renders as ∞.
 */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '∞';
  if (n < 0) return `-${formatNumber(-n)}`;
  if (n < 1000) {
    if (Number.isInteger(n)) return String(n);
    if (n < 10) return String(Math.round(n * 100) / 100);
    return n < 100 ? n.toFixed(1) : String(Math.floor(n));
  }
  const tier = Math.floor(Math.log10(n) / 3);
  const scaled = n / Math.pow(10, tier * 3);
  const suffix = tier < SUFFIXES.length ? SUFFIXES[tier] : alphaSuffix(tier - SUFFIXES.length);
  return scaled.toFixed(scaled < 100 ? 1 : 0) + suffix;
}

/** Two-letter suffix for tier index i (0 = 'aa', 1 = 'ab', ... 26 = 'ba'). */
function alphaSuffix(i: number): string {
  return String.fromCharCode(97 + Math.floor(i / 26)) + String.fromCharCode(97 + (i % 26));
}
