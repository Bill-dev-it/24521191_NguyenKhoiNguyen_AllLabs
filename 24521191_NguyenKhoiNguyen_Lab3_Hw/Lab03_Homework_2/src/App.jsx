import { useCallback, useState } from 'react';
import { PIANO_NOTES } from './data/pianoNotes';
import { PianoKeyboard } from './components/PianoKeyboard';
import styles from './App.module.css';

export default function App() {
  const [activeMidiSet, setActiveMidiSet] = useState(() => new Set());

  const handleNoteOn = useCallback((midi) => {
    setActiveMidiSet((prev) => {
      if (prev.has(midi)) return prev;
      const next = new Set(prev);
      next.add(midi);
      return next;
    });
  }, []);

  const handleNoteOff = useCallback((midi) => {
    setActiveMidiSet((prev) => {
      if (!prev.has(midi)) return prev;
      const next = new Set(prev);
      next.delete(midi);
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
