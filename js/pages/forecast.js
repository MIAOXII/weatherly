// forecast page: sirf is page ke features
import { startApp } from '../app.js';
import { renderForecast, initForecast } from '../features/forecast.js';

initForecast();
startApp([renderForecast]);
