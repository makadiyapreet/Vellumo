import { useState, useMemo } from 'react';
import { format, setMonth, setYear, addYears, subYears, startOfYear, eachMonthOfInterval, endOfYear, isSameMonth } from 'date-fns';
import styles from './MiniCalendar.module.css';

export default function MiniCalendar({ currentDate, onMonthSelect, onClose }) {
  const [viewYear, setViewYear] = useState(currentDate.getFullYear());

  const months = useMemo(() => {
    const start = startOfYear(new Date(viewYear, 0, 1));
    const end = endOfYear(start);
    return eachMonthOfInterval({ start, end });
  }, [viewYear]);

  const handleMonthClick = (monthDate) => {
    onMonthSelect(monthDate);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <button
            className={styles.yearBtn}
            onClick={() => setViewYear(y => y - 1)}
            aria-label="Previous year"
          >
            ‹
          </button>
          <span className={styles.yearLabel}>{viewYear}</span>
          <button
            className={styles.yearBtn}
            onClick={() => setViewYear(y => y + 1)}
            aria-label="Next year"
          >
            ›
          </button>
        </div>
        <div className={styles.grid}>
          {months.map(monthDate => {
            const isCurrentMonth = isSameMonth(monthDate, currentDate);
            const isToday = isSameMonth(monthDate, new Date());
            return (
              <button
                key={monthDate.toISOString()}
                className={`${styles.monthBtn} ${isCurrentMonth ? styles.active : ''} ${isToday ? styles.today : ''}`}
                onClick={() => handleMonthClick(monthDate)}
              >
                {format(monthDate, 'MMM')}
              </button>
            );
          })}
        </div>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
}
