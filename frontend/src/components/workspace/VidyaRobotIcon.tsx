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
      <line x1="18" y1="4.5" x2="18" y2="8.5" stroke="#63C8B9" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="18" cy="3.8" r="2" fill="#35B4A5" />

      {/* Side ear headphones */}
      <rect x="3" y="15" width="3" height="8" rx="1.5" fill="#269B8D" />
      <rect x="30" y="15" width="3" height="8" rx="1.5" fill="#269B8D" />

      {/* Rounded Robot Head Shell */}
      <rect
        x="6"
        y="9"
        width="24"
        height="20"
        rx="7.5"
        fill="#15262D"
        stroke="#63C8B9"
        strokeWidth="1.7"
      />

      {/* Inner Dark Glass Visor */}
      <rect x="9.5" y="13" width="17" height="10" rx="4" fill="#0A1216" />

      {/* Friendly Expressive Luminous Teal Eyes */}
      <circle cx="14.2" cy="17.8" r="2.05" fill="#35B4A5" />
      <circle cx="21.8" cy="17.8" r="2.05" fill="#35B4A5" />
      <circle cx="13.6" cy="17.1" r="0.6" fill="#E8EFF1" />
      <circle cx="21.2" cy="17.1" r="0.6" fill="#E8EFF1" />

      {/* Gentle Smile Arc */}
      <path
        d="M14.5 25.2 C16 26.7, 20 26.7, 21.5 25.2"
        stroke="#63C8B9"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
