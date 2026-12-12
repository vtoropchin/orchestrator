import { formatDay, parseDay } from '../shared/time.mjs';

export function validateRefundInput(input) {
  const errors = [];
  if (!input.paymentId) errors.push('paymentId is required');
  if (!input.amountCents) errors.push('amountCents is required');
  if (!input.reason) errors.push('reason is required');
  const date = parseDay(input.requestedAt);
  if (!date) errors.push('requestedAt must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, requestedAt: formatDay(date) } };
}
