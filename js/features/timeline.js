// Coming hours list, har 3 ghante baad
import { $ } from '../utils/dom.js';
import { temp, time } from '../utils/format.js';
import { describe } from '../utils/weather-codes.js';
import { nextHours } from './hours.js';

export function renderTimeline() {
  $('timeline').innerHTML = nextHours()
    .filter((_, i) => i % 3 === 0)
    .slice(0, 5)
    .map((h) => {
      const [icon, text] = describe(h.code, h.day);
      return `
        <li>
          ${time(h.time)}
          <div>${icon} <b>${temp(h.temp)}</b> · ${text}<br><small>${h.rain ?? '—'}% chance of rain</small></div>
        </li>`;
    })
    .join('');
}
