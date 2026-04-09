import { useState, useEffect, useRef, useCallback } from 'react';
import { askGroq } from '../../lib/groq';
import styles from './NotesPanel.module.css';

const MAX = 500;
const WARN = 450;

export default function NotesPanel({
  monthKey,
  rangeNoteKey,
  selectionSummary,
  getNote,
  saveNote,
  monthName,
  yearStr,
  nextHoliday,
  onExport,
  onYearOverview,
  onKeyboardHelp,
  selectThisWeek,
  selectThisMonth,
  selectNext7Days,
  selectWeekend,
}) {
  const [tab, setTab] = useState('month');
  const [monthNote, setMonthNote] = useState(() => getNote(monthKey));
  const [rangeNote, setRangeNote] = useState('');
  const [saved, setSaved] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const savedRef = useRef(null);
  const activeTab = selectionSummary ? tab : 'month';

  useEffect(() => {
    setMonthNote(getNote(monthKey));
  }, [monthKey, getNote]);

  useEffect(() => {
    setRangeNote(rangeNoteKey ? getNote(rangeNoteKey) : '');
  }, [rangeNoteKey, getNote]);

  const flash = () => {
    setSaved(true);
    clearTimeout(savedRef.current);
    savedRef.current = setTimeout(() => setSaved(false), 1600);
  };

  const handleMonthNote = useCallback(
    (e) => {
      const v = e.target.value.slice(0, MAX);
      setMonthNote(v);
      saveNote(monthKey, v);
      flash();
    },
    [monthKey, saveNote],
  );

  const handleRangeNote = useCallback(
    (e) => {
      if (!rangeNoteKey) {
        return;
      }
      const v = e.target.value.slice(0, MAX);
      setRangeNote(v);
      saveNote(rangeNoteKey, v);
      flash();
    },
    [rangeNoteKey, saveNote],
  );

  const handleAISuggest = async () => {
    setAiLoading(true);
    try {
      const suggestion = await askGroq(
        `Suggest 3 short bullet-point planning notes for ${monthName} ${yearStr} in India.
         Upcoming holiday: ${nextHoliday?.name ?? 'none'}.
         Keep each note under 15 words. Return only the bullet points using "•", nothing else.`,
        'You are a helpful personal planner. Be concise and practical.',
      );
      const combined = (getNote(monthKey) + '\n' + suggestion).trim();
      setMonthNote(combined);
      saveNote(monthKey, combined);
      flash();
    } catch {
      // Silent fail
    } finally {
      setAiLoading(false);
    }
  };

  const currentNote = activeTab === 'range' ? rangeNote : monthNote;
  const charOverWarn = currentNote.length > WARN;

  return (
    <aside className={styles.panel} aria-label="Notes panel">
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <h2 className={styles.title}>Notes</h2>
          <div className={styles.titleActions}>
            <button
              className={styles.aiBtn}
              onClick={handleAISuggest}
              disabled={aiLoading}
              title="AI note suggestions (Groq)"
              aria-label="Get AI planning suggestions"
            >
              {aiLoading ? '···' : '✦'}
            </button>
            <button className={styles.exportBtn} onClick={onExport} aria-label="Export notes" title="Export">
              ↓
            </button>
          </div>
        </div>
        <p className={styles.subtitle}>
          {monthName} {yearStr}
        </p>
        {selectionSummary && (
          <div className={styles.tabs} role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'month'}
              className={`${styles.tab} ${activeTab === 'month' ? styles.activeTab : ''}`}
              onClick={() => setTab('month')}
            >
              Month
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'range'}
              className={`${styles.tab} ${activeTab === 'range' ? styles.activeTab : ''}`}
              onClick={() => setTab('range')}
            >
              Range{' '}
              <span className={styles.tabMeta}>
                {selectionSummary.startLabel}–{selectionSummary.endLabel}
              </span>
            </button>
          </div>
        )}
      </div>

      <div className={styles.noteAreaWrapper}>
        <div className={styles.marginLine} aria-hidden="true" />
        <textarea
          className={styles.textarea}
          value={activeTab === 'range' ? rangeNote : monthNote}
          onChange={activeTab === 'range' ? handleRangeNote : handleMonthNote}
          placeholder={
            activeTab === 'range'
              ? `Notes for ${selectionSummary?.startLabel}–${selectionSummary?.endLabel}…`
              : `Plans for ${monthName}…`
          }
          aria-label={activeTab === 'range' ? 'Notes for selected range' : `Monthly notes for ${monthName} ${yearStr}`}
          rows={6}
          maxLength={MAX}
        />
        <div className={styles.noteFooter}>
          {saved && (
            <span className={styles.saved} aria-live="polite">
              Saved ✓
            </span>
          )}
          <span className={`${styles.chars} ${charOverWarn ? styles.charsWarn : ''}`}>
            {currentNote.length} / {MAX}
          </span>
        </div>
      </div>

      <div className={styles.quickSelect}>
        <span className={styles.quickLabel}>Quick Select</span>
        <div className={styles.quickBtns}>
          <button className={styles.qBtn} onClick={selectThisWeek}>
            This week
          </button>
          <button className={styles.qBtn} onClick={selectThisMonth}>
            This month
          </button>
          <button className={styles.qBtn} onClick={selectNext7Days}>
            Next 7 days
          </button>
          <button className={styles.qBtn} onClick={selectWeekend}>
            Weekend
          </button>
        </div>
      </div>

      {nextHoliday && (
        <div className={styles.holidayWidget} aria-label={`Next holiday: ${nextHoliday.name}`}>
          <span className={styles.holidayIcon}>🎉</span>
          <div className={styles.holidayInfo}>
            <span className={styles.holidayLabel}>Next Holiday</span>
            <span className={styles.holidayName}>{nextHoliday.name}</span>
            <span className={styles.holidayDays}>
              {nextHoliday.daysAway === 0
                ? 'Today!'
                : `in ${nextHoliday.daysAway} day${nextHoliday.daysAway === 1 ? '' : 's'}`}
            </span>
          </div>
        </div>
      )}

      <div className={styles.toolbar}>
        <button className={styles.toolBtn} onClick={onYearOverview} title="Year overview (Y)">
          📅
        </button>
        <button className={styles.toolBtn} onClick={onExport} title="Export notes">
          📤
        </button>
        <button className={styles.toolBtn} onClick={() => window.print()} title="Print (P)">
          🖨️
        </button>
        <button className={styles.toolBtn} onClick={onKeyboardHelp} title="Keyboard shortcuts (?)">
          ?
        </button>
      </div>
    </aside>
  );
}