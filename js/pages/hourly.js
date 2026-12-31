// hourly page: sirf is page ke features
import { startApp } from '../app.js';
import { renderHourly } from '../features/hourly.js';
import { renderTrend } from '../features/trend.js';
import { renderTimeline } from '../features/timeline.js';

startApp([renderHourly, renderTrend, renderTimeline]);
