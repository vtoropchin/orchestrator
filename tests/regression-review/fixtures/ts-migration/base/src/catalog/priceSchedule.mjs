import { formatDate, parseDate } from '../shared/dateUtils.mjs';

export function validatePriceChangeInput(input) {
  const errors = [];
  if (!input.sku) errors.push('sku is required');
  if (!input.priceCents) errors.push('priceCents is required');
  const date = parseDate(input.effectiveFrom);
  if (!date) errors.push('effectiveFrom must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, effectiveFrom: formatDate(date) } };
}
