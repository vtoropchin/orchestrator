import { addDays, formatDate, startOfDay } from '../shared/dateUtils.mjs';

const STEP_DAYS = { daily: 1, weekly: 7, biweekly: 14 };

export function occurrences(rule, from, count) {
  const step = STEP_DAYS[rule.frequency];
  if (!step) throw new Error(`unsupported frequency: ${rule.frequency}`);
  const out = [];
  let cursor = startOfDay(rule.startsOn);
  while (cursor < startOfDay(from)) cursor = addDays(cursor, step);
  while (out.length < count) {
    if (!rule.skip?.includes(formatDate(cursor))) out.push(formatDate(cursor));
    cursor = addDays(cursor, step);
  }
  return out;
}
