import { createBrowserClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";

const publicSupabaseUrl = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
const internalSupabaseUrl =
  typeof window === "undefined"
    ? normalizeSupabaseUrl(process.env.SUPABASE_INTERNAL_URL || publicSupabaseUrl)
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
export const supabase: SupabaseClient<any> =
  typeof window !== "undefined"
    ? createBrowserClient<any>(publicSupabaseUrl, supabaseAnonKey)
    : createClient<any>(internalSupabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });

// Server-side / Admin instance for API routes (lazy Proxy so Next.js build never fails if env vars load at runtime)
let _lazyAdmin: SupabaseClient<any> | null = null;
export const supabaseAdmin: SupabaseClient<any> = new Proxy({} as SupabaseClient<any>, {
  get(_target, prop) {
    if (!_lazyAdmin) {
      const url =
        typeof window === "undefined"
          ? normalizeSupabaseUrl(process.env.SUPABASE_INTERNAL_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)
          : normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
      const key =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        "placeholder-anon-key";
      _lazyAdmin = createClient<any>(url, key, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });
    }
    const value = (_lazyAdmin as any)[prop];
    return typeof value === "function" ? value.bind(_lazyAdmin) : value;
  },
});
