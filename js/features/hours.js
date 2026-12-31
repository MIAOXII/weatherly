// Abhi se agle 24 ghante ka data
import { state } from '../state.js';

export function nextHours() {
  const { current, hourly } = state.data;
  // Hourly list mein "abhi wala ghanta" dhoondo.
  const from = Math.max(0, hourly.time.findIndex((t) => t.startsWith(current.time.slice(0, 13))));

  const hours = hourly.time.slice(from, from + 24).map((t, i) => ({
    time: t,
    temp: hourly.temperature_2m[from + i],
    code: hourly.weather_code[from + i],
    rain: hourly.precipitation_probability[from + i],
    day: hourly.is_day[from + i],
  }));

  // "Now" wali value upar ke current weather jaisi honi chahiye
  if (hours.length) {
    Object.assign(hours[0], {
      temp: current.temperature_2m,
      code: current.weather_code,
      day: current.is_day,
    });
  }

  return hours;
}
