[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lblanda/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/lblanda/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Syllable Smith

A word game with a twist: **you never see whole words — only their syllables.**

Each clue hides one word, shattered into syllable tiles and mixed with decoys.
Read the clue, click the syllables in order to lay them on the anvil, and forge
the word before your three sparks run out. Eight words per shift, harder as the
forge heats up: 2-syllable words first, then 3, then 4. Faster forging, spare
sparks and streaks all earn bonus points.

## How to play

1. Read the clue — it describes one hidden word.
2. Click syllable tiles in order to lay them on the anvil (keys 1–9 work too).
3. A wrong piece costs a spark. Lose all three and the word is lost.
4. Finish the word to forge it: base points per syllable, plus time, spark and streak bonuses.
5. Backspace takes the last piece back off the anvil.

## Play it

No install, no network. Serve `game/` with any static server and open
`game/index.html` in desktop Chrome:

```sh
node serve.ts
# then open http://localhost:8080
```

Or open `game/index.html` directly from the folder — the game is plain static
files (HTML, CSS and ES modules) with no build step and no network requests.
Sounds are synthesized with Web Audio; nothing is downloaded.

## Files

- `game/index.html` — the page shell
- `game/style.css` — the forge look
- `game/src/main.js` — boot and the round clock
- `game/src/state.js` — the game state machine (shift, rounds, scoring)
- `game/src/words.js` — the word list, syllables, clues and decoys
- `game/src/random.js` — seeded random source and shuffles
- `game/src/render.js` — draws every screen from state
- `game/src/input.js` — mouse and keyboard input
- `game/src/audio.js` — synthesized sounds, no audio files
- `game/src/shots.js` — screenshot presets (`?shot=start|play|forge|end`)
- `main.ts` — the hand-in program (copies `game/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit

## Entry

Built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
($100, entries close 2026-12-06 20:00 UTC). Referral code `3zwarjv0`.
