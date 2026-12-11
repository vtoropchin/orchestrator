import { randomUUID } from 'node:crypto';

export function newId(prefix) {
  return `${prefix}_${randomUUID().replaceAll('-', '').slice(0, 20)}`;
}

export function isId(value, prefix) {
  return typeof value === 'string' && value.startsWith(`${prefix}_`);
}
