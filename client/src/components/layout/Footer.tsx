"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Instagram, Linkedin, Youtube, Facebook, Github, Globe } from "lucide-react";

// Custom TikTok icon SVG
function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.86-4.49V8.52a8.27 8.27 0 0 0 4.84 1.56v-3.4a4.85 4.85 0 0 1-.93.01z" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#0D0F0C] text-white pt-16 pb-12 border-t border-[#1F231D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-16 border-b border-[#1F231D]">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-black text-[#C6F432] flex items-center justify-center font-black text-sm border border-[#252B22]">
                P
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                NSCT <span className="text-[#C6F432]">Pulse</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              Practice for the HEC National Skill Competency Test. Independent study site. Not affiliated with the Higher Education Commission.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="TikTok">
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#181C15] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252B20] transition-colors" aria-label="Website">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Study Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400">STUDY</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/syllabus" className="hover:text-white transition-colors">
                  Syllabus
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-white transition-colors">
                  Practice
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/arena" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span>1v1 Campus Arena</span>
                  <span className="text-[8px] font-mono font-black uppercase px-1 py-0.5 rounded bg-lime/20 text-lime border border-lime/30">
                    BETA
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Information Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400">INFORMATION</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/syllabus" className="hover:text-white transition-colors">
                  Exam guide
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <a href="mailto:support@nsctpulse.ai" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Large stylized watermark banner matching the exact original mockup font style */}
        <div className="pt-12 pb-6 overflow-hidden select-none pointer-events-none text-center">
          <div className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tight text-[#1F231D]/80">
            NSCT <span className="text-[#657F1E]/80">Pulse</span>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 pt-6 border-t border-[#1F231D] gap-4">
          <p>&copy; 2026 NSCT Pulse. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
