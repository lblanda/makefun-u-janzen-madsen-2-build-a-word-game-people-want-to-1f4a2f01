// Syllable Smith — words.js
// The forge's word list. Every entry is an original clue written for this game,
// with the word split into the syllables the player must forge in order.
// Easy words have 2 syllables, medium 3, hard 4. A round picks one word per
// difficulty band and mixes its syllables with decoys from DECOYS.

export const WORDS = [
  // ---- 2 syllables: rounds 1-2 ----
  { word: 'TIGER', syllables: ['TI', 'GER'], clue: 'A striped big cat that hunts after dark.' },
  { word: 'ROCKET', syllables: ['ROCK', 'ET'], clue: 'It blasts off toward the stars.' },
  { word: 'CASTLE', syllables: ['CAS', 'TLE'], clue: "A king's stone home, full of towers." },
  { word: 'MAGNET', syllables: ['MAG', 'NET'], clue: 'It pulls iron close without ever touching it.' },
  { word: 'GUITAR', syllables: ['GUI', 'TAR'], clue: 'Six strings you strum to make music.' },
  { word: 'DRAGON', syllables: ['DRAG', 'ON'], clue: 'A fire-breathing beast of old tales.' },
  { word: 'PIRATE', syllables: ['PI', 'RATE'], clue: 'A sea robber hunting buried treasure.' },
  { word: 'JUNGLE', syllables: ['JUN', 'GLE'], clue: 'A thick green forest full of wild calls.' },
  { word: 'PENCIL', syllables: ['PEN', 'CIL'], clue: 'It writes in grey and can be rubbed out.' },
  { word: 'WINTER', syllables: ['WIN', 'TER'], clue: 'The coldest season, full of snow.' },

  // ---- 3 syllables: rounds 3-5 ----
  { word: 'BUTTERFLY', syllables: ['BUT', 'TER', 'FLY'], clue: "A caterpillar's winged second life." },
  { word: 'TELESCOPE', syllables: ['TEL', 'E', 'SCOPE'], clue: 'It brings far stars close to your eye.' },
  { word: 'VOLCANO', syllables: ['VOL', 'CA', 'NO'], clue: 'A mountain that sometimes erupts.' },
  { word: 'CROCODILE', syllables: ['CROC', 'O', 'DILE'], clue: 'A river hunter with a toothy grin.' },
  { word: 'UMBRELLA', syllables: ['UM', 'BREL', 'LA'], clue: 'It keeps the rain off your head.' },
  { word: 'CHOCOLATE', syllables: ['CHOC', 'O', 'LATE'], clue: 'A sweet brown treat that melts in your hand.' },
  { word: 'ELEPHANT', syllables: ['EL', 'E', 'PHANT'], clue: 'The largest land animal, with a trunk.' },
  { word: 'KANGAROO', syllables: ['KAN', 'GA', 'ROO'], clue: 'An Australian hopper with a pouch.' },
  { word: 'LIBRARY', syllables: ['LI', 'BRAR', 'Y'], clue: 'A quiet house full of borrowed books.' },
  { word: 'TORNADO', syllables: ['TOR', 'NA', 'DO'], clue: 'A spinning funnel of wild wind.' },
  { word: 'PINEAPPLE', syllables: ['PINE', 'AP', 'PLE'], clue: 'A spiky fruit with a sweet golden heart.' },

  // ---- 4 syllables: rounds 6-8 ----
  { word: 'ALLIGATOR', syllables: ['AL', 'LI', 'GA', 'TOR'], clue: 'A swamp hunter, cousin of the crocodile.' },
  { word: 'HELICOPTER', syllables: ['HEL', 'I', 'COP', 'TER'], clue: 'It lifts straight up on spinning blades.' },
  { word: 'CHAMELEON', syllables: ['CHA', 'ME', 'LE', 'ON'], clue: 'A lizard that changes colour to hide.' },
  { word: 'CATERPILLAR', syllables: ['CAT', 'ER', 'PIL', 'LAR'], clue: 'A leaf-muncher that dreams of wings.' },
  { word: 'TELEVISION', syllables: ['TEL', 'E', 'VI', 'SION'], clue: 'A glowing box that tells stories.' },
  { word: 'WATERMELON', syllables: ['WA', 'TER', 'MEL', 'ON'], clue: 'A giant green fruit, red inside.' },
  { word: 'ESCALATOR', syllables: ['ES', 'CA', 'LA', 'TOR'], clue: 'Stairs that climb all on their own.' },
];

// Decoy syllables: plausible-looking pieces that belong to no word in the list.
// They make the tray a puzzle instead of a giveaway.
export const DECOYS = [
  'ZIG', 'BLOOP', 'QUA', 'VEX', 'NOG', 'FLIB', 'DRO', 'KET',
  'ZUM', 'WAG', 'YIP', 'TOG', 'MIP', 'SNO', 'RUL', 'BEX',
  'GLIM', 'THRO', 'WUM', 'JIX', 'PLO', 'VEND', 'SKI', 'ORP',
];

/** Words of one difficulty band, in list order. Band 0 = 2 syllables, 1 = 3, 2 = 4. */
export function wordsInBand(band) {
  const wanted = band === 0 ? 2 : band === 1 ? 3 : 4;
  return WORDS.filter((entry) => entry.syllables.length === wanted);
}
