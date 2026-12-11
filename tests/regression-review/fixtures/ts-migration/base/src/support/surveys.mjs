import { addDays, formatDateTime, startOfDay } from '../shared/dateUtils.mjs';

export async function sendSatisfactionSurveys({ repo, logger, now = new Date() }) {
  const cutoff = addDays(startOfDay(now), -1);
  const count = await repo.queueSurveysClosedBefore(cutoff);
  logger.info(`csat surveys: ${count} tickets before ${formatDateTime(cutoff)}`);
  return { count, cutoff };
}
