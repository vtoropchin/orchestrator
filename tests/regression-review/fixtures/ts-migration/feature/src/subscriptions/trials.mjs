import {
  shiftDays,
  daysBetween,
  formatDay,
} from '../shared/time.mjs';

const LEAD_DAYS = [3, 1];

export function trialEndingNotice(trial, now = new Date()) {
  const left = daysBetween(now, trial.endsAt);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: trial.email,
    subject: `Your trial ends soon`,
    date: formatDay(trial.endsAt),
    remindAgainOn: formatDay(shiftDays(now, 1)),
  };
}
