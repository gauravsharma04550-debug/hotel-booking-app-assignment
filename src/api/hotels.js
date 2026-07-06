const BASE_URL = "https://demohotelsapi.pythonanywhere.com";

/**
 * Fetches the full hotel list from the Demo Hotels API.
 * The API returns all hotels in a single response under `data`.
 * Throws on network failure or a non-2xx response so callers
 * can surface a clear error state.
 */
export async function fetchHotels() {
  const response = await fetch(`${BASE_URL}/hotels/`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const payload = await response.json();

  if (!Array.isArray(payload?.data)) {
    throw new Error("Unexpected response shape from hotels API");
  }

  return payload.data;
}
