import DateCell from './DateCell';
import styles from './CalendarGrid.module.css';

const HEADERS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function CalendarGrid({
  daysInGrid,
  selMode,
  monthKey,
  onDateClick,
  onDateHover,
  showWeekNums,
  onToggleWeekNums,
}) {
  return (
    <section className={styles.section} aria-label="Calendar date grid">
      <div className={styles.headerRow} role="row">
        {HEADERS.map((h, i) => (
          <div key={h} role="columnheader" className={`${styles.colHeader} ${i >= 5 ? styles.weekend : ''}`}>
            {h}
          </div>
        ))}
        <button
          className={styles.weekToggle}
          onClick={onToggleWeekNums}
          aria-label={`${showWeekNums ? 'Hide' : 'Show'} week numbers`}
          title="Toggle week numbers"
        >
          W#
        </button>
      </div>
      <div className={styles.grid} role="grid" aria-label="Month calendar" key={monthKey}>
        {daysInGrid.map((dayObj) => (
          <DateCell
            key={dayObj.key}
            dayObj={dayObj}
            selMode={selMode}
            onClick={onDateClick}
            onMouseEnter={onDateHover}
            weekNum={dayObj.weekNum}
            showWeekNum={showWeekNums && dayObj.isFirstOfWeek}
          />
        ))}
      </div>
    </section>
  );
}
