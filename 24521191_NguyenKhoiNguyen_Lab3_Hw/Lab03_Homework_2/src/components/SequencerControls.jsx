import styles from './SequencerControls.module.css';

const SPEEDS = [0.5, 1.0, 2.0];

export function SequencerControls({
  isRecording,
  isPlaying,
  events,
  speed,
  onStartRecord,
  onStopRecord,
  onPlay,
  onStopPlay,
  onClear,
  onSpeedChange,
}) {
  return (
    <section className={styles.panel} aria-labelledby="sequencer-heading">
      <div className={styles.header}>
        <div>
          <h2 id="sequencer-heading" className={styles.heading}>Concurrent FIFO Sequencer</h2>
          <p className={styles.subtext}>
            Record multi-voice note events and replay asynchronously in strict FIFO order with tempo scaling.
          </p>
        </div>
        <div className={styles.statusBadge} role="status" aria-live="polite">
          {isPlaying ? (
            <span className={styles.badgePlaying}>▶ Replaying at {speed}×</span>
          ) : isRecording ? (
            <span className={styles.badgeRecording}>● Recording...</span>
          ) : (
            <span className={styles.badgeIdle}>Ready ({events.length} notes)</span>
          )}
        </div>
      </div>

      <div className={styles.buttonRow} role="toolbar" aria-label="Sequencer operations">
        {!isRecording ? (
          <button
            type="button"
            className={`${styles.btn} ${styles.btnRecord}`}
            onClick={onStartRecord}
            disabled={isPlaying}
            aria-label="Start recording piano notes"
          >
            ● Record
          </button>
        ) : (
          <button
            type="button"
            className={`${styles.btn} ${styles.btnStop}`}
            onClick={onStopRecord}
            aria-label="Stop recording piano notes"
          >
            ■ Stop Record
          </button>
        )}

        {!isPlaying ? (
          <button
            type="button"
            className={`${styles.btn} ${styles.btnPlay}`}
            onClick={onPlay}
            disabled={isRecording || events.length === 0}
            aria-label="Play recorded FIFO sequence"
          >
            ▶ Play ({events.length})
          </button>
        ) : (
          <button
            type="button"
            className={`${styles.btn} ${styles.btnStop}`}
            onClick={onStopPlay}
            aria-label="Stop playback immediately"
          >
            ■ Stop Play
          </button>
        )}

        <button
          type="button"
          className={`${styles.btn} ${styles.btnClear}`}
          onClick={onClear}
          disabled={isRecording || isPlaying || events.length === 0}
          aria-label="Clear all recorded events"
        >
          ✕ Clear
        </button>

        <div className={styles.speedGroup} role="group" aria-label="Replay speed multipliers">
          <span className={styles.speedLabel}>Speed:</span>
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              className={`${styles.btnSpeed} ${speed === s ? styles.btnSpeedActive : ''}`}
              onClick={() => onSpeedChange(s)}
              aria-pressed={speed === s}
              aria-label={`Set replay speed to ${s} times`}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>

      {events.length > 0 && (
        <div className={styles.eventLog}>
          <h3 className={styles.logTitle}>Recorded FIFO Stream ({events.length} notes):</h3>
          <ol className={styles.eventList} aria-label="Recorded note events in chronological FIFO order">
            {events.slice(0, 16).map((evt, idx) => (
              <li key={evt.id} className={styles.eventItem}>
                <span className={styles.eventIndex}>#{idx + 1}</span>
                <strong className={styles.eventName}>{evt.noteName}</strong>
                <span className={styles.eventFreq}>{evt.freqHz}Hz</span>
                <span className={styles.eventDelta}>+{evt.deltaMs}ms</span>
                <span className={styles.eventDuration}>{evt.durationMs}ms</span>
              </li>
            ))}
            {events.length > 16 && (
              <li className={styles.eventItem}>
                <small>...and {events.length - 16} more notes</small>
              </li>
            )}
          </ol>
        </div>
      )}
    </section>
  );
}
