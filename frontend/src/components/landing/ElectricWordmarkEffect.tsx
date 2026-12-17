import React from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Geometric Space Grotesk VIDYA Hero Wordmark surrounded by an architectural
 * electric-blue filament effect and restrained pink spark accents.
 * The filaments trace cleanly outside the letterforms so text legibility stays crisp.
 */
export default function ElectricWordmarkEffect() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative inline-flex items-center select-none py-3 px-2 sm:px-3">
      {/* Subtle Blue-White Energy Aura strictly behind the letters */}
      <div
        className="pointer-events-none absolute -inset-x-6 -inset-y-2 -z-10 rounded-full blur-2xl opacity-55"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 54% 52%, rgba(59, 130, 246, 0.24) 0%, rgba(96, 165, 250, 0.12) 45%, rgba(244, 114, 182, 0.05) 68%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Precision SVG Orbital Electric Filament Wrapping Around the Wordmark */}
      <svg
        viewBox="0 0 460 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute -inset-x-4 -inset-y-2 w-[calc(100%+2rem)] h-[calc(100%+1rem)] overflow-visible z-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lp-arc-blue-grad" x1="0%" y1="45%" x2="100%" y2="55%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="18%" stopColor="#60A5FA" stopOpacity="0.82" />
            <stop offset="52%" stopColor="#F8FAFC" stopOpacity="0.96" />
            <stop offset="82%" stopColor="#3B82F6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="lp-arc-secondary-grad" x1="100%" y1="20%" x2="0%" y2="80%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0" />
            <stop offset="28%" stopColor="#93C5FD" stopOpacity="0.85" />
            <stop offset="72%" stopColor="#3B82F6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
          </linearGradient>

          <filter id="lp-filament-glow" x="-15%" y="-25%" width="130%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Faint Static Structural Orbit Track */}
        <path
          d="M 16 74 C 12 22, 128 8, 250 14 C 368 20, 446 36, 444 68 C 442 104, 342 118, 218 114 C 102 110, 24 102, 16 74 Z"
          stroke="rgba(59, 130, 246, 0.16)"
          strokeWidth="1"
        />

        {/* Delicate Branching Electric Fork — Top-Right near "A" */}
        <path
          d="M 382 22 L 402 12 L 418 15 M 402 12 L 410 4"
          stroke="rgba(147, 197, 253, 0.45)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Delicate Branching Electric Fork — Bottom-Left under "V" */}
        <path
          d="M 64 104 L 44 114 L 28 111 M 44 114 L 36 121"
          stroke="rgba(96, 165, 250, 0.4)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Primary Animated Travelling Electric Filament */}
        <path
          d="M 16 74 C 12 22, 128 8, 250 14 C 368 20, 446 36, 444 68 C 442 104, 342 118, 218 114 C 102 110, 24 102, 16 74 Z"
          stroke="url(#lp-arc-blue-grad)"
          strokeWidth="1.75"
          strokeLinecap="round"
          filter="url(#lp-filament-glow)"
          className={reducedMotion ? '' : 'lp-filament-primary'}
          style={reducedMotion ? { strokeDasharray: '180 420', strokeDashoffset: 40 } : undefined}
        />

        {/* Counter-Rotating Fine Energy Trail */}
        <path
          d="M 432 54 C 424 96, 326 109, 206 106 C 98 103, 30 88, 26 56 C 24 28, 134 16, 252 20"
          stroke="url(#lp-arc-secondary-grad)"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.72"
          className={reducedMotion ? '' : 'lp-filament-secondary'}
          style={reducedMotion ? { strokeDasharray: '110 380', strokeDashoffset: 20 } : undefined}
        />

        {/* Controlled Electric Blue & Minimal Pink Accent Energy Vertices */}
        <circle
          cx="442"
          cy="64"
          r="2.4"
          fill="#93C5FD"
          className={reducedMotion ? '' : 'lp-spark-node'}
        />
        <circle
          cx="396"
          cy="14"
          r="2.1"
          fill="#F472B6"
          className={reducedMotion ? '' : 'lp-spark-node'}
          style={{ animationDelay: '0.8s' }}
        />
        <circle
          cx="44"
          cy="114"
          r="1.9"
          fill="#F9A8D4"
          className={reducedMotion ? '' : 'lp-spark-node'}
          style={{ animationDelay: '1.5s' }}
        />
      </svg>

      {/* Main Bold Geometric Space Grotesk Wordmark */}
      <div
        className="relative z-10 font-display font-bold uppercase leading-[0.88] tracking-[0.06em] text-[#F8FAFC]"
        style={{
          fontSize: 'clamp(3.35rem, 6.2vw, 5.5rem)',
          fontKerning: 'normal',
          textShadow: '0 4px 28px rgba(7, 11, 20, 0.85)',
        }}
        aria-label="VIDYA"
      >
        <span className="text-[#F8FAFC]">VID</span>
        <span className="relative inline-block">
          <span
            className="bg-gradient-to-b from-[#F8FAFC] via-[#93C5FD] to-[#3B82F6] bg-clip-text text-transparent"
            style={{
              WebkitTextStroke: '0.4px rgba(147, 197, 253, 0.25)',
            }}
          >
            YA
          </span>
        </span>
      </div>
    </div>
  );
}
