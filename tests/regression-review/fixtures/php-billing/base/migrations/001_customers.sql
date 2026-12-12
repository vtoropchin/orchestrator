CREATE TABLE customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    gateway_customer_id TEXT NOT NULL,
    created_at TEXT NOT NULL
);
