import styles from './DateCell.module.css';

export default function DateCell({ dayObj, selMode, onClick, onMouseEnter, showWeekNum, weekNum }) {
  const {
    date,
    label,
    isCurrentMonth,
    isToday,
    isWeekend,
    isStart,
    isEnd,
    isInRange,
    holiday,
    sticker,
    animIndex,
    isFirstOfWeek,
  } = dayObj;

  const cls = [
    styles.cell,
    !isCurrentMonth && styles.otherMonth,
    isToday && styles.today,
    isStart && styles.start,
    isEnd && styles.end,
    isInRange && styles.inRange,
    isWeekend && isCurrentMonth && styles.weekend,
    selMode === 'selecting' && isCurrentMonth && styles.selectable,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.cellWrapper}>
      {showWeekNum && isFirstOfWeek && (
        <span className={styles.weekNum} aria-label={`Week ${weekNum}`}>
          W{weekNum}
        </span>
      )}
      <div
        role="gridcell"
        tabIndex={isCurrentMonth ? 0 : -1}
        aria-label={`${date.toLocaleDateString('en-IN', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}${holiday ? `, ${holiday}` : ''}`}
        aria-selected={isStart || isEnd || isInRange}
        className={cls}
        style={{ '--delay': `${animIndex * 15}ms` }}
        onClick={() => isCurrentMonth && onClick(date)}
        onMouseEnter={() => onMouseEnter(date)}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && isCurrentMonth) {
            e.preventDefault();
            onClick(date);
          }
        }}
      >
        {(isInRange || isStart || isEnd) && <span className={styles.rangePill} aria-hidden="true" />}
        {sticker && (
          <span className={styles.sticker} aria-hidden="true">
            {sticker}
          </span>
        )}
        <span className={styles.num}>{label}</span>
        {holiday && isCurrentMonth && (
          <>
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.tooltip} role="tooltip">
              {holiday}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
