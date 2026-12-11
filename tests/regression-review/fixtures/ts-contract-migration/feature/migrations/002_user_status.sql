ALTER TABLE users ADD COLUMN status TEXT NOT NULL;
CREATE INDEX users_status_idx ON users (status);
