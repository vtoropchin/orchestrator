import * as dates from '../shared/dateUtils.mjs';

export function isQuiet(at, { startHour = 22, endHour = 7 } = {}) {
  const hour = new Date(at).getUTCHours();
  return startHour > endHour ? hour >= startHour || hour < endHour : hour >= startHour && hour < endHour;
}

export function nextSendTime(at, opts = {}) {
  if (!isQuiet(at, opts)) return new Date(at);
  const endHour = opts.endHour ?? 7;
  let candidate = dates.addMinutes(dates.startOfDay(at), endHour * 60);
  if (candidate <= new Date(at)) candidate = dates.addDays(candidate, 1);
  return candidate;
}

export function quietNotice(at, opts) {
  return `delivery postponed to ${dates.formatDateTime(nextSendTime(at, opts))}`;
}
