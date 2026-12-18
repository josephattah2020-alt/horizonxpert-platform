import {createClient,type SupabaseClient} from '@supabase/supabase-js';

const projectUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const publicKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

let client:SupabaseClient|null = null;
let configurationError = '';

if (!projectUrl || !publicKey) {
  configurationError = 'missing';
} else {
  try {
    client = createClient(projectUrl,publicKey,{
      auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
    });
  } catch {
    configurationError = 'invalid';
  }
}

export const supabase = client;
export const supabaseConfigured = client !== null;
export const supabaseConfigurationError = configurationError;
