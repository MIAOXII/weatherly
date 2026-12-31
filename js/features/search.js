// City search: likhte hi suggestions
import { $, escapeHtml } from '../utils/dom.js';
import { findCities } from '../services/geocoding-api.js';

// SEARCH: 2 harf likhte hi suggestions aati hain.
export function initSearch(onSelect) {
  const input = $('q');
  const list = document.createElement('ul');
  list.className = 'list results';
  list.id = 'city-results';
  list.setAttribute('role', 'listbox');
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('aria-expanded', 'false');
  list.hidden = true;
  $('search').append(list);

  const cache = new Map(); // dobara wahi request na jaye
  let cities = [];
  let active = -1;
  let timer;
  let controller;

  // Dropdown band karo aur chalta hua kaam rok do.
  function close() {
    clearTimeout(timer);
    controller?.abort();
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    cities = [];
    active = -1;
  }

  function message(text) {
    list.innerHTML = `<li class="note">${escapeHtml(text)}</li>`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  // City chunne par uska weather load hota hai.
  function choose(city) {
    close();
    input.value = '';
    onSelect(city);
  }

  // Suggestions ki list screen par banata hai.
  function draw() {
    list.innerHTML = cities
      .map((c, i) => `
        <li><button id="city-option-${i}" type="button" role="option" aria-selected="${i === active}" class="go" data-result="${i}">
          ${escapeHtml(c.name)}<br>
          <small>${escapeHtml([c.region, c.country, c.code].filter(Boolean).join(', '))}</small>
        </button></li>`)
      .join('');
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    if (active >= 0) input.setAttribute('aria-activedescendant', `city-option-${active}`);
    else input.removeAttribute('aria-activedescendant');
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }

  // API se cities mangwata hai (10 second limit).
  async function search(query) {
    controller?.abort(); // purani request cancel
    controller = new AbortController();
    const { signal } = controller;
    const timeout = setTimeout(() => {
      controller.abort();
      message('Search timed out. Try again.');
    }, 10000);
    message('Searching...');
    try {
      const found = cache.get(query) || (await findCities(query, signal));
      if (signal.aborted) return;
      cache.set(query, found);
      cities = found;
      active = -1;
      if (found.length) draw();
      else message(`No city found for "${query}".`);
    } catch {
      if (!signal.aborted) message('City search failed. Check your internet and try again.');
    } finally {
      clearTimeout(timeout);
    }
  }

  // Debounce: typing rukne ke 300ms baad hi request jati hai.
  input.addEventListener('input', () => {
    close();
    const query = input.value.trim();
    if (query.length >= 2) timer = setTimeout(() => search(query), 300);
  });

  // Keyboard: Arrow Up/Down se chunein, Escape se band.
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return close();
    if (e.key === 'Enter' && cities.length && active >= 0) { e.preventDefault(); return choose(cities[active]); }
    if (!cities.length || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === 'ArrowDown' ? 1 : -1;
    active = active < 0 && step < 0 ? cities.length - 1 : (active + step + cities.length) % cities.length;
    draw();
  });

  // Enter: chuni hui (ya pehli) suggestion kholta hai.
  $('search').addEventListener('submit', (e) => {
    e.preventDefault();
    if (cities.length) return choose(cities[Math.max(active, 0)]);
    const query = input.value.trim();
    clearTimeout(timer);
    if (query.length >= 2) search(query);
  });

  list.addEventListener('click', (e) => {
    const button = e.target.closest('[data-result]');
    if (button) { choose(cities[Number(button.dataset.result)]); input.focus(); }
  });

  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('#search')) close();
  });
}
