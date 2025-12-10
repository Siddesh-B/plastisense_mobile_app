/*
  # Create readings table for PlastiSense

  1. New Tables
    - `readings`
      - `id` (uuid, primary key) - Unique identifier for each reading
      - `voltage` (numeric) - Voltage value from optical sensor
      - `polymer_type` (text) - Classified polymer type (PET, HDPE, PVC, etc.)
      - `concentration` (numeric) - Concentration in μg/L
      - `created_at` (timestamptz) - Timestamp of reading

  2. Security
    - Enable RLS on `readings` table
    - Add policy for public read access (for testing without auth)
    - Add policy for public insert access (to allow Raspberry Pi to insert data)

  3. Indexes
    - Add index on created_at for efficient time-based queries
*/

CREATE TABLE IF NOT EXISTS readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  voltage numeric NOT NULL,
  polymer_type text NOT NULL,
  concentration numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE readings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
  ON readings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public insert access"
  ON readings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_readings_created_at ON readings(created_at DESC);
