import { formatDay, parseDay } from '../shared/time.mjs';

export function validatePauseInput(input) {
  const errors = [];
  if (!input.subscriptionId) errors.push('subscriptionId is required');
  const date = parseDay(input.resumeOn);
  if (!date) errors.push('resumeOn must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, resumeOn: formatDay(date) } };
}
