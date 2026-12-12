<?php

declare(strict_types=1);

namespace Billing;

use Billing\Gateway\ChargeFailed;
use Billing\Gateway\PaymentGateway;
use DateInterval;
use DateTimeImmutable;
use DateTimeZone;
use PDO;
use Throwable;

final class BillingService
{
    private const F = SubscriptionRepository::DATE_FORMAT;

    /**
     * @param array<string, array{name: string, price_cents: int, currency: string, interval: string}> $plans
     */
    public function __construct(
        private readonly PDO $pdo,
        private readonly SubscriptionRepository $subscriptions,
        private readonly InvoiceRepository $invoices,
        private readonly array $plans,
        private readonly PaymentGateway $gateway,
    ) {
    }

    /**
     * Renews every subscription whose period has ended. Safe to run repeatedly.
     *
     * @return array<int, string> subscription id => outcome
     */
    public function renewDue(DateTimeImmutable $now): array
    {
        $outcomes = [];
        foreach ($this->subscriptions->dueForRenewal($now) as $subscription) {
            $outcomes[(int) $subscription['id']] = $this->renew($subscription, $now);
        }

        return $outcomes;
    }

    /**
     * @param array<string, mixed> $subscription
     */
    private function renew(array $subscription, DateTimeImmutable $now): string
    {
        $id = (int) $subscription['id'];
        $plan = $this->plans[$subscription['plan_code']] ?? throw new \DomainException('Unknown plan ' . $subscription['plan_code']);

        $start = new DateTimeImmutable($subscription['current_period_end'], new DateTimeZone('UTC'));
        $end = $start->add(new DateInterval($plan['interval']));

        $invoice = $this->invoices->findForPeriod($id, $start->format(self::F))
            ?? $this->invoices->create(
                $id,
                $start->format(self::F),
                $end->format(self::F),
                $this->amountFor($subscription, $plan),
                $plan['currency'],
                $now->format(self::F),
            );

        if ($invoice['status'] === 'paid') {
            $this->subscriptions->advancePeriod($id, $invoice['period_start'], $invoice['period_end']);

            return 'already_paid';
        }

        try {
            $chargeId = $this->gateway->charge(
                (string) $subscription['gateway_customer_id'],
                (int) $invoice['amount_cents'],
                (string) $invoice['currency'],
                'invoice-' . $invoice['id'],
            );
        } catch (ChargeFailed $e) {
            if ($e->retryable) {
                return 'retry';
            }
            $this->subscriptions->markPastDue($id);

            return 'declined';
        }

        $this->pdo->beginTransaction();
        try {
            $this->invoices->markPaid((int) $invoice['id'], $chargeId, $now->format(self::F));
            $this->subscriptions->advancePeriod($id, $invoice['period_start'], $invoice['period_end']);
            $this->pdo->commit();
        } catch (Throwable $e) {
            $this->pdo->rollBack();
            throw $e;
        }

        return 'paid';
    }

    /**
     * @param array<string, mixed> $subscription
     * @param array{price_cents: int} $plan
     */
    private function amountFor(array $subscription, array $plan): int
    {
        $meta = json_decode((string) $subscription['meta'], true, 512, JSON_THROW_ON_ERROR) ?: [];
        $percent = max(0, min(100, (int) ($meta['discount_percent'] ?? 0)));

        return $plan['price_cents'] - intdiv($plan['price_cents'] * $percent, 100);
    }
}
