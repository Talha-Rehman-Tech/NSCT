"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookOpen,
  Clock,
  LayoutDashboard,
  Swords,
  AlertTriangle,
  CheckCircle,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import { usePulse } from "@/context/PulseContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { studentName, isStrugglingSimulated, toggleSimulateStruggling } = usePulse();

  const navLinks = [
    { href: "/", label: "Overview", icon: Activity },
    { href: "/syllabus", label: "Syllabus", icon: BookOpen },
    { href: "/practice", label: "Practice", icon: Clock },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/arena", label: "1v1 Arena", icon: Swords },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E2D9] bg-[#F7F5EE]/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Mark: [P] NSCT Pulse */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-[#0D0F0C] text-[#C6F432] flex items-center justify-center font-mono font-bold text-sm shadow-sm border border-[#0D0F0C] relative">
            <span>P</span>
            <span
              className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-[#F7F5EE] ${
                isStrugglingSimulated ? "bg-[#EF4444] animate-ping" : "bg-[#C6F432]"
              }`}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-[#0D0F0C] leading-none">
              NSCT <span className="text-[#0D0F0C] font-black">Pulse</span>
            </span>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest leading-none mt-0.5">
              Cognitive Telemetry
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all duration-150 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#0D0F0C] text-white shadow-sm"
                    : "text-gray-600 hover:text-[#0D0F0C] hover:bg-[#EFECE1]"
                }`}
              >
                <item.icon className="w-3.5 h-3.5 opacity-80" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Live Simulation Pill Button & Active Student Session */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Prominent Action Button: "Simulate Struggling Student" */}
          <button
            onClick={toggleSimulateStruggling}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-2 border shadow-sm ${
              isStrugglingSimulated
                ? "bg-[#EF4444] text-white border-[#EF4444] animate-pulse"
                : "bg-white text-[#0D0F0C] border-[#E5E2D9] hover:border-[#0D0F0C] hover:bg-[#EFECE1]"
            }`}
            title="Click to trigger dynamic cognitive latency alert and self-healing rescue block across the dashboard"
          >
            {isStrugglingSimulated ? (
              <>
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Simulating Struggling (Active)</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#A1D410]" />
                <span>Simulate Struggling Student</span>
              </>
            )}
          </button>

          {/* Active Student Pill (Talha Rehman) */}
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#E5E2D9] bg-white hover:border-[#0D0F0C] shadow-sm transition-all"
          >
            <div className="w-6 h-6 rounded-full bg-[#C6F432] text-[#0D0F0C] font-mono font-bold text-xs flex items-center justify-center">
              T
            </div>
            <div className="text-left">
              <span className="text-xs font-bold text-[#0D0F0C] block leading-tight">
                {studentName}
              </span>
            </div>
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleSimulateStruggling}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
              isStrugglingSimulated ? "bg-red-500 text-white" : "bg-white border border-[#E5E2D9]"
            }`}
          >
            {isStrugglingSimulated ? "Struggling Active" : "Simulate Demo"}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#0D0F0C]"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#E5E2D9] bg-[#F7F5EE] px-4 pt-2 pb-5 space-y-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-[#EFECE1]"
            >
              <item.icon className="w-4 h-4 text-gray-500" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
