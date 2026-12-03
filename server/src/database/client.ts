import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { config } from "../config/index.js";

let _adminClient: SupabaseClient | null = null;
let _anonClient: SupabaseClient | null = null;

export const isDatabaseConfigured = (): boolean => {
  return Boolean(
    config.supabaseUrl &&
    !config.supabaseUrl.includes("placeholder") &&
    config.supabaseServiceRoleKey &&
    !config.supabaseServiceRoleKey.includes("placeholder")
  );
};

export const getSupabaseAdmin = (): SupabaseClient => {
  if (_adminClient) return _adminClient;

  if (!config.supabaseServiceRoleKey || config.supabaseServiceRoleKey.includes("placeholder")) {
    throw new Error(
      "CONFIGURATION_ERROR: SUPABASE_SERVICE_ROLE_KEY is required for privileged database operations. Service key must not be omitted or substituted with anon key."
    );
  }

  _adminClient = createClient(config.supabaseUrl, config.supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return _adminClient;
};

export const getSupabaseAnon = (): SupabaseClient => {
  if (_anonClient) return _anonClient;

  _anonClient = createClient(config.supabaseUrl, config.supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return _anonClient;
};

// Export proxy for backwards compatibility
export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    const client = getSupabaseAdmin();
    const value = (client as any)[prop];
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});
