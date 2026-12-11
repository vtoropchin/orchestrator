import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function purgeAuditEntries({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -400);
  const count = await repo.deleteAuditBefore(cutoff);
  logger.info(`audit purge: ${count} entries before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
