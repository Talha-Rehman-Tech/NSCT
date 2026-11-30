import dotenv from "dotenv";

dotenv.config();

export interface AppConfig {
  port: number;
  nodeEnv: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseServiceRoleKey: string;
  clientUrls: string[];
  geminiApiKey: string | null;
  rateLimitWindowMs: number;
  rateLimitMaxRequests: number;
}

const parseClientUrls = (raw?: string): string[] => {
  if (!raw) {
    return ["http://localhost:3000", "http://localhost:8080", "http://127.0.0.1:3000"];
  }
  return raw
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean);
};

export const config: AppConfig = {
  port: parseInt(process.env.PORT || "5000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  supabaseUrl: process.env.SUPABASE_URL || "http://localhost:54321",
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  clientUrls: parseClientUrls(process.env.CLIENT_URL),
  geminiApiKey: process.env.GEMINI_API_KEY || null,
  rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
  rateLimitMaxRequests: 300,
};
