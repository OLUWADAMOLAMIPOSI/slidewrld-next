// Safe to use in the browser. Uses the publishable key, which only
// has the access granted by RLS policies (read-only on products and
// settings). Never put the secret key in this file.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabaseBrowser = createClient(supabaseUrl, supabasePublishableKey);
