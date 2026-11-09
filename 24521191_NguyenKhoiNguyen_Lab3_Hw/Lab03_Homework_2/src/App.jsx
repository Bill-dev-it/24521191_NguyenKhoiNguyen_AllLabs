import { useCallback, useEffect, useRef, useState } from 'react';
import { PIANO_NOTES, NOTES_BY_MIDI } from './data/pianoNotes';
import { PianoKeyboard } from './components/PianoKeyboard';
import { SequencerControls } from './components/SequencerControls';
import { PolyphonicSynth, MAX_VOICES } from './audio/PolyphonicSynth';
import { FIFOSequencer } from './audio/FIFOSequencer';
import { usePianoKeyboard } from './hooks/usePianoKeyboard';
import styles from './App.module.css';

export default function App() {
  const synthRef = useRef(null);
  const sequencerRef = useRef(null);

  const [activeMidiSet, setActiveMidiSet] = useState(() => new Set());
  const [activeVoiceCount, setActiveVoiceCount] = useState(0);

  // Sequencer state
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [events, setEvents] = useState([]);
  const [speed, setSpeed] = useState(1.0);

  useEffect(() => {
    const synth = new PolyphonicSynth();
    const sequencer = new FIFOSequencer(synth);

    synthRef.current = synth;
    sequencerRef.current = sequencer;

    sequencer.onStateChange = (state) => {
      setIsRecording(state.isRecording);
      setIsPlaying(state.isPlaying);
      setEvents(state.events);
      setSpeed(state.speed);
    };

    // Reflect active notes in UI during sequencer replay
    sequencer.onActiveNoteChange = (midi, isActive) => {
      setActiveMidiSet((prev) => {
        const next = new Set(prev);
        if (isActive) {
          next.add(midi);
        } else {
          next.delete(midi);
        }
        setActiveVoiceCount(next.size);
        return next;
      });
    };

    return () => {
      synthRef.current = null;
      sequencerRef.current = null;
      sequencer.dispose();
      void synth.dispose();
    };
  }, []);

  const handleNoteOn = useCallback((midi) => {
    const note = NOTES_BY_MIDI.get(midi);
    if (!note) return;

    synthRef.current?.noteOn(midi, note.freqHz);
    sequencerRef.current?.recordNoteOn(note);

    setActiveMidiSet((prev) => {
      const next = new Set(prev);
      next.add(midi);
      if (next.size > MAX_VOICES) {
        const oldest = next.values().next().value;
        next.delete(oldest);
      }
      setActiveVoiceCount(next.size);
      return next;
    });
  }, []);

  const handleNoteOff = useCallback((midi) => {
    synthRef.current?.noteOff(midi);
    sequencerRef.current?.recordNoteOff(midi);

    setActiveMidiSet((prev) => {
      if (!prev.has(midi)) return prev;
      const next = new Set(prev);
      next.delete(midi);
      setActiveVoiceCount(next.size);
      return next;
    });
  }, []);

  const handleStartRecord = useCallback(() => {
    sequencerRef.current?.startRecording();
  }, []);

  const handleStopRecord = useCallback(() => {
    sequencerRef.current?.stopRecording();
  }, []);

  const handlePlay = useCallback(() => {
    void sequencerRef.current?.play();
  }, []);

  const handleStopPlay = useCallback(() => {
    sequencerRef.current?.stopPlayback();
  }, []);

  const handleClear = useCallback(() => {
    sequencerRef.current?.clearEvents();
  }, []);

  const handleSpeedChange = useCallback((newSpeed) => {
    sequencerRef.current?.setSpeed(newSpeed);
    setSpeed(newSpeed);
  }, []);

  usePianoKeyboard(handleNoteOn, handleNoteOff);

  return (
    <main className={styles.container}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>LAB03 / HOMEWORK 2 / CONCURRENT SYNTH & SEQUENCER</p>
        <h1 className={styles.title}>88-Key Polyphonic Piano & FIFO Sequencer</h1>
        <p className={styles.description}>
          Concert pitch A4 = 440 Hz · 8-Voice FIFO Voice Stealing · Abortable Async Replay at 0.5×, 1×, 2×.
        </p>
        <div className={styles.statusRow} role="status" aria-live="polite">
          <span className={styles.badge}>
            Active voices: {activeVoiceCount} / {MAX_VOICES} (FIFO limit)
          </span>
          {isRecording && <span className={styles.badgeRec}>● Recording in progress</span>}
          {isPlaying && <span className={styles.badgePlay}>▶ Replaying sequence</span>}
        </div>
      </header>

      <SequencerControls
        isRecording={isRecording}
        isPlaying={isPlaying}
        events={events}
        speed={speed}
        onStartRecord={handleStartRecord}
        onStopRecord={handleStopRecord}
        onPlay={handlePlay}
        onStopPlay={handleStopPlay}
        onClear={handleClear}
        onSpeedChange={handleSpeedChange}
      />

      <PianoKeyboard
        notes={PIANO_NOTES}
        activeMidiSet={activeMidiSet}
        onNoteOn={handleNoteOn}
        onNoteOff={handleNoteOff}
      />
    </main>
  );
}
