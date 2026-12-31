// Light aur dark theme
import { $ } from '../utils/dom.js';
import { load, save } from '../utils/storage.js';

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').textContent = dark ? '◐ Light theme' : '◐ Dark theme';
  $('theme').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  save('dark', dark);
}

export function initTheme() {
  setTheme(load('dark', false));
  $('theme').addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme !== 'dark');
  });
}
