import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

interface LandingFinalCTAProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

export default function LandingFinalCTA({ onOpenAuth }: LandingFinalCTAProps) {
  return (
    <section
      id="get-started"
      className="py-24 sm:py-36 relative bg-[#070B14] border-t border-[#1E293B] overflow-x-clip isolate scroll-mt-28"
    >
      {/* Side Edge Vignette */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      {/* Subtle Resend-Inspired Horizon Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[300px] rounded-full blur-[120px] opacity-18 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(32, 201, 183, 0.36) 0%, rgba(17, 28, 50, 0.16) 50%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Crisp Architectural Divider Accent */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#20C9B7]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[920px] mx-auto px-4 sm:px-6 text-center relative z-10 space-y-7">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#80E8DA]">
          <span>VIDYA · THE KNOWLEDGE GALAXY</span>
        </div>

        <h2
          className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.04]"
          style={{ fontSize: 'clamp(2.4rem, 5vw, 4.1rem)' }}
        >
          Your next chapter{' '}
          <span className="text-[#36E0CC]">starts here.</span>
        </h2>

        <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl mx-auto leading-relaxed">
          Explore structured Operating Systems lessons, visual simulators, university PYQs, and Knowledge Quests built for clarity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <button
            type="button"
            onClick={() => onOpenAuth?.('signup')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] hover:brightness-105 text-[#080D0E] shadow-[0_0_28px_rgba(32,201,183,0.32)] transition-all hover:scale-[1.02] active:scale-[0.98] inline-flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </button>

          <Link
            to="/learn/operating-systems"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-medium bg-[#0F172A] hover:bg-[#111C32] text-[#F8FAFC] border border-[#1E293B] hover:border-[#20C9B7]/45 transition-colors inline-flex items-center justify-center gap-2"
          >
            <BookOpen size={15} className="text-[#36E0CC]" />
            <span>Open OS Workspace</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
