// City ke naam se milti julti locations dhoondna
export async function findCities(query, signal) {
  // "Paris, France" jaisi search: comma ke baad wala hissa filter hai
  const [name, ...rest] = query.split(',').map((part) => part.trim());
  const filter = rest.join(' ').toLowerCase();
  const params = new URLSearchParams({ name, count: filter ? 100 : 10 });
  const response = await fetch('https://geocoding-api.open-meteo.com/v1/search?' + params, { signal });
  if (!response.ok) throw new Error(response.status);

  const results = (await response.json()).results || [];

  // region se same naam wali cities alag pehchani jati hain
  // API ke jawab ko apni simple shakal mein badalna.
  return results
    .filter((hit) => Number.isFinite(hit.latitude) && Number.isFinite(hit.longitude) && `${hit.admin1 || ''} ${hit.country || ''} ${hit.country_code || ''}`.toLowerCase().includes(filter))
    .slice(0, 10)
    .map((hit) => ({
    name: hit.name,
    region: hit.admin1 || '',
    country: hit.country || '',
    code: hit.country_code || '',
    lat: hit.latitude,
    lon: hit.longitude,
  }));
}
