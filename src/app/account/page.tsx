"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Mail, Shield, Check, RotateCcw, LayoutDashboard, Key, ExternalLink } from "lucide-react";
import { usePulse } from "@/context/PulseContext";

export default function AccountPage() {
  const { user, updateUser, loadSampleProgress } = usePulse();
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(name, email);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Page Title */}
      <div className="space-y-2">
        <div className="text-xs font-mono uppercase tracking-wider text-muted">
          ACCOUNT SETTINGS
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-primary">
          Your <span className="marker-highlight">account</span>
        </h1>
        <p className="text-sm sm:text-base text-muted">
          Your profile, email addresses, sign-in methods and security.
        </p>
      </div>

      {/* User Header Card matching mockup #1 */}
      <div className="p-6 rounded-3xl bg-surface border border-subtle shadow-editorial flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-lime text-lime-dark font-black text-lg flex items-center justify-center">
            {user.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-primary">
                {user.name}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-canvas text-muted border border-subtle">
                {user.role}
              </span>
            </div>
            <p className="text-xs text-muted font-mono mt-0.5">{user.email}</p>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-full bg-canvas border border-subtle text-xs font-semibold hover:border-primary transition-all shadow-sm flex items-center gap-1.5 text-primary"
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Dashboard</span>
        </Link>
      </div>

      {/* Main Settings Split Pane matching mockup #1 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Nav */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-surface rounded-3xl p-4 border border-subtle space-y-1 shadow-editorial">
            <div className="px-3 py-2 text-xs font-bold text-muted uppercase font-mono">
              Account
            </div>
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === "profile"
                  ? "bg-elevated text-elevated shadow-sm"
                  : "text-muted hover:bg-canvas hover:text-primary"
              }`}
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === "security"
                  ? "bg-elevated text-elevated shadow-sm"
                  : "text-muted hover:bg-canvas hover:text-primary"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Security</span>
            </button>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-8 bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-6">
          {activeTab === "profile" ? (
            <form onSubmit={handleUpdate} className="space-y-6">
              <h3 className="text-lg font-bold text-primary">Profile details</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-canvas border border-subtle text-sm text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-canvas border border-subtle text-sm text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-canvas border border-subtle space-y-1">
                  <div className="text-xs font-bold text-primary">Connected Accounts</div>
                  <div className="text-xs text-muted flex items-center justify-between">
                    <span>Google (talharehman2567@gmail.com)</span>
                    <span className="font-mono text-lime font-bold">Connected</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-elevated text-elevated text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Save changes
                </button>
                {savedSuccess && (
                  <span className="text-xs font-mono text-lime font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Saved!
                  </span>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-primary">Security &amp; Data Management</h3>
              <p className="text-xs text-muted leading-relaxed">
                Reset your progress or purge cached diagnostic test data to restart clean.
              </p>

              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={loadSampleProgress}
                  className="w-full py-3 px-4 rounded-2xl bg-canvas border border-subtle hover:border-primary text-xs font-bold text-primary flex items-center justify-between transition-colors"
                >
                  <span>Re-seed Sample Progress Data</span>
                  <RotateCcw className="w-4 h-4 text-lime" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
