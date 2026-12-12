import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function schedulePayouts({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -2);
  const count = await repo.releasePayoutsBefore(cutoff);
  logger.info(`payouts: ${count} payouts before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
