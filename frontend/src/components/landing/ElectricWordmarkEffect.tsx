import React from 'react';

/**
 * Clean, bold geometric VIDYA hero wordmark matching VIDYA's signature custom SVG proportions:
 * crisp near-white "VID" paired with Midnight Teal accent "YA", kept flat, sharp, and simple.
 */
export function VidyaWordmark() {
  return (
    <svg
      viewBox="0 0 190 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="VIDYA"
      className="block w-[min(86vw,320px)] sm:w-[375px] md:w-[415px] lg:w-[450px] h-auto overflow-visible select-none"
    >
      <defs>
        <linearGradient id="vidya-ya-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="45%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>

      {/* "VID" — Crisp Near-White Bold Geometric Letterforms */}
      <g
        fill="#F8FAFC"
        stroke="#F8FAFC"
        strokeWidth="0.95"
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        {/* V */}
        <path d="M 3 6 H 10.8 L 21 28.6 L 31.2 6 H 39 L 25 36 H 17 Z" />
        {/* I */}
        <path d="M 47 6 H 54.4 V 36 H 47 Z" />
        {/* D */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 64 6 H 80.5 C 91.8 6, 98 12.4, 98 21 C 98 29.6, 91.8 36, 80.5 36 H 64 Z M 71.4 12.2 V 29.8 H 80 C 87.2 29.8, 90.6 26.4, 90.6 21 C 90.6 15.6, 87.2 12.2, 80 12.2 Z"
        />
      </g>

      {/* "YA" — Midnight Teal Bold Geometric Letterforms */}
      <g
        fill="url(#vidya-ya-gradient)"
        stroke="url(#vidya-ya-gradient)"
        strokeWidth="0.95"
        strokeLinejoin="round"
        paintOrder="stroke fill"
      >
        {/* Y */}
        <path d="M 105 6 H 113.2 L 123 19.8 L 132.8 6 H 141 L 126.7 24.4 V 36 H 119.3 V 24.4 Z" />
        {/* A */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 160.8 6 H 169.2 L 184 36 H 175.8 L 172.2 28.6 H 157.8 L 154.2 36 H 146 Z M 165 13.2 L 160.2 23.2 H 169.8 Z"
        />
      </g>
    </svg>
  );
}

export default function ElectricWordmarkEffect() {
  return (
    <div className="relative inline-flex items-center select-none py-1">
      {/* Subtle low-contrast radial glow behind the wordmark without borders or clutter */}
      <div
        className="pointer-events-none absolute -inset-x-6 -inset-y-2 -z-10 rounded-full blur-2xl opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 65% 58% at 52% 50%, rgba(59, 130, 246, 0.20) 0%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <VidyaWordmark />
    </div>
  );
}
