// Data ko screen par dikhane wale functions
import { state } from '../state.js';

// Temperature, Celsius ya Fahrenheit mein
export const temp = (c) =>
  c == null ? '—' : Math.round(state.unit === 'C' ? c : (c * 9) / 5 + 32) + '°';

// Date text se sirf time (HH:MM)
// API ka local time -> 12-hour (timezone nahi badalta)
export const time = (text) => {
  if (!text) return '—';
  const [h, m] = text.slice(11, 16).split(':');
  return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`;
};

// Din ka chota naam, jaise Mon
export const dayName = (date) =>
  new Date(date + 'T12:00').toLocaleDateString('en', { weekday: 'short' });

// Hawa ki speed
export const wind = (kmh) =>
  kmh == null ? '—' : state.unit === 'C' ? `${Math.round(kmh)} km/h` : `${Math.round(kmh / 1.609)} mph`;

// Visibility meters se km ya miles
export const distance = (m) => {
  if (m == null) return '—';
  return state.unit === 'C' ? `${(m / 1000).toFixed(1)} km` : `${(m / 1609).toFixed(1)} mi`;
};

// Chote stat boxes ka HTML
export const stats = (list) =>
  list.map(([value, label]) => `<div><b>${value}</b>${label}</div>`).join('');

// Degrees se simt (N, NE...)
export const compass = (deg) =>
  deg == null ? '' : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8];

export const rain = (mm) =>
  mm == null ? '—' : state.unit === 'C' ? `${mm.toFixed(1)} mm` : `${(mm / 25.4).toFixed(2)} in`;

export const percent = (n) => (n == null ? '—' : Math.round(n) + '%');
