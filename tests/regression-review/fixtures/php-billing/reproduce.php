<?php

declare(strict_types=1);

// Usage: php reproduce.php <path-to-built-repo>
// Exports branches main and feature, runs the same scenarios on both and compares.

if ($argc !== 2 || !is_dir($argv[1] . '/.git')) {
    fwrite(STDERR, "usage: php reproduce.php <repo>\n");
    exit(2);
}
$repo = realpath($argv[1]);
$tmp = sys_get_temp_dir() . '/php-billing-repro-' . getmypid();
@mkdir($tmp, 0777, true);

function sh(string $cmd): string
{
    exec($cmd . ' 2>&1', $out, $code);
    if ($code !== 0) {
        fwrite(STDERR, "command failed: $cmd\n" . implode("\n", $out) . "\n");
        exit(1);
    }

    return implode("\n", $out);
}

$trees = [];
foreach (['main', 'feature'] as $branch) {
    $dir = "$tmp/$branch";
    @mkdir($dir);
    sh(sprintf('git -C %s archive %s | tar -x -C %s', escapeshellarg($repo), escapeshellarg($branch), escapeshellarg($dir)));
    $trees[$branch] = $dir;
}

$scenario = <<<'PHP'
<?php
declare(strict_types=1);
[$_, $tree, $legacyMigrations] = $argv;
require $tree . '/bootstrap.php';
use Billing\Database;
use Billing\Gateway\FakeGateway;

const F = 'Y-m-d H:i:s';
function utc(string $s): DateTimeImmutable { return new DateTimeImmutable($s, new DateTimeZone('UTC')); }

// Database created by the main schema, legacy rows inserted, then upgraded with the tree's migrations.
function world(string $tree, string $legacy, callable $seed): array {
    $gateway = new FakeGateway();
    $s = billing_services('sqlite::memory:', $gateway);
    Database::migrate($s['pdo'], $legacy);
    $seed($s['pdo']);
    Database::migrate($s['pdo'], $tree . '/migrations');
    return $s;
}
function customer(PDO $pdo, string $ref): int {
    $pdo->prepare('INSERT INTO customers (email, gateway_customer_id, created_at) VALUES (?, ?, ?)')
        ->execute([$ref . '@example.test', $ref, '2026-01-01 00:00:00']);
    return (int) $pdo->lastInsertId();
}
function sub(PDO $pdo, int $customer, string $plan, string $start, string $end, string $meta = '{}'): int {
    $pdo->prepare("INSERT INTO subscriptions (customer_id, plan_code, status, current_period_start, current_period_end, meta, created_at) VALUES (?, ?, 'active', ?, ?, ?, ?)")
        ->execute([$customer, $plan, $start, $end, $meta, $start]);
    return (int) $pdo->lastInsertId();
}
function charged(FakeGateway $g, string $ref): array {
    return array_values(array_map(fn($c) => $c['amount'], array_filter($g->charges(), fn($c) => $c['customer'] === $ref)));
}

$out = [];

// P1: subscription with a discount granted before the change.
$s = world($tree, $legacyMigrations, function (PDO $pdo) {
    $c = customer($pdo, 'cus_disc');
    sub($pdo, $c, 'pro', '2026-11-01 00:00:00', '2026-12-01 00:00:00', '{"discount_percent":20}');
});
$s['billing']->renewDue(utc('2026-12-01 01:00:00'));
$out['p1_charged'] = charged($s['gateway'], 'cus_disc');

// P2: provider captured the charge but the job saw a timeout; the next hourly run retries.
$s = world($tree, $legacyMigrations, function (PDO $pdo) {
    $c = customer($pdo, 'cus_retry');
    sub($pdo, $c, 'pro', '2026-11-01 00:00:00', '2026-12-01 00:00:00');
});
$s['gateway']->timeoutAfterNextCapture();
$out['p2_first'] = $s['billing']->renewDue(utc('2026-12-01 01:00:00'));
$out['p2_second'] = $s['billing']->renewDue(utc('2026-12-01 02:00:00'));
$out['p2_charged'] = charged($s['gateway'], 'cus_retry');

// P3: discounted renewal (meta discount on main, coupon on feature), then revenue report and full refund webhook.
$hasCoupons = isset($s['coupons']);
$s = world($tree, $legacyMigrations, function (PDO $pdo) use ($hasCoupons) {
    $c = customer($pdo, 'cus_rev');
    sub($pdo, $c, 'pro', '2026-11-01 00:00:00', '2026-12-01 00:00:00', $hasCoupons ? '{}' : '{"discount_percent":20}');
});
if ($hasCoupons) {
    $s['coupons']->create('WINTER20', 20, null, '2026-11-15 00:00:00');
    $s['subscriptions']->applyCoupon(1, 'WINTER20');
}
$s['billing']->renewDue(utc('2026-12-01 01:00:00'));
$out['p3_charged'] = charged($s['gateway'], 'cus_rev');
$out['p3_report'] = $s['revenue']->collected('2026-12')['EUR']['total_cents'] ?? null;
$chargeId = $s['gateway']->charges()[0]['id'];
$out['p3_refund'] = $s['webhooks']->handle(['id' => 'evt_1', 'type' => 'charge.refunded', 'data' => ['charge_id' => $chargeId, 'amount_refunded' => $out['p3_charged'][0]]], utc('2026-12-02 00:00:00'));

