import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "@/config/env";

/**
 * Lazily-created Supabase client. Returns `null` when credentials aren't
 * configured yet (e.g. during local scaffolding before a real project is
 * connected) instead of throwing, so the rest of the app can render with
 * mock data and swap over once VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
 * are set in .env.local.
 */
let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (client) return client;
  if (!env.supabaseUrl || !env.supabaseAnonKey) {
    return null;
  }
  client = createClient(env.supabaseUrl, env.supabaseAnonKey);
  return client;
}

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey);
