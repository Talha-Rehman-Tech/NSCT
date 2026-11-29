"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const { isDarkMode, toggleTheme, user, loadSampleProgress, sampleProgressLoaded } = usePulse();

  const handleCopyCode = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (user.studentCode) {
      navigator.clipboard.writeText(user.studentCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const navLinks = [
    { href: "/syllabus", label: "Syllabus", icon: BookOpen },
    { href: "/practice", label: "Practice", icon: Clock },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/arena", label: "1v1 Arena", icon: Swords },
  ];

  return (
    <header
      className={`sticky top-4 z-40 mx-[26px] mt-4 border border-subtle bg-canvas/90 shadow-editorial backdrop-blur-md transition-all duration-300 sm:mx-[34px] lg:mx-[42px] ${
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

          {/* Active Student Pill with Account Link */}
          <Link
            href="/account"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-subtle bg-surface hover:border-primary shadow-sm transition-all"
            title="Account & Profile Settings"
          >
            <div className="w-6 h-6 rounded-full bg-lime text-lime-dark font-mono font-bold text-xs flex items-center justify-center">
              {user.name.charAt(0)}
            </div>
            <span className="text-xs font-bold text-primary block leading-tight">
              {user.name}
            </span>
          </Link>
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
            </Link>
          ))}
          <div className="pt-2 border-t border-subtle flex flex-col gap-2">
            <button
              onClick={() => {
                loadSampleProgress();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 px-3 text-xs font-mono font-bold bg-surface border border-subtle rounded-xl flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-lime" />
              <span>Load Sample Progress</span>
            </button>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2 px-3 text-xs font-bold text-center bg-elevated text-elevated rounded-xl"
            >
              Logged in as {user.name}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
