import { DrumKit } from './components/DrumKit';
import { DRUM_PADS } from './data/drumPads';

export default function App() {
  return (
    <main>
      <header><h1>Production Studio Drum Kit</h1></header>
      <DrumKit pads={DRUM_PADS} activePads={{}} onTrigger={() => {}} />
      <p>Stage 2: verifying semantic pad composition.</p>
    </main>
  );
}
