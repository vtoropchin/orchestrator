CREATE TABLE invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subscription_id INTEGER NOT NULL REFERENCES subscriptions(id),
    period_start TEXT NOT NULL,
    period_end TEXT NOT NULL,
    amount_cents INTEGER NOT NULL,
    currency TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open',
    gateway_charge_id TEXT NULL,
    created_at TEXT NOT NULL,
    paid_at TEXT NULL
);

CREATE INDEX invoices_subscription_period ON invoices (subscription_id, period_start);
CREATE INDEX invoices_charge ON invoices (gateway_charge_id);
