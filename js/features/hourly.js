// 24 ghante ke temperature bars
import { $ } from '../utils/dom.js';
import { temp, time, percent } from '../utils/format.js';
import { describe } from '../utils/weather-codes.js';
import { nextHours } from './hours.js';

export function renderHourly() {
  const hours = nextHours();
  const temps = hours.map((h) => h.temp);
  const min = Math.min(...temps);
  const span = Math.max(...temps) - min || 1;

  $('bars').innerHTML = hours
    .map((h, i) => `
      <div class="bar">
        <b>${temp(h.temp)}</b>
        <i style="height:${15 + ((h.temp - min) / span) * 60}px"></i>
        <span>${describe(h.code, h.day)[0]}</span>
        <small>${describe(h.code, h.day)[1]}</small>
        <small>💧 ${percent(h.rain)}</small>
        ${i ? time(h.time) : 'Now'}
      </div>`)
    .join('');
}
