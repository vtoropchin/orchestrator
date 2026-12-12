import {
  addDays,
  diffDays,
  formatDate,
} from '../shared/dateUtils.mjs';

const LEAD_DAYS = [3, 1];

export function trialEndingNotice(trial, now = new Date()) {
  const left = diffDays(trial.endsAt, now);
  if (!LEAD_DAYS.includes(left)) return null;
  return {
    to: trial.email,
    subject: `Your trial ends soon`,
    date: formatDate(trial.endsAt),
    remindAgainOn: formatDate(addDays(now, 1)),
  };
}
