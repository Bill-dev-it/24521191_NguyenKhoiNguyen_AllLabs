import { useCallback, useEffect, useRef, useState } from 'react';
import { PIANO_NOTES, NOTES_BY_MIDI } from './data/pianoNotes';
import { PianoKeyboard } from './components/PianoKeyboard';
import { PolyphonicSynth, MAX_VOICES } from './audio/PolyphonicSynth';
import styles from './App.module.css';

export default function App() {
  const synthRef = useRef(null);
  const [activeMidiSet, setActiveMidiSet] = useState(() => new Set());
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const synth = new PolyphonicSynth();
    synthRef.current = synth;

    return () => {
      synthRef.current = null;
      void synth.dispose();
    };
  }, []);

  const handleNoteOn = useCallback((midi) => {
    const note = NOTES_BY_MIDI.get(midi);
    if (!note) return;

    synthRef.current?.noteOn(midi, note.freqHz);

    setActiveMidiSet((prev) => {
      const next = new Set(prev);
      next.add(midi);
      // R06: Keep UI in sync with 8-voice FIFO limit
      if (next.size > MAX_VOICES) {
        const oldest = next.values().next().value;
        next.delete(oldest);
      }
      setActiveCount(next.size);
      return next;
    });
  }, []);

  const handleNoteOff = useCallback((midi) => {
    synthRef.current?.noteOff(midi);

    setActiveMidiSet((prev) => {
      if (!prev.has(midi)) return prev;
      const next = new Set(prev);
      next.delete(midi);
      setActiveCount(next.size);
      return next;
    });
  }, []);

  return (
    <main className={styles.container}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>LAB03 / HOMEWORK 2 / CONCURRENT SYNTH</p>
        <h1 className={styles.title}>88-Key Polyphonic Piano & Sequencer</h1>
        <p className={styles.description}>
          Concert pitch A4 = 440 Hz · React 19 memoized reconciliation · Web Audio API.
        </p>
        <div className={styles.statusRow} role="status" aria-live="polite">
          <span className={styles.badge}>
            Active voices: {activeCount} / {MAX_VOICES} (FIFO limit)
          </span>
        </div>
      </header>

      <PianoKeyboard
        notes={PIANO_NOTES}
        activeMidiSet={activeMidiSet}
        onNoteOn={handleNoteOn}
        onNoteOff={handleNoteOff}
      />
    </main>
  );
}
