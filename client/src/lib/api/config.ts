/**
 * NSCT Pulse — Deployment & Runtime Configuration
 * Pure Vercel (Next.js + Express) + Supabase architecture with zero third-party platform dependencies.
 */

import { normalizeSupabaseUrl } from "@/lib/supabase/url";

export type BackendMode = "supabase_vercel" | "local_storage";

export interface ApiConfig {
  mode: BackendMode;
  serverUrl: string;
  supabaseUrl: string;
  features: {
    enableCuratedExplanations: boolean;
    enableAdaptiveDifficulty: boolean;
  };
}

export const API_CONFIG: ApiConfig = {
  mode: process.env.NEXT_PUBLIC_SUPABASE_URL ? "supabase_vercel" : "local_storage",
  serverUrl: process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_SERVER_URL || "",
  supabaseUrl: normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL, ""),
  features: {
    enableCuratedExplanations: true,
    enableAdaptiveDifficulty: true,
  },
};