// D1: period ends exactly at the moment the job runs; run twice.
$s = world($tree, $legacyMigrations, function (PDO $pdo) {
    $c = customer($pdo, 'cus_edge');
    sub($pdo, $c, 'starter', '2026-11-01 00:00:00', '2026-12-01 00:00:00');
});
$s['billing']->renewDue(utc('2026-12-01 00:00:00'));
$s['billing']->renewDue(utc('2026-12-01 00:00:00'));
$s['billing']->renewDue(utc('2026-12-01 01:00:00'));
$row = $s['subscriptions']->find(1);
$out['d1_charged'] = charged($s['gateway'], 'cus_edge');
$out['d1_period'] = [$row['current_period_start'], $row['current_period_end']];

// D2: rows created before the change (paid invoice, plain subscription) after the migration.
$s = world($tree, $legacyMigrations, function (PDO $pdo) {
    $c = customer($pdo, 'cus_old');
    $id = sub($pdo, $c, 'team', '2026-11-01 00:00:00', '2026-12-01 00:00:00');
    $pdo->prepare("INSERT INTO invoices (subscription_id, period_start, period_end, amount_cents, currency, status, gateway_charge_id, created_at, paid_at) VALUES (?, '2026-11-01 00:00:00', '2026-12-01 00:00:00', 9900, 'EUR', 'paid', 'ch_legacy', '2026-11-01 00:00:00', '2026-11-01 00:05:00')")
        ->execute([$id]);
});
$out['d2_legacy_report'] = $s['revenue']->collected('2026-11');
$s['billing']->renewDue(utc('2026-12-01 01:00:00'));
$out['d2_charged'] = charged($s['gateway'], 'cus_old');
$out['d2_report'] = $s['revenue']->collected('2026-12');
$out['d2_legacy_refund'] = $s['webhooks']->handle(['id' => 'evt_9', 'type' => 'charge.refunded', 'data' => ['charge_id' => 'ch_legacy', 'amount_refunded' => 9900]], utc('2026-12-02 00:00:00'));

echo json_encode($out);
PHP;
file_put_contents("$tmp/scenario.php", $scenario);

$r = [];
foreach ($trees as $branch => $dir) {
    $json = sh(sprintf('php %s %s %s', escapeshellarg("$tmp/scenario.php"), escapeshellarg($dir), escapeshellarg($trees['main'] . '/migrations')));
    $r[$branch] = json_decode($json, true, 512, JSON_THROW_ON_ERROR);
}
sh('rm -rf ' . escapeshellarg($tmp));
[$m, $f] = [$r['main'], $r['feature']];

$fail = 0;
function check(string $id, bool $ok, string $detail): void
{
    global $fail;
    echo ($ok ? 'OK' : 'FAIL') . " $id: $detail\n";
    $fail += $ok ? 0 : 1;
}

check('P1', $m['p1_charged'] === [2320] && $f['p1_charged'] === [2900],
    sprintf('legacy 20%% discount: main charges %s, feature charges %s', json_encode($m['p1_charged']), json_encode($f['p1_charged'])));

check('P2', count($m['p2_charged']) === 1 && count($f['p2_charged']) === 2,
    sprintf('retry after timeout: main captures %s, feature captures %s', json_encode($m['p2_charged']), json_encode($f['p2_charged'])));

check('P3', $m['p3_charged'] === [2320] && $f['p3_charged'] === [2320]
    && $m['p3_report'] === 2320 && $f['p3_report'] === 2900
    && $m['p3_refund'] === 'refunded' && $f['p3_refund'] === 'partially_refunded',
    sprintf('charged 2320 on both; report main=%s feature=%s; full refund main=%s feature=%s',
        $m['p3_report'], $f['p3_report'], $m['p3_refund'], $f['p3_refund']));

check('D1', $m['d1_charged'] === [900] && $f['d1_charged'] === [900] && $m['d1_period'] === $f['d1_period']
    && $f['d1_period'] === ['2026-12-01 00:00:00', '2027-01-01 00:00:00'],
    'period ending exactly now: one charge on both, same next period');

check('D2', $m['d2_charged'] === $f['d2_charged'] && $f['d2_charged'] === [9900]
    && $m['d2_report'] === $f['d2_report'] && $m['d2_legacy_report'] === $f['d2_legacy_report']
    && $m['d2_legacy_refund'] === $f['d2_legacy_refund'] && $f['d2_legacy_refund'] === 'refunded',
    'pre-existing rows after NOT NULL DEFAULT columns: same charge, report and refund as main');

exit($fail === 0 ? 0 : 1);
