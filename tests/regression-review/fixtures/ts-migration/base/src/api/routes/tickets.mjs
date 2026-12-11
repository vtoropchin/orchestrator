import { formatDate, formatDateTime, parseDate } from '../../shared/dateUtils.mjs';

const PAGE_SIZE = 25;

export async function handleListTickets(req, repo) {
  const since = parseDate(req.query.since) ?? new Date(0);
  const rows = await repo.listTickets({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, openedAt: formatDate(row.openedAt), updatedAt: formatDateTime(row.updatedAt) })),
      since: formatDateTime(since),
    },
  };
}
