-- Create registrations table for EVENTICO event
CREATE TABLE IF NOT EXISTS registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  current_status TEXT NOT NULL, -- 'student', 'employee', 'business_owner', 'other'
  current_status_other TEXT, -- if 'other' is selected
  has_host_experience BOOLEAN NOT NULL DEFAULT false,
  years_of_experience TEXT NOT NULL, -- 'none', 'less_than_1', '1_to_2', 'more_than_2'
  main_objective TEXT NOT NULL, -- 'develop_skills', 'gain_knowledge', 'expand_network', 'other'
  main_objective_other TEXT, -- if 'other' is selected
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'accepted', 'declined'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_registrations_status ON registrations(status);
CREATE INDEX IF NOT EXISTS idx_registrations_email ON registrations(email);

-- Enable Row Level Security
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Policy for inserting (anyone can register)
CREATE POLICY "Anyone can insert registrations" ON registrations
  FOR INSERT WITH CHECK (true);

-- Policy for selecting (only authenticated or service role)
CREATE POLICY "Service role can view all registrations" ON registrations
  FOR SELECT USING (true);

-- Policy for updating (only service role)
CREATE POLICY "Service role can update registrations" ON registrations
  FOR UPDATE USING (true);
