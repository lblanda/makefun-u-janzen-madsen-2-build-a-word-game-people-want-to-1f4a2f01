// Syllable Smith — shots.js
// Screenshot presets for the maker's own screenshots (?shot=start|play|forge|end).
// Each preset builds a deterministic shift from the URL's seed and stages one
// readable moment: the title with its rules, a round mid-forge, a word just
// forged, and the results screen. These presets never run in normal play —
// they exist only so the screenshots show the game as it is really played.

import { currentRound, newShift, placeTile, startShift } from './state.js';

/** Read the ?shot= and ?seed= query, if the page was opened with them. */
export function shotParams() {
  const query = new URLSearchParams(window.location.search);
  return { shot: query.get('shot'), seed: Number(query.get('seed') || 7) };
}

/**
 * Stage a screenshot moment on a fresh state. Returns the staged state, or
 * null when no ?shot= was given (normal play, untouched).
 */
export function stageShot(shot, seed) {
  if (!shot) return null;
  const state = newShift(seed);
  if (shot === 'start') {
    return state;
  }
  startShift(state);
  const round = currentRound(state);
  if (shot === 'play') {
    // Mid-forge on a 3-syllable round: one wrong pick already made (a lost
    // spark and the feedback line both show) and two syllables placed, with
    // one piece still to go — so the shot shows progress, not a finish.
    state.roundIndex = 2;
    const playRound = currentRound(state);
    const first = playRound.tray.findIndex((tile) => tile.correct === 0);
    const wrong = playRound.tray.findIndex((tile) => tile.correct === -1);
    placeTile(state, wrong);
    placeTile(state, first);
    const second = playRound.tray.findIndex((tile) => tile.correct === 1);
    if (second !== -1) placeTile(state, second);
    state.message = 'Good iron! One more piece and the word is forged.';
    state.messageKind = 'good';
    playRound.secondsLeft = 31;
    return state;
  }
  if (shot === 'forge') {
    // The word just forged: every syllable in place, the gain showing.
    for (let slot = 0; slot < round.word.syllables.length; slot++) {
      const index = round.tray.findIndex((tile) => tile.correct === slot);
      placeTile(state, index);
    }
    return state;
  }
  if (shot === 'end') {
    // A finished shift: seven words forged, one lost, a streak of four.
    state.screen = 'results';
    state.score = 2845;
    state.forged = 7;
    state.bestStreak = 4;
    state.streak = 0;
    state.wrongPicks = 5;
    state.totalPicks = 31;
    return state;
  }
  return state;
}
