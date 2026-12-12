<?php

declare(strict_types=1);

namespace Billing;

use PDO;

final class InvoiceRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /**
     * @return array<string, mixed>|null
     */
    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM invoices WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();

        return $row === false ? null : $row;
    }

    /**
     * Latest invoice issued for the given billing period of a subscription.
     *
     * @return array<string, mixed>|null
     */
    public function findForPeriod(int $subscriptionId, string $periodStart): ?array
    {
        $stmt = $this->pdo->prepare(
            'SELECT * FROM invoices WHERE subscription_id = ? AND period_start = ? ORDER BY id DESC LIMIT 1'
        );
        $stmt->execute([$subscriptionId, $periodStart]);
        $row = $stmt->fetch();

        return $row === false ? null : $row;
    }

    /**
     * @return array<string, mixed>
     */
    public function create(
        int $subscriptionId,
        string $periodStart,
        string $periodEnd,
        int $amountCents,
        string $currency,
        string $now,
    ): array {
        $this->pdo->prepare(
            "INSERT INTO invoices (subscription_id, period_start, period_end, amount_cents, currency, status, created_at)
             VALUES (?, ?, ?, ?, ?, 'open', ?)"
        )->execute([$subscriptionId, $periodStart, $periodEnd, $amountCents, $currency, $now]);

        return $this->find((int) $this->pdo->lastInsertId());
    }

    public function markPaid(int $id, string $chargeId, string $now): void
    {
        $this->pdo->prepare("UPDATE invoices SET status = 'paid', gateway_charge_id = ?, paid_at = ? WHERE id = ?")
            ->execute([$chargeId, $now, $id]);
    }
}
