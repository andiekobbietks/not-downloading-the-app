import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

type SupabaseClient = ReturnType<typeof createClient>;

let client: SupabaseClient | null = null;

// The application must still start when the optional short-link service is not
// configured. Full social URLs are processed locally without Supabase.
if (supabaseUrl && supabaseAnonKey) {
  try {
    client = createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('Short-link expansion is unavailable because the Supabase configuration is invalid.', error);
  }
}

export const supabase = client;
export const isShortLinkServiceConfigured = Boolean(client);
