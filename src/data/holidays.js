export const HOLIDAYS = {
  '2025-01-14': 'Makar Sankranti',
  '2025-01-23': 'Netaji Subhas Chandra Bose Jayanti',
  '2025-01-26': 'Republic Day',
  '2025-02-02': 'Basant Panchami',
  '2025-02-19': 'Chhatrapati Shivaji Maharaj Jayanti',
  '2025-02-26': 'Maha Shivratri',
  '2025-03-14': 'Holi',
  '2025-03-30': 'Ram Navami',
  '2025-03-31': 'Id-ul-Fitr (Eid)',
  '2025-04-10': 'Mahavir Jayanti',
  '2025-04-14': 'Dr. Ambedkar Jayanti',
  '2025-04-18': 'Good Friday',
  '2025-05-01': 'Maharashtra Day / Labour Day',
  '2025-05-12': 'Buddha Purnima',
  '2025-06-07': 'Id-ul-Zuha (Bakrid)',
  '2025-07-06': 'Muharram',
  '2025-08-09': 'Naga Panchami',
  '2025-08-15': 'Independence Day',
  '2025-08-16': 'Janmashtami',
  '2025-08-27': 'Ganesh Chaturthi',
  '2025-09-05': 'Milad-un-Nabi',
  '2025-10-02': 'Gandhi Jayanti',
  '2025-10-12': 'Dussehra',
  '2025-10-20': 'Diwali',
  '2025-10-22': 'Govardhan Puja',
  '2025-10-23': 'Bhai Dooj',
  '2025-11-05': 'Guru Nanak Jayanti',
  '2025-11-15': 'Birsa Munda Jayanti',
  '2025-12-25': 'Christmas Day',
  '2026-01-14': 'Makar Sankranti',
  '2026-01-26': 'Republic Day',
  '2026-02-15': 'Maha Shivratri',
  '2026-03-03': 'Holi',
  '2026-03-20': 'Id-ul-Fitr (Eid)',
  '2026-03-26': 'Ram Navami',
  '2026-03-29': 'Mahavir Jayanti',
  '2026-04-03': 'Good Friday',
  '2026-04-14': 'Dr. Ambedkar Jayanti',
  '2026-05-01': 'Maharashtra Day / Labour Day',
  '2026-05-31': 'Buddha Purnima',
  '2026-06-27': 'Id-ul-Zuha (Bakrid)',
  '2026-07-17': 'Muharram',
  '2026-08-15': 'Independence Day',
  '2026-08-23': 'Janmashtami',
  '2026-09-15': 'Ganesh Chaturthi',
  '2026-09-25': 'Milad-un-Nabi',
  '2026-10-02': 'Gandhi Jayanti',
  '2026-10-01': 'Navratri Begins',
  '2026-10-19': 'Dussehra',
  '2026-11-08': 'Diwali',
  '2026-11-24': 'Guru Nanak Jayanti',
  '2026-12-25': 'Christmas Day',
};

export function getHoliday(date) {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;
  return HOLIDAYS[key] ?? null;
}

export function getNextHoliday(fromDate) {
  const today = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const upcoming = Object.entries(HOLIDAYS)
    .map(([dateStr, name]) => {
      const [y, m, d] = dateStr.split('-').map(Number);
      return { name, date: new Date(y, m - 1, d) };
    })
    .filter(({ date }) => date >= today)
    .sort((a, b) => a.date - b.date);
  if (!upcoming.length) {
    return null;
  }
  const { name, date } = upcoming[0];
  const daysAway = Math.round((date - today) / 86400000);
  return { name, date, daysAway };
}
