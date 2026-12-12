import { formatDate, formatDateTime, parseDate } from '../../shared/dateUtils.mjs';

const PAGE_SIZE = 100;

export async function handleListInvoices(req, repo) {
  const since = parseDate(req.query.since) ?? new Date(0);
  const rows = await repo.listInvoices({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, issuedAt: formatDate(row.issuedAt), updatedAt: formatDateTime(row.updatedAt) })),
      since: formatDateTime(since),
    },
  };
}
