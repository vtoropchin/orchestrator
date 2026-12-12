CREATE TABLE coupons (
    code TEXT PRIMARY KEY,
    percent_off INTEGER NOT NULL CHECK (percent_off BETWEEN 1 AND 100),
    duration_cycles INTEGER NULL CHECK (duration_cycles IS NULL OR duration_cycles > 0),
    created_at TEXT NOT NULL
);

ALTER TABLE subscriptions ADD COLUMN coupon_code TEXT NULL REFERENCES coupons(code);
ALTER TABLE subscriptions ADD COLUMN coupon_cycles_used INTEGER NOT NULL DEFAULT 0;

ALTER TABLE invoices ADD COLUMN discount_cents INTEGER NOT NULL DEFAULT 0;
ALTER TABLE invoices ADD COLUMN coupon_code TEXT NULL;
