import React from 'react';

interface VidyaRobotIconProps {
  size?: number;
  className?: string;
}

/**
 * Custom rounded friendly robot-face mascot SVG for the Ask VIDYA study assistant.
 */
export default function VidyaRobotIcon({ size = 26, className = '' }: VidyaRobotIconProps) {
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
      <line x1="18" y1="4.5" x2="18" y2="8.5" stroke="#5EEAD4" strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="3.8" r="2.1" fill="#36E0CC" />

      {/* Side ear headphones */}
      <rect x="3" y="15" width="3" height="8" rx="1.5" fill="#20C9B7" />
      <rect x="30" y="15" width="3" height="8" rx="1.5" fill="#20C9B7" />

      {/* Rounded Robot Head Shell */}
      <rect
        x="6"
        y="9"
        width="24"
        height="20"
        rx="7.5"
        fill="#0D191B"
        stroke="#5EEAD4"
        strokeWidth="1.8"
      />

      {/* Inner Dark Glass Visor */}
      <rect x="9.5" y="13" width="17" height="10" rx="4" fill="#060B0C" />

      {/* Friendly Expressive Luminous Teal Eyes */}
      <circle cx="14.2" cy="17.8" r="2.1" fill="#36E0CC" />
      <circle cx="21.8" cy="17.8" r="2.1" fill="#36E0CC" />
      <circle cx="13.6" cy="17.1" r="0.65" fill="#F5F7F7" />
      <circle cx="21.2" cy="17.1" r="0.65" fill="#F5F7F7" />

      {/* Gentle Smile Arc */}
      <path
        d="M14.5 25.2 C16 26.7, 20 26.7, 21.5 25.2"
        stroke="#5EEAD4"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
