<?php

declare(strict_types=1);

namespace Billing;

use DateTimeImmutable;
use PDO;
use Throwable;

/**
 * Handles events pushed by the payment provider. The provider retries a delivery
 * until it gets a 2xx, so the same event id can arrive more than once.
 */
final class WebhookHandler
{
    public function __construct(private readonly PDO $pdo)
    {
    }

    /**
     * @param array{id: string, type: string, data: array<string, mixed>} $event
     */
    public function handle(array $event, DateTimeImmutable $now): string
    {
        $this->pdo->beginTransaction();
        try {
            $stmt = $this->pdo->prepare('INSERT OR IGNORE INTO webhook_events (event_id, type, received_at) VALUES (?, ?, ?)');
            $stmt->execute([$event['id'], $event['type'], $now->format(SubscriptionRepository::DATE_FORMAT)]);
            if ($stmt->rowCount() === 0) {
                $this->pdo->commit();

                return 'duplicate';
            }

            $result = match ($event['type']) {
                'charge.refunded' => $this->onChargeRefunded($event['data']),
                'customer.deleted' => $this->onCustomerDeleted($event['data']),
                default => 'ignored',
            };

            $this->pdo->commit();

            return $result;
        } catch (Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }
    }

    /**
     * @param array<string, mixed> $data
     */
    private function onChargeRefunded(array $data): string
    {
        $stmt = $this->pdo->prepare('SELECT id, amount_cents FROM invoices WHERE gateway_charge_id = ?');
        $stmt->execute([$data['charge_id']]);
        $invoice = $stmt->fetch();
        if ($invoice === false) {
            return 'unknown_charge';
        }

        $status = (int) $data['amount_refunded'] >= (int) $invoice['amount_cents'] ? 'refunded' : 'partially_refunded';
        $this->pdo->prepare('UPDATE invoices SET status = ? WHERE id = ?')->execute([$status, $invoice['id']]);

        return $status;
    }

    /**
     * @param array<string, mixed> $data
     */
    private function onCustomerDeleted(array $data): string
    {
        $this->pdo->prepare(
            "UPDATE subscriptions SET status = 'canceled'
              WHERE customer_id IN (SELECT id FROM customers WHERE gateway_customer_id = ?)"
        )->execute([$data['customer_id']]);

        return 'canceled';
    }
}
