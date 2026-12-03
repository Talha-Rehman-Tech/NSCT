import dotenv from "dotenv";

dotenv.config();

export interface AppConfig {
  port: number;
  nodeEnv: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseServiceRoleKey: string;
  frontendUrl: string;
  clientUrls: string[];
  redirectUrl: string;
  adminEmails: string[];
  adminPasskey: string;
  adminTokenSecret: string;
  geminiApiKey: string | null;
  rateLimitWindowMs: number;
  rateLimitMaxRequests: number;
}

const stripTrailingSlashes = (raw: string): string => raw.trim().replace(/\/+$/, "");

const normalizeSupabaseUrl = (raw?: string): string => {
  const cleaned = stripTrailingSlashes(raw || "http://localhost:54321");
  try {
    return new URL(cleaned).origin;
  } catch {
    return cleaned.replace(/\/(rest|auth)\/v1$/i, "");
  }
};

const parseList = (raw?: string, fallback: string[] = []): string[] => {
  if (!raw) return fallback;
  return raw
    .split(",")
    .map((u) => stripTrailingSlashes(u))
    .filter(Boolean);
};

export const config: AppConfig = {
  port: parseInt(process.env.PORT || "5000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  supabaseUrl: normalizeSupabaseUrl(process.env.SUPABASE_URL),
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  frontendUrl: stripTrailingSlashes(process.env.FRONTEND_URL || "http://localhost:3000"),
  clientUrls: parseList(
    [stripTrailingSlashes(process.env.FRONTEND_URL || "http://localhost:3000"), process.env.CLIENT_URL]
      .filter(Boolean)
      .join(","),
    ["http://localhost:3000", "http://localhost:8080", "http://127.0.0.1:3000"]
  ),
  redirectUrl: stripTrailingSlashes(process.env.REDIRECT_URL || "http://localhost:5000/auth/callback"),
  adminEmails: parseList(process.env.ADMIN_EMAILS).map((e) => e.toLowerCase()),
  adminPasskey: process.env.ADMIN_PASSKEY || "",
  adminTokenSecret:
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_JWT_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "nsct-super-admin-fallback-secret",
  geminiApiKey: process.env.GEMINI_API_KEY || null,
  rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
  rateLimitMaxRequests: 300,
};
