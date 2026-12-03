import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";

let _adminClient: SupabaseClient<any> | null = null;

export function createAdminClient(): SupabaseClient<any> {
  const supabaseUrl =
    process.env.SUPABASE_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "http://localhost:54321";
  const supabaseServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "placeholder-service-key";

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.warn("[AdminClient] SUPABASE_SERVICE_ROLE_KEY not configured. Falling back to anon/placeholder key.");
  }

  return createSupabaseClient<any>(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function getSupabaseAdmin(): SupabaseClient<any> {
  if (_adminClient) return _adminClient;
  _adminClient = createAdminClient();
  return _adminClient;
}

export const supabaseAdmin: SupabaseClient<any> = new Proxy({} as SupabaseClient<any>, {
  get(_target, prop) {
    const client = getSupabaseAdmin();
    const value = (client as any)[prop];
    return typeof value === "function" ? value.bind(client) : value;
  },
});
