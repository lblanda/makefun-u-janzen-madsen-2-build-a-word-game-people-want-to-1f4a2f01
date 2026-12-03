// Syllable Smith — input.js
// Mouse and keyboard input, nothing else. Clicks land on buttons that carry a
// data-action or data-tile; keys 1-9 place tray tiles, Backspace takes a piece
// back, Enter starts the game or moves to the next round. The handler reports
// what happened so main.js can play the matching sound and re-render.

import { newShift, nextRound, placeTile, startShift, takeBack } from './state.js';

/**
 * Wire input on the app root. `hooks` supplies the live state and the
 * callbacks main.js owns: onChange (re-render) and onSound (play a sound).
 */
export function wireInput(hooks) {
  const app = document.getElementById('app');

  app.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action], [data-tile]');
    if (!target) return;
    if (target.dataset.tile !== undefined) {
      const result = placeTile(hooks.state, Number(target.dataset.tile));
      if (result === 'right') hooks.onSound('place');
      else if (result === 'wrong') hooks.onSound('wrong');
      else if (result === 'forged') hooks.onSound('forge');
      hooks.onChange();
      return;
    }
    const action = target.dataset.action;
    if (action === 'start') {
      startShift(hooks.state);
      hooks.onSound('click');
    } else if (action === 'back') {
      takeBack(hooks.state);
      hooks.onSound('back');
    } else if (action === 'next') {
      nextRound(hooks.state);
      hooks.onSound('click');
    } else if (action === 'again') {
      hooks.replaceState(newShift(Date.now() % 2147483647));
      hooks.state.screen = 'playing';
      hooks.onSound('click');
    } else if (action === 'mute') {
      hooks.state.muted = !hooks.state.muted;
      if (!hooks.state.muted) hooks.onSound('click');
    }
    hooks.onChange();
  });

  document.addEventListener('keydown', (event) => {
    const state = hooks.state;
    if (event.key >= '1' && event.key <= '9' && state.screen === 'playing') {
      const result = placeTile(state, Number(event.key) - 1);
      if (result === 'right') hooks.onSound('place');
      else if (result === 'wrong') hooks.onSound('wrong');
      else if (result === 'forged') hooks.onSound('forge');
      hooks.onChange();
    } else if (event.key === 'Backspace' && state.screen === 'playing') {
      event.preventDefault();
      takeBack(state);
      hooks.onSound('back');
      hooks.onChange();
    } else if (event.key === 'Enter') {
      if (state.screen === 'title') {
        startShift(state);
        hooks.onSound('click');
        hooks.onChange();
      } else if (state.screen === 'roundEnd') {
        nextRound(state);
        hooks.onSound('click');
        hooks.onChange();
      }
    }
  });
}
