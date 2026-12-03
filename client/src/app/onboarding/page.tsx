"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePulse } from "@/context/PulseContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  ArrowRight,
  Sparkles,
  Building2,
  Phone,
  GraduationCap,
  Hash,
  ShieldCheck,
  CheckCircle2,
  Mail,
  User,
} from "lucide-react";

interface UniversityOption {
  name: string;
  prefix: string;
}

const UNIVERSITIES: UniversityOption[] = [
  { name: "COMSATS University Islamabad", prefix: "CUI" },
  { name: "FAST-NUCES", prefix: "FAST" },
  { name: "National University of Sciences & Technology (NUST)", prefix: "NUST" },
  { name: "University of Engineering and Technology (UET)", prefix: "UET" },
  { name: "Punjab University College of IT (PUCIT)", prefix: "PU" },
  { name: "Air University", prefix: "AIR" },
  { name: "Bahria University", prefix: "BU" },
  { name: "GIKI (Ghulam Ishaq Khan Institute)", prefix: "GIKI" },
  { name: "Other University / College", prefix: "NSCT" },
];

const SEMESTERS = [
  "5th Semester",
  "6th Semester",
  "7th Semester",
  "8th Semester",
  "Graduated",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, setStudentProfile, loginDemoStudent } = usePulse();

  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || "+92 ");
  const [selectedUni, setSelectedUni] = useState<UniversityOption>(UNIVERSITIES[0]);
  const [selectedSemester, setSelectedSemester] = useState(SEMESTERS[2]); // 7th Semester default
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sync with current supabase user if logged in
  useEffect(() => {
    async function loadAuthUser() {
      if (!isSupabaseConfigured()) return;
      try {
        const { data } = await supabase.auth.getUser();
        if (data?.user) {
          const u = data.user;
          const name = u.user_metadata?.full_name || u.email?.split("@")[0] || fullName;
          setFullName(name);
          if (u.email) setEmail(u.email);
        }
      } catch {}
    }
    loadAuthUser();
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value;
    // Always enforce +92 prefix
    if (!input.startsWith("+92")) {
      input = "+92 " + input.replace(/^\+?92\s*/, "").replace(/^0/, "");
    }

    // Strip non-digits after prefix
    const after = input.slice(4).replace(/\D/g, "").slice(0, 10); // max 10 digits (e.g. 300 0000000)

    let formatted = "+92 ";
    if (after.length > 3) {
      formatted += `${after.slice(0, 3)} ${after.slice(3)}`;
    } else {
      formatted += after;
    }
    setPhoneNumber(formatted);
  };

  const digitsAfterPrefix = phoneNumber.replace(/^\+92\s*/, "").replace(/\D/g, "");
  const isPhoneValid = digitsAfterPrefix.length >= 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    // 1. Validate full name
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg("Please enter your complete full name.");
      setIsSubmitting(false);
      return;
    }

    // 2. Strict email format validation
    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9]+([.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMsg("Please enter a valid, complete email address (e.g. name@university.edu.pk).");
      setIsSubmitting(false);
      return;
    }

    // 3. Strict Phone Number Validation (At least 10 digits after +92)
    if (!isPhoneValid) {
      setErrorMsg("Phone number must have at least 10 digits in the format: +92 300 0000000.");
      setIsSubmitting(false);
      return;
    }

    let currentUserId = user?.id || "usr-demo-01";
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (isSupabaseConfigured()) {
        const [{ data: userData }, { data: sessionData }] = await Promise.all([
          supabase.auth.getUser(),
          supabase.auth.getSession(),
        ]);
        if (userData?.user?.id) {
          currentUserId = userData.user.id;
        }
        if (sessionData?.session?.access_token) {
          headers["Authorization"] = `Bearer ${sessionData.session.access_token}`;
        }
      }

      const payloadBody = JSON.stringify({
        userId: currentUserId,
        fullName: fullName.trim(),
        email: cleanEmail,
        phoneNumber: phoneNumber.trim(),
        university: selectedUni.name,
        semester: selectedSemester,
        uniPrefix: selectedUni.prefix,
      });

      // Save profile and generate permanent Room Code via canonical modular API
      let res = await fetch("/api/v1/profile", {
        method: "POST",
        headers,
        body: payloadBody,
      });

      if (!res.ok) {
        // Fallback check
        res = await fetch("/api/profile", {
          method: "POST",
          headers,
          body: payloadBody,
        });
      }

      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          json?.error?.message ||
          (typeof json?.error === "string" ? json.error : "") ||
          json?.message ||
          "Failed to create student profile.";
        throw new Error(msg);
      }

      const p = json?.data || json?.profile || json;
      const updatedProfile = {
        id: currentUserId,
        name: p?.display_name || p?.full_name || fullName.trim(),
        email: p?.email || cleanEmail,
        role: "Student (HEC NSCT Candidate)",
        campus: p?.university || selectedUni.name,
        university: p?.university || selectedUni.name,
        semester: p?.semester || selectedSemester,
        phoneNumber: p?.phone_number || phoneNumber.trim(),
        studentCode: p?.room_code || p?.student_code || `${selectedUni.prefix}-2026`,
      };

      setStudentProfile(updatedProfile);
      router.refresh();
      window.location.assign("/dashboard");
    } catch (err: any) {
      console.error("[Onboarding Error]:", err);
      setErrorMsg(err?.message || "Failed to generate room code and save profile. Please verify your details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoBypass = () => {
    loginDemoStudent();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-[88vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#C6F432]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Luxury Onboarding Card */}
      <div className="w-full max-w-2xl bg-surface/90 backdrop-blur-xl rounded-[32px] border border-subtle shadow-2xl overflow-hidden relative z-10 transition-all">
        
        {/* Top Header Card (#0B0D0A) */}
        <div className="bg-[#0B0D0A] !text-[#F7F5EE] p-6 sm:p-10 border-b border-white/10 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#C6F432]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#C6F432] shadow-[0_0_8px_#C6F432] animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest !text-[#F7F5EE] font-bold">
                CAMPUS IDENTITY SETUP • STEP 2 OF 2
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black !text-[#F7F5EE] tracking-tight">
              Get your permanent <span className="text-[#C6F432]">Student Room Code</span>
            </h1>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-lg">
              Your unique code links your university and campus so you can participate in live 1v1 Arena battles and track official HEC benchmark readiness.
            </p>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-10 space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name & Email Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-primary">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                    placeholder="Talha Rehman"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-primary">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                    placeholder="talharehman2567@gmail.com"
                  />
                </div>
              </div>
            </div>

            {/* 1. Phone / WhatsApp Number */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-primary flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C6F432]" />
                  <span>Phone / WhatsApp Number</span>
                </label>
                <span className={`text-[11px] font-mono font-bold ${isPhoneValid ? "text-[#84CC16]" : "text-muted"}`}>
                  {isPhoneValid ? "✓ Format Valid" : `${digitsAfterPrefix.length}/10 digits`}
                </span>
              </div>
              <input
                type="tel"
                required
                maxLength={15}
                value={phoneNumber}
                onChange={handlePhoneChange}
                className="w-full px-4 py-3 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm font-mono text-primary placeholder:text-muted/60 focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all"
                placeholder="+92 300 1234567"
              />
              <span className="text-[11px] text-muted flex items-center justify-between">
                <span>Must be at least 10 digits in standard format (e.g. +92 300 0000000).</span>
                <span className="font-mono text-[10px]">PK (+92)</span>
              </span>
            </div>

            {/* 2. University Dropdown with Short Prefixes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-primary flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#C6F432]" />
                <span>University / Institute</span>
              </label>
              <select
                value={selectedUni.prefix}
                onChange={(e) => {
                  const uni = UNIVERSITIES.find((u) => u.prefix === e.target.value) || UNIVERSITIES[0];
                  setSelectedUni(uni);
                }}
                className="w-full px-4 py-3 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-primary focus:outline-none focus:border-[#C6F432] focus:ring-2 focus:ring-[#C6F432]/25 transition-all cursor-pointer font-medium"
              >
                {UNIVERSITIES.map((uni) => (
                  <option key={uni.prefix} value={uni.prefix}>
                    {uni.name} ({uni.prefix})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Current Semester */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-primary flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#C6F432]" />
                <span>Current Semester / Status</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SEMESTERS.map((sem) => {
                  const isSelected = selectedSemester === sem;
                  return (
                    <button
                      key={sem}
                      type="button"
                      onClick={() => setSelectedSemester(sem)}
                      className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all text-center cursor-pointer ${
                        isSelected
                          ? "bg-elevated !text-[#F7F5EE] border-[#C6F432] shadow-sm"
                          : "bg-canvas border-subtle text-muted hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {sem}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Code Generation Live Preview Card */}
            <div className="p-4 rounded-2xl bg-canvas border border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-muted uppercase tracking-wider block">
                  Generated Student Room Code
                </span>
                <span className="text-xs text-primary font-bold">
                  {selectedUni.name}
                </span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-elevated !text-[#C6F432] font-mono font-black text-sm tracking-widest shadow-sm flex items-center justify-center sm:justify-start gap-2 border border-white/10 shrink-0">
                <Hash className="w-4 h-4 text-[#C6F432]" />
                <span>{selectedUni.prefix}-XXXX</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#C6F432] text-black font-black text-xs sm:text-sm hover:opacity-95 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <span>{isSubmitting ? "Generating Student Code..." : "Complete Setup & Enter Dashboard"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Evaluator Bypass */}
          <div className="pt-4 border-t border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-muted text-[11px]">
              Evaluating or testing? Skip straight to demo setup:
            </span>
            <button
              type="button"
              onClick={handleDemoBypass}
              className="text-xs font-mono font-bold text-primary hover:text-[#C6F432] underline underline-offset-4 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C6F432]" />
              <span>Use Demo Profile (CUI-2026) →</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
