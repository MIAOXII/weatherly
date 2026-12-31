// Humidity, wind, UV, pressure aur sunrise/sunset
import { state } from '../state.js';
import { $ } from '../utils/dom.js';
import { temp, time, wind, distance, stats, compass, rain, percent } from '../utils/format.js';

// UV number se simple mashwara
function uvAdvice(uv) {
  if (uv == null) return '—';
  if (uv >= 6) return 'High: use sunscreen';
  if (uv >= 3) return 'Moderate: seek shade at noon';
  return 'Low';
}

// Hawa, humidity, UV, pressure, sunrise wagaira.
export function renderDetails() {
  const { current, daily } = state.data;
  const uv = current.uv_index ?? daily.uv_index_max[0];
  const humidity = current.relative_humidity_2m + '%';
  const speed = wind(current.wind_speed_10m);
  const visibility = distance(current.visibility);

  $('air').innerHTML = stats([
    [humidity, 'Humidity'],
    [speed, 'Wind'],
    [visibility, 'Visibility'],
  ]);

  $('sun').innerHTML = stats([
    [time(daily.sunrise[0]), 'Sunrise'],
    [time(daily.sunset[0]), 'Sunset'],
    [uv == null ? '—' : Math.round(uv), 'UV index'],
  ]);

  const rows = [
    ['Pressure', current.pressure_msl == null ? '—' : Math.round(current.pressure_msl) + ' hPa'],
    ['Humidity', humidity],
    ['Wind', `${speed} ${compass(current.wind_direction_10m)}`],
    ['Wind gusts', wind(current.wind_gusts_10m)],
    ['Feels like', temp(current.apparent_temperature)],
    ['Cloud cover', percent(current.cloud_cover)],
    ['Precipitation', rain(current.precipitation)],
    ['Daylight', daily.daylight_duration[0] == null ? '—' : `${Math.floor(daily.daylight_duration[0] / 3600)} h ${Math.floor((daily.daylight_duration[0] % 3600) / 60)} min`],
    ['Visibility', visibility],
    ['UV advice', uvAdvice(uv)],
    ['Updated', `${current.time.slice(0, 10)}, ${time(current.time)}`],
    ['Local time', new Date().toLocaleTimeString('en-US', { timeZone: state.data.timezone, hour: 'numeric', minute: '2-digit', hour12: true })],
    ['Timezone', state.data.timezone],
  ];

  $('detail').innerHTML = '<dl>' + rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('') + '</dl>';
}
