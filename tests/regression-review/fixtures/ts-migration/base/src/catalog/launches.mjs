import { formatDate, formatDateTime } from '../shared/dateUtils.mjs';

export function presentLaunch(launch) {
  return {
    id: launch.id,
    launchDay: formatDate(launch.launchAt),
    sku: launch.sku,
    channel: launch.channel,
    updatedAt: formatDateTime(launch.updatedAt),
  };
}

export function presentLaunchList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentLaunch);
}
