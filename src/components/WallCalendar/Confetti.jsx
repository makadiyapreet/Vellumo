import styles from './Confetti.module.css';

const COLORS = ['#7C3AED', '#DB2777', '#059669', '#D97706', '#2563EB', '#DC2626'];
const PIECES = 32;

export default function Confetti({ active }) {
  if (!active) {
    return null;
  }

  return (
    <div className={styles.container} aria-hidden="true">
      {Array.from({ length: PIECES }, (_, i) => (
        <div
          key={i}
          className={styles.piece}
          style={{
            left: `${Math.random() * 100}%`,
            background: COLORS[i % COLORS.length],
            animationDelay: `${Math.random() * 0.5}s`,
            animationDuration: `${1.5 + Math.random() * 1}s`,
            width: `${6 + Math.random() * 6}px`,
            height: `${6 + Math.random() * 6}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
}
