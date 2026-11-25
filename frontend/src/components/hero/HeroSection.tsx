import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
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
      className="relative min-h-[95vh] flex flex-col justify-center pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden isolate bg-[#080D0E]"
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1415]/90 backdrop-blur-md border border-[rgba(150,190,185,0.16)] mb-5 shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
              <span className="w-2 h-2 rounded-full bg-[#20C9B7] animate-pulse" />
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#A3B1B0] font-semibold">
                AI-POWERED LEARNING & CAREER COMPANION
              </span>
            </div>

            {/* Large Prominent Two-Tone VIDYA Wordmark (scales fluidly with clamp) */}
            <div className="relative inline-block mb-3 select-none">
              <div
                className="absolute -inset-6 bg-gradient-to-r from-[#20C9B7]/20 via-transparent to-transparent blur-3xl -z-10 pointer-events-none"
                aria-hidden="true"
              />

              <VidyaWordmark fluidHeight="clamp(3.85rem, 6.8vw, 6.75rem)" />
            </div>

            {/* The Knowledge Galaxy Tagline */}
            <h1 className="flex items-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm md:text-base lg:text-lg font-display font-bold uppercase tracking-[0.18em] sm:tracking-[0.24em] select-none mt-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#20C9B7] shadow-[0_0_10px_#20C9B7,0_0_20px_rgba(32,201,183,0.5)] ring-2 ring-[#20C9B7]/30 shrink-0" />
              <span className="text-[#F5F7F7] whitespace-nowrap">THE KNOWLEDGE</span>
              <span className="bg-gradient-to-r from-[#20C9B7] to-[#36E0CC] bg-clip-text text-transparent whitespace-nowrap font-bold">
                GALAXY
              </span>
              <span className="h-[1.5px] w-12 sm:w-20 md:w-32 bg-gradient-to-r from-[#20C9B7]/75 via-[#20C9B7]/25 to-transparent shrink-0 ml-1" />
            </h1>

            {/* Concise Supporting Description */}
            <p className="text-base sm:text-lg text-[#A3B1B0] max-w-xl leading-relaxed mb-6">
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
                className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] hover:brightness-105 text-[#080D0E] shadow-[0_0_26px_rgba(32,201,183,0.3)] hover:shadow-[0_0_32px_rgba(32,201,183,0.42)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#how-it-works"
                onClick={scrollToHowItWorks}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-medium bg-[#0D1415] hover:bg-[#142021] text-[#F5F7F7] border border-[rgba(150,190,185,0.18)] hover:border-[rgba(32,201,183,0.42)] transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore How It Works</span>
                <ChevronRight size={16} className="text-[#A3B1B0]" />
              </a>
            </div>

            {/* Learning Philosophy Highlights */}
            <div className="mt-9 pt-5 border-t border-[rgba(150,190,185,0.13)] flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#A3B1B0]">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#20C9B7]" />
                <span>Learn → Practice → Evaluate → Grow</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                <span>First-Principles Computer Science</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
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
