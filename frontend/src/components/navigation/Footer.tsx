import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Layers, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';
import { GithubIcon, TwitterIcon, LinkedinIcon } from '../ui/Icons';

export default function Footer() {
  return (
    <footer className="relative bg-[#080D0E] border-t border-[rgba(150,190,185,0.13)] text-[#A3B1B0] text-xs pt-16 pb-12 overflow-hidden">
      {/* Subtle Midnight Teal footer sheen */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[160px] pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(32, 201, 183, 0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[rgba(150,190,185,0.11)]">
          {/* Column 1: Brand & Tagline */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <VidyaLogo size={28} showWordmark={true} />
            <p className="text-sm font-semibold text-[#F5F7F7]">The Knowledge Galaxy.</p>
            <p className="text-xs text-[#A3B1B0] max-w-sm leading-relaxed">
              VIDYA is an AI-powered learning and career preparation ecosystem built around a continuous cycle of discovery, structured learning, hands-on practice, adaptive assessment, and mastery.
            </p>

            <div className="pt-2 flex items-center gap-2 text-[11px] font-mono text-[#20C9B7]">
              <Activity size={13} className="text-[#34D399] shrink-0" />
              <span>All Learning Systems Operational</span>
            </div>
          </div>

          {/* Column 2: Product */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F5F7F7] font-semibold">
              <Layers size={12} className="text-[#20C9B7]" />
              <span>Product</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <a href="#features" className="hover:text-[#36E0CC] transition-colors">
                  Features Bento
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#36E0CC] transition-colors">
                  Learning Engine
                </a>
              </li>
              <li>
                <a href="#analytics" className="hover:text-[#36E0CC] transition-colors">
                  Progress Telemetry
                </a>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#36E0CC] transition-colors">
                  Student Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Subjects */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F5F7F7] font-semibold">
              <BookOpen size={12} className="text-[#38BDF8]" />
              <span>Subjects</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link to="/learn/operating-systems" className="hover:text-[#36E0CC] transition-colors">
                  Operating Systems
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#36E0CC] transition-colors">
                  Database Architecture
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#36E0CC] transition-colors">
                  Data Structures & Algo
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#36E0CC] transition-colors">
                  Distributed Systems
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#36E0CC] transition-colors">
                  System Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F5F7F7] font-semibold">
              <Compass size={12} className="text-[#A78BFA]" />
              <span>Resources</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link to="/about" className="hover:text-[#36E0CC] transition-colors">
                  About VIDYA
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#36E0CC] transition-colors">
                  Subject Library
                </Link>
              </li>
              <li>
                <span className="text-[#748483]">First-Principles Method</span>
              </li>
              <li>
                <span className="text-[#748483]">Engineering Notes</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Legal & Trust */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F5F7F7] font-semibold">
              <ShieldCheck size={12} className="text-[#34D399]" />
              <span>Legal & Trust</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <span className="text-[#748483]">Privacy Policy</span>
              </li>
              <li>
                <span className="text-[#748483]">Terms of Service</span>
              </li>
              <li>
                <span className="text-[#748483]">Security Standards</span>
              </li>
              <li>
                <span className="text-[#748483]">Contact Support</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#748483]">
          <div>
            &copy; 2026 VIDYA Inc. All rights reserved. Built with precision for future engineering leaders.
          </div>

          <div className="flex items-center gap-4 text-[#A3B1B0]">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#20C9B7] transition-colors p-1"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#20C9B7] transition-colors p-1"
              aria-label="X (Twitter)"
            >
              <TwitterIcon size={16} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#20C9B7] transition-colors p-1"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
