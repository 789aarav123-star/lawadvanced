-- Run this SQL in your Supabase SQL Editor (https://supabase.com/dashboard/project/lvtxicfnuhpgdioujizg/sql/new)
-- Creates the table to store contact form inquiries from the website.

CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  case_type TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- If the table already exists with phone as NUMERIC, run this to fix it:
ALTER TABLE public.contact_submissions ALTER COLUMN phone TYPE TEXT;

-- Turn on Row Level Security so only the service role key can access it
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow inserts from the service role (used by the API route)
-- The service_role key bypasses RLS automatically, so no policy is strictly needed.

