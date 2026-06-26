// This client uses the secret key and must NEVER be imported into
// any client component or anything that ships to the browser.
// It is only ever used inside app/api/**/route.js files, which run
// on the server.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

export function getAdminClient() {
  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error('Missing SUPABASE_URL or SUPABASE_SECRET_KEY environment variables.');
  }
  return createClient(supabaseUrl, supabaseSecretKey, {
    auth: { persistSession: false }
  });
}
