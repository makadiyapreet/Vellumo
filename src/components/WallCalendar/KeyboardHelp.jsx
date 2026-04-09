import styles from './KeyboardHelp.module.css';

const SHORTCUTS = [
  ['← →', 'Navigate months'],
  ['T', 'Go to today'],
  ['Y', 'Year overview'],
  ['D', 'Toggle dark mode'],
  ['W', 'Toggle week numbers'],
  ['P', 'Print calendar'],
  ['Esc', 'Clear selection / Close'],
  ['?', 'Show this help'],
];

export default function KeyboardHelp({ onClose }) {
  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-label="Keyboard shortcuts">
        <div className={styles.header}>
          <h2 className={styles.title}>Keyboard Shortcuts</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <dl className={styles.list}>
          {SHORTCUTS.map(([key, desc]) => (
            <div key={key} className={styles.row}>
              <dt className={styles.key}>
                <kbd>{key}</kbd>
              </dt>
              <dd className={styles.desc}>{desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
