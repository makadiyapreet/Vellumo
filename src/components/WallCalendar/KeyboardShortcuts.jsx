import { useEffect } from 'react';
import styles from './KeyboardShortcuts.module.css';

const SHORTCUTS = [
  { key: '←', action: 'Previous month' },
  { key: '→', action: 'Next month' },
  { key: 'T', action: 'Jump to today' },
  { key: 'Y', action: 'Year overview' },
  { key: 'D', action: 'Toggle dark mode' },
  { key: 'P', action: 'Print calendar' },
  { key: 'Esc', action: 'Clear selection / Close' },
  { key: '?', action: 'Show this help' },
];

export default function KeyboardShortcuts({ onClose }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <h2 className={styles.title}>⌨️ Keyboard Shortcuts</h2>
        <div className={styles.list}>
          {SHORTCUTS.map(({ key, action }) => (
            <div key={key} className={styles.row}>
              <kbd className={styles.key}>{key}</kbd>
              <span className={styles.action}>{action}</span>
            </div>
          ))}
        </div>
        <button className={styles.closeBtn} onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
