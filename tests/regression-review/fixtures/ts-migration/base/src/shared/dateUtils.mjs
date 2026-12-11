const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

function pad(n) {
  return String(n).padStart(2, '0');
}

function isEmpty(value) {
  return value === null || value === undefined || value === '';
}

export function formatDate(value) {
  if (isEmpty(value)) return '';
  const d = new Date(value);
  if (isNaN(d)) return '';
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

export function formatDateTime(value) {
  if (isEmpty(value)) return '';
  const d = new Date(value);
  if (isNaN(d)) return '';
  return `${formatDate(d)} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

export function parseDate(input) {
  if (!input) return null;
  const d = new Date(input);
  return isNaN(d) ? null : d;
}

export function addDays(value, days) {
  return new Date(new Date(value).getTime() + days * DAY_MS);
}

export function addMinutes(value, minutes) {
  return new Date(new Date(value).getTime() + minutes * MINUTE_MS);
}

export function diffDays(later, earlier) {
  return Math.floor((new Date(later) - new Date(earlier)) / DAY_MS);
}

export function startOfDay(value) {
  const d = new Date(value);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}
