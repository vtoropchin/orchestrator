<?php

declare(strict_types=1);

namespace Billing\Gateway;

interface PaymentGateway
{
    /**
     * Charges the customer's default payment method. 
     *
     * Requests with the same idempotency key are executed at most once by the provider; 
     * a repeated request returns the original charge id.
     *
     * @throws ChargeFailed
     */
    public function charge(string $customerRef, int $amountCents, string $currency, string $idempotencyKey): string;
}
