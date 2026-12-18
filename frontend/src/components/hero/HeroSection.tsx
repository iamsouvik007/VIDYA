import React from 'react';
import { ArrowRight, ChevronRight, Sparkles, Repeat, Cpu, Mic } from 'lucide-react';
import HeroBackground from './HeroBackground';
import GlowingHorizonArc from './GlowingHorizonArc';
import FloatingPillars from './FloatingPillars';
import TypewriterText from './TypewriterText';
import InteractiveBook from './InteractiveBook';
import VidyaWordmark from '../ui/VidyaWordmark';

interface HeroSectionProps {
  onOpenAuth?: (mode?: 'signup' | 'login') => void;
}

export default function HeroSection({ onOpenAuth }: HeroSectionProps) {
  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex flex-col justify-center pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden isolate bg-[#080B14]"
    >
      {/* 1. Midnight Teal Atmospheric Background & Left-Shifted Watermark */}
      <HeroBackground />

      {/* 2. Floating Miniature Tech Indicators */}
      <FloatingPillars />

      {/* 3. Main Two-Column Hero Content (1240px target container) */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Brand Identity, Typography & Actions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A]/90 backdrop-blur-md border border-[rgba(148,163,184,0.16)] mb-5 shadow-[0_4px_16px_rgba(2,6,23,0.45)]">
              <Sparkles size={13} className="text-[#3B82F6] shrink-0" />
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#94A3B8] font-semibold">
                AI-POWERED LEARNING & CAREER COMPANION
              </span>
            </div>

            {/* Large Bold Flat Geometric VIDYA Wordmark */}
            <div className="relative inline-block mb-3 select-none">
              <VidyaWordmark fluidHeight="clamp(3.6rem, 6.2vw, 6.1rem)" />
            </div>

            {/* The Knowledge Galaxy Tagline */}
            <h1 className="flex items-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm md:text-base lg:text-lg font-display font-bold uppercase tracking-[0.18em] sm:tracking-[0.24em] select-none mt-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6,0_0_20px_rgba(59,130,246,0.5)] ring-2 ring-[#3B82F6]/30 shrink-0" />
              <span className="text-[#F8FAFC] whitespace-nowrap">THE KNOWLEDGE</span>
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent whitespace-nowrap font-bold">
                GALAXY
              </span>
              <span className="h-[1.5px] w-12 sm:w-20 md:w-32 bg-gradient-to-r from-[#3B82F6]/75 via-[#3B82F6]/25 to-transparent shrink-0 ml-1" />
            </h1>

            {/* Concise Supporting Description */}
            <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl leading-relaxed mb-6">
              Your personal AI-powered universe to learn smarter, master technical skills, and prepare for your future.
            </p>

            {/* Terminal-Style Typewriter Animation */}
            <div className="mb-8 w-full max-w-lg">
              <TypewriterText />
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenAuth?.('signup')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] hover:brightness-105 text-[#080B14] shadow-[0_0_26px_rgba(59,130,246,0.3)] hover:shadow-[0_0_32px_rgba(59,130,246,0.42)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#how-it-works"
                onClick={scrollToHowItWorks}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-medium bg-[#0F172A] hover:bg-[#111827] text-[#F8FAFC] border border-[rgba(148,163,184,0.18)] hover:border-[rgba(59,130,246,0.42)] transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore How It Works</span>
                <ChevronRight size={16} className="text-[#94A3B8]" />
              </a>
            </div>

            {/* Learning Philosophy Highlights */}
            <div className="mt-9 pt-5 border-t border-[rgba(148,163,184,0.13)] flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-[#94A3B8]">
              <div className="inline-flex items-center gap-1.5">
                <Repeat size={13} className="text-[#3B82F6] shrink-0" />
                <span>Learn</span>
                <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
                <span>Practice</span>
                <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
                <span>Evaluate</span>
                <ArrowRight size={11} className="text-[#3B82F6]" aria-hidden="true" />
                <span>Grow</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Cpu size={13} className="text-[#38BDF8] shrink-0" />
                <span>First-Principles Computer Science</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Mic size={13} className="text-[#A78BFA] shrink-0" />
                <span>AI Mock Interview Studio</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Preserved Floating Interactive Book (5 cols) */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <InteractiveBook />
          </div>
        </div>
      </div>

      {/* 4. Glowing Curved Horizon Arc */}
      <GlowingHorizonArc />
    </section>
  );
}
