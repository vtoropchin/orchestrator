import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function rollupMetrics({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -2);
  const count = await repo.rollupBefore(cutoff);
  logger.info(`metric rollup: ${count} buckets before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
