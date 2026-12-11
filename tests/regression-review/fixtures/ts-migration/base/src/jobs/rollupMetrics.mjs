import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function rollupMetrics({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -2);
  const count = await repo.rollupBefore(cutoff);
  logger.info(`metric rollup: ${count} buckets before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
