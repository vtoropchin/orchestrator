export function toCents(amount) {
  return Math.round(Number(amount) * 100);
}

export function formatMoney(cents, currency = 'USD') {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  return `${sign}${(abs / 100).toFixed(2)} ${currency}`;
}

export function sumCents(items, pick = (x) => x.amountCents) {
  return items.reduce((acc, item) => acc + pick(item), 0);
}
