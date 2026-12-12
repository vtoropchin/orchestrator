import { formatDate, formatDateTime, parseDate } from '../../shared/dateUtils.mjs';

const PAGE_SIZE = 200;

export async function handleListShipments(req, repo) {
  const since = parseDate(req.query.since) ?? new Date(0);
  const rows = await repo.listShipments({ since, limit: PAGE_SIZE });
  return {
    status: 200,
    body: {
      items: rows.map((row) => ({ ...row, shippedAt: formatDate(row.shippedAt), updatedAt: formatDateTime(row.updatedAt) })),
      since: formatDateTime(since),
    },
  };
}
