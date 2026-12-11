<?php

declare(strict_types=1);

namespace Billing\Report;

use PDO;

final class RevenueReport
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /**
     * Money collected from paid invoices in a calendar month (YYYY-MM), per currency.
     *
     * @return array<string, array{total_cents: int, invoices: int}>
     */
    public function collected(string $month): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT currency, SUM(amount_cents) AS total_cents, COUNT(*) AS invoices
               FROM invoices
              WHERE status = 'paid' AND substr(paid_at, 1, 7) = ?
              GROUP BY currency
              ORDER BY currency"
        );
        $stmt->execute([$month]);

        $result = [];
        foreach ($stmt->fetchAll() as $row) {
            $result[$row['currency']] = ['total_cents' => (int) $row['total_cents'], 'invoices' => (int) $row['invoices']];
        }

        return $result;
    }
}
