// Moon phases for 2025-2027
// 🌑 New Moon, 🌒 Waxing Crescent, 🌓 First Quarter, 🌔 Waxing Gibbous
// 🌕 Full Moon, 🌖 Waning Gibbous, 🌗 Last Quarter, 🌘 Waning Crescent

const MOON_PHASES = {
  // 2025
  '2025-01-06': 'first', '2025-01-13': 'full', '2025-01-21': 'last', '2025-01-29': 'new',
  '2025-02-05': 'first', '2025-02-12': 'full', '2025-02-20': 'last', '2025-02-28': 'new',
  '2025-03-06': 'first', '2025-03-14': 'full', '2025-03-22': 'last', '2025-03-29': 'new',
  '2025-04-05': 'first', '2025-04-13': 'full', '2025-04-21': 'last', '2025-04-27': 'new',
  '2025-05-04': 'first', '2025-05-12': 'full', '2025-05-20': 'last', '2025-05-26': 'new',
  '2025-06-03': 'first', '2025-06-11': 'full', '2025-06-18': 'last', '2025-06-25': 'new',
  '2025-07-02': 'first', '2025-07-10': 'full', '2025-07-18': 'last', '2025-07-24': 'new',
  '2025-08-01': 'first', '2025-08-09': 'full', '2025-08-16': 'last', '2025-08-23': 'new',
  '2025-08-31': 'first', '2025-09-07': 'full', '2025-09-14': 'last', '2025-09-21': 'new',
  '2025-09-29': 'first', '2025-10-06': 'full', '2025-10-13': 'last', '2025-10-21': 'new',
  '2025-10-29': 'first', '2025-11-05': 'full', '2025-11-12': 'last', '2025-11-20': 'new',
  '2025-11-28': 'first', '2025-12-04': 'full', '2025-12-11': 'last', '2025-12-19': 'new',
  '2025-12-27': 'first',
  
  // 2026
  '2026-01-03': 'full', '2026-01-10': 'last', '2026-01-18': 'new', '2026-01-25': 'first',
  '2026-02-01': 'full', '2026-02-09': 'last', '2026-02-17': 'new', '2026-02-24': 'first',
  '2026-03-03': 'full', '2026-03-11': 'last', '2026-03-19': 'new', '2026-03-26': 'first',
  '2026-04-02': 'full', '2026-04-10': 'last', '2026-04-17': 'new', '2026-04-24': 'first',
  '2026-05-01': 'full', '2026-05-09': 'last', '2026-05-16': 'new', '2026-05-24': 'first',
  '2026-05-31': 'full', '2026-06-08': 'last', '2026-06-15': 'new', '2026-06-22': 'first',
  '2026-06-29': 'full', '2026-07-07': 'last', '2026-07-14': 'new', '2026-07-22': 'first',
  '2026-07-29': 'full', '2026-08-06': 'last', '2026-08-12': 'new', '2026-08-20': 'first',
  '2026-08-28': 'full', '2026-09-04': 'last', '2026-09-11': 'new', '2026-09-18': 'first',
  '2026-09-26': 'full', '2026-10-04': 'last', '2026-10-10': 'new', '2026-10-18': 'first',
  '2026-10-26': 'full', '2026-11-02': 'last', '2026-11-09': 'new', '2026-11-17': 'first',
  '2026-11-24': 'full', '2026-12-02': 'last', '2026-12-09': 'new', '2026-12-16': 'first',
  '2026-12-24': 'full', '2026-12-31': 'last',
  
  // 2027
  '2027-01-07': 'new', '2027-01-15': 'first', '2027-01-22': 'full', '2027-01-30': 'last',
  '2027-02-06': 'new', '2027-02-13': 'first', '2027-02-20': 'full', '2027-02-28': 'last',
  '2027-03-08': 'new', '2027-03-15': 'first', '2027-03-22': 'full', '2027-03-30': 'last',
  '2027-04-06': 'new', '2027-04-14': 'first', '2027-04-20': 'full', '2027-04-28': 'last',
  '2027-05-06': 'new', '2027-05-13': 'first', '2027-05-20': 'full', '2027-05-28': 'last',
  '2027-06-04': 'new', '2027-06-11': 'first', '2027-06-18': 'full', '2027-06-26': 'last',
  '2027-07-04': 'new', '2027-07-11': 'first', '2027-07-18': 'full', '2027-07-26': 'last',
  '2027-08-02': 'new', '2027-08-09': 'first', '2027-08-17': 'full', '2027-08-24': 'last',
  '2027-09-01': 'new', '2027-09-07': 'first', '2027-09-15': 'full', '2027-09-23': 'last',
  '2027-09-30': 'new', '2027-10-07': 'first', '2027-10-15': 'full', '2027-10-23': 'last',
  '2027-10-30': 'new', '2027-11-06': 'first', '2027-11-13': 'full', '2027-11-21': 'last',
  '2027-11-29': 'new', '2027-12-05': 'first', '2027-12-13': 'full', '2027-12-20': 'last',
  '2027-12-28': 'new',
};

// SVG paths for moon phases
export const MOON_ICONS = {
  new: (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" opacity="0.4">
      <circle cx="4" cy="4" r="3.5" fill="none" stroke="currentColor" strokeWidth="0.5"/>
    </svg>
  ),
  first: (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" opacity="0.4">
      <path d="M4 0.5 A3.5 3.5 0 0 1 4 7.5 A1.75 3.5 0 0 0 4 0.5"/>
    </svg>
  ),
  full: (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" opacity="0.4">
      <circle cx="4" cy="4" r="3.5"/>
    </svg>
  ),
  last: (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" opacity="0.4">
      <path d="M4 0.5 A3.5 3.5 0 0 0 4 7.5 A1.75 3.5 0 0 1 4 0.5"/>
    </svg>
  ),
};

// Descriptive names
export const MOON_NAMES = {
  new: 'New Moon',
  first: 'First Quarter',
  full: 'Full Moon',
  last: 'Last Quarter',
};

/**
 * Get moon phase for a date
 * @param {Date|string} date 
 * @returns {{ phase: string, icon: JSX.Element, name: string } | null}
 */
export function getMoonPhase(date) {
  const key = typeof date === 'string' 
    ? date 
    : date.toISOString().slice(0, 10);
  
  const phase = MOON_PHASES[key];
  if (!phase) return null;
  
  return {
    phase,
    icon: MOON_ICONS[phase],
    name: MOON_NAMES[phase],
  };
}

export default MOON_PHASES;
