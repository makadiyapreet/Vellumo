import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  format,
  isAfter,
  isWithinInterval,
  getDay,
  getISOWeek,
} from 'date-fns';
import { getTheme } from './MonthTheme';
import { getHoliday, getNextHoliday } from '../../data/holidays';

const NOTES_KEY = 'wc_notes_v2';
const THEME_KEY = 'wc_theme_v2';
const STICKER_KEY = 'wc_stickers_v2';

function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function dateKey(date) {
  return format(date, 'yyyy-MM-dd');
}

function monthKey(date) {
  return format(date, 'yyyy-MM');
}

export const STICKER_OPTIONS = ['⭐', '❤️', '🔥', '✅', '📌', '🎉', '🏖️', '💼', '🏃', '🎂', '📝', '💊'];

export function useCalendar() {
  const today = useMemo(() => new Date(), []);
  const [currentDate, setCurrentDate] = useState(today);
  const [slideDir, setSlideDir] = useState(null);
  const slideRef = useRef(null);
  const [selStart, setSelStart] = useState(null);
  const [selEnd, setSelEnd] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [selMode, setSelMode] = useState('idle');
  const [notes, setNotes] = useState(() => loadFromStorage(NOTES_KEY, {}));
  const noteSaveRef = useRef(null);
  const [stickers, setStickers] = useState(() => loadFromStorage(STICKER_KEY, {}));
  const [themePref, setThemePref] = useState(() => loadFromStorage(THEME_KEY, 'auto'));
  const [showWeekNums, setShowWeekNums] = useState(false);
  const [showYearModal, setShowYearModal] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(null);
  const [confettiActive, setConfettiActive] = useState(false);

  const monthTheme = useMemo(() => getTheme(currentDate.getMonth()), [currentDate]);

  const daysInGrid = useMemo(() => {
    const mStart = startOfMonth(currentDate);
    const mEnd = endOfMonth(currentDate);
    const gStart = startOfWeek(mStart, { weekStartsOn: 1 });
    const gEnd = endOfWeek(mEnd, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: gStart, end: gEnd });
    const effEnd = selMode === 'selecting' && hoverDate ? hoverDate : selEnd;
    const [lo, hi] =
      selStart && effEnd
        ? isAfter(effEnd, selStart)
          ? [selStart, effEnd]
          : [effEnd, selStart]
        : [null, null];

    return days.map((date, idx) => {
      const key = dateKey(date);
      const dow = getDay(date);
      const isWeekend = dow === 0 || dow === 6;
      const isStart = selStart && isSameDay(date, selStart);
      const isEnd = effEnd && isSameDay(date, effEnd);
      const isInRange = lo && hi && isWithinInterval(date, { start: lo, end: hi }) && !isStart && !isEnd;
      return {
        date,
        key,
        label: format(date, 'd'),
        isCurrentMonth: isSameMonth(date, currentDate),
        isToday: isToday(date),
        isWeekend,
        isStart,
        isEnd,
        isInRange,
        holiday: getHoliday(date),
        sticker: stickers[key] || null,
        weekNum: getISOWeek(date),
        isFirstOfWeek: idx % 7 === 0,
        animIndex: idx,
      };
    });
  }, [currentDate, selStart, selEnd, hoverDate, selMode, stickers]);

  const selectionSummary = useMemo(() => {
    if (!selStart || !selEnd) {
      return null;
    }
    const [lo, hi] = isAfter(selEnd, selStart) ? [selStart, selEnd] : [selEnd, selStart];
    const days = eachDayOfInterval({ start: lo, end: hi }).length;
    return {
      startLabel: format(lo, 'MMM d'),
      endLabel: format(hi, 'MMM d'),
      startFull: format(lo, 'EEEE, MMMM d'),
      endFull: format(hi, 'EEEE, MMMM d'),
      days,
      nights: days - 1,
    };
  }, [selStart, selEnd]);

  const monthName = format(currentDate, 'MMMM').toUpperCase();
  const yearStr = format(currentDate, 'yyyy');
  const curMonthKey = monthKey(currentDate);

  const rangeNoteKey = useMemo(() => {
    if (!selStart || !selEnd) {
      return null;
    }
    const [lo, hi] = isAfter(selEnd, selStart) ? [selStart, selEnd] : [selEnd, selStart];
    return `${dateKey(lo)}__${dateKey(hi)}`;
  }, [selStart, selEnd]);

  const nextHoliday = useMemo(() => getNextHoliday(today), [today]);

  function triggerSlide(dir) {
    setSlideDir(dir);
    clearTimeout(slideRef.current);
    slideRef.current = setTimeout(() => setSlideDir(null), 450);
  }

  const goToPrev = useCallback(() => {
    triggerSlide('right');
    setCurrentDate((d) => subMonths(d, 1));
  }, []);

  const goToNext = useCallback(() => {
    triggerSlide('left');
    setCurrentDate((d) => addMonths(d, 1));
  }, []);

  const goToToday = useCallback(() => {
    triggerSlide(isAfter(today, currentDate) ? 'left' : 'right');
    setCurrentDate(today);
  }, [today, currentDate]);

  const goToMonth = useCallback((year, month) => {
    setCurrentDate(new Date(year, month, 1));
    setShowYearModal(false);
  }, []);

  const handleDateClick = useCallback(
    (date) => {
      if (selMode === 'idle') {
        setSelStart(date);
        setSelEnd(null);
        setSelMode('selecting');
      } else if (isSameDay(date, selStart)) {
        setSelStart(null);
        setSelMode('idle');
      } else {
        setSelEnd(date);
        setSelMode('idle');
        setHoverDate(null);
        setConfettiActive(true);
        setTimeout(() => setConfettiActive(false), 2500);
      }
    },
    [selMode, selStart],
  );

  const handleDateHover = useCallback(
    (date) => {
      if (selMode === 'selecting') {
        setHoverDate(date);
      }
    },
    [selMode],
  );

  const clearSelection = useCallback(() => {
    setSelStart(null);
    setSelEnd(null);
    setSelMode('idle');
    setHoverDate(null);
  }, []);

  const fireConfetti = () => {
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 2500);
  };

  const selectThisWeek = useCallback(() => {
    setSelStart(startOfWeek(new Date(), { weekStartsOn: 1 }));
    setSelEnd(endOfWeek(new Date(), { weekStartsOn: 1 }));
    setSelMode('idle');
    fireConfetti();
  }, []);

  const selectThisMonth = useCallback(() => {
    setSelStart(startOfMonth(new Date()));
    setSelEnd(endOfMonth(new Date()));
    setSelMode('idle');
    fireConfetti();
  }, []);

  const selectNext7Days = useCallback(() => {
    const n = new Date();
    const e = new Date(n);
    e.setDate(e.getDate() + 6);
    setSelStart(n);
    setSelEnd(e);
    setSelMode('idle');
    fireConfetti();
  }, []);

  const selectWeekend = useCallback(() => {
    const e = endOfWeek(new Date(), { weekStartsOn: 1 });
    const s = new Date(e);
    s.setDate(e.getDate() - 1);
    setSelStart(s);
    setSelEnd(e);
    setSelMode('idle');
    fireConfetti();
  }, []);

  const saveNote = useCallback((key, text) => {
    setNotes((prev) => {
      const next = { ...prev, [key]: text };
      clearTimeout(noteSaveRef.current);
      noteSaveRef.current = setTimeout(() => saveToStorage(NOTES_KEY, next), 350);
      return next;
    });
  }, []);

  const getNote = useCallback((key) => notes[key] || '', [notes]);

  const setSticker = useCallback((dKey, emoji) => {
    setStickers((prev) => {
      const next = emoji
        ? { ...prev, [dKey]: emoji }
        : Object.fromEntries(Object.entries(prev).filter(([k]) => k !== dKey));
      saveToStorage(STICKER_KEY, next);
      return next;
    });
    setShowStickerPicker(null);
  }, []);

  const exportNotes = useCallback(() => {
    const lines = Object.entries(notes)
      .filter(([, v]) => v.trim())
      .map(([k, v]) => `[${k}]\n${v}`)
      .join('\n\n---\n\n');
    if (!lines) {
      return;
    }
    const blob = new Blob([lines], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `calendar-notes-${format(new Date(), 'yyyy-MM-dd')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [notes]);

  const printCalendar = useCallback(() => window.print(), []);

  const cycleTheme = useCallback(() => {
    setThemePref((prev) => {
      const next = prev === 'light' ? 'dark' : prev === 'dark' ? 'auto' : 'light';
      saveToStorage(THEME_KEY, next);
      return next;
    });
  }, []);

  useEffect(() => {
    function apply(pref) {
      const dark = pref === 'auto' ? window.matchMedia('(prefers-color-scheme: dark)').matches : pref === 'dark';
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    }
    apply(themePref);
    if (themePref === 'auto') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const h = () => apply('auto');
      mq.addEventListener('change', h);
      return () => mq.removeEventListener('change', h);
    }
    return undefined;
  }, [themePref]);

  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--accent', monthTheme.accent);
    r.setProperty('--accent-light', monthTheme.accentLight);
    r.setProperty('--accent-medium', monthTheme.accentMedium);
  }, [monthTheme]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('start');
    const e = params.get('end');
    if (s && e) {
      try {
        const start = new Date(`${s}T00:00:00`);
        const end = new Date(`${e}T00:00:00`);
        if (!Number.isNaN(start.valueOf()) && !Number.isNaN(end.valueOf())) {
          setSelStart(start);
          setSelEnd(end);
          setCurrentDate(start);
        }
      } catch {}
    }
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (selStart && selEnd) {
      url.searchParams.set('start', dateKey(selStart));
      url.searchParams.set('end', dateKey(selEnd));
    } else {
      url.searchParams.delete('start');
      url.searchParams.delete('end');
    }
    window.history.replaceState({}, '', url.toString());
  }, [selStart, selEnd]);

  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') {
        return;
      }
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goToPrev();
          break;
        case 'ArrowRight':
          e.preventDefault();
          goToNext();
          break;
        case 'Escape':
          clearSelection();
          setShowYearModal(false);
          setShowKeyboard(false);
          break;
        case 't':
        case 'T':
          goToToday();
          break;
        case 'y':
        case 'Y':
          setShowYearModal((v) => !v);
          break;
        case 'd':
        case 'D':
          cycleTheme();
          break;
        case 'p':
        case 'P':
          printCalendar();
          break;
        case 'w':
        case 'W':
          setShowWeekNums((v) => !v);
          break;
        case '?':
          setShowKeyboard((v) => !v);
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goToPrev, goToNext, goToToday, clearSelection, cycleTheme, printCalendar]);

  useEffect(() => {
    return () => {
      clearTimeout(slideRef.current);
      clearTimeout(noteSaveRef.current);
    };
  }, []);

  return {
    currentDate,
    slideDir,
    selStart,
    selEnd,
    selMode,
    hoverDate,
    notes,
    stickers,
    themePref,
    showWeekNums,
    showYearModal,
    showKeyboard,
    showStickerPicker,
    confettiActive,
    monthTheme,
    daysInGrid,
    selectionSummary,
    monthName,
    yearStr,
    curMonthKey,
    rangeNoteKey,
    nextHoliday,
    goToPrev,
    goToNext,
    goToToday,
    goToMonth,
    handleDateClick,
    handleDateHover,
    clearSelection,
    selectThisWeek,
    selectThisMonth,
    selectNext7Days,
    selectWeekend,
    saveNote,
    getNote,
    setSticker,
    setShowStickerPicker,
    exportNotes,
    printCalendar,
    cycleTheme,
    setShowWeekNums,
    setShowYearModal,
    setShowKeyboard,
  };
}
