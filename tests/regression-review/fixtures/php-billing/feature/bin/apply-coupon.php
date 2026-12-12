<?php

declare(strict_types=1);

require __DIR__ . '/../bootstrap.php';

// Usage: php bin/apply-coupon.php <subscription-id> <coupon-code>
// Attaches a coupon to a subscription; it is applied starting with the next renewal.

if ($argc !== 3 || !ctype_digit($argv[1])) {
    fwrite(STDERR, "usage: php bin/apply-coupon.php <subscription-id> <coupon-code>\n");
    exit(2);
}

$services = billing_services(getenv('BILLING_DSN') ?: 'sqlite:' . __DIR__ . '/../var/billing.sqlite');

$coupon = $services['coupons']->find($argv[2]);
if ($coupon === null) {
    fwrite(STDERR, "coupon not found\n");
    exit(1);
}

$subscription = $services['subscriptions']->find((int) $argv[1]);
if ($subscription === null) {
    fwrite(STDERR, "subscription not found\n");
    exit(1);
}

$services['subscriptions']->applyCoupon((int) $subscription['id'], $coupon['code']);

fwrite(STDOUT, sprintf("subscription %d: coupon %s (%d%% off)\n", $subscription['id'], $coupon['code'], $coupon['percent_off']));
