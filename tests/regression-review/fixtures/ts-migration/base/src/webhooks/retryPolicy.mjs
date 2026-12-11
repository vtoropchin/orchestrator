import { addMinutes, formatDateTime } from '../shared/dateUtils.mjs';

const BASE_MINUTES = 2;
const MAX_MINUTES = 60;
export const MAX_ATTEMPTS = 12;

export function nextAttemptAt(attempt, from = new Date()) {
  const delay = Math.min(BASE_MINUTES * 2 ** attempt, MAX_MINUTES);
  return addMinutes(from, delay);
}

export function shouldRetry(delivery) {
  return delivery.attempts < MAX_ATTEMPTS && (delivery.statusCode >= 500 || delivery.statusCode === 429);
}

export function describeRetry(delivery, from = new Date()) {
  return `attempt ${delivery.attempts + 1} at ${formatDateTime(nextAttemptAt(delivery.attempts, from))}`;
}
