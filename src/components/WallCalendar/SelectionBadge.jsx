import styles from './SelectionBadge.module.css';

export default function SelectionBadge({ summary, onClear, inside }) {
  if (!summary) {
    return null;
  }

  return (
    <div className={`${styles.badge} ${inside ? styles.inside : styles.floating}`} role="status" aria-live="polite">
      <span className={styles.icon}>📅</span>
      <span className={styles.text}>
        <strong>{summary.startLabel}</strong>
        <span className={styles.arrow}> → </span>
        <strong>{summary.endLabel}</strong>
        <span className={styles.meta}>
          {' '}
          · {summary.nights} night{summary.nights !== 1 ? 's' : ''}
        </span>
      </span>
      <button className={styles.clear} onClick={onClear} aria-label="Clear selection">
        ✕
      </button>
    </div>
  );
}
