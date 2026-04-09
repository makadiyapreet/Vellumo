import { useEffect } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
} from 'date-fns';
import { getTheme } from './MonthTheme';
import styles from './YearOverview.module.css';

function MiniMonth({ year, monthIdx, onSelect }) {
  const theme = getTheme(monthIdx);
  const date = new Date(year, monthIdx, 1);
  const gStart = startOfWeek(startOfMonth(date), { weekStartsOn: 1 });
  const gEnd = endOfWeek(endOfMonth(date), { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: gStart, end: gEnd });
  return (
    <button
      className={styles.miniMonth}
      onClick={() => onSelect(year, monthIdx)}
      aria-label={`Go to ${format(date, 'MMMM yyyy')}`}
      style={{ '--m-accent': theme.accent }}
    >
      <div className={styles.miniHeader}>
        <span className={styles.miniName}>{format(date, 'MMM').toUpperCase()}</span>
      </div>
      <div className={styles.miniGrid}>
        {days.slice(0, 35).map((d, i) => (
          <div key={i} className={`${styles.miniDay} ${!isSameMonth(d, date) ? styles.miniOther : ''} ${isToday(d) ? styles.miniToday : ''}`}>
            {d.getDate()}
          </div>
        ))}
      </div>
    </button>
  );
}

export default function YearOverview({ currentDate, onSelect, onClose }) {
  const year = currentDate.getFullYear();

  useEffect(() => {
    const h = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-label={`Year overview ${year}`}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>{year}</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <div className={styles.monthsGrid}>
          {Array.from({ length: 12 }, (_, i) => (
            <MiniMonth key={i} year={year} monthIdx={i} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}
