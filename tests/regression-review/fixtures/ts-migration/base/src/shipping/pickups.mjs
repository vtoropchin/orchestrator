import { formatDate, parseDate } from '../shared/dateUtils.mjs';

export function validatePickupInput(input) {
  const errors = [];
  if (!input.carrier) errors.push('carrier is required');
  if (!input.address) errors.push('address is required');
  const date = parseDate(input.pickupDate);
  if (!date) errors.push('pickupDate must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, pickupDate: formatDate(date) } };
}
