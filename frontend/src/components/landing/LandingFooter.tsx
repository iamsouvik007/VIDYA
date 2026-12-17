import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, BookOpen, Compass, Layers, ShieldCheck } from 'lucide-react';
import VidyaLogo from '../ui/VidyaLogo';

export default function LandingFooter() {
  return (
    <footer className="relative bg-[#020617] border-t border-[#1E293B] text-[#94A3B8] text-xs pt-16 pb-12 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-[#1E293B]">
          {/* Column 1: Brand & Positioning */}
          <div className="col-span-2 md:col-span-4 space-y-4">
            <VidyaLogo size={30} showWordmark={true} variant="blue" />
            <p className="font-display text-sm font-semibold text-[#F8FAFC]">
              The Knowledge Galaxy.
            </p>
            <p className="text-xs text-[#94A3B8] max-w-sm leading-relaxed">
              Developer-first Computer Science learning environment connecting structured theory, interactive simulators, university PYQs, and skill readiness.
            </p>

            <div className="pt-1 flex items-center gap-2 text-[11px] font-mono text-[#93C5FD]">
              <Activity size={13} className="text-[#60A5FA] shrink-0" />
              <span>OS CS-301 Workspace Active</span>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
              <Layers size={12} className="text-[#60A5FA]" />
              <span>Platform</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <a href="#workspace" className="hover:text-[#93C5FD] transition-colors">
                  Workspace Preview
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#93C5FD] transition-colors">
                  Ecosystem Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#93C5FD] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#analytics" className="hover:text-[#93C5FD] transition-colors">
                  Learning Analytics
                </a>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#93C5FD] transition-colors">
                  Student Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Curriculum */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
              <BookOpen size={12} className="text-[#60A5FA]" />
              <span>Curriculum</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/learn/operating-systems"
                  className="hover:text-[#93C5FD] transition-colors"
                >
                  Operating Systems (CS-301)
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#93C5FD] transition-colors">
                  Database Systems (Soon)
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#93C5FD] transition-colors">
                  Algorithms &amp; DSA (Soon)
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#93C5FD] transition-colors">
                  Computer Networks (Soon)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
              <Compass size={12} className="text-[#93C5FD]" />
              <span>Resources</span>
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link to="/about" className="hover:text-[#93C5FD] transition-colors">
                  About VIDYA
                </Link>
              </li>
              <li>
                <Link to="/learn" className="hover:text-[#93C5FD] transition-colors">
                  Subject Library
                </Link>
              </li>
              <li>
                <Link
                  to="/learn/operating-systems?tab=qa"
                  className="hover:text-[#93C5FD] transition-colors"
                >
                  University PYQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Architecture */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#F8FAFC] font-semibold">
              <ShieldCheck size={12} className="text-[#60A5FA]" />
              <span>Standards</span>
            </span>
            <ul className="space-y-2.5 text-[#64748B]">
              <li>Local-First Storage</li>
              <li>Reduced Motion Ready</li>
              <li>MAKAUT CS-301 Aligned</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#64748B]">
          <p className="font-mono">
            © {new Date().getFullYear()} VIDYA · The Knowledge Galaxy. Built for Computer Science learners.
          </p>
          <div className="flex items-center gap-5 font-mono">
            <Link to="/learn/operating-systems" className="text-[#94A3B8] hover:text-[#93C5FD] transition-colors">
              Explore CS-301
            </Link>
            <Link to="/dashboard" className="text-[#94A3B8] hover:text-[#93C5FD] transition-colors">
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
