/** Fetch a text asset with a timeout and a few retries, so one network hiccup does not break the intro. */
export async function fetchText(url: string, retries = 2, timeoutMs = 3000): Promise<string> {
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!response.ok) throw new Error(`${url} responded ${response.status}`);
      return await response.text();
    } catch (error) {
      if (attempt >= retries) throw error;
      await new Promise((done) => setTimeout(done, 300 * (attempt + 1)));
    }
  }
}
