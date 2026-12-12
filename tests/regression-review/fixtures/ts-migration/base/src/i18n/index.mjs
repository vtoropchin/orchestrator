import { readFileSync } from 'node:fs';

const cache = new Map();

function load(locale) {
  if (!cache.has(locale)) {
    const url = new URL(`../../locales/${locale}.json`, import.meta.url);
    cache.set(locale, JSON.parse(readFileSync(url, 'utf8')));
  }
  return cache.get(locale);
}

export function t(locale, key, params = {}) {
  const dict = load(locale);
  const template = dict[key] ?? load('en')[key] ?? key;
  return template.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ''));
}
