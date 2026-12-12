<?php

declare(strict_types=1);

namespace Billing\Gateway;

use RuntimeException;

final class ChargeFailed extends RuntimeException
{
    private function __construct(string $message, public readonly bool $retryable)
    {
        parent::__construct($message);
    }

    public static function declined(string $reason): self
    {
        return new self('Charge declined: ' . $reason, false);
    }

    /** The provider did not answer in time; the charge may or may not have been captured. */
    public static function timeout(): self
    {
        return new self('Payment provider timed out', true);
    }
}
