"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  BarChart3,
  Swords,
  GraduationCap,
  Zap,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { GoogleOAuthButton } from "@/components/auth/GoogleOAuthButton";

export default function SignupPage() {
  const router = useRouter();
  const { loginDemoStudent, setStudentProfile, user } = usePulse();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<"form" | "otp">("form");
  const [otpCode, setOtpCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDemoBypass = () => {
    loginDemoStudent();
    router.push("/dashboard");
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    // 1. Strict RFC 5322 Email Validation
    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMessage("Please enter a valid, complete email address (e.g. name@university.edu.pk).");
      setIsLoading(false);
      return;
    }

    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
      setErrorMessage("Password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a number.");
      setIsLoading(false);
      return;
    }

    const fullName = `${firstName} ${lastName}`.trim() || "Candidate";

    // 2. Pre-check email uniqueness
    try {
      const checkRes = await fetch(`/api/v1/auth/check-email?email=${encodeURIComponent(cleanEmail)}`);
      if (checkRes.ok) {
        const checkJson = await checkRes.json();
        const checkData = checkJson.data || checkJson;
        if (checkData.valid === false) {
          setErrorMessage(checkData.message || "Please enter a valid email address.");
          setIsLoading(false);
          return;
        }
        if (checkData.isUnique === false) {
          setErrorMessage(checkData.message || "An account with this email is already registered. Please Sign In.");
          setIsLoading(false);
          return;
        }
      }
    } catch (checkErr) {
      // Continue to Supabase signup if check endpoint is offline
    }

    if (!isSupabaseConfigured()) {
      // Offline / Demo mode
      setStudentProfile({
        id: user?.id || `usr-${Date.now()}`,
        role: "Student (HEC NSCT Candidate)",
        name: fullName,
        email: cleanEmail,
        studentCode: user?.studentCode || "CUI-2026",
      });
      router.push("/onboarding");
      return;
    }

    try {
      // 3. Supabase handles user authentication with SSR cookie persistence
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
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
          id: data.user.id,
          role: "Student (HEC NSCT Candidate)",
          name: fullName,
          email: cleanEmail,
          studentCode: user?.studentCode || "CUI-2026",
        });

        // If user session is established immediately (e.g. auto-confirm enabled)
        if (data.session) {
          router.push("/onboarding");
          return;
        } else {
          // If confirmation / OTP email was dispatched
          setStep("otp");
          return;
        }
      }

      router.push("/onboarding");
    } catch (err: any) {
      console.error("[Signup Error]:", err);
      let msg = err.message || "Sign-up failed. Please verify your details.";
      if (msg.includes("already registered") || msg.includes("already in use") || msg.includes("duplicate")) {
        msg = "An account with this email is already registered. Please Sign In.";
      }
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    if (!otpCode.trim()) {
      setErrorMessage("Please enter the verification code.");
      setIsLoading(false);
      return;
    }

    try {
      if (isSupabaseConfigured()) {
        const { data, error } = await supabase.auth.verifyOtp({
          email: email.trim(),
          token: otpCode.trim(),
          type: "signup",
        });

        if (error) {
          // Try email type
          const { error: err2 } = await supabase.auth.verifyOtp({
            email: email.trim(),
            token: otpCode.trim(),
            type: "email",
          });
          if (err2) throw error;
        }
      }

      router.push("/onboarding");
    } catch (err: any) {
      console.error("[OTP Verify Error]:", err);
      setErrorMessage(err.message || "Invalid or expired verification code.");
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
                CANDIDATE ONBOARDING • 2026
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-black !text-[#F7F5EE] tracking-tight leading-[1.15]">
                Get your permanent <br />
                <span className="text-[#C6F432]">Student Room Code.</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed pt-1">
                Create your verified candidate profile to unlock 1v1 Arena challenges, practice sets, and official HEC readiness metrics.
              </p>
            </div>

            {/* Feature Telemetry Pillars */}
            <div className="space-y-3 pt-3">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3.5 hover:bg-white/[0.07] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-[#C6F432]/10 text-[#C6F432] flex items-center justify-center shrink-0 border border-[#C6F432]/20">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Verified Campus Identity</div>
                  <div className="text-[11px] text-neutral-400">Generate your university-branded code (e.g., CUI-4829, FAST-1042).</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3.5 hover:bg-white/[0.07] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-[#C6F432]/10 text-[#C6F432] flex items-center justify-center shrink-0 border border-[#C6F432]/20">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Persistent Attempt History</div>
                  <div className="text-[11px] text-neutral-400">All practice exams & sprint scores stored in your personal telemetry.</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-3.5 hover:bg-white/[0.07] transition-colors">
                <div className="w-8 h-8 rounded-xl bg-[#C6F432]/10 text-[#C6F432] flex items-center justify-center shrink-0 border border-[#C6F432]/20">
                  <Swords className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold !text-[#F7F5EE]">Direct Peer Duels</div>
                  <div className="text-[11px] text-neutral-400">Send and receive 1v1 speed sprint invites instantly in the Arena.</div>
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

        {/* RIGHT COLUMN: Ultra-Clean Signup Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">

          {/* Header & Segmented Pill Switcher */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-primary tracking-tight">Create your account</h2>
                <p className="text-xs text-muted mt-0.5">Begin your NSCT diagnostic journey today.</p>
              </div>

              {/* Segmented Log in / Sign up control */}
              <div className="flex items-center p-1 rounded-2xl bg-canvas border border-subtle">
                <Link
                  href="/login"
                  className="px-4 py-1.5 text-xs font-semibold text-muted hover:text-primary transition-colors"
                >
                  Log in
                </Link>
                <span className="px-4 py-1.5 text-xs font-bold rounded-xl bg-elevated !text-[#F7F5EE] shadow-sm">
                  Sign up
                </span>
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
                    Skip signup and test directly as <strong>Talha (CUI-2026)</strong>.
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

          {/* Form Area */}
          {step === "otp" ? (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-4 rounded-2xl bg-canvas border border-subtle space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-lime font-bold">Email Verification</span>
                  <a
                    href="http://localhost:54324"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-mono text-lime hover:underline font-bold"
                  >
                    Open Mailbox (Port 54324) ↗
                  </a>
                </div>
                <p className="text-xs text-muted">
                  We sent a confirmation email &amp; verification code to <span className="font-bold text-primary">{email}</span>. Click the link in your email or enter the 6-digit OTP code below:
                </p>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-primary">6-Digit Verification OTP</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="123456"
                  className="w-full text-center tracking-widest font-mono text-lg py-3 rounded-2xl bg-canvas border border-subtle text-primary focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-all shadow-lime-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isLoading ? "Verifying..." : "Verify & Continue to Setup →"}</span>
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="text-xs text-muted hover:text-primary transition-colors underline"
                >
                  ← Back to Edit Details
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/onboarding")}
                  className="text-xs text-muted hover:text-primary transition-colors underline"
                >
                  Continue to Setup →
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-3.5">
              {/* Name Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-primary">First name</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Candidate"
                      className="w-full pl-9 pr-3 py-2.5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-primary">Last name</label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Name"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-primary">Email address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@university.edu.pk"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-primary">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="8+ chars (A-Z, a-z, 0-9)"
                    className="w-full pl-10 pr-11 py-2.5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password.length > 0 && (
                  <div className="flex flex-wrap gap-2 text-[10px] font-mono pt-0.5">
                    <span className={password.length >= 8 ? "text-lime font-bold" : "text-muted"}>
                      {password.length >= 8 ? "✓" : "•"} 8+ chars
                    </span>
                    <span className={/[A-Z]/.test(password) ? "text-lime font-bold" : "text-muted"}>
                      {/[A-Z]/.test(password) ? "✓" : "•"} Uppercase
                    </span>
                    <span className={/[a-z]/.test(password) ? "text-lime font-bold" : "text-muted"}>
                      {/[a-z]/.test(password) ? "✓" : "•"} Lowercase
                    </span>
                    <span className={/\d/.test(password) ? "text-lime font-bold" : "text-muted"}>
                      {/\d/.test(password) ? "✓" : "•"} Number
                    </span>
                  </div>
                )}
              </div>

              {/* Primary Action Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-2xl bg-elevated !text-[#F7F5EE] hover:opacity-95 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl mt-3 cursor-pointer disabled:opacity-50"
              >
                <span>{isLoading ? "Validating & Creating Account..." : "Continue to University Setup"}</span>
                <ArrowRight className="w-4 h-4 text-[#C6F432]" />
              </button>

              {/* Divider */}
              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-subtle" />
                <span className="shrink-0 mx-3 text-[10px] font-mono uppercase tracking-wider text-muted">
                  or continue with
                </span>
                <div className="flex-grow border-t border-subtle" />
              </div>

              {/* Google OAuth Signup Button */}
              <GoogleOAuthButton
                mode="signup"
                disabled={isLoading}
                onError={(msg) => setErrorMessage(msg)}
              />
            </form>
          )}

          {/* Bottom Security Footer */}
          <div className="text-center text-[11px] text-muted pt-3 border-t border-subtle flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C6F432]" />
            <span>Authenticated via Supabase Auth • Data managed via Express backend</span>
          </div>

        </div>
      </div>
    </div>
  );
}
