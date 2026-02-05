CREATE TABLE IF NOT EXISTS event_logs (
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Required core fields
    event_name TEXT NOT NULL,
    event_type TEXT NOT NULL,

    -- Identity / session
    session_id TEXT,
    email TEXT,
    phone TEXT,
    name TEXT,

    -- Request / context
    ip_address TEXT,
    user_agent TEXT,
    event_source_url TEXT,
    path TEXT,
    search_params JSONB,
    headers JSONB,

    -- Marketing identifiers
    fbp TEXT,
    fbc TEXT,

    -- Arbitrary extra data for the event
    payload JSONB
);

CREATE INDEX IF NOT EXISTS idx_event_logs_created_at ON event_logs (created_at);
CREATE INDEX IF NOT EXISTS idx_event_logs_event_type ON event_logs (event_type);
CREATE INDEX IF NOT EXISTS idx_event_logs_session_id ON event_logs (session_id);


