import { formatDay, parseDay } from '../shared/time.mjs';

export function validatePriceChangeInput(input) {
  const errors = [];
  if (!input.sku) errors.push('sku is required');
  if (!input.priceCents) errors.push('priceCents is required');
  const date = parseDay(input.effectiveFrom);
  if (!date) errors.push('effectiveFrom must be a valid date');
  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { ...input, effectiveFrom: formatDay(date) } };
}
