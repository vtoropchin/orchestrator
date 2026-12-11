import { formatDate, parseDate } from '../shared/dateUtils.mjs';

export function validatePasswordResetInput(input) {
  const errors = [];
  if (!input.email) errors.push('email is required');
  if (!input.token) errors.push('token is required');
  const date = parseDate(input.requestedAt);
  if (!date) errors.push('requestedAt must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, requestedAt: formatDate(date) } };
}
