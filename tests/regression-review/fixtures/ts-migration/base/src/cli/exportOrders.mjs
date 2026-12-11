#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'node:fs';
import { exportOrdersCsv } from '../reports/legacyExport.mjs';

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: export-orders <orders.json> <out.csv>');
  process.exit(2);
}
const orders = JSON.parse(readFileSync(input, 'utf8'));
writeFileSync(output, exportOrdersCsv(orders));
console.log(`exported ${orders.length} orders`);
