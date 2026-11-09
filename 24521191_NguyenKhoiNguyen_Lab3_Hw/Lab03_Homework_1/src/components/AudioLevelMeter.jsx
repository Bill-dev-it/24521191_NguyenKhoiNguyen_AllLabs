import { useEffect, useState } from 'react';
import styles from '../App.module.css';

export function AudioLevelMeter({ engineRef }) {
  const [db, setDb] = useState(-60);

  useEffect(() => {
    const timerId = window.setInterval(() => {
      const next = engineRef.current?.getDecibels() ?? -60;
      setDb((previous) => (previous === next ? previous : next));
    }, 100);
    return () => window.clearInterval(timerId);
  }, [engineRef]);

  return (
    <section className={styles.panel} aria-labelledby="meter-heading">
      <h2 id="meter-heading">Output level</h2>
      <meter
        className={styles.meter}
        min="-60"
        max="0"
        low="-30"
        high="-9"
        optimum="-12"
        value={db}
        aria-label="Digital audio level in dBFS"
      />
      <p>{db} dBFS <small>(relative digital level, not calibrated loudness)</small></p>
    </section>
  );
}
