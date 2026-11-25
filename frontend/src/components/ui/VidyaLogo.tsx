import React from 'react';
import VidyaWordmark from './VidyaWordmark';

interface VidyaLogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
  wordmarkHeight?: number;
  wordmarkClassName?: string;
}

export function VidyaSymbol({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vidya-facet-left-v2" x1="4" y1="6" x2="18" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E4ECEB" />
          <stop offset="100%" stopColor="#CBD7D6" />
        </linearGradient>

        <linearGradient id="vidya-facet-right-v2" x1="32" y1="6" x2="18" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#80E8DA" />
          <stop offset="48%" stopColor="#36E0CC" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>

        <linearGradient id="vidya-crease-shadow-v2" x1="18" y1="12" x2="18" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#042F2E" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#021C1B" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <circle cx="18" cy="18" r="15" fill="#20C9B7" fillOpacity="0.09" filter="blur(4px)" />
      <path d="M 5 7 L 15 7 L 18 29 L 12 32 L 5 7 Z" fill="url(#vidya-facet-left-v2)" />
      <path d="M 31 7 L 21 7 L 18 29 L 24 32 L 31 7 Z" fill="url(#vidya-facet-right-v2)" />
      <path d="M 15 7 L 21 7 L 18 20 Z" fill="url(#vidya-crease-shadow-v2)" />
      <path d="M 12 32 L 18 29 L 24 32 L 18 35 Z" fill="#0D9488" />
      <circle cx="18" cy="31" r="1.5" fill="#80E8DA" opacity="0.92" />
    </svg>
  );
}

export default function VidyaLogo({
  size = 28,
  className = '',
  showWordmark = true,
  wordmarkHeight,
  wordmarkClassName = '',
}: VidyaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <VidyaSymbol size={size} />
      {showWordmark && (
        <VidyaWordmark
          height={wordmarkHeight || Math.max(18, Math.round(size * 0.68))}
          className={`transition-opacity group-hover:opacity-95 ${wordmarkClassName}`}
        />
      )}
    </div>
  );
}
