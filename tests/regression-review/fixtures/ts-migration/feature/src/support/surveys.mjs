import { shiftDays, formatStamp, dayStart } from '../shared/time.mjs';

export async function sendSatisfactionSurveys({ repo, logger, now = new Date() }) {
  const cutoff = shiftDays(dayStart(now), -1);
  const count = await repo.queueSurveysClosedBefore(cutoff);
  logger.info(`csat surveys: ${count} tickets before ${formatStamp(cutoff)}`);
  return { count, cutoff };
}
