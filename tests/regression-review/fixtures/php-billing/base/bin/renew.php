<?php

declare(strict_types=1);

require __DIR__ . '/../bootstrap.php';

use Billing\Database;

$services = billing_services(getenv('BILLING_DSN') ?: 'sqlite:' . __DIR__ . '/../var/billing.sqlite');
Database::migrate($services['pdo'], __DIR__ . '/../migrations');

$now = new DateTimeImmutable('now', new DateTimeZone('UTC'));
foreach ($services['billing']->renewDue($now) as $subscriptionId => $outcome) {
    fwrite(STDOUT, sprintf("subscription %d: %s\n", $subscriptionId, $outcome));
}
