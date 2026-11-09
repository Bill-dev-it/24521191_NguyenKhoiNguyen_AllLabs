// Pure domain schema for 88-Key Acoustic / Digital Piano (A0 to C8, MIDI 21 to 108)

export const WHITE_KEY_WIDTH = 32; // px
export const BLACK_KEY_WIDTH = 20; // px

export const PITCH_NAMES = Object.freeze([
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'
]);

export const BLACK_PITCH_CLASSES = new Set([1, 3, 6, 8, 10]); // C#, D#, F#, G#, A#

export function midiToFrequency(midi) {
  // Equal temperament formula: f = 440 * 2^((midi - 69) / 12)
  return Number((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
}

export function midiToNoteName(midi) {
  const pitchClass = midi % 12;
  const octave = Math.floor(midi / 12) - 1;
  return `${PITCH_NAMES[pitchClass]}${octave}`;
}

export function generatePianoNotes() {
  const notes = [];
  let whiteIndex = 0;

  for (let midi = 21; midi <= 108; midi += 1) {
    const pitchClass = midi % 12;
    const isBlack = BLACK_PITCH_CLASSES.has(pitchClass);
    const noteName = midiToNoteName(midi);
    const freqHz = midiToFrequency(midi);
    const octave = Math.floor(midi / 12) - 1;

    // Stable pre-computed style reference for black keys to guarantee React.memo bailout
    const leftPx = isBlack ? (whiteIndex * WHITE_KEY_WIDTH - (BLACK_KEY_WIDTH / 2)) : undefined;
    const style = isBlack ? Object.freeze({ left: `${leftPx}px` }) : undefined;

    const keyData = {
      midi,
      noteName,
      pitchClass,
      octave,
      isBlack,
      freqHz,
      whiteIndex: isBlack ? whiteIndex - 1 : whiteIndex,
      style,
      label: midi === 60 ? 'C4 (Middle C)' : noteName,
    };

    if (!isBlack) {
      whiteIndex += 1;
    }

    notes.push(Object.freeze(keyData));
  }

  return Object.freeze(notes);
}

export const PIANO_NOTES = generatePianoNotes();
export const NOTES_BY_MIDI = new Map(PIANO_NOTES.map((note) => [note.midi, note]));

export const TOTAL_KEYS = PIANO_NOTES.length; // 88
export const TOTAL_WHITE_KEYS = PIANO_NOTES.filter((n) => !n.isBlack).length; // 52
export const TOTAL_BLACK_KEYS = PIANO_NOTES.filter((n) => n.isBlack).length; // 36
