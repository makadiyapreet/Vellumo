import { useRef, useEffect } from 'react';
import { useCalendar } from './useCalendar';
import SpiralBinding from './SpiralBinding';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import YearOverview from './YearOverview';
import KeyboardHelp from './KeyboardHelp';
import Confetti from './Confetti';
import styles from './WallCalendar.module.css';

export default function WallCalendar() {
  const cal = useCalendar();
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) {
      return;
    }
    let sx = 0;
    const ts = (e) => {
      sx = e.touches[0].clientX;
    };
    const te = (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 48) {
        if (dx < 0) {
          cal.goToNext();
        } else {
          cal.goToPrev();
        }
      }
    };
    el.addEventListener('touchstart', ts, { passive: true });
    el.addEventListener('touchend', te, { passive: true });
    return () => {
      el.removeEventListener('touchstart', ts);
      el.removeEventListener('touchend', te);
    };
  }, [cal.goToNext, cal.goToPrev]);

  return (
    <div className={styles.page}>
      <Confetti active={cal.confettiActive} />
      <div className={styles.card} ref={cardRef}>
        <SpiralBinding />
        <CalendarHeader
          monthTheme={cal.monthTheme}
          monthName={cal.monthName}
          yearStr={cal.yearStr}
          slideDir={cal.slideDir}
          selectionSummary={cal.selectionSummary}
          onClearSelection={cal.clearSelection}
          themePref={cal.themePref}
          onCycleTheme={cal.cycleTheme}
          onPrev={cal.goToPrev}
          onNext={cal.goToNext}
          onToday={cal.goToToday}
        />
        <div className={styles.body}>
          <NotesPanel
            monthKey={cal.curMonthKey}
            rangeNoteKey={cal.rangeNoteKey}
            selectionSummary={cal.selectionSummary}
            getNote={cal.getNote}
            saveNote={cal.saveNote}
            monthName={cal.monthName}
            yearStr={cal.yearStr}
            nextHoliday={cal.nextHoliday}
            onExport={cal.exportNotes}
            onYearOverview={() => cal.setShowYearModal(true)}
            onKeyboardHelp={() => cal.setShowKeyboard(true)}
            selectThisWeek={cal.selectThisWeek}
            selectThisMonth={cal.selectThisMonth}
            selectNext7Days={cal.selectNext7Days}
            selectWeekend={cal.selectWeekend}
          />
          <CalendarGrid
            daysInGrid={cal.daysInGrid}
            selMode={cal.selMode}
            monthKey={cal.curMonthKey}
            onDateClick={cal.handleDateClick}
            onDateHover={cal.handleDateHover}
            showWeekNums={cal.showWeekNums}
            onToggleWeekNums={() => cal.setShowWeekNums((v) => !v)}
          />
        </div>
      </div>
      {cal.showYearModal && (
        <YearOverview currentDate={cal.currentDate} onSelect={cal.goToMonth} onClose={() => cal.setShowYearModal(false)} />
      )}
      {cal.showKeyboard && <KeyboardHelp onClose={() => cal.setShowKeyboard(false)} />}
    </div>
  );
}
