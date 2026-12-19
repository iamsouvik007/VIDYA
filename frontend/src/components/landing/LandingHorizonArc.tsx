import React from 'react';

export default function LandingHorizonArc() {
  return (
    <div
      className="absolute inset-x-0 bottom-0 pointer-events-none select-none overflow-hidden z-10 flex items-end justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 220"
        className="w-full h-auto block max-h-[160px] sm:max-h-[200px] lg:max-h-[220px]"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="lp-arcCoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="20%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="38%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#F8FAFC" stopOpacity="1" />
            <stop offset="62%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="lp-arcMidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0" />
            <stop offset="25%" stopColor="#3B82F6" stopOpacity="0.32" />
            <stop offset="42%" stopColor="#93C5FD" stopOpacity="0.78" />
            <stop offset="50%" stopColor="#CCFBF1" stopOpacity="0.95" />
            <stop offset="58%" stopColor="#93C5FD" stopOpacity="0.78" />
            <stop offset="75%" stopColor="#3B82F6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="lp-arcBloomGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0" />
            <stop offset="28%" stopColor="#2563EB" stopOpacity="0.25" />
            <stop offset="46%" stopColor="#3B82F6" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.68" />
            <stop offset="54%" stopColor="#F472B6" stopOpacity="0.20" />
            <stop offset="72%" stopColor="#2563EB" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="lp-subHorizonLight" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.16" />
            <stop offset="35%" stopColor="#2563EB" stopOpacity="0.06" />
            <stop offset="72%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>

          <filter id="lp-arcWideBlur" x="-20%" y="-100%" width="140%" height="300%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="lp-arcMedBlur" x="-10%" y="-80%" width="120%" height="260%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        <ellipse cx="720" cy="110" rx="540" ry="55" fill="url(#lp-subHorizonLight)" />

        <path
          d="M -60 190 C 340 55, 1100 55, 1500 190"
          stroke="url(#lp-arcBloomGrad)"
          strokeWidth="20"
          fill="none"
          opacity="0.38"
          filter="url(#lp-arcWideBlur)"
        />

        <path
          d="M -60 190 C 340 55, 1100 55, 1500 190"
          stroke="url(#lp-arcMidGrad)"
          strokeWidth="5"
          fill="none"
          opacity="0.78"
          filter="url(#lp-arcMedBlur)"
        />

        <path
          d="M -60 190 C 340 55, 1100 55, 1500 190"
          stroke="url(#lp-arcCoreGrad)"
          strokeWidth="1.8"
          fill="none"
          className="animate-horizon-shimmer"
        />
      </svg>
    </div>
  );
}
