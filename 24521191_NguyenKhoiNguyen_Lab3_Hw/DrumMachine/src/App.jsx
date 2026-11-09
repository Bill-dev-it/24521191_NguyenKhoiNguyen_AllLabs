import { useCallback, useEffect, useRef, useState } from 'react';
import { DrumKit } from './components/DrumKit';
import { DRUM_PADS, PAD_BY_CODE } from './data/drumPads';
import { useDrumKeyboard } from './hooks/useDrumKeyboard';
import { DrumAudioEngine } from './services/drumAudio';

export default function App() {
  const engineRef = useRef(null);
  const [lastHit, setLastHit] = useState('None');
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

  const handleTrigger = useCallback((pad) => {
    setLastHit(pad.label);
    setAudioError('');
    const engine = engineRef.current;
    if (!engine) return;
    void engine.play(pad).catch((error) => {
      if (engineRef.current === engine) setAudioError(error.message);
    });
  }, []);

  useDrumKeyboard(PAD_BY_CODE, handleTrigger);

  return (
    <main>
      <h1>Production Studio Drum Kit</h1>
      <DrumKit pads={DRUM_PADS} activePads={{}} onTrigger={handleTrigger} />
      <output role="status" aria-live="polite">Last hit: {lastHit}</output>
      {audioError && <p role="alert">{audioError}</p>}
    </main>
  );
}
