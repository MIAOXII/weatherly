// Favourite cities: list, save aur remove
import { state } from '../state.js';
import { $, escapeHtml } from '../utils/dom.js';
import { save } from '../utils/storage.js';

// Do cities same hain ya nahi (location se bhi check)
const same = (a, b) => a.name === b.name && a.country === b.country &&
  Math.abs(a.lat - b.lat) < 0.1 && Math.abs(a.lon - b.lon) < 0.1;

export const isSaved = (city) => state.favs.some((f) => same(f, city));

export function renderFavourites() {
  // Header ke 3 quick buttons
  $('chips').innerHTML = state.favs
    .slice(0, 3)
    .map((f, i) => `<button type="button" data-go="${i}" class="${same(f, state.city) ? 'on' : ''}">${escapeHtml(f.name)}</button>`)
    .join('');

  // Poori list har page par nahi hoti
  if (!$('list')) return;

  $('list').innerHTML = state.favs.length
    ? state.favs
        .map((f, i) => `
          <li class="${same(f, state.city) ? 'on' : ''}">
            📍
            <button class="go" data-go="${i}">${escapeHtml(f.name)}<br><small>${escapeHtml([f.region, f.country].filter(Boolean).join(', '))}</small></button>
            <button class="del" data-del="${i}" aria-label="Remove ${escapeHtml(f.name)}">×</button>
          </li>`)
        .join('')
    : '<li>No favourites yet. Search a city and press Save.</li>';
}

// onSelect: city chunne par, onChange: list badalne par
// Favourite kholna, hatana aur save karna (localStorage).
export function initFavourites(onSelect, onChange) {
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    const del = e.target.closest('[data-del]');

    if (go) onSelect(state.favs[Number(go.dataset.go)]);

    if (del) {
      state.favs.splice(Number(del.dataset.del), 1);
      save('favs', state.favs);
      onChange();
    }
  });

  // Save / Saved button
  $('fav')?.addEventListener('click', () => {
    const index = state.favs.findIndex((f) => same(f, state.city));
    if (index < 0) state.favs.push(state.city);
    else state.favs.splice(index, 1);
    save('favs', state.favs);
    onChange();
  });
}
