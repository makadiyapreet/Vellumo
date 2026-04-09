import styles from './FloatingActions.module.css';

export default function FloatingActions({ 
  onPrint, 
  onHelp, 
  onYearView,
  onExport,
}) {
  return (
    <div className={styles.container}>
      <button
        className={styles.fab}
        onClick={onYearView}
        aria-label="Year overview"
        title="Year overview (Y)"
      >
        📅
      </button>
      <button
        className={styles.fab}
        onClick={onExport}
        aria-label="Export calendar"
        title="Export notes"
      >
        📤
      </button>
      <button
        className={styles.fab}
        onClick={onPrint}
        aria-label="Print calendar"
        title="Print (P)"
      >
        🖨️
      </button>
      <button
        className={`${styles.fab} ${styles.help}`}
        onClick={onHelp}
        aria-label="Keyboard shortcuts"
        title="Shortcuts (?)"
      >
        ?
      </button>
    </div>
  );
}
