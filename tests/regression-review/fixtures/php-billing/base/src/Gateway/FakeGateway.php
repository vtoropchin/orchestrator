<?php

declare(strict_types=1);

namespace Billing\Gateway;

use LogicException;

final class FakeGateway implements PaymentGateway
{
    /** @var list<array{id: string, customer: string, amount: int, currency: string, key: string}> */
    private array $charges = [];

    /** @var array<string, int> idempotency key => index in $charges */
    private array $byKey = [];

    /** @var array<string, string> customer ref => decline reason */
    private array $declines = [];

    private bool $timeoutAfterCapture = false;

    public function charge(string $customerRef, int $amountCents, string $currency, string $idempotencyKey): string
    {
        if (isset($this->byKey[$idempotencyKey])) {
            $existing = $this->charges[$this->byKey[$idempotencyKey]];
            if ($existing['amount'] !== $amountCents || $existing['currency'] !== $currency || $existing['customer'] !== $customerRef) {
                throw new LogicException('Idempotency key reused with different parameters: ' . $idempotencyKey);
            }

            return $existing['id'];
        }

        if (isset($this->declines[$customerRef])) {
            throw ChargeFailed::declined($this->declines[$customerRef]);
        }

        $id = 'ch_' . (count($this->charges) + 1);
        $this->charges[] = ['id' => $id, 'customer' => $customerRef, 'amount' => $amountCents, 'currency' => $currency, 'key' => $idempotencyKey];
        $this->byKey[$idempotencyKey] = count($this->charges) - 1;

        if ($this->timeoutAfterCapture) {
            $this->timeoutAfterCapture = false;
            throw ChargeFailed::timeout();
        }

        return $id;
    }

    public function declineCustomer(string $customerRef, string $reason = 'card_declined'): void
    {
        $this->declines[$customerRef] = $reason;
    }

    /** Next charge is captured by the provider, but the caller sees a timeout. */
    public function timeoutAfterNextCapture(): void
    {
        $this->timeoutAfterCapture = true;
    }

    /** @return list<array{id: string, customer: string, amount: int, currency: string, key: string}> */
    public function charges(): array
    {
        return $this->charges;
    }
}
