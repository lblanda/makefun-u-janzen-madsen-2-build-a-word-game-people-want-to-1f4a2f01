// Syllable Smith — audio.js
// Small synthesized sounds, made with the Web Audio oscillator — no audio files
// to ship, nothing to download. Every sound is a short blip; the forge hammer
// is two tones struck together. Mute is a plain flag the UI toggles.

let context = null;

function audioContext() {
  if (!context) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(frequency, startAt, length, type, volume) {
  const ctx = audioContext();
  if (!ctx) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, ctx.currentTime + startAt);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + length);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(ctx.currentTime + startAt);
  oscillator.stop(ctx.currentTime + startAt + length + 0.02);
}

/** Play one of the game's named sounds. Does nothing while muted. */
export function playSound(name, muted) {
  if (muted) return;
  try {
    if (name === 'place') tone(520, 0, 0.09, 'sine', 0.12);
    else if (name === 'wrong') tone(160, 0, 0.18, 'sawtooth', 0.08);
    else if (name === 'back') tone(340, 0, 0.07, 'sine', 0.08);
    else if (name === 'forge') {
      tone(660, 0, 0.12, 'triangle', 0.14);
      tone(880, 0.1, 0.16, 'triangle', 0.14);
      tone(1320, 0.2, 0.22, 'sine', 0.1);
    } else if (name === 'fail') {
      tone(220, 0, 0.15, 'triangle', 0.1);
      tone(175, 0.14, 0.22, 'triangle', 0.1);
    } else if (name === 'click') tone(440, 0, 0.05, 'sine', 0.07);
  } catch {
    // Sound is garnish: a browser without audio still plays the game.
  }
}
