// Poori app ka shared data yahan rehta hai
import { load } from './utils/storage.js';

// Pehli dafa ye cities favourites mein hongi
const defaultCities = [
  { name: 'Karachi', country: 'Pakistan', lat: 24.86, lon: 67.01 },
  { name: 'Lahore', country: 'Pakistan', lat: 31.55, lon: 74.34 },
  { name: 'Islamabad', country: 'Pakistan', lat: 33.68, lon: 73.05 },
];

const storedFavs = load('favs', defaultCities);
const favs = Array.isArray(storedFavs) ? storedFavs.filter((city) => city && typeof city.name === 'string' && Number.isFinite(Number(city.lat)) && Number.isFinite(Number(city.lon))) : defaultCities;

export const state = {
  unit: load('unit', 'C') === 'F' ? 'F' : 'C',                    // 'C' ya 'F'
  favs,                                       // saved cities
  city: (() => { const city = load('city', favs[0] || defaultCities[0]); return city && typeof city.name === 'string' && Number.isFinite(Number(city.lat)) && Number.isFinite(Number(city.lon)) ? city : defaultCities[0]; })(), // selected city
  data: null,                                 // API ka weather data
  selectedDay: 0,                             // 7-day mein chuna hua din
};
