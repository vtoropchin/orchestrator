import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentToken(token) {
  return {
    id: token.id,
    issuedOn: formatDay(token.issuedAt),
    scope: token.scope,
    updatedAt: formatStamp(token.updatedAt),
  };
}

export function presentTokenList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentToken);
}
