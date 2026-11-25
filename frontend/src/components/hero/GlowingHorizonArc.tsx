import React from 'react';

export default function GlowingHorizonArc() {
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
          <linearGradient id="arcCoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0" />
            <stop offset="20%" stopColor="#0D9488" stopOpacity="0.25" />
            <stop offset="38%" stopColor="#20C9B7" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E6FFFA" stopOpacity="1" />
            <stop offset="62%" stopColor="#20C9B7" stopOpacity="0.85" />
            <stop offset="80%" stopColor="#0D9488" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="arcMidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0" />
            <stop offset="25%" stopColor="#0D9488" stopOpacity="0.30" />
            <stop offset="42%" stopColor="#36E0CC" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#80E8DA" stopOpacity="0.95" />
            <stop offset="58%" stopColor="#36E0CC" stopOpacity="0.75" />
            <stop offset="75%" stopColor="#0D9488" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="arcBloomGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#042F2E" stopOpacity="0" />
            <stop offset="28%" stopColor="#0F766E" stopOpacity="0.25" />
            <stop offset="45%" stopColor="#0D9488" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#20C9B7" stopOpacity="0.75" />
            <stop offset="55%" stopColor="#0D9488" stopOpacity="0.55" />
            <stop offset="72%" stopColor="#0F766E" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#042F2E" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="subHorizonLight" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#20C9B7" stopOpacity="0.20" />
            <stop offset="35%" stopColor="#0D9488" stopOpacity="0.08" />
            <stop offset="70%" stopColor="#080D0E" stopOpacity="0" />
          </radialGradient>

          <filter id="arcWideBlur" x="-20%" y="-100%" width="140%" height="300%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="arcMedBlur" x="-10%" y="-80%" width="120%" height="260%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        <ellipse cx="720" cy="110" rx="540" ry="55" fill="url(#subHorizonLight)" />

        <path
          d="M -60 190 C 340 55, 1100 55, 1500 190"
          stroke="url(#arcBloomGrad)"
          strokeWidth="20"
          fill="none"
          opacity="0.36"
          filter="url(#arcWideBlur)"
        />

        <path
          d="M -60 190 C 340 55, 1100 55, 1500 190"
          stroke="url(#arcMidGrad)"
          strokeWidth="5"
          fill="none"
          opacity="0.75"
          filter="url(#arcMedBlur)"
        />

        <path
          d="M -60 190 C 340 55, 1100 55, 1500 190"
          stroke="url(#arcCoreGrad)"
          strokeWidth="1.8"
          fill="none"
          className="animate-horizon-shimmer"
        />
      </svg>
    </div>
  );
}
