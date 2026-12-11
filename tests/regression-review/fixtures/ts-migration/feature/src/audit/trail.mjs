import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentEntry(entry) {
  return {
    id: entry.id,
    day: formatDay(entry.recordedAt),
    actor: entry.actorId,
    action: entry.action,
    updatedAt: formatStamp(entry.updatedAt),
  };
}

export function presentEntryList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentEntry);
}
