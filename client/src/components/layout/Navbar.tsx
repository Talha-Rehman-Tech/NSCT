"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Clock,
  LayoutDashboard,
  Swords,
  Moon,
  Sun,
  Menu,
  X,
  Sparkles,
  CheckCircle2,
  Copy,
  Hash,
  LogOut,
  LogIn,
  User,
  Settings,
  ChevronDown,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isDarkMode, toggleTheme, user, logout, loginDemoStudent, loadSampleProgress, sampleProgressLoaded } = usePulse();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setProfileDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleCopyCode = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (user?.studentCode) {
      navigator.clipboard.writeText(user.studentCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  // Unauthenticated guests only see Syllabus and Practice; authenticated users get Dashboard and 1v1 Arena
  const navLinks = user
    ? [
        { href: "/syllabus", label: "Syllabus", icon: BookOpen },
        { href: "/practice", label: "Practice", icon: Clock },
        { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/arena", label: "1v1 Arena", icon: Swords, isBeta: true },
      ]
    : [
        { href: "/syllabus", label: "Syllabus", icon: BookOpen },
        { href: "/practice", label: "Practice", icon: Clock },
      ];

  return (
    <header
      className={`sticky top-4 z-40 mx-3 mt-4 border border-subtle bg-canvas/90 shadow-editorial backdrop-blur-md transition-all duration-300 sm:mx-6 lg:mx-10 ${
        mobileMenuOpen ? "rounded-3xl xl:rounded-full" : "rounded-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Mark: [P] NSCT Pulse */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-elevated text-lime flex items-center justify-center font-mono font-black text-sm shadow-sm border border-subtle relative">
            <span>P</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-canvas bg-lime" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-primary leading-none">
              NSCT <span className="text-primary font-black">Pulse</span>
            </span>
            <span className="text-[10px] font-mono text-muted uppercase tracking-widest leading-none mt-0.5">
              HEC Exam Platform
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center space-x-1.5">
          {navLinks.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all duration-150 flex items-center gap-1.5 border ${
                  isActive
                    ? "bg-elevated !text-[#F7F5EE] border-elevated shadow-sm font-bold"
                    : "border-transparent text-muted hover:text-[#0D0F0C] dark:hover:text-[#F7F5EE] hover:bg-surface hover:border-subtle"
                }`}
              >
                <item.icon className={`w-3.5 h-3.5 ${isActive ? "!text-[#F7F5EE] opacity-100" : "opacity-75"}`} />
                <span className={isActive ? "!text-[#F7F5EE]" : ""}>{item.label}</span>
                {item.isBeta && (
                  <span className={`text-[8px] font-mono font-black uppercase px-1.5 py-0.5 rounded leading-none tracking-wider ${
                    isActive ? "bg-lime text-lime-dark" : "bg-lime/20 text-lime border border-lime/30"
                  }`}>
                    BETA
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls: Load Sample Progress + Dark Mode Toggle + Profile Pill */}
        <div className="hidden xl:flex items-center gap-3">
          {/* Quick Evaluator / Judge Action: "Load Sample Progress" */}
          <button
            onClick={loadSampleProgress}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 border shadow-sm ${
              sampleProgressLoaded
                ? "bg-lime text-lime-dark border-lime"
                : "bg-surface text-primary border-subtle hover:border-primary"
            }`}
            title="Seeds realistic student progress, weak SQL topics, and test attempts for evaluators"
          >
            {sampleProgressLoaded ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-lime-dark" />
                <span>Progress Loaded!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-lime" />
                <span>Load Sample Progress</span>
              </>
            )}
          </button>

          {/* Sun / Moon Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-8 h-8 rounded-full border border-subtle bg-surface text-primary flex items-center justify-center hover:border-primary transition-colors shadow-sm"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-gray-700" />
            )}
          </button>

          {/* User Auth Section */}
          {user ? (
            <div className="flex items-center gap-2 relative" ref={dropdownRef}>
              {/* Permanent Copyable Student Room Code Badge */}
              {user.studentCode && (
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded-full bg-elevated !text-[#C6F432] font-mono font-bold text-[11px] border border-subtle shadow-sm flex items-center gap-1.5 hover:scale-105 transition-all cursor-pointer"
                  title="Click to copy your permanent Student Room Code"
                >
                  <Hash className="w-3 h-3 text-lime" />
                  <span>{user.studentCode}</span>
                  {copiedCode ? (
                    <span className="text-[10px] text-lime">✓ Copied</span>
                  ) : (
                    <Copy className="w-2.5 h-2.5 text-muted hover:text-lime" />
                  )}
                </button>
              )}

              {/* Profile Pill Trigger with Dropdown */}
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-subtle bg-surface hover:border-primary shadow-sm transition-all cursor-pointer"
                title="Account menu"
              >
                <div className="w-6 h-6 rounded-full bg-lime text-lime-dark font-mono font-bold text-xs flex items-center justify-center">
                  {(user.name || "U").charAt(0)}
                </div>
                <span className="text-xs font-bold text-primary block leading-tight">
                  {user.name}
                </span>
                <ChevronDown className={`w-3 h-3 text-muted transition-transform ${profileDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Luxury Dropdown Menu */}
              {profileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-surface border border-subtle shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* User Info Header */}
                  <div className="px-3 py-2.5 border-b border-subtle">
                    <p className="text-xs font-black text-primary truncate">{user.name}</p>
                    <p className="text-[11px] text-muted truncate">{user.email}</p>
                    <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-canvas border border-subtle text-[10px] font-mono text-lime font-bold">
                      <Hash className="w-2.5 h-2.5" />
                      <span>{user.studentCode || "DEMO-2026"}</span>
                    </div>
                  </div>

                  {/* Dropdown Links */}
                  <div className="py-1">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-canvas transition-colors"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5 text-lime" />
                      <span>Telemetry Dashboard</span>
                    </Link>

                    <Link
                      href="/account"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-canvas transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 text-muted" />
                      <span>Profile & Settings</span>
                    </Link>

                    <Link
                      href="/arena"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-canvas transition-colors"
                    >
                      <Swords className="w-3.5 h-3.5 text-muted" />
                      <span>1v1 Battle Arena</span>
                    </Link>
                  </div>

                  {/* Logout Button */}
                  <div className="pt-1 border-t border-subtle">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={loginDemoStudent}
                className="px-3 py-1.5 rounded-full border border-lime/40 bg-lime/10 text-primary hover:bg-lime/20 text-xs font-mono font-bold transition-all shadow-sm flex items-center gap-1.5"
                title="Instant 1-click test as Demo Candidate"
              >
                <Sparkles className="w-3 h-3 text-lime" />
                <span>Try Demo</span>
              </button>
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-full border border-subtle bg-surface hover:border-primary text-xs font-bold text-primary transition-all shadow-sm"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="px-4 py-1.5 rounded-full bg-lime text-lime-dark font-black text-xs hover:opacity-90 transition-all shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-lg border border-subtle text-primary"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg text-primary"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden space-y-2 rounded-b-3xl border-t border-subtle bg-canvas px-4 pt-2 pb-5">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold text-primary hover:bg-surface"
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
              {item.isBeta && (
                <span className="text-[8px] font-mono font-black uppercase px-1.5 py-0.5 rounded leading-none tracking-wider bg-lime/20 text-lime border border-lime/30 ml-auto">
                  BETA
                </span>
              )}
            </Link>
          ))}
          <div className="pt-2 border-t border-subtle flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                loadSampleProgress();
                setMobileMenuOpen(false);
              }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 border ${
                sampleProgressLoaded
                  ? "bg-lime text-lime-dark border-lime"
                  : "bg-surface text-primary border-subtle"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{sampleProgressLoaded ? "Sample Progress Loaded" : "Load Sample Progress"}</span>
            </button>

            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2 px-3 text-xs font-bold text-center bg-elevated text-elevated rounded-xl truncate"
                >
                  {user.name} ({user.studentCode})
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2 px-3 text-xs font-semibold text-center bg-surface border border-subtle rounded-xl text-primary flex items-center justify-center gap-1.5"
                >
                  <Settings className="w-3.5 h-3.5 text-muted" />
                  <span>Profile &amp; Settings</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 px-3 text-xs font-bold text-center border border-red-300 dark:border-red-900 text-red-600 rounded-xl"
                >
                  Log out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 text-xs font-bold text-center bg-surface border border-subtle rounded-xl text-primary"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 px-3 text-xs font-black text-center bg-lime text-lime-dark rounded-xl"
                >
                  Sign Up
                </Link>
                <button
                  onClick={() => {
                    loginDemoStudent();
                    setMobileMenuOpen(false);
                  }}
                  className="col-span-2 py-2 px-3 text-xs font-mono font-bold text-center bg-lime/10 border border-lime/30 rounded-xl text-primary flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-lime" />
                  <span>Try Demo Mode (Instant)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
