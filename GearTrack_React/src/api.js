// Matches the already-built Express/MySQL REST API from Milestones 3 and 4.
export const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5051/api').replace(/\/$/, '');

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
  } catch (_) {
    throw new Error('Cannot connect to GearTrack API. Start MAMP/MySQL and the Express server on port 5051.');
  }
  let body = null;
  const text = await response.text();
  if (text) {
    try { body = JSON.parse(text); }
    catch (_) { throw new Error('The API returned unexpected data.'); }
  }
  if (!response.ok) throw new Error(body?.message || `API request failed (HTTP ${response.status}).`);
  return body;
}

export const gearApi = {
  categories: () => request('/gear-categories'),
  items: ({ search = '', categoryId = '', available = '' } = {}) => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (categoryId !== '') params.set('categoryId', String(categoryId));
    if (available !== '') params.set('available', String(available));
    const query = params.toString();
    return request(`/gear-items${query ? `?${query}` : ''}`);
  },
  item: (id) => request(`/gear-items/${encodeURIComponent(id)}`),
  create: (data) => request('/gear-items', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/gear-items/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/gear-items/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
