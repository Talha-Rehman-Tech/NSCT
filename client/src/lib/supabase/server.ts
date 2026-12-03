import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { normalizeSupabaseUrl } from "@/lib/supabase/url";

export function createClient() {
  const cookieStore = cookies();
  const publicUrl = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseUrl = normalizeSupabaseUrl(process.env.SUPABASE_INTERNAL_URL || publicUrl);
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

  const cookieName = process.env.SUPABASE_INTERNAL_URL
    ? `sb-${new URL(publicUrl).hostname.split(".")[0]}-auth-token`
    : undefined;

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    ...(cookieName ? { cookieOptions: { name: cookieName } } : {}),
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options });
        } catch {
          // Handled when called from Server Component
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: "", ...options });
        } catch {
          // Handled when called from Server Component
        }
      },
    },
  });
}
