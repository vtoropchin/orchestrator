<?php

declare(strict_types=1);

spl_autoload_register(static function (string $class): void {
    $prefix = 'Billing\\';
    if (!str_starts_with($class, $prefix)) {
        return;
    }
    $path = __DIR__ . '/src/' . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (is_file($path)) {
        require $path;
    }
});

use Billing\BillingService;
use Billing\CouponRepository;
use Billing\Database;
use Billing\Gateway\FakeGateway;
use Billing\Gateway\PaymentGateway;
use Billing\InvoiceRepository;
use Billing\Report\RevenueReport;
use Billing\SubscriptionRepository;
use Billing\WebhookHandler;

/**
 * @return array<string, object>
 */
function billing_services(string $dsn, ?PaymentGateway $gateway = null): array
{
    $pdo = Database::connect($dsn);
    $plans = require __DIR__ . '/config/plans.php';
    // The provider SDK adapter is wired in the deployment repo; locally we run against the fake.
    $gateway ??= new FakeGateway();

    $subscriptions = new SubscriptionRepository($pdo);
    $invoices = new InvoiceRepository($pdo);
    $coupons = new CouponRepository($pdo);

    return [
        'pdo' => $pdo,
        'gateway' => $gateway,
        'subscriptions' => $subscriptions,
        'invoices' => $invoices,
        'coupons' => $coupons,
        'billing' => new BillingService($pdo, $subscriptions, $invoices, $coupons, $plans, $gateway),
        'webhooks' => new WebhookHandler($pdo),
        'revenue' => new RevenueReport($pdo),
    ];
}
