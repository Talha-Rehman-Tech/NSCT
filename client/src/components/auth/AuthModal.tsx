"use client";

import React, { useState } from "react";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import { saveStoredUser } from "@/lib/storage";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("talharehman2567@gmail.com");
  const [firstName, setFirstName] = useState("Talha");
  const [lastName, setLastName] = useState("Rehman");
  const [password, setPassword] = useState("••••••••");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = mode === "signup" ? `${firstName} ${lastName}`.trim() : firstName || "Talha Rehman";
    saveStoredUser({
      id: "user-1",
      name: fullName,
      email: email,
      role: "Student",
    });
    if (onSuccess) onSuccess();
    onClose();
  };

  const handleGoogleSignIn = () => {
    saveStoredUser({
      id: "user-google-1",
      name: "Talha Rehman",
      email: "talharehman2567@gmail.com",
      role: "Student",
    });
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white dark:bg-[#161719] rounded-3xl border border-[#E7E4DC] dark:border-[#27292D] shadow-2xl overflow-hidden relative grid grid-cols-1 md:grid-cols-12 animate-scaleUp">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full text-gray-400 hover:text-black dark:hover:text-white bg-white/60 dark:bg-[#202226] border border-gray-200 dark:border-gray-700"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Dark Card matching screenshot #4 and #7 */}
        <div className="md:col-span-5 bg-[#0C0D0E] text-white p-7 sm:p-8 flex flex-col justify-between border-r border-[#222428] relative overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-[#BEF264]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6 z-10">
            <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#84CC16]"></span>
              <span>{mode === "login" ? "WELCOME BACK" : "CREATE YOUR ACCOUNT"}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {mode === "login" ? (
                <>
                  Pick up where you <span className="text-[#BEF264]">left off.</span>
                </>
              ) : (
                <>
                  Prepare the way the paper is <span className="text-[#BEF264]">weighted.</span>
                </>
              )}
            </h3>

            <p className="text-xs text-gray-400 leading-relaxed">
              Your completed questions, unfinished sets, and weak topics flagged for revision are waiting.
            </p>

            {/* Benefit Checkmarks matching screenshot */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Resume unfinished sets</div>
                  <div className="text-[11px] text-gray-400">Answers are saved as you go.</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Track completion</div>
                  <div className="text-[11px] text-gray-400">Mastery updates topic by topic.</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Revise weak topics</div>
                  <div className="text-[11px] text-gray-400">Flagged from your own test results.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Paper weightage mini indicator */}
          <div className="pt-6 border-t border-[#1F2125] mt-6 z-10 space-y-2">
            <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
              PAPER WEIGHTAGE
            </div>
            <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-white/10 p-0.5 gap-0.5">
              <div className="bg-[#BEF264] h-full rounded-sm" style={{ width: "20%" }} />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#4D7C0F] h-full rounded-sm" style={{ width: "50%" }} />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-gray-500 pt-0.5">
              <span>Problem Solving 20%</span>
              <span>PF 10%</span>
              <span>DSA 10%</span>
            </div>
          </div>
        </div>

        {/* Right Form Card matching screenshot #4 and #7 */}
        <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6">
          <div>
            {/* Login / Sign Up Tabs */}
            <div className="flex p-1 rounded-2xl bg-[#FAF8F5] dark:bg-[#1E2024] border border-[#E7E4DC] dark:border-[#2B2E33] mb-6">
              <button
                type="button"
                onClick={() => setMode("login")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  mode === "login"
                    ? "bg-black text-white dark:bg-[#BEF264] dark:text-black shadow-sm"
                    : "text-gray-500 hover:text-black dark:hover:text-white"
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  mode === "signup"
                    ? "bg-black text-white dark:bg-[#BEF264] dark:text-black shadow-sm"
                    : "text-gray-500 hover:text-black dark:hover:text-white"
                }`}
              >
                Sign up
              </button>
            </div>

            <div className="mb-5">
              <h4 className="text-xl font-bold text-[#141517] dark:text-white">
                {mode === "login" ? "Sign in to your account" : "Create your account"}
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">
                Welcome! Please fill in your details to continue.
              </p>
            </div>

            {/* Google OAuth Button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full py-3 px-4 rounded-2xl border border-[#E0DCD2] dark:border-[#2C2E33] bg-white dark:bg-[#1C1E22] hover:bg-gray-50 dark:hover:bg-[#22252A] text-xs font-semibold text-[#141517] dark:text-white flex items-center justify-center gap-2.5 transition-all shadow-sm mb-4"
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

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#EAE6DD] dark:border-[#27292D]" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-mono">
                <span className="bg-white dark:bg-[#161719] px-2 text-gray-400">OR</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3 text-left">
              {mode === "signup" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-gray-500 mb-1">
                      First name
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1A1C1F] border border-[#E5E1D7] dark:border-[#2C2E33] text-xs text-[#141517] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#84CC16]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-gray-500 mb-1">
                      Last name
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1A1C1F] border border-[#E5E1D7] dark:border-[#2C2E33] text-xs text-[#141517] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#84CC16]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-mono text-gray-500 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1A1C1F] border border-[#E5E1D7] dark:border-[#2C2E33] text-xs text-[#141517] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#84CC16]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-500 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#1A1C1F] border border-[#E5E1D7] dark:border-[#2C2E33] text-xs text-[#141517] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#84CC16]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-2xl bg-[#0C0D0E] dark:bg-[#BEF264] text-white dark:text-black font-bold text-xs hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Form Footer */}
          <div className="pt-4 border-t border-[#F0ECE1] dark:border-[#222428] text-center text-[10px] text-gray-400 font-mono">
            Secured by Clerk / Supabase. Passwords are never stored on our servers.
          </div>
        </div>
      </div>
    </div>
  );
}
