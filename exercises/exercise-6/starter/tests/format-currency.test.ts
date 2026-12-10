import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatCurrency } from '../src/index.ts';

test('formats whole pence as GBP with two decimal places', () => {
  assert.equal(formatCurrency(1234), '£12.34');
});

test('formats zero and thousands with separators', () => {
  assert.equal(formatCurrency(0), '£0.00');
  assert.equal(formatCurrency(123456), '£1,234.56');
});

test('formats negative amounts with a leading minus sign', () => {
  assert.equal(formatCurrency(-99), '-£0.99');
});

test('rejects non-integer pence', () => {
  assert.throws(() => formatCurrency(12.5), RangeError);
  assert.throws(() => formatCurrency(Number.NaN), RangeError);
});
