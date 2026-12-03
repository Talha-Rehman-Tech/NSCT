"use client";

import React, { useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface GoogleOAuthButtonProps {
  mode: "login" | "signup";
  onError?: (message: string) => void;
  disabled?: boolean;
}

/**
 * Shared Google OAuth action button using Supabase PKCE OAuth flow.
 */
export function GoogleOAuthButton({ mode, onError, disabled }: GoogleOAuthButtonProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleGoogleAuth = async () => {
    if (!isSupabaseConfigured()) {
      onError?.("Supabase is not configured. Please use the Demo access or configure Supabase env keys.");
      return;
    }

    setIsRedirecting(true);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });

      if (error) {
        throw error;
      }

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      const rawMsg = err?.message || "Unable to start Google sign-in.";
      const friendlyMsg = rawMsg.toLowerCase().includes("provider is not enabled")
        ? "Google OAuth provider is not enabled in your Supabase Auth settings yet. Add your Google Client ID & Secret in Supabase Authentication → Providers → Google."
        : rawMsg;
      onError?.(friendlyMsg);
      setIsRedirecting(false);
    }
  };

  const label = isRedirecting
    ? "Connecting to Google..."
    : mode === "signup"
    ? "Sign up with Google"
    : "Sign in with Google";

  return (
    <button
      type="button"
      onClick={handleGoogleAuth}
      disabled={disabled || isRedirecting}
      className="w-full py-3 px-4 rounded-2xl bg-canvas border border-subtle hover:border-primary text-xs sm:text-sm font-bold text-primary transition-all flex items-center justify-center gap-2.5 shadow-sm hover:shadow cursor-pointer disabled:opacity-50"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
