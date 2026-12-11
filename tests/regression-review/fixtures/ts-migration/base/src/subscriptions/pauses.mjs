import { formatDate, parseDate } from '../shared/dateUtils.mjs';

export function validatePauseInput(input) {
  const errors = [];
  if (!input.subscriptionId) errors.push('subscriptionId is required');
  const date = parseDate(input.resumeOn);
  if (!date) errors.push('resumeOn must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, resumeOn: formatDate(date) } };
}
