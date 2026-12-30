// Client-side fetch: timeout + retry. Live par ek request atak jaaye to
// skeleton hamesha ke liye na ghoome — 8s mein cancel karke dobara try.
export async function fetchJson(url, { timeoutMs = 8000, retries = 2 } = {}) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (i < retries) await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
  }
  throw lastErr;
}
