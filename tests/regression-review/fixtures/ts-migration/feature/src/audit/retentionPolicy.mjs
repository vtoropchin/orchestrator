import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function purgeAuditEntries({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -400);
  const count = await repo.deleteAuditBefore(cutoff);
  logger.info(`audit purge: ${count} entries before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
