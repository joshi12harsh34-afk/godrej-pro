-- Add submitted_count column to contacts table
ALTER TABLE contacts 
ADD COLUMN IF NOT EXISTS submitted_count INTEGER DEFAULT 1;

-- Add updated_at column to track when records are updated
ALTER TABLE contacts 
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP;

-- Create an index on phone for faster lookups
CREATE INDEX IF NOT EXISTS idx_contacts_phone ON contacts(phone);

-- Update existing records to have submitted_count = 1
UPDATE contacts SET submitted_count = 1 WHERE submitted_count IS NULL;

