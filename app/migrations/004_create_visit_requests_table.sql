CREATE TABLE IF NOT EXISTS visit_requests (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    interested_in VARCHAR(255) NOT NULL,
    preferred_date DATE NOT NULL,
    preferred_time VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_visit_requests_created_at ON visit_requests (created_at);
CREATE INDEX IF NOT EXISTS idx_visit_requests_phone ON visit_requests (phone);


