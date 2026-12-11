import { formatDay, formatStamp, parseDay } from '../../shared/time.mjs';

const PAGE_SIZE = 25;

export async function handleListTickets(req, repo) {
  const since = parseDay(req.query.since) ?? new Date(0);
  const rows = await repo.listTickets({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, openedAt: formatDay(row.openedAt), updatedAt: formatStamp(row.updatedAt) })),
      since: formatStamp(since),
    },
  };
}
