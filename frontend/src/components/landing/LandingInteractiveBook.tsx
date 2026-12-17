import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Cpu,
  Zap,
} from 'lucide-react';

interface LandingInteractiveBookProps {
  className?: string;
}

export default function LandingInteractiveBook({ className = '' }: LandingInteractiveBookProps) {
  const [cycleKey, setCycleKey] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleManualTurn = () => {
    setCycleKey((prev) => prev + 1);
  };

  const togglePause = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPaused((prev) => !prev);
  };

  return (
    <div
      className={`relative w-full max-w-[500px] lg:max-w-[540px] xl:max-w-[590px] select-none mx-auto ${className}`}
      aria-label="Interactive open physical book with 3D animated page turning"
      role="region"
    >
      {/* Ambient Midnight Teal Lighting Halo behind the book */}
      <div
        className="absolute -inset-8 sm:-inset-12 rounded-full pointer-events-none -z-10 blur-3xl opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(32, 201, 183, 0.20) 0%, rgba(54, 224, 204, 0.07) 46%, rgba(244, 114, 182, 0.05) 62%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* 3D Perspective Stage */}
      <div
        className={`relative w-full aspect-[16/10.5] sm:aspect-[16/10] cursor-pointer group ${
          !isPaused ? 'animate-book-float' : ''
        }`}
        style={{
          perspective: '1800px',
          perspectiveOrigin: '50% 50%',
        }}
        onClick={handleManualTurn}
        title="Click anywhere to trigger a page turn"
      >
        <div
          className="relative w-full h-full rounded-2xl"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(13deg)',
            boxShadow:
              '0 32px 75px -15px rgba(2, 6, 23, 0.95), 0 0 36px rgba(32, 201, 183, 0.18)',
          }}
        >
          {/* Outer Midnight Hardcover Backing */}
          <div
            className="absolute -inset-2.5 sm:-inset-3.5 rounded-2xl bg-[#070B14] border border-[#334155]/70 -z-10"
            style={{
              boxShadow:
                'inset 0 1px 2px rgba(248, 250, 252, 0.12), 0 24px 52px rgba(2, 6, 23, 0.92)',
            }}
          />

          {/* Stacked Paper Edge Details */}
          <div className="absolute -bottom-1 inset-x-3 h-[2px] bg-[#E2DDD0] opacity-80 rounded-full" />
          <div className="absolute -bottom-2 inset-x-5 h-[2px] bg-[#D3CDC0] opacity-60 rounded-full" />
          <div className="absolute -bottom-3 inset-x-8 h-[2px] bg-[#AEA79A] opacity-40 rounded-full" />
          <div className="absolute -left-1 inset-y-3 w-[2px] bg-[#E2DDD0] opacity-70 rounded-full" />
          <div className="absolute -left-2 inset-y-5 w-[2px] bg-[#C4BEAF] opacity-50 rounded-full" />
          <div className="absolute -right-1 inset-y-3 w-[2px] bg-[#E2DDD0] opacity-70 rounded-full" />
          <div className="absolute -right-2 inset-y-5 w-[2px] bg-[#C4BEAF] opacity-50 rounded-full" />

          {/* Left Page (Static Base — Page 01) */}
          <div
            className="absolute left-0 top-0 bottom-0 w-1/2 rounded-l-xl overflow-hidden border-r border-[#1E293B] z-[5]"
            style={{
              background:
                'linear-gradient(90deg, #E6E1D4 0%, #FAF7F0 16%, #FAF7F2 84%, #E4DFD2 100%)',
              boxShadow: 'inset -14px 0 24px rgba(15, 23, 42, 0.28)',
              transform: 'translateZ(0px)',
            }}
          >
            <div className="pt-3 sm:pt-4 px-4 sm:px-6 flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest text-[#475569] uppercase font-semibold">
              <span className="flex items-center gap-1.5">
                <Cpu size={10} className="text-[#0D9488]" />
                Vidya // OS Core
              </span>
              <span>Vol. 01</span>
            </div>

            <div className="absolute left-6 sm:left-9 top-8 bottom-5 w-px bg-[rgba(13,148,136,0.28)]" />

            <div className="pt-2 sm:pt-3.5 px-8 sm:px-11 space-y-3 sm:space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-px bg-[rgba(13,148,136,0.12)] w-full" />
              ))}
            </div>

            <div className="absolute inset-x-8 sm:inset-x-11 top-10 sm:top-12">
              <p className="font-handwriting text-base sm:text-lg md:text-[20px] font-bold text-[#0F172A] leading-snug">
                &ldquo;Wisdom begins with the courage to question.&rdquo;
              </p>
              <p className="font-handwriting text-xs sm:text-sm font-semibold text-[#334155] mt-1.5 leading-relaxed">
                Kernel Space isolates hardware. Process Control Blocks enable preemptive scheduling.
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[8.5px] sm:text-[9px] font-mono text-[#1E293B]">
                <span className="px-1.5 py-0.5 rounded bg-[#0D9488]/12 text-[#0F766E] font-bold border border-[#0D9488]/25">
                  PCB States
                </span>
                <ArrowRight size={9} className="text-[#0D9488] shrink-0" />
                <span className="px-1.5 py-0.5 rounded bg-[#0D9488]/12 text-[#0F766E] font-bold border border-[#0D9488]/25">
                  Context Switch
                </span>
                <ArrowRight size={9} className="text-[#0D9488] shrink-0" />
                <span className="px-1.5 py-0.5 rounded bg-[#0D9488]/12 text-[#0F766E] font-bold border border-[#0D9488]/25">
                  O(1) Dispatcher
                </span>
              </div>
            </div>

            <div className="absolute bottom-2.5 left-5 sm:left-7 text-[9px] font-mono font-bold text-[#475569]">
              01
            </div>
          </div>

          {/* Right Page (Base — Page 06) */}
          <div
            className="absolute right-0 top-0 bottom-0 w-1/2 rounded-r-xl overflow-hidden border-l border-[#1E293B] z-[5]"
            style={{
              background:
                'linear-gradient(270deg, #E6E1D4 0%, #FAF7F0 16%, #FAF7F2 84%, #E4DFD2 100%)',
              boxShadow: 'inset 14px 0 24px rgba(15, 23, 42, 0.28)',
              transform: 'translateZ(0px)',
            }}
          >
              <div className="pt-3 sm:pt-4 px-4 sm:px-6 flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest text-[#475569] uppercase font-semibold">
                <span className="text-[#0D9488] font-bold">Career Readiness</span>
                <span>Pg. 06</span>
              </div>

              <div className="pt-2 sm:pt-3.5 px-6 sm:px-8 space-y-3 sm:space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-px bg-[rgba(13,148,136,0.12)] w-full" />
                ))}
              </div>

              <div className="absolute inset-x-6 sm:inset-x-8 top-10 sm:top-12">
                <p className="font-handwriting text-base sm:text-lg md:text-[20px] font-bold text-[#0F172A] leading-snug">
                  &ldquo;The expert in anything was once a beginner.&rdquo;
                </p>
                <p className="font-handwriting text-xs sm:text-sm font-semibold text-[#334155] mt-1.5 leading-relaxed">
                  The VIDYA Loop: Discover, Learn, Practice, Evaluate, Improve &amp; Grow.
                </p>

                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] font-mono text-[#334155]">
                    <span>Algorithmic &amp; System Mastery</span>
                    <span className="font-bold text-[#0D9488]">Ready</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#0F172A]/12 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC]" />
                  </div>
                </div>
              </div>

            <div className="absolute bottom-2.5 right-5 sm:right-7 text-[9px] font-mono font-bold text-[#475569]">
              06
            </div>
          </div>

          {/* Leaf 2 (Second Turning Sheet) */}
          <div
            key={`leaf-2-${cycleKey}`}
            className="absolute left-1/2 top-0 bottom-0 w-1/2 pointer-events-none"
            style={{
              transformOrigin: '0% 50%',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              zIndex: 20,
              animation: isPaused ? 'none' : 'flipLeafTwo 9s linear infinite',
            }}
          >
            <div
              className="absolute inset-0 rounded-r-xl overflow-hidden border-l border-[#1E293B]"
              style={{
                transform: 'rotateY(0deg) translateZ(1.5px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'linear-gradient(270deg, #E6E1D4 0%, #FAF6EE 16%, #FAF6EE 84%, #E2DDD0 100%)',
                boxShadow: 'inset 14px 0 20px rgba(15, 23, 42, 0.28)',
              }}
            >
              <div className="pt-3 sm:pt-4 px-4 sm:px-6 flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest text-[#475569] uppercase font-semibold">
                <span className="text-[#0D9488] font-bold">Systems &amp; Runtime</span>
                <span>Pg. 04</span>
              </div>

              <div className="pt-2 sm:pt-3.5 px-6 sm:px-8 space-y-3 sm:space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-px bg-[rgba(13,148,136,0.12)] w-full" />
                ))}
              </div>

              <div className="absolute inset-x-6 sm:inset-x-8 top-10 sm:top-12">
                <p className="font-handwriting text-base sm:text-lg md:text-[20px] font-bold text-[#0F172A] leading-snug">
                  &ldquo;Simplicity is the soul of great engineering.&rdquo;
                </p>
                <p className="font-handwriting text-xs sm:text-sm font-semibold text-[#334155] mt-1.5 leading-relaxed">
                  Call stack runs synchronous frames. Microtasks drain before macrotask render phases.
                </p>

                <div className="mt-2 flex items-center gap-1.5 text-[8.5px] font-mono text-[#1E293B]">
                  <span className="px-1.5 py-0.5 rounded bg-[#0D9488]/12 text-[#0F766E] font-bold border border-[#0D9488]/25">
                    Event Loop
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#475569]">
                    <Zap size={9} className="text-[#DB2777]" /> Non-blocking I/O
                  </span>
                </div>
              </div>

              <div className="absolute bottom-2.5 right-5 sm:right-7 text-[9px] font-mono font-bold text-[#475569]">
                04
              </div>
            </div>

            <div
              className="absolute inset-0 rounded-l-xl overflow-hidden border-r border-[#1E293B]"
              style={{
                transform: 'rotateY(180deg) translateZ(1.5px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'linear-gradient(90deg, #E6E1D4 0%, #FAF6EE 16%, #FAF6EE 84%, #E2DDD0 100%)',
                boxShadow: 'inset -14px 0 20px rgba(15, 23, 42, 0.28)',
              }}
            >
              <div className="pt-3 sm:pt-4 px-4 sm:px-6 flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest text-[#475569] uppercase font-semibold">
                <span className="text-[#DB2777] font-bold">Interview Mastery</span>
                <span>Pg. 05</span>
              </div>

              <div className="absolute left-6 sm:left-9 top-8 bottom-5 w-px bg-[rgba(13,148,136,0.28)]" />

              <div className="pt-2 sm:pt-3.5 px-8 sm:px-11 space-y-3 sm:space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-px bg-[rgba(13,148,136,0.12)] w-full" />
                ))}
              </div>

              <div className="absolute inset-x-8 sm:inset-x-11 top-10 sm:top-12">
                <p className="font-handwriting text-base sm:text-lg md:text-[20px] font-bold text-[#0F172A] leading-snug">
                  &ldquo;Technology is the tool. Clarity is power.&rdquo;
                </p>
                <p className="font-handwriting text-xs sm:text-sm font-semibold text-[#334155] mt-1.5 leading-relaxed">
                  System Design: calculate QPS, define schema, partition state with consistent hashing.
                </p>

                <div className="mt-2 space-y-1 text-[9.5px] font-mono text-[#1E293B]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={10} className="text-[#0D9488] shrink-0" />
                    <span>First-Principles Decomposition</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={10} className="text-[#DB2777] shrink-0" />
                    <span>CAP Theorem Trade-Offs</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2.5 left-5 sm:left-7 text-[9px] font-mono font-bold text-[#475569]">
                05
              </div>
            </div>
          </div>

          {/* Leaf 1 (First Turning Sheet) */}
          <div
            key={`leaf-1-${cycleKey}`}
            className="absolute left-1/2 top-0 bottom-0 w-1/2 pointer-events-none"
            style={{
              transformOrigin: '0% 50%',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
              zIndex: 25,
              animation: isPaused ? 'none' : 'flipLeafOne 9s linear infinite',
            }}
          >
            <div
              className="absolute inset-0 rounded-r-xl overflow-hidden border-l border-[#1E293B]"
              style={{
                transform: 'rotateY(0deg) translateZ(1.5px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'linear-gradient(270deg, #E8E4D9 0%, #FAF7F0 16%, #FAF7F2 84%, #E4DFD2 100%)',
                boxShadow: 'inset 14px 0 20px rgba(15, 23, 42, 0.28)',
              }}
            >
              <div className="pt-3 sm:pt-4 px-4 sm:px-6 flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest text-[#475569] uppercase font-semibold">
                <span className="text-[#0D9488] font-bold">DSA &amp; Complexity</span>
                <span className="inline-flex items-center gap-0.5 text-[#0D9488] font-bold">
                  <span>Pg. 02</span>
                  <ChevronRight size={9} />
                </span>
              </div>

              <div className="pt-2 sm:pt-3.5 px-6 sm:px-8 space-y-3 sm:space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-px bg-[rgba(13,148,136,0.12)] w-full" />
                ))}
              </div>

              <div className="absolute inset-x-6 sm:inset-x-8 top-10 sm:top-12">
                <p className="font-handwriting text-base sm:text-lg md:text-[20px] font-bold text-[#0F172A] leading-snug">
                  &ldquo;Small daily efforts compound into mastery.&rdquo;
                </p>
                <p className="font-handwriting text-xs sm:text-sm font-semibold text-[#334155] mt-1.5 leading-relaxed">
                  Think in invariants. Trees guarantee O(log N) operations with balanced rotations.
                </p>

                <svg className="w-28 sm:w-34 h-2 mt-1" viewBox="0 0 120 8" fill="none" aria-hidden="true">
                  <path
                    d="M2 4C35 2 85 6 118 3"
                    stroke="#20C9B7"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="mt-2 flex items-center gap-1.5 text-[8.5px] font-mono text-[#1E293B]">
                  <span className="px-1.5 py-0.5 rounded bg-[#0D9488]/12 text-[#0F766E] font-bold border border-[#0D9488]/25">
                    O(1) Access
                  </span>
                  <ArrowRight size={9} className="text-[#0D9488] shrink-0" />
                  <span className="px-1.5 py-0.5 rounded bg-[#0D9488]/12 text-[#0F766E] font-bold border border-[#0D9488]/25">
                    Tree Traversal
                  </span>
                </div>
              </div>

              <div className="absolute bottom-2.5 right-5 sm:right-7 text-[9px] font-mono font-bold text-[#475569]">
                02
              </div>
            </div>

            <div
              className="absolute inset-0 rounded-l-xl overflow-hidden border-r border-[#1E293B]"
              style={{
                transform: 'rotateY(180deg) translateZ(1.5px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'linear-gradient(90deg, #E8E4D9 0%, #FAF7F0 16%, #FAF7F2 84%, #E4DFD2 100%)',
                boxShadow: 'inset -14px 0 20px rgba(15, 23, 42, 0.28)',
              }}
            >
              <div className="pt-3 sm:pt-4 px-4 sm:px-6 flex items-center justify-between text-[8px] sm:text-[9px] font-mono tracking-widest text-[#475569] uppercase font-semibold">
                <span className="text-[#0D9488] font-bold">DBMS &amp; Architecture</span>
                <span>Pg. 03</span>
              </div>

              <div className="absolute left-6 sm:left-9 top-8 bottom-5 w-px bg-[rgba(13,148,136,0.28)]" />

              <div className="pt-2 sm:pt-3.5 px-8 sm:px-11 space-y-3 sm:space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-px bg-[rgba(13,148,136,0.12)] w-full" />
                ))}
              </div>

              <div className="absolute inset-x-8 sm:inset-x-11 top-10 sm:top-12">
                <p className="font-handwriting text-base sm:text-lg md:text-[20px] font-bold text-[#0F172A] leading-snug">
                  &ldquo;Every challenge solved expands your limits.&rdquo;
                </p>
                <p className="font-handwriting text-xs sm:text-sm font-semibold text-[#334155] mt-1.5 leading-relaxed">
                  Write-Ahead Logging provides Durability. B+Trees keep keys sorted in page blocks.
                </p>

                <div className="mt-2 space-y-1 text-[9.5px] font-mono text-[#1E293B]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={10} className="text-[#0D9488] shrink-0" />
                    <span>ACID Isolation Levels</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={10} className="text-[#0D9488] shrink-0" />
                    <span>Indexed Clustered Scans</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2.5 left-5 sm:left-7 text-[9px] font-mono font-bold text-[#475569]">
                03
              </div>
            </div>
          </div>

          {/* Central Spine Crease & Shadow */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-7 z-[10] pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(15,23,42,0) 0%, rgba(15,23,42,0.45) 35%, rgba(2,6,23,0.75) 50%, rgba(15,23,42,0.45) 65%, rgba(15,23,42,0) 100%)',
            }}
          />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[#0F172A] z-[10]" />

          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-14 z-[11] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(2,6,23,0.65) 0%, transparent 70%)',
              animation: isPaused ? 'none' : 'dualPageSpineShadow 9s linear infinite',
            }}
          />

          {/* Midnight Teal & Slate Silk Ribbon Bookmark */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-2 w-3 sm:w-3.5 h-[106%] z-[8] pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, #36E0CC 0%, #20C9B7 45%, #0D9488 100%)',
              boxShadow: '0 3px 10px rgba(2, 6, 23, 0.5), 0 0 14px rgba(32, 201, 183, 0.45)',
              clipPath: 'polygon(0 0, 100% 0, 100% 92%, 50% 100%, 0 92%)',
            }}
          >
            <div className="absolute left-0.5 top-0 bottom-2 w-0.5 bg-white/35 rounded-full" />
          </div>

          {/* Handcrafted Midnight Navy & Silver Fountain Pen */}
          <div
            className="absolute -right-2 sm:-right-4 -bottom-2 sm:-bottom-3 z-[30] pointer-events-none transition-transform duration-300"
            style={{
              transform: 'rotate(26deg)',
              filter: 'drop-shadow(6px 10px 10px rgba(2,6,23,0.72))',
            }}
          >
            <svg
              width="18"
              height="110"
              viewBox="0 0 18 110"
              fill="none"
              className="overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lp-pen-trim-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#94A3B8" />
                  <stop offset="50%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
                <linearGradient id="lp-pen-body-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#020617" />
                  <stop offset="40%" stopColor="#1E293B" />
                  <stop offset="70%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#020617" />
                </linearGradient>
              </defs>

              <path d="M9 110 L5 98 L13 98 Z" fill="url(#lp-pen-trim-grad)" stroke="#475569" strokeWidth="0.5" />
              <line x1="9" y1="110" x2="9" y2="103" stroke="#0F172A" strokeWidth="0.5" />
              <circle cx="9" cy="102" r="0.8" fill="#0F172A" />
              <rect x="5.5" y="93" width="7" height="5" fill="#1E293B" stroke="#020617" strokeWidth="0.5" />
              <rect x="4.5" y="90" width="9" height="3" rx="0.5" fill="url(#lp-pen-trim-grad)" />
              <path d="M4.5 90 L13.5 90 L12.5 12 L5.5 12 Z" fill="url(#lp-pen-body-grad)" stroke="#1E293B" strokeWidth="0.6" />
              <line x1="8" y1="88" x2="8" y2="14" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" strokeLinecap="round" />
              <rect x="4.5" y="9" width="9" height="3" fill="url(#lp-pen-trim-grad)" />
              <path d="M5.5 9 C5.5 3, 12.5 3, 12.5 9 Z" fill="url(#lp-pen-trim-grad)" stroke="#475569" strokeWidth="0.5" />
              <circle cx="9" cy="5" r="1.5" fill="#36E0CC" />
            </svg>
          </div>
        </div>
      </div>

      {/* Interactive Book Controls Bar */}
      <div className="mt-3.5 flex items-center justify-between px-3 text-xs text-[#94A3B8]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePause}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F172A] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#20C9B7]/50 transition-colors text-[11px] cursor-pointer"
            aria-label={isPaused ? 'Play book turn animation' : 'Pause book turn animation'}
          >
            {isPaused ? (
              <Play size={10} className="text-[#36E0CC]" />
            ) : (
              <Pause size={10} className="text-[#36E0CC]" />
            )}
            <span>{isPaused ? 'Resume Flip' : 'Pause'}</span>
          </button>

          <button
            type="button"
            onClick={handleManualTurn}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0F172A] border border-[#1E293B] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#20C9B7]/50 transition-colors text-[11px] cursor-pointer"
            aria-label="Re-trigger book flip animation"
          >
            <RotateCcw size={10} />
            <span>Turn Next</span>
          </button>
        </div>

        <span className="text-[11px] font-mono tracking-wide text-[#64748B]">
          Click page to turn
        </span>
      </div>
    </div>
  );
}
