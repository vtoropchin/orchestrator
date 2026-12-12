import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function purgeSessions({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -30);
  const count = await repo.deleteSessionsBefore(cutoff);
  logger.info(`session purge: ${count} sessions before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
