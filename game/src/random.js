// Syllable Smith — random.js
// A tiny seeded random source (mulberry32) so screenshot presets and replays
// are deterministic, plus the shuffle the tray uses. The live game seeds from
// the clock; the ?shot= presets seed from the URL.

export function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle that draws from the given rng and returns a new array. */
export function shuffle(items, rng) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const temp = out[i];
    out[i] = out[j];
    out[j] = temp;
  }
  return out;
}

/** Pick n distinct items from an array, drawing from the given rng. */
export function pickDistinct(items, n, rng) {
  return shuffle(items, rng).slice(0, n);
}
