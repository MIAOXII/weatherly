// details page: sirf is page ke features
import { startApp } from '../app.js';
import { renderCurrent } from '../features/current.js';
import { renderDetails } from '../features/details.js';

startApp([renderCurrent, renderDetails]);
