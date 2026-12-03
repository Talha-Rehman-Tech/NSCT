"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Users,
  UserPlus,
  Trash2,
  Search,
  RefreshCw,
  LogOut,
  KeyRound,
  Mail,
  Lock,
  Building2,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  Crown,
  Activity,
  Swords,
  Database,
  ArrowLeft,
  Eye,
  EyeOff,
  X,
  Copy,
  Check,
} from "lucide-react";

interface AudienceUser {
  id: string;
  email: string;
  displayName: string;
  roomCode: string | null;
  university: string | null;
  semester: string | null;
  phoneNumber: string | null;
  role: "super_admin" | "student";
  emailConfirmed: boolean;
  attemptsCount: number;
  createdAt: string;
  lastSignInAt: string | null;
}

interface AdminOverview {
  metrics: {
    totalAuthUsers: number;
    verifiedUsers: number;
    totalProfiles: number;
    superAdminCount: number;
    totalAttempts: number;
    totalBattles: number;
    totalQuestions: number;
  };
  universityDistribution: { university: string; count: number }[];
  recentUsers: AudienceUser[];
}

const UNIVERSITIES = [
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

const SEMESTERS = ["5th Semester", "6th Semester", "7th Semester", "8th Semester", "Graduated"];

function getServerBase(): string {
  const raw = process.env.NEXT_PUBLIC_SERVER_URL || process.env.NEXT_PUBLIC_API_URL || "";
  if (raw) return raw.replace(/\/+$/, "");
  if (typeof window !== "undefined" && window.location.hostname.includes("localhost")) {
    return "http://localhost:5000";
  }
  return "";
}

async function adminApi<T = any>(path: string, options: RequestInit = {}, token?: string | null): Promise<T> {
  const base = getServerBase();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${base}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = json?.error?.message || json?.error || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return json as T;
}

export default function SuperAdminDashboardPage() {
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminActor, setAdminActor] = useState<{ id: string; email: string } | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // Login state
  const [loginMode, setLoginMode] = useState<"passkey" | "credentials">("passkey");
  const [passkey, setPasskey] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPasskey, setShowPasskey] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard data
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [users, setUsers] = useState<AudienceUser[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "super_admin">("all");
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [actionBanner, setActionBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Create Account Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPhone, setNewPhone] = useState("+92 300 0000000");
  const [newUniPrefix, setNewUniPrefix] = useState("CUI");
  const [newSemester, setNewSemester] = useState("7th Semester");
  const [newRole, setNewRole] = useState<"student" | "super_admin">("student");
  const [createError, setCreateError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Delete User Modal
  const [deleteTarget, setDeleteTarget] = useState<AudienceUser | null>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadDashboardData = useCallback(
    async (tokenOverride?: string | null) => {
      const tok = tokenOverride !== undefined ? tokenOverride : adminToken;
      setIsLoadingData(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery.trim()) params.set("search", searchQuery.trim());
        if (roleFilter !== "all") params.set("role", roleFilter);

        const [ovData, usersData] = await Promise.all([
          adminApi<AdminOverview>("/api/v1/admin/overview", {}, tok),
          adminApi<{ users: AudienceUser[]; total: number }>(
            `/api/v1/admin/users?${params.toString()}`,
            {},
            tok
          ),
        ]);
        setOverview(ovData);
        setUsers(usersData.users || []);
      } catch (err: any) {
        setActionBanner({ type: "error", text: err?.message || "Failed to load admin telemetry." });
      } finally {
        setIsLoadingData(false);
      }
    },
    [adminToken, searchQuery, roleFilter]
  );

  useEffect(() => {
    async function verifyExistingSession() {
      let savedToken: string | null = null;
      try {
        savedToken = sessionStorage.getItem("nsct_admin_token");
      } catch {}

      try {
        const res = await adminApi<{ admin: { id: string; email: string } }>(
          "/api/v1/admin/me",
          {},
          savedToken
        );
        if (res?.admin) {
          setAdminToken(savedToken);
          setAdminActor(res.admin);
          await loadDashboardData(savedToken);
        }
      } catch {
        setAdminActor(null);
        setAdminToken(null);
      } finally {
        setIsCheckingSession(false);
      }
    }
    verifyExistingSession();
  }, []);

  useEffect(() => {
    if (adminActor) {
      const t = setTimeout(() => {
        loadDashboardData();
      }, 200);
      return () => clearTimeout(t);
    }
  }, [searchQuery, roleFilter, adminActor, loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      const payload =
        loginMode === "passkey"
          ? { passkey: passkey.trim() }
          : { email: loginEmail.trim().toLowerCase(), password: loginPassword };

      const res = await adminApi<{
        admin: { id: string; email: string };
        adminToken: string;
      }>("/api/v1/admin/login", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      try {
        sessionStorage.setItem("nsct_admin_token", res.adminToken);
      } catch {}
      setAdminToken(res.adminToken);
      setAdminActor(res.admin);
      setPasskey("");
      setLoginPassword("");
      await loadDashboardData(res.adminToken);
    } catch (err: any) {
      setLoginError(err?.message || "Super Admin authentication failed.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await adminApi("/api/v1/admin/logout", { method: "POST" }, adminToken);
    } catch {}
    try {
      sessionStorage.removeItem("nsct_admin_token");
    } catch {}
    setAdminToken(null);
    setAdminActor(null);
    setOverview(null);
    setUsers([]);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);
    setIsCreating(true);

    const uniObj = UNIVERSITIES.find((u) => u.prefix === newUniPrefix) || UNIVERSITIES[0];

    try {
      const res = await adminApi<{ user: AudienceUser }>(
        "/api/v1/admin/users",
        {
          method: "POST",
          body: JSON.stringify({
            displayName: newName.trim(),
            email: newEmail.trim().toLowerCase(),
            password: newPassword,
            phoneNumber: newPhone.trim(),
            university: uniObj.name,
            uniPrefix: uniObj.prefix,
            semester: newSemester,
            role: newRole,
          }),
        },
        adminToken
      );

      setShowCreateModal(false);
      setNewName("");
      setNewEmail("");
      setNewPassword("");
      setActionBanner({
        type: "success",
        text: `Created ${res.user.role === "super_admin" ? "Super Admin" : "Student"} account for ${res.user.email} (${res.user.roomCode}).`,
      });
      await loadDashboardData();
    } catch (err: any) {
      setCreateError(err?.message || "Failed to create account.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleToggleRole = async (target: AudienceUser) => {
    const nextRole = target.role === "super_admin" ? "student" : "super_admin";
    try {
      await adminApi(
        `/api/v1/admin/users/${target.id}/role`,
        {
          method: "PATCH",
          body: JSON.stringify({ role: nextRole }),
        },
        adminToken
      );
      setActionBanner({
        type: "success",
        text: `Updated ${target.email} role to ${nextRole === "super_admin" ? "Super Admin" : "Student"}.`,
      });
      await loadDashboardData();
    } catch (err: any) {
      setActionBanner({ type: "error", text: err?.message || "Failed to update role." });
    }
  };

  const handleConfirmDeleteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteTarget) return;
    setDeleteError(null);

    if (deleteConfirmText.trim() !== "DELETE") {
      setDeleteError('Please type "DELETE" to confirm.');
      return;
    }

    setIsDeleting(true);
    try {
      await adminApi(
        `/api/v1/admin/users/${deleteTarget.id}`,
        { method: "DELETE" },
        adminToken
      );
      setActionBanner({
        type: "success",
        text: `Permanently deleted account ${deleteTarget.email} and all associated Supabase records.`,
      });
      setDeleteTarget(null);
      setDeleteConfirmText("");
      await loadDashboardData();
    } catch (err: any) {
      setDeleteError(err?.message || "Failed to delete user account.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-[#0B0D0A] text-[#F7F5EE] flex items-center justify-center font-mono text-xs">
        Verifying Super Admin clearance...
      </div>
    );
  }

  // SEPARATED SUPER ADMIN AUTH GATE
  if (!adminActor) {
    return (
      <div className="min-h-screen bg-[#0B0D0A] text-[#F7F5EE] flex flex-col justify-center items-center p-4 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[300px] bg-[#C6F432]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="w-full max-w-md bg-[#121511] border border-white/10 rounded-[28px] p-7 sm:p-9 space-y-6 shadow-2xl relative z-10">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C6F432]/10 border border-[#C6F432]/30">
              <ShieldAlert className="w-3.5 h-3.5 text-[#C6F432]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C6F432] font-bold">
                ISOLATED SUPER ADMIN CONSOLE
              </span>
            </div>
            <Link
              href="/"
              className="text-xs text-neutral-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portal</span>
            </Link>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-black tracking-tight text-[#F7F5EE]">
              NSCT Pulse <span className="text-[#C6F432]">Super Admin</span>
            </h1>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Manage audience accounts, create candidates or administrators, inspect Supabase telemetry, and purge accounts.
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-black/40 border border-white/10">
            <button
              type="button"
              onClick={() => {
                setLoginMode("passkey");
                setLoginError(null);
              }}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                loginMode === "passkey"
                  ? "bg-[#C6F432] text-black shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Admin Passkey
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMode("credentials");
                setLoginError(null);
              }}
              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                loginMode === "credentials"
                  ? "bg-[#C6F432] text-black shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Supabase Admin Login
            </button>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 font-medium">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {loginMode === "passkey" ? (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F7F5EE]">
                  Super Admin Passkey
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPasskey ? "text" : "password"}
                    required
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder="Enter ADMIN_PASSKEY"
                    className="w-full pl-10 pr-10 py-3 rounded-2xl bg-black/50 border border-white/15 text-xs sm:text-sm font-mono text-[#F7F5EE] placeholder:text-neutral-500 focus:outline-none focus:border-[#C6F432]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasskey(!showPasskey)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                  >
                    {showPasskey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#F7F5EE]">Admin Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@nsctpulse.edu.pk"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-black/50 border border-white/15 text-xs sm:text-sm text-[#F7F5EE] placeholder:text-neutral-500 focus:outline-none focus:border-[#C6F432]"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#F7F5EE]">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPasskey ? "text" : "password"}
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter Supabase account password"
                      className="w-full pl-10 pr-10 py-3 rounded-2xl bg-black/50 border border-white/15 text-xs sm:text-sm text-[#F7F5EE] placeholder:text-neutral-500 focus:outline-none focus:border-[#C6F432]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasskey(!showPasskey)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
                    >
                      {showPasskey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 rounded-2xl bg-[#C6F432] text-black font-black text-xs sm:text-sm hover:opacity-95 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoggingIn ? "Authorizing..." : "Unlock Super Admin Console →"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // AUTHENTICATED SUPER ADMIN CONTROL PLANE
  const metrics = overview?.metrics || {
    totalAuthUsers: users.length,
    verifiedUsers: users.filter((u) => u.emailConfirmed).length,
    totalProfiles: users.filter((u) => u.roomCode).length,
    superAdminCount: users.filter((u) => u.role === "super_admin").length,
    totalAttempts: 0,
    totalBattles: 0,
    totalQuestions: 0,
  };

  return (
    <div className="min-h-screen bg-[#0B0D0A] text-[#F7F5EE]">
      {/* Dedicated Top Control Bar */}
      <header className="sticky top-0 z-30 bg-[#0B0D0A]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C6F432] text-black flex items-center justify-center font-black">
              <Crown className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-sm tracking-tight text-[#F7F5EE]">
                  NSCT Pulse Command
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-[#C6F432] text-black">
                  SUPER ADMIN
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-400 block">
                {adminActor.email}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white hover:border-white/25 transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Student App</span>
            </Link>
            <button
              type="button"
              onClick={() => loadDashboardData()}
              disabled={isLoadingData}
              className="px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-semibold text-neutral-200 hover:border-[#C6F432]/50 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#C6F432] ${isLoadingData ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Sync</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCreateError(null);
                setShowCreateModal(true);
              }}
              className="px-4 py-2 rounded-xl bg-[#C6F432] text-black text-xs font-black hover:opacity-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Create Account</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-red-500/10 border border-red-500/25 text-xs font-bold text-red-400 hover:bg-red-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {actionBanner && (
          <div
            className={`p-4 rounded-2xl border text-xs font-medium flex items-center justify-between ${
              actionBanner.type === "success"
                ? "bg-[#C6F432]/10 border-[#C6F432]/30 text-[#C6F432]"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            <span>{actionBanner.text}</span>
            <button
              type="button"
              onClick={() => setActionBanner(null)}
              className="opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Audience & Supabase Telemetry KPI Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-[#121511] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono">
              <span>TOTAL USERS</span>
              <Users className="w-4 h-4 text-[#C6F432]" />
            </div>
            <div className="text-3xl font-black font-mono text-[#F7F5EE]">
              {metrics.totalAuthUsers}
            </div>
            <div className="text-[11px] text-neutral-400">
              {metrics.verifiedUsers} verified • {metrics.superAdminCount} super admin(s)
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#121511] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono">
              <span>CAMPUS PROFILES</span>
              <GraduationCap className="w-4 h-4 text-[#C6F432]" />
            </div>
            <div className="text-3xl font-black font-mono text-[#F7F5EE]">
              {metrics.totalProfiles}
            </div>
            <div className="text-[11px] text-neutral-400">
              Issued unique Student Room Codes
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#121511] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono">
              <span>QUIZ ATTEMPTS</span>
              <Activity className="w-4 h-4 text-[#C6F432]" />
            </div>
            <div className="text-3xl font-black font-mono text-[#F7F5EE]">
              {metrics.totalAttempts}
            </div>
            <div className="text-[11px] text-neutral-400">
              Logged practice &amp; mock sessions
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#121511] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-neutral-400 text-xs font-mono">
              <span>ARENA &amp; BANK</span>
              <Swords className="w-4 h-4 text-[#C6F432]" />
            </div>
            <div className="text-3xl font-black font-mono text-[#F7F5EE]">
              {metrics.totalBattles}
            </div>
            <div className="text-[11px] text-neutral-400 flex items-center gap-1">
              <Database className="w-3 h-3 text-[#C6F432]" />
              <span>{metrics.totalQuestions.toLocaleString()} MCQs in Supabase</span>
            </div>
          </div>
        </section>

        {/* Audience Breakdown + Directory Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: University Audience Breakdown */}
          <div className="lg:col-span-4 p-6 rounded-3xl bg-[#121511] border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-black text-[#F7F5EE]">Audience by University</h2>
                <p className="text-[11px] text-neutral-400">Live campus distribution across Supabase Auth</p>
              </div>
              <Building2 className="w-4 h-4 text-[#C6F432]" />
            </div>

            <div className="space-y-3 pt-1">
              {(overview?.universityDistribution || []).length === 0 ? (
                <div className="text-xs text-neutral-500 py-4 text-center">
                  No registered campus profiles yet.
                </div>
              ) : (
                (overview?.universityDistribution || []).map((item) => {
                  const pct =
                    metrics.totalAuthUsers > 0
                      ? Math.round((item.count / metrics.totalAuthUsers) * 100)
                      : 0;
                  return (
                    <div key={item.university} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-200 font-medium truncate pr-2">
                          {item.university}
                        </span>
                        <span className="font-mono text-[#C6F432] font-bold shrink-0">
                          {item.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#C6F432] rounded-full transition-all"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right: User & Audience Management Table */}
          <div className="lg:col-span-8 p-6 rounded-3xl bg-[#121511] border border-white/10 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-black text-[#F7F5EE]">
                  User &amp; Audience Directory ({users.length})
                </h2>
                <p className="text-xs text-neutral-400">
                  Create accounts, promote Super Admins, or permanently purge users from Supabase.
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                {(["all", "student", "super_admin"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer ${
                      roleFilter === r
                        ? "bg-[#C6F432] text-black"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {r === "all" ? "All" : r === "super_admin" ? "Admins" : "Students"}
                  </button>
                ))}
              </div>
            </div>

            {/* Search bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, email, Room Code (e.g. CUI-4829), or university..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-black/40 border border-white/10 text-xs text-[#F7F5EE] placeholder:text-neutral-500 focus:outline-none focus:border-[#C6F432]"
              />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                    <th className="py-3 pr-4">User / Email</th>
                    <th className="py-3 pr-4">Room Code &amp; Campus</th>
                    <th className="py-3 pr-4">Role</th>
                    <th className="py-3 pr-4">Activity</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-neutral-500 font-mono">
                        {isLoadingData ? "Loading users from Supabase..." : "No matching users found."}
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => (
                      <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-white/10 text-[#C6F432] font-mono font-bold flex items-center justify-center shrink-0">
                              {u.displayName.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-[#F7F5EE] truncate flex items-center gap-1.5">
                                <span>{u.displayName}</span>
                                {u.emailConfirmed && (
                                  <CheckCircle2 className="w-3 h-3 text-[#C6F432] shrink-0" />
                                )}
                              </div>
                              <div className="text-[11px] font-mono text-neutral-400 truncate">
                                {u.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 pr-4">
                          {u.roomCode ? (
                            <div className="space-y-0.5">
                              <button
                                type="button"
                                onClick={() => handleCopy(u.id, u.roomCode!)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[11px] font-bold text-[#C6F432] hover:border-[#C6F432]/50 cursor-pointer"
                              >
                                <span>{u.roomCode}</span>
                                {copiedId === u.id ? (
                                  <Check className="w-2.5 h-2.5" />
                                ) : (
                                  <Copy className="w-2.5 h-2.5 opacity-60" />
                                )}
                              </button>
                              <div className="text-[11px] text-neutral-400 truncate max-w-[180px]">
                                {u.university || "No campus"}
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] font-mono text-neutral-500">
                              Pending onboarding
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 pr-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                              u.role === "super_admin"
                                ? "bg-[#C6F432]/15 text-[#C6F432] border border-[#C6F432]/30"
                                : "bg-white/[0.06] text-neutral-300 border border-white/10"
                            }`}
                          >
                            {u.role === "super_admin" && <Crown className="w-3 h-3" />}
                            <span>{u.role === "super_admin" ? "SUPER ADMIN" : "STUDENT"}</span>
                          </span>
                        </td>

                        <td className="py-3.5 pr-4">
                          <div className="font-mono text-neutral-200">{u.attemptsCount} attempts</div>
                          <div className="text-[10px] text-neutral-500 font-mono">
                            Joined {new Date(u.createdAt).toLocaleDateString()}
                          </div>
                        </td>

                        <td className="py-3.5 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleRole(u)}
                              className="px-2.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-[11px] font-semibold text-neutral-200 hover:border-[#C6F432]/50 transition-all cursor-pointer"
                              title={u.role === "super_admin" ? "Demote to Student" : "Promote to Super Admin"}
                            >
                              {u.role === "super_admin" ? "Demote" : "Make Admin"}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDeleteError(null);
                                setDeleteConfirmText("");
                                setDeleteTarget(u);
                              }}
                              className="p-2 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 hover:bg-red-500/20 transition-all cursor-pointer"
                              title="Permanently Delete Account"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* CREATE ACCOUNT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl bg-[#121511] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="absolute right-5 top-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-black text-[#F7F5EE] flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#C6F432]" />
                <span>Create Supabase Account</span>
              </h3>
              <p className="text-xs text-neutral-400">
                Creates an email-confirmed Supabase Auth user and assigns a permanent Student Room Code.
              </p>
            </div>

            {createError && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 font-medium">
                {createError}
              </div>
            )}

            <form onSubmit={handleCreateUser} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#F7F5EE]">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ayesha Khan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-[#F7F5EE] focus:outline-none focus:border-[#C6F432]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#F7F5EE]">Email Address</label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="ayesha@cui.edu.pk"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-[#F7F5EE] focus:outline-none focus:border-[#C6F432]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#F7F5EE]">
                    Password <span className="text-[10px] text-neutral-400">(8+ chars, A-z, 0-9)</span>
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="StrongPass123"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-[#F7F5EE] focus:outline-none focus:border-[#C6F432]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#F7F5EE]">Phone</label>
                  <input
                    type="tel"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs font-mono text-[#F7F5EE] focus:outline-none focus:border-[#C6F432]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-bold text-[#F7F5EE]">University</label>
                  <select
                    value={newUniPrefix}
                    onChange={(e) => setNewUniPrefix(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-[#F7F5EE] focus:outline-none focus:border-[#C6F432]"
                  >
                    {UNIVERSITIES.map((u) => (
                      <option key={u.prefix} value={u.prefix}>
                        {u.name} ({u.prefix})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#F7F5EE]">Semester</label>
                  <select
                    value={newSemester}
                    onChange={(e) => setNewSemester(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 text-xs text-[#F7F5EE] focus:outline-none focus:border-[#C6F432]"
                  >
                    {SEMESTERS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F7F5EE]">Account Role</label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setNewRole("student")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      newRole === "student"
                        ? "bg-[#C6F432] text-black border-[#C6F432]"
                        : "bg-black/40 text-neutral-300 border-white/15"
                    }`}
                  >
                    Student Candidate
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewRole("super_admin")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      newRole === "super_admin"
                        ? "bg-[#C6F432] text-black border-[#C6F432]"
                        : "bg-black/40 text-neutral-300 border-white/15"
                    }`}
                  >
                    <Crown className="w-3.5 h-3.5" />
                    <span>Super Admin</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-neutral-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="px-5 py-2.5 rounded-xl bg-[#C6F432] text-black text-xs font-black hover:opacity-95 disabled:opacity-50 cursor-pointer"
                >
                  {isCreating ? "Creating..." : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE USER CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl bg-[#121511] border border-red-500/30 p-6 sm:p-7 space-y-5 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="absolute right-5 top-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-red-500/15 text-red-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-[#F7F5EE]">Delete User Account?</h3>
                <p className="text-[11px] text-neutral-400">
                  Permanently erases <strong className="text-white">{deleteTarget.email}</strong>
                  {deleteTarget.roomCode ? ` (${deleteTarget.roomCode})` : ""} from Supabase Auth &amp; Database.
                </p>
              </div>
            </div>

            {deleteError && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 font-medium">
                {deleteError}
              </div>
            )}

            <form onSubmit={handleConfirmDeleteUser} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F7F5EE]">
                  Type <span className="font-mono text-red-400">DELETE</span> to confirm
                </label>
                <input
                  type="text"
                  required
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/15 font-mono text-xs text-[#F7F5EE] focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-semibold text-neutral-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isDeleting || deleteConfirmText.trim() !== "DELETE"}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isDeleting ? "Purging..." : "Delete Permanently"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
