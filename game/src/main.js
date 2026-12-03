// Syllable Smith — main.js
// Boot and the round clock. Builds the shift (or stages a screenshot preset),
// wires input, renders, and ticks the 45-second round timer once a second.
// The timer only re-renders while a round is being played, and freezes the
// moment a round ends so the end screen never changes under the player.

import { render } from './render.js';
import { wireInput } from './input.js';
import { playSound } from './audio.js';
import { newShift, timeOut } from './state.js';
import { shotParams, stageShot } from './shots.js';

const params = shotParams();
let state = stageShot(params.shot, params.seed);
if (!state) {
  state = newShift(Date.now() % 2147483647);
}

const hooks = {
  get state() {
    return state;
  },
  replaceState(next) {
    state = next;
  },
  onChange() {
    render(state);
  },
  onSound(name) {
    playSound(name, state.muted);
  },
};

wireInput(hooks);
render(state);

// The round clock: one tick a second, only while a round is being played.
setInterval(() => {
  if (state.screen !== 'playing') return;
  const round = state.rounds[state.roundIndex];
  round.secondsLeft -= 1;
  if (round.secondsLeft <= 0) {
    round.secondsLeft = 0;
    timeOut(state);
    playSound('fail', state.muted);
    render(state);
    return;
  }
  // Refresh just the timer bar and its number, without rebuilding the screen.
  const fill = document.querySelector('.timer-fill');
  const text = document.querySelector('.timer-text');
  if (fill) {
    fill.style.width = `${Math.max(0, (round.secondsLeft / 45) * 100)}%`;
    if (round.secondsLeft <= 10) fill.classList.add('low');
  }
  if (text) text.textContent = `${round.secondsLeft}s`;
}, 1000);
