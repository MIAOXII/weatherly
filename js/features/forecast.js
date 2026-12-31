// 7 din ka forecast
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { temp, time, dayName, wind, rain, percent } from '../utils/format.js';
import { describe } from '../utils/weather-codes.js';

// 7 din ke buttons aur chune hue din ki detail.
export function renderForecast() {
  const d = state.data.daily;
  const i = state.selectedDay;

  $('days').innerHTML = d.time
    .map((day, n) => `
      <button type="button" data-day="${n}" class="${n === i ? 'on' : ''}" aria-pressed="${n === i}">
        ${dayName(day)}
        <span>${describe(d.weather_code[n])[0]}</span>
        <b>${temp(d.temperature_2m_max[n])}</b>
        ${temp(d.temperature_2m_min[n])}
      </button>`)
    .join('');

  // Chune hue din ki detail
  $('dayInfo').innerHTML = `
    <b>${dayName(d.time[i])}, ${d.time[i]}</b><br>
    ${describe(d.weather_code[i])[1]} · Rain chance ${percent(d.precipitation_probability_max[i])}, amount ${rain(d.precipitation_sum[i])}<br>
    Max wind ${wind(d.wind_speed_10m_max[i])} · UV ${d.uv_index_max[i] ?? '—'}<br>
    High ${temp(d.temperature_2m_max[i])}, low ${temp(d.temperature_2m_min[i])}<br>
    Sunrise ${time(d.sunrise[i])} · Sunset ${time(d.sunset[i])}`;
}

// Kisi din par click
export function initForecast() {
  $('days')?.addEventListener('click', (e) => {
    const button = e.target.closest('[data-day]');
    if (!button) return;
    state.selectedDay = Number(button.dataset.day);
    renderForecast();
  });
}
