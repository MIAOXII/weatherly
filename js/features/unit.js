// Celsius aur Fahrenheit badalna
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { save } from '../utils/storage.js';

export function renderUnit() {
  $('unit').textContent = state.unit === 'C' ? '⇄ Unit: °C, km' : '⇄ Unit: °F, mi';
  $('unit').setAttribute('aria-label', state.unit === 'C' ? 'Switch to Fahrenheit and miles' : 'Switch to Celsius and kilometres');
}

export function initUnit(onChange) {
  $('unit').addEventListener('click', () => {
    state.unit = state.unit === 'C' ? 'F' : 'C';
    save('unit', state.unit);
    onChange();
  });
}
