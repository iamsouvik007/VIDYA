import React, { useId } from 'react';

interface VidyaRobotMascotProps {
  size?: number;
  className?: string;
  variant?: 'blue' | 'violet';
  animated?: boolean;
}

/**
 * Animated SVG + CSS companion matching the blue illuminated robot-with-open-book identity:
 * - Rounded rectangular robot head with small glowing antenna & side ear pods
 * - Dark navy visor with expressive blinking eyes and friendly smile
 * - Small shoulders & hands cradling an open illuminated book beneath the robot
 * Fully static when prefers-reduced-motion: reduce is active or animated={false}.
 */
export default function VidyaRobotMascot({
  size = 44,
  className = '',
  variant = 'blue',
  animated = true,
}: VidyaRobotMascotProps) {
  const reactId = useId().replace(/:/g, '');
  const filterId = `vidya-bot-outline-${variant}-${reactId}`;
  const strokeMain = variant === 'violet' ? '#A78BFA' : '#60A5FA';
  const strokeBright = variant === 'violet' ? '#DDD6FE' : '#93C5FD';
  const nodeFill = variant === 'violet' ? '#8B5CF6' : '#3B82F6';
  const spineGlow = variant === 'violet' ? '#C4B5FD' : '#22D3EE';
  const eyeFill = variant === 'violet' ? '#C4B5FD' : '#60A5FA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`${animated ? 'vidya-bot-float' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="1.4"
            floodColor={variant === 'violet' ? '#8B5CF6' : '#3B82F6'}
            floodOpacity="0.65"
          />
        </filter>
      </defs>

      <g filter={`url(#${filterId})`}>
        {/* Antenna stem + glowing orb node */}
        <line
          x1="32"
          y1="7"
          x2="32"
          y2="13"
          stroke={strokeMain}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="6"
          r="2.6"
          fill={spineGlow}
          className={animated ? 'vidya-bot-glow' : undefined}
        />

        {/* Side ear headphones */}
        <rect x="9.5" y="21.5" width="4.2" height="10.5" rx="2.1" fill={nodeFill} stroke={strokeBright} strokeWidth="0.9" />
        <rect x="50.3" y="21.5" width="4.2" height="10.5" rx="2.1" fill={nodeFill} stroke={strokeBright} strokeWidth="0.9" />

        {/* Rounded rectangular robot head */}
        <rect
          x="14"
          y="13"
          width="36"
          height="26"
          rx="9"
          fill="#0C1424"
          stroke={strokeMain}
          strokeWidth="2"
        />

        {/* Subtle upper rim reflection on robot head */}
        <path
          d="M21 15.2 H43"
          stroke={strokeBright}
          strokeOpacity="0.48"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Dark glass inner visor */}
        <rect
          x="18.5"
          y="18"
          width="27"
          height="13.5"
          rx="5.2"
          fill="#060A13"
          stroke="#1E293B"
          strokeWidth="1"
        />

        {/* Expressive luminous blinking eyes */}
        <g className={animated ? 'vidya-bot-blink' : undefined}>
          <rect x="23.2" y="21.6" width="5.2" height="6.2" rx="2.6" fill={eyeFill} />
          <rect x="35.6" y="21.6" width="5.2" height="6.2" rx="2.6" fill={eyeFill} />
          <circle cx="24.9" cy="23.3" r="1.05" fill="#F8FAFC" />
          <circle cx="37.3" cy="23.3" r="1.05" fill="#F8FAFC" />
        </g>

        {/* Friendly gentle smile */}
        <path
          d="M26.8 34.4 C29 36.2, 35 36.2, 37.2 34.4"
          stroke={strokeBright}
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />

        {/* Compact neck + shoulder silhouette */}
        <path
          d="M26 39 V41.2 H38 V39"
          stroke={strokeMain}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M17.5 46.5 C18.2 42.6, 22 41.2, 26.5 41.2 H37.5 C42 41.2, 45.8 42.6, 46.5 46.5"
          stroke={strokeMain}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="#0B1322"
        />

        {/* Open illuminated book beneath the robot */}
        <g className={animated ? 'vidya-bot-book-glow' : undefined}>
          {/* Left page */}
          <path
            d="M32 45.2 C27 42.2, 18.8 42, 11.8 43.8 V55.2 C19.2 53.5, 27 53.8, 32 57.2 Z"
            fill="#0F172A"
            stroke={strokeMain}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Right page */}
          <path
            d="M32 45.2 C37 42.2, 45.2 42, 52.2 43.8 V55.2 C44.8 53.5, 37 53.8, 32 57.2 Z"
            fill="#0F172A"
            stroke={strokeMain}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Luminous center spine crease */}
          <line
            x1="32"
            y1="45.2"
            x2="32"
            y2="57.2"
            stroke={spineGlow}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Crisp delicate page text lines */}
          <path d="M16.2 47.4 C20 46.6, 24.4 46.8, 28 48.2" stroke={strokeBright} strokeOpacity="0.6" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M16.2 50.8 C20 50.1, 24 50.2, 27.6 51.5" stroke={strokeBright} strokeOpacity="0.45" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M47.8 47.4 C44 46.6, 39.6 46.8, 36 48.2" stroke={strokeBright} strokeOpacity="0.6" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M47.8 50.8 C44 50.1, 40 50.2, 36.4 51.5" stroke={strokeBright} strokeOpacity="0.45" strokeWidth="1.15" strokeLinecap="round" />
        </g>

        {/* Small robot hands gripping outer bottom edges of the book */}
        <circle cx="12.2" cy="49.5" r="2.2" fill="#0B1322" stroke={strokeBright} strokeWidth="1.4" />
        <circle cx="51.8" cy="49.5" r="2.2" fill="#0B1322" stroke={strokeBright} strokeWidth="1.4" />
      </g>
    </svg>
  );
}
