// Syllable Smith — state.js
// The whole game state machine: one shift of 8 forgings, from the title screen
// through each round to the results screen. No DOM lives here; render.js draws
// whatever this state says, so the screenshots and the live game share one truth.

import { DECOYS, wordsInBand } from './words.js';
import { makeRng, pickDistinct, shuffle } from './random.js';

export const TOTAL_ROUNDS = 8;
export const SPARKS_PER_ROUND = 3;
export const ROUND_SECONDS = 45;

const DECOYS_BY_ROUND = [2, 2, 3, 3, 3, 4, 4, 4];

/** Build a fresh shift. `seed` drives word picks and tray shuffles. */
export function newShift(seed) {
  const rng = makeRng(seed);
  const rounds = [];
  const usedWords = new Set();
  for (let i = 0; i < TOTAL_ROUNDS; i++) {
    const band = i < 2 ? 0 : i < 5 ? 1 : 2;
    const pool = wordsInBand(band).filter((entry) => !usedWords.has(entry.word));
    const word = pool[Math.floor(rng() * pool.length)];
    usedWords.add(word.word);
    const decoys = pickDistinct(DECOYS, DECOYS_BY_ROUND[i], rng);
    const tray = shuffle(
      word.syllables.map((text, index) => ({ text, correct: index, used: false }))
        .concat(decoys.map((text) => ({ text, correct: -1, used: false }))),
      rng,
    );
    rounds.push({ word, tray, secondsLeft: ROUND_SECONDS });
  }
  return {
    screen: 'title',
    seed,
    roundIndex: 0,
    rounds,
    placed: [],
    sparks: SPARKS_PER_ROUND,
    score: 0,
    streak: 0,
    bestStreak: 0,
    forged: 0,
    wrongPicks: 0,
    totalPicks: 0,
    message: '',
    messageKind: '',
    lastGain: 0,
    muted: false,
  };
}

/** The round the player is on right now. */
export function currentRound(state) {
  return state.rounds[state.roundIndex];
}

/** Start the shift: title screen gives way to round one. */
export function startShift(state) {
  state.screen = 'playing';
  state.message = 'Forge the word the clue describes!';
  state.messageKind = 'hint';
}

/**
 * Place the tray tile at `tileIndex` into the next answer slot.
 * Returns 'right' | 'wrong' | 'forged' | 'ignored'.
 */
export function placeTile(state, tileIndex) {
  if (state.screen !== 'playing') return 'ignored';
  const round = currentRound(state);
  const tile = round.tray[tileIndex];
  if (!tile || tile.used) return 'ignored';
  state.totalPicks += 1;
  const slot = state.placed.length;
  if (tile.correct === slot) {
    tile.used = true;
    state.placed.push(tileIndex);
    if (state.placed.length === round.word.syllables.length) {
      return forgeWord(state);
    }
    state.message = 'Good iron! Keep forging.';
    state.messageKind = 'good';
    return 'right';
  }
  state.wrongPicks += 1;
  state.sparks -= 1;
  state.streak = 0;
  if (state.sparks <= 0) {
    state.message = `Out of sparks — the word was ${round.word.word}.`;
    state.messageKind = 'bad';
    state.screen = 'roundEnd';
    return 'wrong';
  }
  state.message = 'That piece does not fit here. A spark is lost.';
  state.messageKind = 'bad';
  return 'wrong';
}

/** Take the last placed syllable back off the anvil. */
export function takeBack(state) {
  if (state.screen !== 'playing' || state.placed.length === 0) return;
  const tileIndex = state.placed.pop();
  currentRound(state).tray[tileIndex].used = false;
  state.message = 'Piece taken back.';
  state.messageKind = 'hint';
}

/** Score a forged word and open the round-end pause. */
function forgeWord(state) {
  const round = currentRound(state);
  const base = 100 * round.word.syllables.length;
  const timeBonus = Math.round((round.secondsLeft / ROUND_SECONDS) * 100);
  const sparkBonus = 50 * state.sparks;
  const streakBonus = 25 * state.streak;
  const gain = base + timeBonus + sparkBonus + streakBonus;
  state.score += gain;
  state.lastGain = gain;
  state.forged += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.message = `Forged! ${round.word.word} — +${gain} points.`;
  state.messageKind = 'good';
  state.screen = 'roundEnd';
  return 'forged';
}

/** A round's clock ran out with the word unfinished. */
export function timeOut(state) {
  if (state.screen !== 'playing') return;
  const round = currentRound(state);
  state.streak = 0;
  state.message = `Time ran out — the word was ${round.word.word}.`;
  state.messageKind = 'bad';
  state.screen = 'roundEnd';
}

/** Move on: next round, or the results screen after the last one. */
export function nextRound(state) {
  state.placed = [];
  state.sparks = SPARKS_PER_ROUND;
  state.lastGain = 0;
  if (state.roundIndex + 1 >= TOTAL_ROUNDS) {
    state.screen = 'results';
    return;
  }
  state.roundIndex += 1;
  state.screen = 'playing';
  state.message = 'A new clue glows on the anvil.';
  state.messageKind = 'hint';
}

/** Rank title for the results screen, by words forged. */
export function smithRank(state) {
  if (state.forged >= 8) return 'Master Smith';
  if (state.forged >= 6) return 'Journeyman Smith';
  if (state.forged >= 4) return 'Apprentice Smith';
  if (state.forged >= 2) return 'Forge Hand';
  return 'First-Day Helper';
}
