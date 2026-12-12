import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function deactivateIdleUsers({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -365);
  const count = await repo.deactivateUsersIdleSince(cutoff);
  logger.info(`idle users: ${count} accounts before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
