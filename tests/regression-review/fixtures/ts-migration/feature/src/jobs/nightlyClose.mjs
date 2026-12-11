import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function runNightlyClose({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -1);
  const count = await repo.closeOrdersBefore(cutoff);
  logger.info(`nightly close: ${count} orders before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
