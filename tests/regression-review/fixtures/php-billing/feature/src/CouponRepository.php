<?php

declare(strict_types=1);

namespace Billing;

use PDO;

final class CouponRepository
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /**
     * @param int|null $durationCycles number of billing cycles the coupon applies to; null means forever
     */
    public function create(string $code, int $percentOff, ?int $durationCycles, string $now): void
    {
        $this->pdo->prepare('INSERT INTO coupons (code, percent_off, duration_cycles, created_at) VALUES (?, ?, ?, ?)')
            ->execute([strtoupper($code), $percentOff, $durationCycles, $now]);
    }

    /**
     * @return array{code: string, percent_off: int, duration_cycles: int|null}|null
     */
    public function find(string $code): ?array
    {
        $stmt = $this->pdo->prepare('SELECT code, percent_off, duration_cycles FROM coupons WHERE code = ?');
        $stmt->execute([strtoupper($code)]);
        $row = $stmt->fetch();
        if ($row === false) {
            return null;
        }

        return [
            'code' => $row['code'],
            'percent_off' => (int) $row['percent_off'],
            'duration_cycles' => $row['duration_cycles'] === null ? null : (int) $row['duration_cycles'],
        ];
    }
}
