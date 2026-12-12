import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function purgeSessions({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -30);
  const count = await repo.deleteSessionsBefore(cutoff);
  logger.info(`session purge: ${count} sessions before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
