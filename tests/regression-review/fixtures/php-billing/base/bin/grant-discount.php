<?php

declare(strict_types=1);

require __DIR__ . '/../bootstrap.php';

// Usage: php bin/grant-discount.php <subscription-id> <percent>
// Gives a subscription a permanent percentage discount on every renewal (support goodwill, partner deals).

if ($argc !== 3 || !ctype_digit($argv[1]) || !ctype_digit($argv[2]) || (int) $argv[2] > 100) {
    fwrite(STDERR, "usage: php bin/grant-discount.php <subscription-id> <percent 0-100>\n");
    exit(2);
}

$services = billing_services(getenv('BILLING_DSN') ?: 'sqlite:' . __DIR__ . '/../var/billing.sqlite');
$subscription = $services['subscriptions']->find((int) $argv[1]);
if ($subscription === null) {
    fwrite(STDERR, "subscription not found\n");
    exit(1);
}

$meta = json_decode((string) $subscription['meta'], true, 512, JSON_THROW_ON_ERROR) ?: [];
$meta['discount_percent'] = (int) $argv[2];
$services['subscriptions']->updateMeta((int) $subscription['id'], $meta);

fwrite(STDOUT, sprintf("subscription %d: %d%% discount\n", $subscription['id'], $meta['discount_percent']));
