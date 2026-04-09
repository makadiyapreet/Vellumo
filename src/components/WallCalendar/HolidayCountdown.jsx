import { useMemo } from 'react';
import { differenceInDays, format } from 'date-fns';
import { HOLIDAYS } from '../../data/holidays';
import styles from './HolidayCountdown.module.css';

export default function HolidayCountdown({ accentColor }) {
  const nextHoliday = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const upcoming = Object.entries(HOLIDAYS)
      .map(([dateStr, name]) => ({
        date: new Date(dateStr),
        name,
        dateStr,
      }))
      .filter(h => h.date >= today)
      .sort((a, b) => a.date - b.date)[0];
    
    if (!upcoming) return null;
    
    const daysUntil = differenceInDays(upcoming.date, today);
    return { ...upcoming, daysUntil };
  }, []);

  if (!nextHoliday) return null;

  return (
    <div 
      className={styles.countdown}
      style={{ '--holiday-accent': accentColor || 'var(--clr-accent)' }}
    >
      <div className={styles.icon}>🎉</div>
      <div className={styles.content}>
        <span className={styles.label}>Next Holiday</span>
        <span className={styles.name}>{nextHoliday.name}</span>
        <span className={styles.date}>
          {nextHoliday.daysUntil === 0 
            ? "Today!" 
            : nextHoliday.daysUntil === 1 
              ? "Tomorrow" 
              : `in ${nextHoliday.daysUntil} days`}
        </span>
      </div>
    </div>
  );
}
