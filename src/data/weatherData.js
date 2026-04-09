// Weather data by month - Indian climate (mock data, no API)

const WEATHER_DATA = {
  // January - Winter, cool and dry
  1: {
    icon: '❄️',
    temp: '12°C',
    season: 'Winter',
    description: 'Cool & Pleasant',
  },
  // February - Late winter, warming up
  2: {
    icon: '🌤️',
    temp: '18°C',
    season: 'Late Winter',
    description: 'Mild & Sunny',
  },
  // March - Spring begins
  3: {
    icon: '🌸',
    temp: '25°C',
    season: 'Spring',
    description: 'Warm & Blooming',
  },
  // April - Hot spring
  4: {
    icon: '☀️',
    temp: '32°C',
    season: 'Spring',
    description: 'Hot & Dry',
  },
  // May - Peak summer
  5: {
    icon: '🔥',
    temp: '38°C',
    season: 'Summer',
    description: 'Very Hot',
  },
  // June - Monsoon begins
  6: {
    icon: '🌧️',
    temp: '34°C',
    season: 'Monsoon',
    description: 'Hot & Humid',
  },
  // July - Peak monsoon
  7: {
    icon: '⛈️',
    temp: '30°C',
    season: 'Monsoon',
    description: 'Heavy Rains',
  },
  // August - Monsoon continues
  8: {
    icon: '🌧️',
    temp: '29°C',
    season: 'Monsoon',
    description: 'Rainy Season',
  },
  // September - Monsoon retreating
  9: {
    icon: '🌦️',
    temp: '28°C',
    season: 'Post-Monsoon',
    description: 'Clearing Skies',
  },
  // October - Autumn begins
  10: {
    icon: '🍂',
    temp: '26°C',
    season: 'Autumn',
    description: 'Pleasant & Cool',
  },
  // November - Late autumn
  11: {
    icon: '🌫️',
    temp: '20°C',
    season: 'Autumn',
    description: 'Cool & Misty',
  },
  // December - Winter
  12: {
    icon: '❄️',
    temp: '14°C',
    season: 'Winter',
    description: 'Cold & Clear',
  },
};

/**
 * Get weather info for a month
 * @param {number} month - 1-12
 * @returns {{ icon: string, temp: string, season: string, description: string }}
 */
export function getWeatherForMonth(month) {
  return WEATHER_DATA[month] || WEATHER_DATA[1];
}

/**
 * Get formatted weather string for display
 * @param {number} month - 1-12
 * @returns {string}
 */
export function getWeatherDisplay(month) {
  const w = getWeatherForMonth(month);
  return `${w.icon} ${w.temp} · ${w.season}`;
}

/**
 * Get season for particles
 * @param {number} month - 1-12
 * @returns {'winter' | 'spring' | 'monsoon' | 'autumn'}
 */
export function getSeasonType(month) {
  if (month === 12 || month === 1 || month === 2) return 'winter';
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 9) return 'monsoon';
  return 'autumn'; // 10, 11
}

export default WEATHER_DATA;
