<?php

declare(strict_types=1);

namespace Billing;

use DateTimeImmutable;
use PDO;

final class SubscriptionRepository
{
    public const DATE_FORMAT = 'Y-m-d H:i:s';

    public function __construct(private readonly PDO $pdo)
    {
    }

    /**
     * @param array<string, mixed> $meta
     */
    public function create(int $customerId, string $planCode, DateTimeImmutable $start, DateTimeImmutable $end, array $meta = []): int
    {
        $this->pdo->prepare(
            'INSERT INTO subscriptions (customer_id, plan_code, status, current_period_start, current_period_end, meta, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)'
        )->execute([
            $customerId,
            $planCode,
            'active',
            $start->format(self::DATE_FORMAT),
            $end->format(self::DATE_FORMAT),
            json_encode((object) $meta, JSON_THROW_ON_ERROR),
            $start->format(self::DATE_FORMAT),
        ]);

        return (int) $this->pdo->lastInsertId();
    }

    /**
     * @return array<string, mixed>|null
     */
    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM subscriptions WHERE id = ?');
        $stmt->execute([$id]);
        $row = $stmt->fetch();

        return $row === false ? null : $row;
    }

    /**
     * Subscriptions whose current period is over, with the customer's gateway reference.
     *
     * @return list<array<string, mixed>>
     */
    public function dueForRenewal(DateTimeImmutable $now): array
    {
        $stmt = $this->pdo->prepare(
            "SELECT s.*, c.gateway_customer_id
               FROM subscriptions s
               JOIN customers c ON c.id = s.customer_id
              WHERE s.status IN ('active', 'past_due')
                AND s.current_period_end <= :now
              ORDER BY s.id"
        );
        $stmt->execute(['now' => $now->format(self::DATE_FORMAT)]);

        return $stmt->fetchAll();
    }

    public function advancePeriod(int $id, string $periodStart, string $periodEnd): void
    {
        $this->pdo->prepare(
            "UPDATE subscriptions SET status = 'active', current_period_start = ?, current_period_end = ? WHERE id = ?"
        )->execute([$periodStart, $periodEnd, $id]);
    }

    public function markPastDue(int $id): void
    {
        $this->pdo->prepare("UPDATE subscriptions SET status = 'past_due' WHERE id = ?")->execute([$id]);
    }

    public function applyCoupon(int $id, string $couponCode): void
    {
        $this->pdo->prepare('UPDATE subscriptions SET coupon_code = ?, coupon_cycles_used = 0 WHERE id = ?')
            ->execute([$couponCode, $id]);
    }

    public function recordCouponCycle(int $id): void
    {
        $this->pdo->prepare('UPDATE subscriptions SET coupon_cycles_used = coupon_cycles_used + 1 WHERE id = ?')
            ->execute([$id]);
    }
}
