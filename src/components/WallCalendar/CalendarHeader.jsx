import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import SelectionBadge from './SelectionBadge';
import styles from './CalendarHeader.module.css';

const WEATHER_ICONS = ['☃️', '❄️', '🌱', '🌸', '☀️', '⛈️', '🌧️', '🌤️', '🍂', '🍁', '🌫️', '🎄'];

export default function CalendarHeader({
  monthTheme,
  monthName,
  yearStr,
  selectionSummary,
  onClearSelection,
  themePref,
  onCycleTheme,
  onPrev,
  onNext,
  onToday,
}) {
  const [imgSrc, setImgSrc] = useState(monthTheme.image);
  const [prevSrc, setPrevSrc] = useState(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (monthTheme.image === imgSrc) {
      return;
    }
    setPrevSrc(imgSrc);
    setFading(true);
    const t = setTimeout(() => {
      setImgSrc(monthTheme.image);
      setFading(false);
      setPrevSrc(null);
    }, 380);
    return () => clearTimeout(t);
  }, [monthTheme.image]);

  return (
    <header className={styles.header}>
      {prevSrc && <img src={prevSrc} alt="" className={`${styles.image} ${styles.imageOut}`} aria-hidden="true" />}
      <img
        src={imgSrc}
        alt={monthTheme.imageAlt}
        className={`${styles.image} ${fading ? styles.imageIn : styles.imageVisible}`}
        loading="eager"
      />
      <div className={styles.geometricOverlay} aria-hidden="true" />
      <div className={styles.monthLabel}>
        <span className={styles.yearText}>{yearStr}</span>
        <span className={styles.monthText}>{monthName}</span>
      </div>
      <div className={styles.weatherBadge} aria-label={`Weather: ${monthTheme.weather}`}>
        <span className={styles.weatherIcon}>{WEATHER_ICONS[monthTheme.month] ?? '🌤️'}</span>
        <span className={styles.weatherText}>{monthTheme.weather}</span>
      </div>
      {selectionSummary && <SelectionBadge summary={selectionSummary} onClear={onClearSelection} inside />}
      <ThemeToggle themePref={themePref} onCycle={onCycleTheme} />
      <nav className={styles.navRow} aria-label="Month navigation">
        <button className={styles.navBtn} onClick={onPrev} aria-label="Previous month">
          ‹
        </button>
        <button className={`${styles.navBtn} ${styles.todayBtn}`} onClick={onToday} aria-label="Go to today">
          Today
        </button>
        <button className={styles.navBtn} onClick={onNext} aria-label="Next month">
          ›
        </button>
      </nav>
    </header>
  );
}
