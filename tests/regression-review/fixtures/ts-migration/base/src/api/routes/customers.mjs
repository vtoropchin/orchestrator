import { formatDate, formatDateTime, parseDate } from '../../shared/dateUtils.mjs';

const PAGE_SIZE = 50;

export async function handleListCustomers(req, repo) {
  const since = parseDate(req.query.since) ?? new Date(0);
  const rows = await repo.listCustomers({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, createdAt: formatDate(row.createdAt), updatedAt: formatDateTime(row.updatedAt) })),
      since: formatDateTime(since),
    },
  };
}
