import { useCallback, useState } from 'react';
import { DrumKit } from './components/DrumKit';
import { DRUM_PADS, PAD_BY_CODE } from './data/drumPads';
import { useDrumKeyboard } from './hooks/useDrumKeyboard';

export default function App() {
  const [lastHit, setLastHit] = useState('None');
  const handleTrigger = useCallback((pad) => setLastHit(pad.label), []);
  useDrumKeyboard(PAD_BY_CODE, handleTrigger);

  return (
    <main>
      <h1>Production Studio Drum Kit</h1>
      <DrumKit pads={DRUM_PADS} activePads={{}} onTrigger={handleTrigger} />
      <output role="status" aria-live="polite">Last hit: {lastHit}</output>
      <p>Stage 3: keyboard, pointer, and input focus checks.</p>
    </main>
  );
}
