import { formatDate, parseDate } from '../shared/dateUtils.mjs';

export function validateRefundInput(input) {
  const errors = [];
  if (!input.paymentId) errors.push('paymentId is required');
  if (!input.amountCents) errors.push('amountCents is required');
  if (!input.reason) errors.push('reason is required');
  const date = parseDate(input.requestedAt);
  if (!date) errors.push('requestedAt must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, requestedAt: formatDate(date) } };
}
