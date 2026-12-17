import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey && !url.includes('your-project'));

// Faqat PUBLIC anon key ishlatiladi — service_role hech qachon frontendga chiqmaydi.
export const supabase = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;
