"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { User, Mail, Shield, Check, RotateCcw, LayoutDashboard, Key, ExternalLink } from "lucide-react";
import { getStoredUser, saveStoredUser, resetAllDataToDefault } from "@/lib/storage";
import { UserProfile } from "@/types";

export default function AccountPage() {
  const [user, setUser] = useState<UserProfile>({
    id: "user-1",
    name: "Talha Rehman",
    email: "talharehman2567@gmail.com",
    role: "Student",
  });
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) setUser(stored);
  }, []);

  const handleUpdateName = (newName: string) => {
    const updated = { ...user, name: newName };
    setUser(updated);
    saveStoredUser(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleResetData = () => {
    if (window.confirm("Reset all test sessions and accuracy progress back to default demo state?")) {
      resetAllDataToDefault();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Page Title */}
      <div className="space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-gray-400">
          ACCOUNT SETTINGS
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#141517] dark:text-[#F2F4F7]">
          Your <span className="marker-highlight">account</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-500">
          Your profile, email addresses, sign-in methods and security.
        </p>
      </div>

      {/* User Header Card matching screenshot #1 */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#161719] border border-[#E7E4DC] dark:border-[#27292D] shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#BEF264] text-black font-black text-lg flex items-center justify-center">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#141517] dark:text-white">
                {user.name}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#FAF8F5] dark:bg-[#202226] text-gray-500 border border-[#E5E1D7] dark:border-[#333]">
                {user.role}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">{user.email}</p>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-full bg-[#FAF8F5] dark:bg-[#202226] border border-[#E0DCD2] dark:border-[#333] text-xs font-semibold hover:border-black dark:hover:border-white transition-all shadow-sm flex items-center gap-1.5"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Dashboard</span>
        </Link>
      </div>

      {/* Main Settings Split Pane matching screenshot #1 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Nav */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-white dark:bg-[#161719] rounded-3xl p-4 border border-[#E7E4DC] dark:border-[#27292D] space-y-1">
            <div className="px-3 py-2 text-xs font-bold text-gray-400 uppercase font-mono">
              Account
            </div>
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === "profile"
                  ? "bg-black text-white dark:bg-[#BEF264] dark:text-black shadow-sm"
                  : "text-gray-600 dark:text-gray-300 hover:bg-[#FAF8F5] dark:hover:bg-[#1F2124]"
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === "security"
                  ? "bg-black text-white dark:bg-[#BEF264] dark:text-black shadow-sm"
                  : "text-gray-600 dark:text-gray-300 hover:bg-[#FAF8F5] dark:hover:bg-[#1F2124]"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Security</span>
            </button>
          </div>

          {/* Reset Demo Data Button */}
          <div className="p-4 rounded-3xl bg-[#FAF8F5] dark:bg-[#141518] border border-[#E7E4DC] dark:border-[#25282E] space-y-2">
            <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Demo Environment
            </div>
            <p className="text-[11px] text-gray-500">
              Reset sessions and analytics back to the default benchmark state.
            </p>
            <button
              onClick={handleResetData}
              className="w-full mt-2 py-2 px-3 rounded-xl border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset practice history</span>
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-8 bg-white dark:bg-[#161719] rounded-3xl p-6 sm:p-8 border border-[#E7E4DC] dark:border-[#27292D] shadow-sm space-y-6">
          {activeTab === "profile" ? (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-[#141517] dark:text-white pb-3 border-b border-[#F0ECE1] dark:border-[#24262B]">
                Profile details
              </h2>

              {/* Profile Name */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-[#F5F2EA] dark:border-[#1F2124]">
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Profile</div>
                  <div className="text-sm font-semibold text-[#141517] dark:text-white mt-1">
                    {user.name}
                  </div>
                </div>
                <button
                  onClick={() => {
                    const promptName = prompt("Enter new full name:", user.name);
                    if (promptName) handleUpdateName(promptName);
                  }}
                  className="text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white self-start sm:self-auto"
                >
                  Update profile
                </button>
              </div>

              {/* Email Addresses */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-[#F5F2EA] dark:border-[#1F2124]">
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Email addresses</div>
                  <div className="text-sm font-semibold text-[#141517] dark:text-white mt-1 flex items-center gap-2">
                    <span>{user.email}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#BEF264]/20 text-[#4D7C0F] dark:text-[#BEF264]">
                      Primary
                    </span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-mono">Managed</span>
              </div>

              {/* Connected accounts */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
                <div>
                  <div className="text-xs text-gray-400 font-mono uppercase">Connected accounts</div>
                  <div className="text-sm font-semibold text-[#141517] dark:text-white mt-1">
                    Google • {user.email}
                  </div>
                </div>
                <span className="text-xs text-gray-400 font-mono">Active</span>
              </div>

              {/* Clerk badge footer */}
              <div className="pt-6 border-t border-[#F0ECE1] dark:border-[#24262B] flex items-center justify-between text-xs text-gray-400 font-mono">
                <span>Secured by Clerk / Supabase Auth</span>
                <span className="text-emerald-500 flex items-center gap-1 font-bold">
                  <Check className="w-3.5 h-3.5" /> Authenticated
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-lg font-bold text-[#141517] dark:text-white pb-3 border-b border-[#F0ECE1] dark:border-[#24262B]">
                Security & Access
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#1A1C1F] border border-[#E8E4DA] dark:border-[#2C2E33] flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-xs sm:text-sm text-[#141517] dark:text-white">
                      Passwordless OAuth
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      Signed in via Google OAuth. Passwords are never stored on this server.
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold">
                    Enabled
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#1A1C1F] border border-[#E8E4DA] dark:border-[#2C2E33] flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-xs sm:text-sm text-[#141517] dark:text-white">
                      Two-Factor Authentication (2FA)
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      Provided automatically through your primary Google OAuth workspace.
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-gray-100 text-gray-700 dark:bg-[#25282E] dark:text-gray-300 font-bold">
                    Active
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
