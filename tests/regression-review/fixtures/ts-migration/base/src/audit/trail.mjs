import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentEntry(entry) {
  return {
    id: entry.id,
    day: formatDate(entry.recordedAt),
    actor: entry.actorId,
    action: entry.action,
    updatedAt: formatDateTime(entry.updatedAt),
  };
}

export function presentEntryList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentEntry);
}
