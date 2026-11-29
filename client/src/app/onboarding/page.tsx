"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePulse } from "@/context/PulseContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { ArrowRight, Sparkles, Building2, Phone, GraduationCap, Hash, CheckCircle2 } from "lucide-react";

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

  const [fullName, setFullName] = useState(user.name || "Talha Rehman");
  const [email, setEmail] = useState(user.email || "student@example.com");
  const [phoneNumber, setPhoneNumber] = useState("+92 300 1234567");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      let currentUserId = user.id || "usr-demo-01";
      if (isSupabaseConfigured()) {
        const { data } = await supabase.auth.getUser();
        if (data?.user?.id) {
          currentUserId = data.user.id;
        }
      }

      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUserId,
          fullName: fullName.trim(),
          email: email.trim(),
          phoneNumber: phoneNumber.trim(),
          university: selectedUni.name,
          semester: selectedSemester,
          uniPrefix: selectedUni.prefix,
        }),
      });

      const json = await res.json();
      if (!res.ok && !json.profile) {
        throw new Error(json.error || "Failed to create student profile");
      }

      const p = json.profile;
      const updatedProfile = {
        id: currentUserId,
        name: p.full_name || fullName,
        email: p.email || email,
        role: "Student (HEC NSCT Candidate)",
        campus: p.university || selectedUni.name,
        university: p.university || selectedUni.name,
        semester: p.semester || selectedSemester,
        phoneNumber: p.phone_number || phoneNumber,
        studentCode: p.student_code || `${selectedUni.prefix}-2026`,
      };

      setStudentProfile(updatedProfile);
      router.push("/dashboard");
    } catch (err: any) {
      console.error("[Onboarding Error]:", err);
      setErrorMsg(err.message || "An unexpected error occurred. Continuing with local profile.");
      // Fallback: save locally and proceed
      const fallbackCode = `${selectedUni.prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
      setStudentProfile({
        ...user,
        name: fullName,
        email,
        university: selectedUni.name,
        campus: selectedUni.name,
        semester: selectedSemester,
        phoneNumber,
        studentCode: fallbackCode,
      });
      setTimeout(() => router.push("/dashboard"), 800);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoBypass = () => {
    loginDemoStudent();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl bg-surface rounded-3xl border border-subtle shadow-editorial overflow-hidden">
        {/* Top Header Card */}
        <div className="bg-elevated p-8 sm:p-10 border-b border-subtle relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-lime/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas/20 border border-subtle/50 text-[11px] font-mono uppercase tracking-wider text-muted">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
              <span className="!text-[#F7F5EE] font-bold">STUDENT ONBOARDING</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black !text-[#F7F5EE] tracking-tight">
              Get your permanent <span className="text-lime">Student Room Code</span>
            </h1>

            <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-lg">
              Your unique code links your university and campus so you can participate in 1v1 Arena battles and track official NSCT benchmark pacing.
            </p>
          </div>
        </div>

        {/* Onboarding Form */}
        <div className="p-8 sm:p-10 space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400 font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name & Email (Auto-filled) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-primary mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                  placeholder="e.g. Talha Rehman"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-primary mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                  placeholder="student@university.edu.pk"
                />
              </div>
            </div>

            {/* 1. Phone / WhatsApp Number */}
            <div>
              <label className="block text-xs font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-lime" />
                <span>Phone / WhatsApp Number</span>
              </label>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                placeholder="+92 300 1234567"
              />
              <span className="text-[11px] text-muted mt-1 block">
                Used for instant match SMS notifications and verification.
              </span>
            </div>

            {/* 2. University Dropdown with Short Prefixes */}
            <div>
              <label className="block text-xs font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-lime" />
                <span>University / Institute</span>
              </label>
              <select
                value={selectedUni.prefix}
                onChange={(e) => {
                  const uni = UNIVERSITIES.find((u) => u.prefix === e.target.value) || UNIVERSITIES[0];
                  setSelectedUni(uni);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime cursor-pointer font-medium"
              >
                {UNIVERSITIES.map((uni) => (
                  <option key={uni.prefix} value={uni.prefix}>
                    {uni.name} ({uni.prefix})
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Current Semester */}
            <div>
              <label className="block text-xs font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-lime" />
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
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                        isSelected
                          ? "bg-elevated !text-[#F7F5EE] border-lime shadow-sm"
                          : "bg-canvas border-subtle text-muted hover:border-primary hover:text-primary"
                      }`}
                    >
                      {sem}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Code Generation Live Preview Card */}
            <div className="p-4 rounded-2xl bg-canvas border border-subtle flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[11px] font-mono text-muted uppercase tracking-wider block">
                  Generated Student Room Code
                </span>
                <span className="text-xs text-primary font-medium">
                  {selectedUni.name}
                </span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-elevated !text-[#C6F432] font-mono font-black text-sm tracking-widest shadow-sm flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5 text-lime" />
                <span>{selectedUni.prefix}-XXXX</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 rounded-2xl bg-lime text-lime-dark font-black text-xs sm:text-sm hover:opacity-95 transition-all shadow-lime-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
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
              className="text-xs font-mono font-bold text-primary hover:text-lime underline underline-offset-4 flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-lime" />
              <span>Use Demo Profile (CUI-2026) →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
