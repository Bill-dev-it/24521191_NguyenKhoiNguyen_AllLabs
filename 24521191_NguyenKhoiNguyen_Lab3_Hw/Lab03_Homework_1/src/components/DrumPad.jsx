import styles from './DrumKit.module.css';

export function DrumPad({ pad, isActive, onTrigger }) {
  return (
    <li className={styles.item}>
      <button
        type="button"
        className={styles.pad}
        aria-label={`Play ${pad.label}, physical key ${pad.keyLabel}`}
        aria-pressed={isActive}
        data-active={isActive}
        onClick={() => onTrigger(pad)}
      >
        <kbd className={styles.key}>{pad.keyLabel}</kbd>
        <span className={styles.name}>{pad.label}</span>
      </button>
    </li>
  );
}
