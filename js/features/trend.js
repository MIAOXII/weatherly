// Temperature ka average, min, max aur line chart
import { $ } from '../utils/dom.js';
import { temp, time, stats } from '../utils/format.js';
import { nextHours } from './hours.js';

export function renderTrend() {
  const hours = nextHours();
  const temps = hours.map((h) => h.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const span = max - min || 1;
  const average = temps.reduce((a, b) => a + b, 0) / temps.length;

  $('trendStats').innerHTML = stats([
    [temp(average), 'Average'],
    [temp(min), 'Minimum'],
    [temp(max), 'Maximum'],
  ]);

  // Har temperature ko chart ke x, y point mein badalna
  const points = temps.map((t, i) => [
    10 + (i * 380) / (temps.length - 1 || 1),
    95 - ((t - min) / span) * 75,
  ]);

  // Har 4 ghante baad time label
  const labels = hours
    .map((h, i) => (i % 4 ? '' : `<text x="${points[i][0]}" y="122" text-anchor="${i ? 'middle' : 'start'}">${time(h.time)}</text>`))
    .join('');

  $('line').innerHTML = `
    <polyline points="${points.join(' ')}" fill="none" stroke="#171512" stroke-width="2" />
    <circle cx="${points[0][0]}" cy="${points[0][1]}" r="5" fill="#171512" />
    ${labels}`;
}
