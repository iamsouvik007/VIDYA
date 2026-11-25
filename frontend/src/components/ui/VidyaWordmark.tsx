import React from 'react';

interface VidyaWordmarkProps {
  height?: number;
  fluidHeight?: string;
  className?: string;
  fill?: string;
  accentColor?: string;
}

/**
 * Clean, Flat Geometric VIDYA Brand Wordmark
 * - Space-Grotesk-inspired geometric proportions with bold ~780 stroke weight
 * - Slightly wider horizontal rhythm, compact vertical height, refined optical kerning
 * - Pure flat two-tone colour identity:
 *   "VID" -> Crisp white (#F5F7F7)
 *   "YA"  -> Signature Midnight Teal (#20C9B7)
 * - No bevels, 3D shadows, embossing, or excessive glow
 */
export default function VidyaWordmark({
  height = 22,
  fluidHeight,
  className = '',
  fill = '#F5F7F7',
  accentColor = '#20C9B7',
}: VidyaWordmarkProps) {
  const aspectRatio = 186 / 40;
  const computedWidth = Math.round(height * aspectRatio);

  return (
    <svg
      width={fluidHeight ? undefined : computedWidth}
      height={fluidHeight ? undefined : height}
      viewBox="0 0 186 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={fluidHeight ? { height: fluidHeight, width: 'auto' } : undefined}
      className={`shrink-0 select-none overflow-visible ${className}`}
      aria-label="VIDYA"
      role="img"
    >
      {/* "VID" — Solid Crisp White Geometric Letterforms */}
      <g fill={fill}>
        {/* V */}
        <path d="M 2 5 H 9.8 L 20 27.6 L 30.2 5 H 38 L 24 35 H 16 Z" />

        {/* I */}
        <path d="M 46 5 H 53.4 V 35 H 46 Z" />

        {/* D */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 63 5 H 79.5 C 90.8 5, 97 11.4, 97 20 C 97 28.6, 90.8 35, 79.5 35 H 63 Z M 70.4 11.2 V 28.8 H 79 C 86.2 28.8, 89.6 25.4, 89.6 20 C 89.6 14.6, 86.2 11.2, 79 11.2 Z"
        />
      </g>

      {/* "YA" — Solid Midnight Teal Geometric Letterforms */}
      <g fill={accentColor}>
        {/* Y */}
        <path d="M 104 5 H 112.2 L 122 18.8 L 131.8 5 H 140 L 125.7 23.4 V 35 H 118.3 V 23.4 Z" />

        {/* A */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 159.8 5 H 168.2 L 183 35 H 174.8 L 171.2 27.6 H 156.8 L 153.2 35 H 145 Z M 164 12.2 L 159.2 22.2 H 168.8 Z"
        />
      </g>
    </svg>
  );
}
