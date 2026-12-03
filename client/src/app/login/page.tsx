"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BarChart3,
  Swords,
  GraduationCap,
  Zap,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { GoogleOAuthButton } from "@/components/auth/GoogleOAuthButton";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get("redirect");
  const redirectUrl = rawRedirect && rawRedirect !== "/dashboard" && rawRedirect !== "/login" ? rawRedirect : "/";

  const { loginDemoStudent, setStudentProfile, user } = usePulse();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleForgotPassword = async () => {
    setErrorMessage(null);
    setResetMessage(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage("Please enter your registered email address first, then click Forgot password.");
      return;
    }
    if (!isSupabaseConfigured()) {
      setErrorMessage("Password reset requires a live Supabase connection.");
      return;
    }
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) throw error;
      setResetMessage(`Password reset instructions sent to ${cleanEmail}. Check your inbox (or Mailpit on port 54324 locally).`);
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to send password reset email.");
    }
  };

  const handleDemoBypass = () => {
    loginDemoStudent();
    router.push("/");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    if (!isSupabaseConfigured()) {
      loginDemoStudent();
      router.push(redirectUrl);
      return;
    }

    try {
      // 1. Supabase strictly handles user authentication with SSR Cookie persistence
      const cleanEmail = email.trim().toLowerCase();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) throw error;

      if (data?.user) {
        // 2. Fetch profile from canonical backend API
        let p: any = null;
        try {
          const { apiFetch } = await import("@/services/apiClient");
          const res = await apiFetch("/api/v1/me");
          p = res?.profile;
        } catch (fetchErr) {
          console.warn("[Login] Could not fetch profile immediately:", fetchErr);
        }

        if (p?.roomCode || p?.room_code) {
          setStudentProfile({
            id: data.user.id,
            name: p.displayName || p.display_name || user?.name || "Candidate",
            email: p.email || cleanEmail,
            role: "Student (HEC NSCT Candidate)",
            campus: p.university || "COMSATS University",
            university: p.university || "COMSATS University",
            semester: p.semester || "7th Semester",
            phoneNumber: p.phoneNumber || p.phone_number || "",
            studentCode: p.roomCode || p.room_code,
          });
          router.push(redirectUrl);
          return;
        }

        // If no room code yet, redirect to onboarding to generate code
        router.push("/onboarding");
        return;
      }

      router.push(redirectUrl);
    } catch (err: any) {
      console.error("[Login Error]:", err);
      let msg = err.message || "Sign-in failed. Please verify credentials.";
      if (msg.includes("Invalid login credentials") || msg.includes("invalid_grant")) {
        msg = "Invalid email or password. Please check your credentials and try again.";
      } else if (msg.includes("Email not confirmed")) {
        msg = "Your email has not been confirmed yet. Please verify your email via the confirmation link or OTP.";
      }
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[88vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#C6F432]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Luxury Split-Card */}
      <div className="w-full max-w-5xl bg-surface/90 backdrop-blur-xl rounded-[32px] border border-subtle shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10 transition-all">
        
        {/* LEFT COLUMN: Editorial Showcase (#0B0D0A) */}
        <div className="lg:col-span-5 bg-[#0B0D0A] !text-[#F7F5EE] p-8 sm:p-11 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden">
          {/* Internal ambient corner glow */}
          <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#C6F432]/15 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Header */}
          <div className="space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#C6F432] shadow-[0_0_8px_#C6F432] animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest !text-[#F7F5EE] font-bold">
                HEC NSCT EXAM SUITE • 2026
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-black !text-[#F7F5EE] tracking-tight leading-[1.15]">
                Prepare with precision. <br />
                <span className="text-[#C6F432]">Excel with confidence.</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed pt-1">
                The authoritative preparation portal for Pakistan&apos;s National Skills Competency Test across all 10 core computer science domains.
              </p>
            </div>

            {/* Feature Telemetry Pillars */}
            <div className="space-y-3 pt-3">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3.5 hover:bg-white/[0.07] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-[#C6F432]/10 text-[#C6F432] flex items-center justify-center shrink-0 border border-[#C6F432]/20">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Permanent Student Room Code</div>
                  <div className="text-[11px] text-neutral-400">Unique university prefix code for instant peer duels.</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3.5 hover:bg-white/[0.07] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-[#C6F432]/10 text-[#C6F432] flex items-center justify-center shrink-0 border border-[#C6F432]/20">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Cognitive Pacing Telemetry</div>
                  <div className="text-[11px] text-neutral-400">Millisecond hesitation tracking against 60s benchmark.</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3.5 hover:bg-white/[0.07] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-[#C6F432]/10 text-[#C6F432] flex items-center justify-center shrink-0 border border-[#C6F432]/20">
                  <Swords className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">1v1 Campus Peer Arena</div>
                  <div className="text-[11px] text-neutral-400">Real-time synchronized 5-MCQ sprint against fellow students.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Live Weightage Blueprint */}
          <div className="pt-6 mt-6 border-t border-white/10 z-10 space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-neutral-400">
              <span>HEC BLUEPRINT WEIGHTAGE</span>
              <span className="text-[#C6F432] font-bold">100% COVERAGE</span>
            </div>
            
            {/* Elegant Segmented Gradient Bar */}
            <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-white/10 p-0.5 gap-1">
              <div className="bg-[#C6F432] h-full rounded-full" style={{ width: "20%" }} title="Problem Solving: 20%" />
              <div className="bg-[#A3E635] h-full rounded-full" style={{ width: "10%" }} title="PF: 10%" />
              <div className="bg-[#84CC16] h-full rounded-full" style={{ width: "10%" }} title="DSA: 10%" />
              <div className="bg-[#65A30D] h-full rounded-full" style={{ width: "10%" }} title="SE: 10%" />
              <div className="bg-[#4D7C0F] h-full rounded-full" style={{ width: "10%" }} title="DB: 10%" />
              <div className="bg-[#3F6212] h-full rounded-full" style={{ width: "10%" }} title="Networks: 10%" />
              <div className="bg-[#65A30D] h-full rounded-full" style={{ width: "10%" }} title="Web Dev: 10%" />
              <div className="bg-[#84CC16] h-full rounded-full" style={{ width: "10%" }} title="AI & Data: 10%" />
              <div className="bg-[#A3E635] h-full rounded-full" style={{ width: "5%" }} title="OS: 5%" />
              <div className="bg-[#C6F432] h-full rounded-full" style={{ width: "5%" }} title="Cybersecurity: 5%" />
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 pt-0.5">
              <span>10 Competency Domains</span>
              <span>149 Verified Syllabus Topics</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Ultra-Clean Auth Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
          
          {/* Header & Segmented Pill Switcher */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-primary tracking-tight">Welcome back</h2>
                <p className="text-xs text-muted mt-0.5">Access your diagnostics and ongoing test sessions.</p>
              </div>

              {/* Segmented Log in / Sign up control */}
              <div className="flex items-center p-1 rounded-2xl bg-canvas border border-subtle">
                <span className="px-4 py-1.5 text-xs font-bold rounded-xl bg-elevated !text-[#F7F5EE] shadow-sm">
                  Log in
                </span>
                <Link
                  href="/signup"
                  className="px-4 py-1.5 text-xs font-semibold text-muted hover:text-primary transition-colors"
                >
                  Sign up
                </Link>
              </div>
            </div>

            {/* High-End Evaluator Instant Access Pill */}
            <div
              onClick={handleDemoBypass}
              className="p-3.5 rounded-2xl border border-[#C6F432]/30 bg-[#C6F432]/[0.08] hover:bg-[#C6F432]/[0.15] transition-all flex items-center justify-between gap-3 cursor-pointer group shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#C6F432] text-black flex items-center justify-center font-bold">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                </div>
                <div>
                  <div className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <span>Evaluator & Judge 1-Click Access</span>
                    <span className="text-[9px] font-mono uppercase bg-[#C6F432] text-black font-extrabold px-1.5 py-0.2 rounded">
                      INSTANT
                    </span>
                  </div>
                  <div className="text-[11px] text-muted">
                    Explore directly as candidate <strong>Talha (CUI-2026)</strong>.
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-primary group-hover:translate-x-0.5 transition-transform">
                <span>Enter</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C6F432]" />
              </div>
            </div>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 font-medium">
              {errorMessage}
            </div>
          )}

          {resetMessage && (
            <div className="p-3.5 rounded-2xl bg-[#C6F432]/15 border border-[#C6F432]/30 text-xs text-primary font-medium">
              {resetMessage}
            </div>
          )}

          {/* Form Area */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-primary">
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu.pk"
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-primary">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-[11px] text-muted hover:text-primary transition-colors cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-11 py-3 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-2xl bg-elevated !text-[#F7F5EE] hover:opacity-95 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mt-3 cursor-pointer disabled:opacity-50"
            >
              <span>{isLoading ? "Signing in..." : "Sign In to Portal"}</span>
              <ArrowRight className="w-4 h-4 text-[#C6F432]" />
            </button>

            {/* Divider */}
            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-subtle" />
              <span className="shrink-0 mx-3 text-[10px] font-mono uppercase tracking-wider text-muted">
                or continue with
              </span>
              <div className="flex-grow border-t border-subtle" />
            </div>

            {/* Google OAuth Login Button */}
            <GoogleOAuthButton
              mode="login"
              disabled={isLoading}
              onError={(msg) => setErrorMessage(msg)}
            />
          </form>

          {/* Bottom Security Footer */}
          <div className="text-center text-[11px] text-muted pt-4 border-t border-subtle flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C6F432]" />
            <span>Authenticated via Supabase Auth • Data managed via Express backend</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-xs">Loading login...</div>}>
      <LoginContent />
    </Suspense>
  );
}
