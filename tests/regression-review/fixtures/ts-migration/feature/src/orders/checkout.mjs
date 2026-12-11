import { formatDay, parseDay } from '../shared/time.mjs';

export function validateCheckoutInput(input) {
  const errors = [];
  if (!input.cartId) errors.push('cartId is required');
  if (!input.customerId) errors.push('customerId is required');
  const date = parseDay(input.requestedDeliveryDate);
  if (!date) errors.push('requestedDeliveryDate must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, requestedDeliveryDate: formatDay(date) } };
}
