import * as time from '../shared/time.mjs';

export function isQuiet(at, { startHour = 22, endHour = 7 } = {}) {
  const hour = new Date(at).getUTCHours();
  return startHour > endHour ? hour >= startHour || hour < endHour : hour >= startHour && hour < endHour;
}

export function nextSendTime(at, opts = {}) {
  if (!isQuiet(at, opts)) return new Date(at);
  const endHour = opts.endHour ?? 7;
  let candidate = time.shiftMinutes(time.dayStart(at), endHour * 60);
  if (candidate <= new Date(at)) candidate = time.shiftDays(candidate, 1);
  return candidate;
}

export function quietNotice(at, opts) {
  return `delivery postponed to ${time.formatStamp(nextSendTime(at, opts))}`;
}
