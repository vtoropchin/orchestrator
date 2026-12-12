import { shiftDays, formatDay, dayStart } from '../shared/time.mjs';

const STEP_DAYS = { daily: 1, weekly: 7, biweekly: 14 };

export function occurrences(rule, from, count) {
  const step = STEP_DAYS[rule.frequency];
  if (!step) throw new Error(`unsupported frequency: ${rule.frequency}`);
  const out = [];
  let cursor = dayStart(rule.startsOn);
  while (cursor < dayStart(from)) cursor = shiftDays(cursor, step);
  while (out.length < count) {
    if (!rule.skip?.includes(formatDay(cursor))) out.push(formatDay(cursor));
    cursor = shiftDays(cursor, step);
  }
  return out;
}
