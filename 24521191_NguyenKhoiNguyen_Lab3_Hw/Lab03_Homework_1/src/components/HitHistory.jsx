import styles from '../App.module.css';

export function HitHistory({ hits, latest }) {
  return (
    <section className={styles.panel} aria-labelledby="history-heading">
      <h2 id="history-heading">Visual hit history</h2>
      <output role="status" aria-live="polite" aria-atomic="true">
        {latest ? `Last hit: ${latest.label} (${latest.keyLabel})` : 'No hits yet.'}
      </output>
      <ol className={styles.history} aria-label="Recent hits, newest first">
        {hits.map((hit) => (
          <li key={hit.id}>
            <strong>{hit.label}</strong>
            <span>{hit.keyLabel}</span>
            <time dateTime={hit.isoTime}>{hit.displayTime}</time>
          </li>
        ))}
      </ol>
    </section>
  );
}
