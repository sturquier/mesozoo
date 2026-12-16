// Generic PBDB client: the base URL and the response envelope. What each request means belongs to
// the entity that makes it.

const BASE_URL = 'https://paleobiodb.org/data1.2';

// Android's fetch has no timeout: a request that never answers would never fail, and the loader
// would never give way to the retry button. A normal load takes about a second.
const TIMEOUT_MS = 10_000;
const TIMEOUT_ERROR = 'TimeoutError';

type RawResponse<T> = { records?: T[] };

/**
 * The `records` of a PBDB response; throws on an HTTP error, a malformed body or after
 * `TIMEOUT_MS`. `signal` cancels the request early (TanStack Query's, on unmount).
 */
export async function getRecords<T>(path: string, signal: AbortSignal): Promise<T[]> {
  const controller = new AbortController();
  const abort = (): void => controller.abort();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    abort();
  }, TIMEOUT_MS);

  signal.addEventListener('abort', abort);

  try {
    const response = await fetch(`${BASE_URL}/${path}`, { signal: controller.signal });

    if (!response.ok) throw new Error(`PBDB request failed with HTTP ${response.status}`);
    const body = (await response.json()) as RawResponse<T>;

    if (!Array.isArray(body.records)) throw new Error('PBDB response without records');

    return body.records;
  } catch (error) {
    if (!timedOut) throw error;
    const timeout = new Error(`PBDB did not answer within ${TIMEOUT_MS} ms`);

    // A name rather than a subclass: React Native's Babel preset may compile classes, and
    // `instanceof` then fails on subclasses of Error.
    timeout.name = TIMEOUT_ERROR;
    throw timeout;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', abort);
  }
}

/** Whether a request failed because PBDB didn't answer within `TIMEOUT_MS`. */
export function isTimeout(error: unknown): boolean {
  return error instanceof Error && error.name === TIMEOUT_ERROR;
}
