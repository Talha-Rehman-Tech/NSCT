"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Shield,
  Check,
  RotateCcw,
  LayoutDashboard,
  Copy,
  Hash,
  Building2,
  GraduationCap,
  Phone,
  LogOut,
  Sparkles,
  Trash2,
  AlertTriangle,
  Lock,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";

export default function AccountPage() {
  const router = useRouter();
  const { user, isDemoMode, setStudentProfile, logout, deleteAccount, loadSampleProgress } = usePulse();
  const [activeTab, setActiveTab] = useState<"profile" | "security">("profile");

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || "+92 300 1234567");
  const [university, setUniversity] = useState(user?.university || user?.campus || "COMSATS University");
  const [semester, setSemester] = useState(user?.semester || "7th Semester");
  const [copiedCode, setCopiedCode] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Delete Account modal state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [showDeletePassword, setShowDeletePassword] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push("/login?redirect=/account");
    } else {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhoneNumber(user.phoneNumber || "");
      setUniversity(user.university || user.campus || "");
      setSemester(user.semester || "7th Semester");
    }
  }, [user, router]);

  if (!user) return null;

  const studentCode = user.studentCode || "CUI-2026";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(studentCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveError(null);
    setSavedSuccess(false);

    try {
      if (!isDemoMode) {
        const { apiFetch } = await import("@/services/apiClient");
        await apiFetch("/api/v1/me", {
          method: "PATCH",
          body: JSON.stringify({
            displayName: name.trim(),
            phoneNumber: phoneNumber.trim(),
            university: university.trim(),
            semester: semester.trim(),
          }),
        });
      }

      const updated = {
        ...user,
        name: name.trim(),
        email,
        phoneNumber: phoneNumber.trim(),
        university: university.trim(),
        campus: university.trim(),
        semester: semester.trim(),
      };
      setStudentProfile(updated);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err: any) {
      setSaveError(err?.message || "Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const handleOpenDeleteModal = () => {
    setDeletePassword("");
    setDeleteConfirmText("");
    setDeleteError(null);
    setShowDeleteModal(true);
  };

  const handleConfirmDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeleteError(null);

    if (deleteConfirmText.trim() !== "DELETE") {
      setDeleteError('Please type "DELETE" in capital letters to confirm.');
      return;
    }

    if (!isDemoMode && !deletePassword) {
      setDeleteError("Please enter your current password to verify account ownership.");
      return;
    }

    setIsDeleting(true);
    try {
      await deleteAccount(deletePassword, deleteConfirmText.trim());
      setShowDeleteModal(false);
      router.push("/login");
    } catch (err: any) {
      setDeleteError(err?.message || "Failed to delete account. Please verify your password.");
    } finally {
      setIsDeleting(false);
    }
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
          Your profile, official Student Room Code, campus affiliation, and security.
        </p>
      </div>

      {/* User Header Card */}
      <div className="p-6 sm:p-7 rounded-3xl bg-surface border border-subtle shadow-editorial flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-lime text-lime-dark font-black text-xl flex items-center justify-center font-mono shadow-sm">
            {user.name.charAt(0)}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-bold text-primary">
                {user.name}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-canvas text-muted border border-subtle">
                {user.role}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted font-mono">
              <span>{user.email}</span>
              <span>•</span>
              <span>{university}</span>
            </div>
          </div>
        </div>

        {/* Copyable Student Room Code Badge */}
        <div className="flex items-center gap-2.5">
          <div
            onClick={handleCopyCode}
            className="px-4 py-2 rounded-2xl bg-elevated border border-subtle shadow-sm flex items-center gap-2 cursor-pointer hover:border-lime/60 transition-all group"
            title="Click to copy your Student Room Code"
          >
            <Hash className="w-4 h-4 text-lime" />
            <div className="text-left">
              <span className="text-[9px] font-mono uppercase tracking-wider text-muted block leading-none">
                Student Room Code
              </span>
              <span className="font-mono font-black text-sm !text-[#C6F432] block leading-tight">
                {studentCode}
              </span>
            </div>
            {copiedCode ? (
              <span className="text-[10px] text-lime font-mono font-bold ml-1">✓ Copied</span>
            ) : (
              <Copy className="w-3.5 h-3.5 text-muted group-hover:text-lime ml-1 transition-colors" />
            )}
          </div>

          <Link
            href="/dashboard"
            className="px-4 py-3 rounded-2xl bg-canvas border border-subtle text-xs font-semibold hover:border-primary transition-all shadow-sm flex items-center gap-1.5 text-primary"
          >
            <LayoutDashboard className="w-4 h-4 text-lime" />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>

      {/* Main Settings Split Pane */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Nav */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-surface rounded-3xl p-4 border border-subtle space-y-1 shadow-editorial">
            <div className="px-3 py-2 text-xs font-bold text-muted uppercase font-mono">
              Settings
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${activeTab === "profile"
                  ? "bg-elevated !text-[#F7F5EE] shadow-sm font-bold"
                  : "text-muted hover:bg-canvas hover:text-primary"
                }`}
            >
              <User className="w-4 h-4" />
              <span>Student Profile</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("security")}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all ${activeTab === "security"
                  ? "bg-elevated !text-[#F7F5EE] shadow-sm font-bold"
                  : "text-muted hover:bg-canvas hover:text-primary"
                }`}
            >
              <Shield className="w-4 h-4" />
              <span>Security & Telemetry</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full px-4 py-3 rounded-2xl bg-surface border border-subtle text-xs font-bold text-red-500 hover:bg-red-500/10 hover:border-red-500/30 transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Right Content */}
        <div className="md:col-span-8 bg-surface rounded-3xl p-6 sm:p-8 border border-subtle shadow-editorial space-y-6">
          {activeTab === "profile" ? (
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-primary">Student Profile</h3>
                <p className="text-xs text-muted mt-0.5">
                  Update your contact info and university details used for 1v1 Arena (Beta) challenges.
                </p>
              </div>

              {/* Student Room Code Display */}
              <div className="p-4 rounded-2xl bg-canvas border border-subtle flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted block">
                    Permanent Student Room Code
                  </span>
                  <span className="font-mono font-black text-lg text-primary">
                    {studentCode}
                  </span>
                  <span className="text-[11px] text-muted block mt-0.5">
                    Share this code with your classmates in 1v1 Peer Arena (Beta) to duel on identical MCQs.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-3.5 py-2 rounded-xl bg-elevated !text-[#F7F5EE] text-xs font-bold font-mono hover:opacity-90 flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5 text-lime" />
                  <span>{copiedCode ? "Copied!" : "Copy"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1.5">
                    Email Address <span className="text-[10px] font-mono text-muted">(verified)</span>
                  </label>
                  <input
                    type="email"
                    readOnly
                    value={email}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas/60 border border-subtle text-xs text-muted cursor-not-allowed focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-lime" />
                    <span>Current Semester</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-primary mb-1.5 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-lime" />
                  <span>University / Campus</span>
                </label>
                <input
                  type="text"
                  required
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-lime"
                />
              </div>

              {saveError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-500 font-medium">
                  {saveError}
                </div>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-full bg-elevated !text-[#F7F5EE] text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer shadow-sm disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Save changes"}
                </button>
                {savedSuccess && (
                  <span className="text-xs font-mono text-lime font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> Saved successfully!
                  </span>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-primary">Security &amp; Data Management</h3>
                <p className="text-xs text-muted mt-0.5">
                  Manage your telemetry data, session security, or permanently delete your account.
                </p>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={loadSampleProgress}
                  className="w-full py-3.5 px-4 rounded-2xl bg-canvas border border-subtle hover:border-primary text-xs font-bold text-primary flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-lime" />
                    <span>Re-seed Sample Evaluator Progress</span>
                  </div>
                  <RotateCcw className="w-4 h-4 text-muted" />
                </button>
              </div>

              {/* Danger Zone: Delete Account */}
              <div className="pt-4 border-t border-subtle">
                <div className="p-5 rounded-2xl bg-red-500/[0.06] border border-red-500/25 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-red-600 dark:text-red-400">
                        Danger Zone — Delete Your Account
                      </div>
                      <p className="text-xs text-muted leading-relaxed">
                        {isDemoMode
                          ? "You are currently signed in with a temporary Demo Candidate session. Deleting clears all local demo telemetry and signs you out."
                          : "Permanently deletes your account, Student Room Code (" + studentCode + "), practice sessions, analytics telemetry, and 1v1 Arena records. This action cannot be undone."}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenDeleteModal}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{isDemoMode ? "Clear Demo Session & Exit" : "Delete My Account"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-surface border border-subtle shadow-2xl p-6 sm:p-7 space-y-5 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setShowDeleteModal(false)}
              className="absolute right-5 top-5 text-muted hover:text-primary transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-red-500/15 text-red-500 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-primary">
                  {isDemoMode ? "Clear Demo Account?" : "Delete Your Account Permanently?"}
                </h3>
                <p className="text-[11px] text-muted">
                  {isDemoMode
                    ? "Removes local demo session and test history from this browser."
                    : "This permanently erases all records for " + user.email}
                </p>
              </div>
            </div>

            {deleteError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-600 dark:text-red-400 font-medium">
                {deleteError}
              </div>
            )}

            <form onSubmit={handleConfirmDeleteAccount} className="space-y-4">
              {!isDemoMode && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-primary">
                    Enter your current password to verify
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showDeletePassword ? "text" : "password"}
                      required
                      value={deletePassword}
                      onChange={(e) => setDeletePassword(e.target.value)}
                      placeholder="Current password"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-canvas border border-subtle text-xs text-primary focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowDeletePassword(!showDeletePassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                    >
                      {showDeletePassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-primary">
                  Type <span className="font-mono text-red-500">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  required
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-subtle font-mono text-xs text-primary focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  disabled={isDeleting}
                  className="px-4 py-2.5 rounded-xl bg-canvas border border-subtle text-xs font-semibold text-primary hover:border-primary transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isDeleting || deleteConfirmText.trim() !== "DELETE"}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isDeleting ? "Deleting..." : "Permanently Delete"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
