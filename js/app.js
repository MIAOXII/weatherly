// Har page ka common setup yahan hai
import { state } from './state.js';
import { $, showStatus } from './utils/dom.js';
import { save } from './utils/storage.js';
import { fetchWeather } from './services/weather-api.js';
import { initTheme } from './features/theme.js';
import { initUnit, renderUnit } from './features/unit.js';
import { initMenu } from './features/menu.js';
import { initSearch } from './features/search.js';
import { initLocation } from './features/location.js';
import { initFavourites, renderFavourites } from './features/favourites.js';

// sections: is page ke render functions
// APP KA DIMAAGH: har page yahi function chalata hai.
// sections = woh cheezein jo is page par dikhani hain.
export function startApp(sections = []) {
  let controller;
  let wanted = state.city; // Refresh isi city ko dobara try kare
  let loading;

  // Screen ko dobara banata hai (naya data ya unit badalne par).
  function render() {
    renderUnit();
    renderFavourites();
    if (state.data) sections.forEach((section) => section());
  }

  // City ka weather laata hai: purani request cancel,
  // 12 second ka time limit, phir screen update.
  async function loadCity(city = wanted, force = false) {
    if (!force && loading === city) return; // wahi request pehle se chal rahi hai
    controller?.abort();
    const mine = (controller = new AbortController());
    const timeout = setTimeout(() => mine.abort(), 12000);
    wanted = loading = city;
    showStatus(`Loading weather for ${city.name}...`);
    const refreshButton = $('refresh');
    if (refreshButton) { refreshButton.disabled = true; refreshButton.setAttribute('aria-busy', 'true'); }
    try {
      const data = await fetchWeather(city, mine.signal);
      // User ne is dauran doosri city chun li to yeh jawab phenk do.
      if (mine !== controller) return; // purani request ignore
      const selectedDay = city === state.city ? state.selectedDay : 0;
      Object.assign(state, { city, data, selectedDay });
      save('city', city);
      showStatus('');
      render();
    } catch (error) {
      if (mine !== controller) return;
      const reason = error.message === '429' ? 'Too many requests, wait a minute.' : 'Check your internet.';
      const old = state.data ? ` Still showing older data for ${state.city.name}.` : '';
      showStatus(`Could not load ${city.name}. ${reason}${old} Press Refresh to retry.`);
    } finally {
      clearTimeout(timeout);
      if (mine === controller) loading = null;
      if (mine === controller && refreshButton) { refreshButton.disabled = false; refreshButton.removeAttribute('aria-busy'); }
    }
  }

  initTheme();
  initUnit(render);
  initMenu();
  initSearch(loadCity);
  initLocation(loadCity);
  initFavourites(loadCity, render);
  $('refresh')?.addEventListener('click', () => loadCity(wanted, true));

  render();
  loadCity();

  // Har 10 minute baad naya data
  setInterval(() => { if (!document.hidden) loadCity(wanted, true); }, 10 * 60 * 1000);
}
