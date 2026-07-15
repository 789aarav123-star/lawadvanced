import { createClient } from '@supabase/supabase-js';

// Support both NEXT_PUBLIC_ prefixed and non-prefixed env var names
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn(
    'Supabase credentials missing. Set SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY in environment variables.'
  );
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseServiceKey || ''
);
