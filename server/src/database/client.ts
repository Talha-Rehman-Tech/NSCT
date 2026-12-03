import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { config } from "../config/index.js";

let _adminClient: SupabaseClient | null = null;
let _anonClient: SupabaseClient | null = null;
let _oauthClient: SupabaseClient | null = null;
const _pkceMemoryStorage = new Map<string, string>();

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

/**
 * PKCE-configured Supabase client with in-memory verifier storage for server-side OAuth code exchange.
 */
export const getSupabaseOAuth = (): SupabaseClient => {
  if (_oauthClient) return _oauthClient;

  _oauthClient = createClient(config.supabaseUrl, config.supabaseAnonKey, {
    auth: {
      flowType: "pkce",
      persistSession: true,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      storage: {
        getItem: (key: string) => _pkceMemoryStorage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          _pkceMemoryStorage.set(key, value);
        },
        removeItem: (key: string) => {
          _pkceMemoryStorage.delete(key);
        },
      },
    },
  });

  return _oauthClient;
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
