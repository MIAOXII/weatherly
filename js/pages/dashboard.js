// dashboard page: sirf is page ke features
import { startApp } from '../app.js';
import { renderCurrent } from '../features/current.js';
import { renderHourly } from '../features/hourly.js';
import { renderTrend } from '../features/trend.js';
import { renderDetails } from '../features/details.js';
import { renderForecast, initForecast } from '../features/forecast.js';
import { renderTimeline } from '../features/timeline.js';

initForecast();
startApp([renderCurrent, renderHourly, renderTrend, renderDetails, renderForecast, renderTimeline]);
