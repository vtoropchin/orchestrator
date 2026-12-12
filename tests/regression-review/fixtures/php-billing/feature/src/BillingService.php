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
        private readonly CouponRepository $coupons,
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

        $existing = $this->invoices->findForPeriod($id, $start->format(self::F));
        if ($existing !== null && $existing['status'] === 'paid') {
            $this->subscriptions->advancePeriod($id, $existing['period_start'], $existing['period_end']);

            return 'already_paid';
        }

        // An open invoice left by an earlier attempt may carry a stale price or coupon:
        // void it and issue a fresh one priced as of now.
        if ($existing !== null) {
            $this->invoices->void((int) $existing['id']);
        }

        $pricing = $this->priceFor($subscription, $plan);
        $invoice = $this->invoices->create(
            $id,
            $start->format(self::F),
            $end->format(self::F),
            $pricing['subtotal'],
            $pricing['discount'],
            $pricing['coupon'],
            $plan['currency'],
            $now->format(self::F),
        );

        try {
            $chargeId = $this->gateway->charge(
                (string) $subscription['gateway_customer_id'],
                (int) $invoice['amount_cents'] - (int) $invoice['discount_cents'],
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
            if ($invoice['coupon_code'] !== null) {
                $this->subscriptions->recordCouponCycle($id);
            }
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
     * @return array{subtotal: int, discount: int, coupon: string|null}
     */
    private function priceFor(array $subscription, array $plan): array
    {
        $subtotal = $plan['price_cents'];
        $coupon = $subscription['coupon_code'] !== null ? $this->coupons->find((string) $subscription['coupon_code']) : null;

        if ($coupon === null
            || ($coupon['duration_cycles'] !== null && (int) $subscription['coupon_cycles_used'] >= $coupon['duration_cycles'])) {
            return ['subtotal' => $subtotal, 'discount' => 0, 'coupon' => null];
        }

        return [
            'subtotal' => $subtotal,
            'discount' => intdiv($subtotal * $coupon['percent_off'], 100),
            'coupon' => $coupon['code'],
        ];
    }
}
