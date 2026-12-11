import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCsvRow } from '../src/shared/csv.mjs';

test('escapes quotes and commas', () => {
  assert.equal(toCsvRow(['a', 'b,c', 'd"e']), 'a,"b,c","d""e"');
});
