import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function schedulePayouts({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -2);
  const count = await repo.releasePayoutsBefore(cutoff);
  logger.info(`payouts: ${count} payouts before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
