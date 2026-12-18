import React from 'react';

interface VidyaRobotIconProps {
  size?: number;
  className?: string;
  variant?: 'teal' | 'violet';
}

/**
 * Custom rounded friendly robot-face mascot SVG for the Ask VIDYA study assistant.
 * Supports Soft Turquoise (toolbar) and Soft Violet (Ask VIDYA header & AI panel).
 */
export default function VidyaRobotIcon({
  size = 26,
  className = '',
  variant = 'teal',
}: VidyaRobotIconProps) {
  const strokeMain = variant === 'violet' ? '#C4B5FD' : '#60A5FA';
  const accentFill = variant === 'violet' ? '#8B5CF6' : '#2563EB';
  const eyeFill = variant === 'violet' ? '#8B5CF6' : '#60A5FA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Antenna stem + signal node */}
      <line x1="18" y1="4.5" x2="18" y2="8.5" stroke={strokeMain} strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="18" cy="3.8" r="2" fill={accentFill} />

      {/* Side ear headphones */}
      <rect x="3" y="15" width="3" height="8" rx="1.5" fill={accentFill} />
      <rect x="30" y="15" width="3" height="8" rx="1.5" fill={accentFill} />

      {/* Rounded Robot Head Shell */}
      <rect
        x="6"
        y="9"
        width="24"
        height="20"
        rx="7.5"
        fill="#111827"
        stroke={strokeMain}
        strokeWidth="1.7"
      />

      {/* Inner Dark Glass Visor */}
      <rect x="9.5" y="13" width="17" height="10" rx="4" fill="#080B14" />

      {/* Friendly Expressive Luminous Eyes */}
      <circle cx="14.2" cy="17.8" r="2.05" fill={eyeFill} />
      <circle cx="21.8" cy="17.8" r="2.05" fill={eyeFill} />
      <circle cx="13.6" cy="17.1" r="0.6" fill="#F8FAFC" />
      <circle cx="21.2" cy="17.1" r="0.6" fill="#F8FAFC" />

      {/* Gentle Smile Arc */}
      <path
        d="M14.5 25.2 C16 26.7, 20 26.7, 21.5 25.2"
        stroke={strokeMain}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
