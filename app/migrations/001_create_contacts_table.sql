-- Create contacts table for storing contact form submissions
CREATE TABLE IF NOT EXISTS contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50) NOT NULL,
    unit_type VARCHAR(100),
    message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Create an index on created_at for faster queries
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at);

-- Create an index on email for faster lookups (optional)
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);



