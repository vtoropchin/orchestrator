import { formatDate, parseDate } from '../shared/dateUtils.mjs';

export function validateCheckoutInput(input) {
  const errors = [];
  if (!input.cartId) errors.push('cartId is required');
  if (!input.customerId) errors.push('customerId is required');
  const date = parseDate(input.requestedDeliveryDate);
  if (!date) errors.push('requestedDeliveryDate must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, requestedDeliveryDate: formatDate(date) } };
}
