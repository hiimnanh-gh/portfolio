/**
 * Pure musical frequency, piano key geometry & standard 6-string guitar math.
 * Zero DOM dependencies — independently testable in Node.
 */

export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const DISPLAY_NOTE_NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];

export const MIN_PIANO_OCTAVE = 3;
export const MAX_PIANO_OCTAVE = 5;

/**
 * Standard equal-temperament frequency (A4 = MIDI 69 = 440 Hz).
 */
export function midiToFrequency(midi) {
  const safeMidi = Number(midi);
  if (!Number.isFinite(safeMidi)) return 440;
  return Number((440 * Math.pow(2, (safeMidi - 69) / 12)).toFixed(3));
}

export function midiToNoteLabel(midi, useUnicodeSharp = true) {
  const m = Math.round(Number(midi));
  const octave = Math.floor(m / 12) - 1;
  const idx = ((m % 12) + 12) % 12;
  const names = useUnicodeSharp ? DISPLAY_NOTE_NAMES : NOTE_NAMES;
  return `${names[idx]}${octave}`;
}

export function isSharpMidi(midi) {
  const idx = ((Math.round(midi) % 12) + 12) % 12;
  return idx === 1 || idx === 3 || idx === 6 || idx === 8 || idx === 10;
}

// Computer keyboard bindings for 1-octave core range (C..C)
export const KEYBOARD_TO_SEMITONE = {
  a: 0,
  w: 1,
  s: 2,
  e: 3,
  d: 4,
  f: 5,
  t: 6,
  g: 7,
  y: 8,
  h: 9,
  u: 10,
  j: 11,
  k: 12,
};

export const SEMITONE_TO_KEY_LABEL = {
  0: "A",
  1: "W",
  2: "S",
  3: "E",
  4: "D",
  5: "F",
  6: "T",
  7: "G",
  8: "Y",
  9: "H",
  10: "U",
  11: "J",
  12: "K",
};

/**
 * Generates ordered piano keys starting at C of `baseOctave` across `semitoneCount` semitones.
 * Desktop uses 17 semitones (C..E next octave: 10 white keys + 7 black keys);
 * Compact mobile uses 13 semitones (C..C: 8 white keys + 5 black keys).
 */
export function buildPianoKeys(baseOctave = 4, compact = false) {
  const safeOct = Math.max(MIN_PIANO_OCTAVE, Math.min(MAX_PIANO_OCTAVE, Math.round(baseOctave)));
  const startMidi = (safeOct + 1) * 12; // C4 = 60
  const count = compact ? 13 : 17;
  const keys = [];
  let whiteIndex = 0;

  for (let offset = 0; offset < count; offset += 1) {
    const midi = startMidi + offset;
    const sharp = isSharpMidi(midi);
    const key = {
      id: `midi-${midi}`,
      midi,
      offset,
      label: midiToNoteLabel(midi, true),
      asciiLabel: midiToNoteLabel(midi, false),
      frequency: midiToFrequency(midi),
      sharp,
      whitePosition: whiteIndex,
      shortcut: SEMITONE_TO_KEY_LABEL[offset] ?? null,
    };
    if (!sharp) whiteIndex += 1;
    keys.push(key);
  }

  return { keys, whiteCount: whiteIndex, octave: safeOct };
}

/**
 * Standard 6-string guitar tuning (low E2 to high E4, displayed top=high E4 to bottom=low E2 in standard tab/fretboard view).
 */
export const GUITAR_STRINGS = [
  { id: "s1", stringNumber: 1, name: "E4", openMidi: 64, gauge: 1.2 },
  { id: "s2", stringNumber: 2, name: "B3", openMidi: 59, gauge: 1.5 },
  { id: "s3", stringNumber: 3, name: "G3", openMidi: 55, gauge: 1.9 },
  { id: "s4", stringNumber: 4, name: "D3", openMidi: 50, gauge: 2.3 },
  { id: "s5", stringNumber: 5, name: "A2", openMidi: 45, gauge: 2.8 },
  { id: "s6", stringNumber: 6, name: "E2", openMidi: 40, gauge: 3.3 },
];

export const GUITAR_FRET_COUNT = 7;

export function getGuitarNote(openMidi, fret = 0) {
  const safeFret = Math.max(0, Math.min(12, Math.round(Number(fret) || 0)));
  const midi = openMidi + safeFret;
  return {
    midi,
    fret: safeFret,
    label: midiToNoteLabel(midi, true),
    frequency: midiToFrequency(midi),
  };
}

// Neutral educational open-chord diagrams (isolated chord voicings, no song hooks)
export const GUITAR_CHORD_SHAPES = {
  open: { id: "open", label: "Open", frets: [0, 0, 0, 0, 0, 0] },
  C: { id: "C", label: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { id: "G", label: "G", frets: [3, 0, 0, 0, 2, 3] },
  Am: { id: "Am", label: "Am", frets: [0, 1, 2, 2, 0, null] },
  Em: { id: "Em", label: "Em", frets: [0, 0, 0, 2, 2, 0] },
};

export const CAJON_ZONES = [
  { id: "bass", keyShortcut: "Z", freq: 72 },
  { id: "tone", keyShortcut: "X", freq: 185 },
  { id: "slap", keyShortcut: "C", freq: 920 },
];
