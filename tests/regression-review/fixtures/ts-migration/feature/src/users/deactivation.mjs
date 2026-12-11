import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function deactivateIdleUsers({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -365);
  const count = await repo.deactivateUsersIdleSince(cutoff);
  logger.info(`idle users: ${count} accounts before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
