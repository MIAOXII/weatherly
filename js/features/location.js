// "My location" button
import { $, showStatus } from '../utils/dom.js';

export function initLocation(onSelect) {
  $('locate').addEventListener('click', () => {
    if (!navigator.geolocation) return showStatus('Is browser mein location support nahi.');

    showStatus('Getting your location...');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => onSelect({ name: 'Your location', country: '', lat: coords.latitude, lon: coords.longitude }),
      (error) => showStatus({
        1: 'Location permission denied. Allow it in browser settings.',
        3: 'Location request timed out. Try again.',
      }[error.code] || 'Location is unavailable right now.'),
      { timeout: 10000, maximumAge: 300000 }
    );
  });
}
