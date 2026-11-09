import { DrumPad } from './DrumPad';
import styles from './DrumKit.module.css';

export function DrumKit({ pads, activePads, onTrigger }) {
  return (
    <section className={styles.section} aria-labelledby="drum-pad-heading">
      <h2 id="drum-pad-heading">Drum pads</h2>
      <p>Click a pad, or press its physical keyboard key.</p>
      <ul className={styles.grid}>
        {pads.map((pad) => (
          <DrumPad
            key={pad.id}
            pad={pad}
            isActive={Boolean(activePads[pad.id])}
            onTrigger={onTrigger}
          />
        ))}
      </ul>
    </section>
  );
}
