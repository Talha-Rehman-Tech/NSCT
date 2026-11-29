"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();
  const { loginDemoStudent, setStudentProfile, user } = usePulse();

  const [firstName, setFirstName] = useState("Talha");
  const [lastName, setLastName] = useState("Rehman");
  const [email, setEmail] = useState("talharehman2567@gmail.com");
  const [password, setPassword] = useState("••••••••");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDemoBypass = () => {
    loginDemoStudent();
    router.push("/dashboard");
  };

  const handleGoogleSignup = async () => {
    if (!isSupabaseConfigured()) {
      handleDemoBypass();
      return;
    }

    try {
      setIsLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (err: any) {
      console.error("[Google Auth Error]:", err);
      setErrorMessage(err.message || "Google sign-in failed. You can use the demo bypass.");
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    const fullName = `${firstName} ${lastName}`.trim() || "Talha Rehman";

    if (!isSupabaseConfigured()) {
      // Offline / Demo mode
      setStudentProfile({
        ...user,
        name: fullName,
        email,
      });
      router.push("/onboarding");
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) throw error;

      if (data?.user) {
        setStudentProfile({
          ...user,
          id: data.user.id,
          name: fullName,
          email,
        });
      }

      router.push("/onboarding");
    } catch (err: any) {
      console.error("[Signup Error]:", err);
      setErrorMessage(err.message || "Sign-up failed. Continuing to onboarding.");
      // Graceful fallback
      setStudentProfile({
        ...user,
        name: fullName,
        email,
      });
      setTimeout(() => router.push("/onboarding"), 1000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl bg-surface rounded-3xl border border-subtle shadow-editorial overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Dark Card (#0D0F0C) */}
        <div className="md:col-span-6 bg-elevated text-elevated p-8 sm:p-10 flex flex-col justify-between border-r border-subtle relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-lime/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6 z-10">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
              <span>CREATE YOUR ACCOUNT</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black !text-[#F7F5EE] leading-tight">
              Prepare the way the paper is{" "}
              <span className="text-elevated bg-lime px-2 py-0.5 rounded-md inline-block">
                weighted.
              </span>
            </h1>

            <p className="text-sm text-muted leading-relaxed">
              10 competency areas, 149 official topics and 1,000 explained MCQs.
            </p>

            {/* Checklist */}
            <div className="space-y-3.5 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Permanent Student Room Code</div>
                  <div className="text-[11px] text-muted">Join 1v1 Arena sprints with campus peers.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Timed weighted mocks</div>
                  <div className="text-[11px] text-muted">Split proportionally like the real HEC paper.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">An explanation for every answer</div>
                  <div className="text-[11px] text-muted">AI dry-run mistakes under 60-second test benchmarks.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Paper Weightage Bar at bottom */}
          <div className="pt-8 space-y-2 z-10 border-t border-subtle/80 mt-6">
            <div className="text-[10px] font-mono uppercase tracking-wider text-muted">
              OFFICIAL HEC NSCT WEIGHTAGE
            </div>
            <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-surface p-0.5 gap-1">
              <div className="bg-lime h-full rounded-sm" style={{ width: "20%" }} title="Problem Solving: 20%" />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} title="PF: 10%" />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} title="DSA: 10%" />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} title="SE: 10%" />
              <div className="bg-[#4D7C0F] h-full rounded-sm" style={{ width: "10%" }} title="DB: 10%" />
              <div className="bg-[#3F6212] h-full rounded-sm" style={{ width: "5%" }} title="OS: 5%" />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} title="Networks: 10%" />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} title="Web Dev: 10%" />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} title="AI & ML: 10%" />
              <div className="bg-lime h-full rounded-sm" style={{ width: "5%" }} title="Cybersecurity: 5%" />
            </div>
            <div className="text-[10px] font-mono text-muted pt-0.5">
              10 Competency Areas • 100% Curriculum Alignment
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
          {/* Evaluator Demo Bypass Banner */}
          <div className="p-3.5 rounded-2xl bg-canvas border border-subtle space-y-1.5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs font-mono font-bold text-primary">
              <Sparkles className="w-3.5 h-3.5 text-lime" />
              <span>EVALUATOR 1-CLICK ACCESS</span>
            </div>
            <button
              type="button"
              onClick={handleDemoBypass}
              className="w-full py-2.5 px-3 rounded-xl bg-lime text-lime-dark font-black text-xs hover:opacity-95 transition-all shadow-sm flex items-center justify-center gap-1.5"
            >
              <span>Continue as Demo Student (Talha - CUI-2026)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Toggle pill: Log in / Sign up */}
          <div className="flex items-center justify-center p-1 rounded-full bg-canvas border border-subtle max-w-[200px] mx-auto">
            <Link
              href="/login"
              className="w-1/2 py-1.5 text-center text-xs font-semibold text-muted hover:text-primary transition-colors"
            >
              Log in
            </Link>
            <span className="w-1/2 py-1.5 text-center text-xs font-bold rounded-full bg-elevated !text-[#F7F5EE] shadow-sm">
              Sign up
            </span>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-3.5 max-w-sm mx-auto w-full">
            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleSignup}
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-xl border border-subtle bg-surface hover:bg-canvas text-xs font-bold text-primary flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="flex items-center gap-3 my-2">
              <div className="flex-1 h-px bg-subtle" />
              <span className="text-[10px] font-mono text-muted uppercase">OR</span>
              <div className="flex-1 h-px bg-subtle" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-primary mb-1">
                  First name
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-primary mb-1">
                  Last name
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-primary mb-1">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-primary mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-xl bg-elevated !text-[#F7F5EE] font-semibold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 shadow-sm mt-2 cursor-pointer disabled:opacity-60"
            >
              <span>{isLoading ? "Creating Account..." : "Continue to Onboarding"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="text-center text-[11px] text-muted pt-2 border-t border-subtle flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-lime" />
            <span>Secure sign-up. Generated Student Code is unique & permanent.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
