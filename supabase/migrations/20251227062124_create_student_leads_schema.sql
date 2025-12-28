/*
  # Student Lead Management System Schema

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `first_name` (text, required)
      - `last_name` (text, required)
      - `email` (text, required, unique)
      - `phone` (text)
      - `status` (text, default 'new') - Values: new, contacted, qualified, enrolled, lost
      - `source` (text) - Where the lead came from
      - `program_interest` (text) - Program they're interested in
      - `notes` (text) - Additional notes
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())
    
    - `activities`
      - `id` (uuid, primary key)
      - `lead_id` (uuid, foreign key to leads)
      - `activity_type` (text) - email, call, meeting, note
      - `description` (text)
      - `created_at` (timestamptz, default now())

  2. Indexes
    - Index on leads.email for faster lookups
    - Index on leads.status for filtering
    - Index on activities.lead_id for related queries

  3. Security
    - Enable RLS on both tables
    - Public read access for demo purposes (in production, restrict to authenticated users)
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text,
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'enrolled', 'lost')),
  source text,
  program_interest text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  activity_type text NOT NULL CHECK (activity_type IN ('email', 'call', 'meeting', 'note')),
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_activities_lead_id ON activities(lead_id);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to leads"
  ON leads FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to leads"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update to leads"
  ON leads FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to leads"
  ON leads FOR DELETE
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to activities"
  ON activities FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to activities"
  ON activities FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update to activities"
  ON activities FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to activities"
  ON activities FOR DELETE
  TO anon
  USING (true);