import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// The application must still start when the optional short-link service is not
// configured. Full Instagram, Reddit and TikTok URLs are processed locally.
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const isShortLinkServiceConfigured = Boolean(supabase);
