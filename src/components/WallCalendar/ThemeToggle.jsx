import styles from './ThemeToggle.module.css';

const MAP = {
  light: { icon: '☀️', label: 'Light' },
  dark: { icon: '🌙', label: 'Dark' },
  auto: { icon: '⚙️', label: 'Auto' },
};

export default function ThemeToggle({ themePref, onCycle }) {
  const { icon, label } = MAP[themePref] ?? MAP.auto;
  return (
    <button className={styles.btn} onClick={onCycle} aria-label={`Theme: ${label}. Click to change.`} title={`Theme: ${label}`}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
