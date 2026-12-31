// Open-Meteo se live weather lana (API key nahi chahiye)
export async function fetchWeather(city, signal) {
  // latitude/longitude se city pehchani jati hai.
  // timezone auto = time usi city ka aata hai.
  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    timezone: 'auto',
    forecast_days: 7,
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover,precipitation,pressure_msl,visibility,uv_index',
    hourly: 'temperature_2m,weather_code,precipitation_probability,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,daylight_duration',
  });

  // no-store: purana saved jawab nahi, har dafa naya data
  const response = await fetch('https://api.open-meteo.com/v1/forecast?' + params, { cache: 'no-store', signal });
  if (!response.ok) throw new Error(response.status);
  const data = await response.json();
  if (!data.current || !Array.isArray(data.hourly?.time) || !Array.isArray(data.daily?.time) || !data.daily.time.length) throw new Error('bad data');
  if (!Number.isFinite(data.current.temperature_2m) || !data.hourly.time.length) throw new Error('bad data');
  return data;
}
