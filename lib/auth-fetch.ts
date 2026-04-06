// Copy the .env.example to .env.local and fiill it in.
const API_BASE_URL = process.env.API_ENDPOINT || '';
const API_KEY = process.env.API_KEY || '';

/**
 * Fetch data from the external API
 * Requiring custom headers, must be server-side due to API Key.
 * Using /app/api/* as proxy to real API.
 */
export async function authFetch(path: string, options: any = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'x-api-key': API_KEY,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API failed: ${response.status}`);
  }

  return response.json();
}
