import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { DrumKit } from './components/DrumKit';
import { HitHistory } from './components/HitHistory';
import { AudioLevelMeter } from './components/AudioLevelMeter';
import { useDrumKeyboard } from './hooks/useDrumKeyboard';
import { DrumAudioEngine } from './services/drumAudio';
import { DRUM_PADS, PAD_BY_CODE } from './data/drumPads';
import styles from './App.module.css';

const MAX_HITS = 12;
const ACTIVE_MS = 160;

export default function App() {
  const engineRef = useRef(null);
  const padTimersRef = useRef(new Map());
  const hitSequenceRef = useRef(0);
  const volumeId = useId();
  const [activePads, setActivePads] = useState({});
  const [hits, setHits] = useState([]);
  const [latest, setLatest] = useState(null);
  const [volume, setVolume] = useState(65);
  const [audioError, setAudioError] = useState('');

  useEffect(() => {
    const engine = new DrumAudioEngine();
    engineRef.current = engine;
    void engine.preload(DRUM_PADS).catch((error) => {
      if (engineRef.current === engine) setAudioError(error.message);
    });
    return () => {
      engineRef.current = null;
      void engine.dispose();
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setVolume(volume / 100);
  }, [volume]);

  useEffect(() => {
    const timers = padTimersRef.current;
    return () => {
      for (const timerId of timers.values()) window.clearTimeout(timerId);
      timers.clear();
    };
  }, []);

  const triggerPad = useCallback((pad) => {
    const now = new Date();
    hitSequenceRef.current += 1;
    const hit = {
      id: `hit-${hitSequenceRef.current}`,
      label: pad.label,
      keyLabel: pad.keyLabel,
      isoTime: now.toISOString(),
      displayTime: now.toLocaleTimeString('vi-VN'),
    };
    setLatest(hit);
    setHits((previous) => [hit, ...previous].slice(0, MAX_HITS));
    setAudioError('');
    setActivePads((previous) => ({ ...previous, [pad.id]: true }));

    const oldTimer = padTimersRef.current.get(pad.id);
    if (oldTimer !== undefined) window.clearTimeout(oldTimer);
    const timerId = window.setTimeout(() => {
      setActivePads((previous) => ({ ...previous, [pad.id]: false }));
      padTimersRef.current.delete(pad.id);
    }, ACTIVE_MS);
    padTimersRef.current.set(pad.id, timerId);

    const engine = engineRef.current;
    if (!engine) {
      setAudioError('Audio is still initializing. Please try again.');
      return;
    }
    void engine.play(pad).catch((error) => {
      if (engineRef.current === engine) setAudioError(`Audio error: ${error.message}`);
    });
  }, []);

  useDrumKeyboard(PAD_BY_CODE, triggerPad);

  return (
    <main className={styles.app}>
      <header className={styles.hero}>
        <p className={styles.eyebrow}>LAB03 / HOMEWORK 1 / PRODUCTION STUDIO</p>
        <h1>Drum Machine</h1>
        <p>Seven physical keys, accessible visual feedback, polyphonic sample playback.</p>
      </header>

      <DrumKit pads={DRUM_PADS} activePads={activePads} onTrigger={triggerPad} />

      <section className={styles.panel} aria-labelledby="mix-heading">
        <h2 id="mix-heading">Mixer</h2>
        <label htmlFor={volumeId}>Master volume: {volume}%</label>
        <input
          className={styles.slider}
          id={volumeId}
          type="range"
          min="0"
          max="100"
          step="5"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
        />
      </section>

      <AudioLevelMeter engineRef={engineRef} />
      <HitHistory hits={hits} latest={latest} />
      {audioError && <p className={styles.error} role="alert">{audioError}</p>}
      <footer className={styles.footer}>
        <p>Accessibility: keyboard, pointer, focus, visual hit history, and relative dBFS meter.</p>
      </footer>
    </main>
  );
}
