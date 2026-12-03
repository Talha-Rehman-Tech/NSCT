import { createBrowserClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

const publicSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost:54321";
const internalSupabaseUrl =
  typeof window === "undefined"
    ? process.env.SUPABASE_INTERNAL_URL || publicSupabaseUrl
    : publicSupabaseUrl;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey;

export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== "https://placeholder-nsct.supabase.co" &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "placeholder-anon-key"
  );
};

// Client-side / Realtime instance with full SSR Cookie synchronization
export const supabase =
  typeof window !== "undefined"
    ? createBrowserClient(publicSupabaseUrl, supabaseAnonKey)
    : createClient(internalSupabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });

// Server-side / Admin instance for API routes
export const supabaseAdmin = createClient(internalSupabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});
