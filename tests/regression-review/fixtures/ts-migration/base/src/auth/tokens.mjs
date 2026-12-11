import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentToken(token) {
  return {
    id: token.id,
    issuedOn: formatDate(token.issuedAt),
    scope: token.scope,
    updatedAt: formatDateTime(token.updatedAt),
  };
}

export function presentTokenList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentToken);
}
