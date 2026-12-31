import { $ } from '../utils/dom.js';

export function initMenu() {
  const button = $('menu');
  const side = $('side');
  if (!button || !side) return;

  const close = () => {
    side.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  };

  button.setAttribute('aria-controls', 'side');
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    const open = !side.classList.contains('open');
    side.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    if (open) side.querySelector('a, button')?.focus();
  });
  side.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  document.addEventListener('click', (event) => {
    if (!side.contains(event.target) && !button.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && side.classList.contains('open')) {
      close();
      button.focus();
    }
  });
}
