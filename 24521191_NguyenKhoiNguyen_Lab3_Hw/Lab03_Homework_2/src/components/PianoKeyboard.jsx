import { useRef } from 'react';
import { PianoKey } from './PianoKey';
import styles from './PianoKeyboard.module.css';

const WHITE_KEY_WIDTH = 32; // px
const BLACK_KEY_WIDTH = 20; // px

const JUMP_TARGETS = [
  { label: 'Bass (A0)', midi: 21, whiteOffset: 0 },
  { label: 'Low (C2)', midi: 36, whiteOffset: 8 },
  { label: 'Middle (C4)', midi: 60, whiteOffset: 22 },
  { label: 'Treble (C6)', midi: 84, whiteOffset: 36 },
  { label: 'High (C8)', midi: 108, whiteOffset: 50 },
];

export function PianoKeyboard({
  notes,
  activeMidiSet,
  onNoteOn,
  onNoteOff,
}) {
  const scrollContainerRef = useRef(null);

  const handleJumpTo = (whiteOffset) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: Math.max(0, whiteOffset * WHITE_KEY_WIDTH - 80),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className={styles.section} aria-labelledby="piano-heading">
      <div className={styles.headerRow}>
        <div>
          <h2 id="piano-heading" className={styles.heading}>88-Key Concert Grand Piano</h2>
          <p className={styles.subtext}>
            Standard A0–C8 range (52 white keys, 36 black keys). Scroll horizontally or jump to an octave below.
          </p>
        </div>
        <div className={styles.navBar} role="toolbar" aria-label="Octave quick navigation">
          <span className={styles.navLabel}>Jump to:</span>
          {JUMP_TARGETS.map((target) => (
            <button
              key={target.midi}
              type="button"
              className={styles.jumpButton}
              onClick={() => handleJumpTo(target.whiteOffset)}
              aria-label={`Jump view to ${target.label}`}
            >
              {target.label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className={styles.scrollWrapper}
        tabIndex={0}
        aria-label="Piano keyboard scroll area. Press left and right arrows to scroll."
      >
        <div className={styles.keyboard}>
          {notes.map((note) => {
            const isPressed = activeMidiSet.has(note.midi);
            let style = undefined;

            if (note.isBlack) {
              const leftPx = (note.whiteIndex + 1) * WHITE_KEY_WIDTH - (BLACK_KEY_WIDTH / 2);
              style = { left: `${leftPx}px` };
            }

            return (
              <PianoKey
                key={note.midi}
                note={note}
                isPressed={isPressed}
                onNoteOn={onNoteOn}
                onNoteOff={onNoteOff}
                style={style}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
