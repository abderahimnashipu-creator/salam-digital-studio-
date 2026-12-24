import { createClient } from '@supabase/supabase-js';

function getCleanSupabaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  if (!raw) return 'https://supabase.co';
  try {
    return new URL(raw).origin;
  } catch {
    return raw.replace(/\/+$/, '');
  }
}

const supabaseUrl = getCleanSupabaseUrl();
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export function getServiceSupabase() {
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });
}
