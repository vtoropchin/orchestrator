import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function runNightlyClose({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -1);
  const count = await repo.closeOrdersBefore(cutoff);
  logger.info(`nightly close: ${count} orders before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
