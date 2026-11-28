"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { saveStoredUser } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("talharehman2567@gmail.com");
  const [password, setPassword] = useState("••••••••");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    saveStoredUser({
      id: "user-1",
      name: "Talha Rehman",
      email: email,
      role: "Student",
    });
    router.push("/dashboard");
  };

  const handleGoogleLogin = () => {
    saveStoredUser({
      id: "user-google-1",
      name: "Talha Rehman",
      email: "talharehman2567@gmail.com",
      role: "Student",
    });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-[#E5E2D9] shadow-editorial overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Dark Card (#0D0F0C) matching screenshot #4 */}
        <div className="md:col-span-6 bg-[#0D0F0C] text-white p-8 sm:p-10 flex flex-col justify-between border-r border-[#1F231D] relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-[#C6F432]/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6 z-10">
            <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#84CC16]"></span>
              <span>WELCOME BACK</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Pick up where you{" "}
              <span className="text-[#0D0F0C] bg-[#C6F432] px-2 py-0.5 rounded-md inline-block">
                left off.
              </span>
            </h1>

            <p className="text-sm text-gray-400 leading-relaxed">
              Your completed questions, unfinished sets and topics to revise are waiting.
            </p>

            {/* Checklist matching screenshot #4 */}
            <div className="space-y-3.5 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C6F432] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Resume unfinished sets</div>
                  <div className="text-[11px] text-gray-400">Answers are saved as you go.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C6F432] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Track completion</div>
                  <div className="text-[11px] text-gray-400">Only correct answers count.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C6F432] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Revise weak topics</div>
                  <div className="text-[11px] text-gray-400">Flagged from your own results.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Paper Weightage Bar at bottom */}
          <div className="pt-8 space-y-2 z-10 border-t border-[#1F231D]/80 mt-6">
            <div className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
              PAPER WEIGHTAGE
            </div>
            <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-[#1E2024] p-0.5 gap-1">
              <div className="bg-[#C6F432] h-full rounded-sm" style={{ width: "20%" }} />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#4D7C0F] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#3F6212] h-full rounded-sm" style={{ width: "5%" }} />
              <div className="bg-[#65A30D] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#84CC16] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#A3E635] h-full rounded-sm" style={{ width: "10%" }} />
              <div className="bg-[#C6F432] h-full rounded-sm" style={{ width: "5%" }} />
            </div>
            <div className="text-[10px] font-mono text-gray-500 pt-0.5">
              Problem Solving 20% • Programming Fundamentals 10% • DSA 10%
            </div>
          </div>
        </div>

        {/* Right Form Card matching screenshot #4 */}
        <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
          {/* Toggle pill: Log in / Sign up */}
          <div className="flex items-center justify-center p-1 rounded-full bg-[#F7F5EE] border border-[#E5E2D9] max-w-[200px] mx-auto">
            <span className="w-1/2 py-1.5 text-center text-xs font-bold rounded-full bg-[#0D0F0C] text-white shadow-sm">
              Log in
            </span>
            <Link
              href="/signup"
              className="w-1/2 py-1.5 text-center text-xs font-semibold text-gray-600 hover:text-black transition-colors"
            >
              Sign up
            </Link>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 max-w-sm mx-auto w-full">
            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 px-4 rounded-xl border border-[#E5E2D9] bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center justify-center gap-2 shadow-sm transition-colors"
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

            <div className="flex items-center gap-3 my-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-[10px] font-mono text-gray-400 uppercase">OR</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E5E2D9] text-xs text-[#0D0F0C] focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-700">
                  Password
                </label>
                <a href="#" className="text-[10px] text-gray-500 hover:text-black">
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E5E2D9] text-xs text-[#0D0F0C] focus:outline-none focus:ring-2 focus:ring-[#84CC16]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#0D0F0C] text-white font-semibold text-xs hover:bg-black transition-colors flex items-center justify-center gap-1.5 shadow-sm mt-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="text-center text-[11px] text-gray-400 pt-2 border-t border-[#E5E2D9]">
            Secure sign-in. Your password is never stored in plain text.
          </div>
        </div>
      </div>
    </div>
  );
}
