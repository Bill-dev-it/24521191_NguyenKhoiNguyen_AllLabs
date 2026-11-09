import { memo } from 'react';
import styles from './PianoKeyboard.module.css';

// R03 & Stage 3: Isolate key renders using React.memo.
// Only the key that changes pressed state re-renders.
export const PianoKey = memo(function PianoKey({
  note,
  isPressed,
  onNoteOn,
  onNoteOff,
  style,
}) {
  const isBlack = note.isBlack;

  return (
    <button
      type="button"
      className={`${styles.key} ${isBlack ? styles.blackKey : styles.whiteKey}`}
      style={style}
      aria-label={`Play note ${note.label}, frequency ${note.freqHz} Hertz`}
      aria-pressed={isPressed}
      data-pressed={isPressed}
      data-midi={note.midi}
      data-note={note.noteName}
      onMouseDown={(event) => {
        event.preventDefault();
        onNoteOn(note.midi);
      }}
      onMouseUp={() => onNoteOff(note.midi)}
      onMouseLeave={() => {
        if (isPressed) onNoteOff(note.midi);
      }}
      onTouchStart={(event) => {
        event.preventDefault();
        onNoteOn(note.midi);
      }}
      onTouchEnd={(event) => {
        event.preventDefault();
        onNoteOff(note.midi);
      }}
      onTouchCancel={() => onNoteOff(note.midi)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!isPressed) onNoteOn(note.midi);
        }
      }}
      onKeyUp={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onNoteOff(note.midi);
        }
      }}
    >
      <span className={styles.keyLabel}>
        {note.midi === 60 ? 'C4' : (note.pitchClass === 0 ? note.noteName : '')}
      </span>
    </button>
  );
});
