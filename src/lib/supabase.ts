import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// Public client-side Supabase endpoints (publishable key protected by PostgreSQL RLS).
// Environment variables (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY) always take precedence when set.
const DEFAULT_SUPABASE_URL = 'https://wcwpvfizxzrbsydmqhhc.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_seqUtsiGXh3xf-nd_q5Hjg_H5OfXuQB';

const projectUrl = (import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL).trim();
const publicKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY).trim();

let client: SupabaseClient | null = null;
let configurationError = '';

if (!projectUrl || !publicKey) {
  configurationError = 'missing';
} else {
  try {
    client = createClient(projectUrl, publicKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  } catch {
    configurationError = 'invalid';
  }
}

export const supabase = client;
export const supabaseConfigured = client !== null;
export const supabaseConfigurationError = configurationError;
