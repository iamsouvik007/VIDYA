import React from 'react';
import VidyaWordmark from './VidyaWordmark';

interface VidyaLogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
  wordmarkHeight?: number;
  wordmarkClassName?: string;
  variant?: 'teal' | 'blue';
}

export function VidyaSymbol({
  size = 28,
  className = '',
  variant = 'teal',
}: {
  size?: number;
  className?: string;
  variant?: 'teal' | 'blue';
}) {
  const reactId = React.useId().replace(/:/g, '');
  const idSuffix = `${variant}-${reactId}`;
  const isBlue = variant === 'blue';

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
        <linearGradient id={`vidya-facet-left-${idSuffix}`} x1="4" y1="6" x2="18" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor={isBlue ? '#E2E8F0' : '#E4ECEB'} />
          <stop offset="100%" stopColor={isBlue ? '#CBD5E1' : '#CBD7D6'} />
        </linearGradient>

        <linearGradient id={`vidya-facet-right-${idSuffix}`} x1="32" y1="6" x2="18" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isBlue ? '#93C5FD' : '#80E8DA'} />
          <stop offset="48%" stopColor={isBlue ? '#60A5FA' : '#36E0CC'} />
          <stop offset="100%" stopColor={isBlue ? '#2563EB' : '#0D9488'} />
        </linearGradient>

        <linearGradient id={`vidya-crease-shadow-${idSuffix}`} x1="18" y1="12" x2="18" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isBlue ? '#0F172A' : '#042F2E'} stopOpacity="0.82" />
          <stop offset="100%" stopColor={isBlue ? '#020617' : '#021C1B'} stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <circle cx="18" cy="18" r="15" fill={isBlue ? '#3B82F6' : '#20C9B7'} fillOpacity="0.11" filter="blur(4px)" />
      <path d="M 5 7 L 15 7 L 18 29 L 12 32 L 5 7 Z" fill={`url(#vidya-facet-left-${idSuffix})`} />
      <path d="M 31 7 L 21 7 L 18 29 L 24 32 L 31 7 Z" fill={`url(#vidya-facet-right-${idSuffix})`} />
      <path d="M 15 7 L 21 7 L 18 20 Z" fill={`url(#vidya-crease-shadow-${idSuffix})`} />
      <path d="M 12 32 L 18 29 L 24 32 L 18 35 Z" fill={isBlue ? '#2563EB' : '#0D9488'} />
      <circle cx="18" cy="31" r="1.5" fill={isBlue ? '#93C5FD' : '#80E8DA'} opacity="0.92" />
    </svg>
  );
}

export default function VidyaLogo({
  size = 28,
  className = '',
  showWordmark = true,
  wordmarkHeight,
  wordmarkClassName = '',
  variant = 'teal',
}: VidyaLogoProps) {
  const isBlue = variant === 'blue';
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <VidyaSymbol size={size} variant={variant} />
      {showWordmark && (
        <VidyaWordmark
          height={wordmarkHeight || Math.max(17, Math.round(size * 0.62))}
          fill={isBlue ? '#F8FAFC' : '#F5F7F7'}
          accentColor={isBlue ? '#60A5FA' : '#20C9B7'}
          className={`transition-opacity group-hover:opacity-95 ${wordmarkClassName}`}
        />
      )}
    </div>
  );
}
