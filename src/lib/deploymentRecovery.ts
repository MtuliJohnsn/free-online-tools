// A stale browser bundle can refer to a chunk removed by a new deployment.
// Retry only when a page actually fails to render, not during speculative prefetch.
const RETRY_KEY = 'habari:chunk-reload-at';
const RETRY_COOLDOWN_MS = 120_000;

type RetryStorage = Pick<Storage, 'getItem' | 'setItem'>;

export function isChunkLoadError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : typeof error === 'string' ? error : '';
  return /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css for/i.test(message);
}

export function claimChunkReload(
  error: unknown,
  storage: RetryStorage,
  online: boolean,
  now = Date.now(),
): boolean {
  if (!online || !isChunkLoadError(error) || !Number.isFinite(now)) return false;
  try {
    const previous = storage.getItem(RETRY_KEY);
    if (previous !== null) {
      const timestamp = Number(previous);
      if (Number.isFinite(timestamp) && now - timestamp < RETRY_COOLDOWN_MS) return false;
    }
    // Claim before navigation. If storage is blocked, use the manual fallback
    // rather than risking an infinite reload loop.
    const value = String(now);
    storage.setItem(RETRY_KEY, value);
    return storage.getItem(RETRY_KEY) === value;
  } catch {
    return false;
  }
}
