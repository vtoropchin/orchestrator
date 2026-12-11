import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatMoney, toCents } from '../src/shared/money.mjs';

test('formats cents', () => {
  assert.equal(formatMoney(12345), '123.45 USD');
  assert.equal(formatMoney(-5, 'EUR'), '-0.05 EUR');
});

test('converts to cents', () => {
  assert.equal(toCents('19.99'), 1999);
});
