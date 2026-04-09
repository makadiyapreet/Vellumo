import styles from './SpiralBinding.module.css';

const RINGS = 22;

export default function SpiralBinding() {
  return (
    <div className={styles.bar} aria-hidden="true">
      {Array.from({ length: RINGS }, (_, i) => (
        <div key={i} className={styles.ring}>
          <div className={styles.top} />
          <div className={styles.mid} />
          <div className={styles.bot} />
        </div>
      ))}
    </div>
  );
}
