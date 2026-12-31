// Abhi ka weather aur greeting
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { temp } from '../utils/format.js';
import { describe } from '../utils/weather-codes.js';
import { isSaved } from './favourites.js';

// City ke time ke hisaab se greeting
function greeting(hour) {
  if (hour < 5 || hour >= 21) return 'Good night!';
  if (hour < 12) return 'Good morning!';
  if (hour < 17) return 'Good afternoon!';
  return 'Good evening!';
}

// Bara weather card aur greeting.
export function renderCurrent() {
  const { current, daily } = state.data;
  const { city } = state;
  const [icon, text] = describe(current.weather_code, current.is_day);

  // Greeting sirf dashboard par hai
  if ($('greet')) {
    $('greet').textContent = greeting(Number(current.time.slice(11, 13)));
    $('summary').textContent =
      `${text} in ${city.name}. ${daily.precipitation_probability_max[0] ?? 0}% chance of rain today.`;
  }

  $('place').textContent = `📍 ${city.name}${city.country ? ', ' + city.country : ''}`;
  $('temp').textContent = temp(current.temperature_2m);
  $('cond').textContent = text;
  $('feels').textContent = `Feels like ${temp(current.apparent_temperature)}`;
  $('hilo').textContent = `High ${temp(daily.temperature_2m_max[0])} · Low ${temp(daily.temperature_2m_min[0])}`;
  $('icon').textContent = icon;
  $('fav').textContent = isSaved(city) ? '♥ Saved' : '♡ Save';
}
