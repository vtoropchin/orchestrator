import { formatDay, formatStamp } from '../shared/time.mjs';

export function presentLaunch(launch) {
  return {
    id: launch.id,
    launchDay: formatDay(launch.launchAt),
    sku: launch.sku,
    channel: launch.channel,
    updatedAt: formatStamp(launch.updatedAt),
  };
}

export function presentLaunchList(items, { limit = 50 } = {}) {
  return items.slice(0, limit).map(presentLaunch);
}
