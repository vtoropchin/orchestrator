# billing

Subscription billing for the customer portal. Plain PHP 8.2+, SQLite via PDO.

## Layout

- `migrations/` — schema, applied in filename order by `Database::migrate()`.
- `src/` — repositories, `BillingService` (renewals), `WebhookHandler` (payment provider events), reports.
- `bin/` — CLI entry points. `bin/renew.php` runs every hour from cron.
- `config/plans.php` — plan catalog.

## Running

    BILLING_DSN=sqlite:var/billing.sqlite php bin/renew.php

Amounts are stored in minor units (cents). Timestamps are UTC, `Y-m-d H:i:s`.
