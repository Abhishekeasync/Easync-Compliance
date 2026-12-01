const SECOND_MS = 1000;
const MAX_DELAY_MS = 60 * 60 * SECOND_MS;

export function backoffMs(attempts: number) {
  const delay = 30 * SECOND_MS * 2 ** attempts;
  if (!Number.isFinite(delay) || delay > MAX_DELAY_MS) return MAX_DELAY_MS;
  return delay;
}

export function retryDelayMs(attempts: number, retryAfterMs?: number) {
  return Math.min(MAX_DELAY_MS, Math.max(backoffMs(attempts), retryAfterMs ?? 0));
}
