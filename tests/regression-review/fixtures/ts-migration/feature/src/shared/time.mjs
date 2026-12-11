// All helpers operate in UTC.

const MINUTE = 60_000;
const DAY = 1440 * MINUTE;

function toDate(value) {
  return value instanceof Date ? value : new Date(value);
}

function isValid(d) {
  return !Number.isNaN(d.getTime());
}

export function formatDay(value) {
  const d = toDate(value);
  return isValid(d) ? d.toISOString().slice(0, 10) : '';
}

export function formatStamp(value) {
  const d = toDate(value);
  return isValid(d) ? d.toISOString().slice(0, 16).replace('T', ' ') : '';
}

export function parseDay(input) {
  if (!input) return null;
  const d = toDate(input);
  return isValid(d) ? d : null;
}

export function shiftDays(value, days) {
  const d = new Date(toDate(value).getTime());
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

export function shiftMinutes(value, minutes) {
  return new Date(toDate(value).getTime() + minutes * MINUTE);
}

export function daysBetween(from, to) {
  return Math.floor((toDate(to) - toDate(from)) / DAY);
}

export function dayStart(value) {
  const d = new Date(toDate(value).getTime());
  d.setUTCHours(0, 0, 0, 0);
  return d;
}
