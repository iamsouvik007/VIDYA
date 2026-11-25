import React, { useId } from 'react';

interface VidyaWordmarkProps {
  height?: number;
  fluidHeight?: string;
  className?: string;
  fill?: string;
  accentColor?: string;
}

/**
 * Refined Geometric VIDYA Brand Wordmark
 * - Space-Grotesk-inspired geometric letterforms with bold ~750 stroke weight and optical kerning
 * - Sophisticated two-tone brand treatment:
 *   "VID" in crisp primary white (#F5F7F7)
 *   "YA"  in refined Midnight Teal gradient (#36E0CC -> #20C9B7)
 * - Clean, complete geometric A with integrated crossbar
 */
export default function VidyaWordmark({
  height = 22,
  fluidHeight,
  className = '',
  fill = '#F5F7F7',
  accentColor = '#20C9B7',
}: VidyaWordmarkProps) {
  const uid = useId().replace(/:/g, '');
  const whiteGradId = `vidya-wordmark-white-${uid}`;
  const tealGradId = `vidya-wordmark-teal-${uid}`;
  const aspectRatio = 180 / 44;
  const computedWidth = Math.round(height * aspectRatio);

  return (
    <svg
      width={fluidHeight ? undefined : computedWidth}
      height={fluidHeight ? undefined : height}
      viewBox="0 0 180 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={fluidHeight ? { height: fluidHeight, width: 'auto' } : undefined}
      className={`shrink-0 select-none overflow-visible ${className}`}
      aria-label="VIDYA"
      role="img"
    >
      <defs>
        {/* Crisp Primary White ("VID") */}
        <linearGradient id={whiteGradId} x1="0" y1="6" x2="0" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6EEEE" />
        </linearGradient>

        {/* Refined Midnight Teal Gradient ("YA") */}
        <linearGradient id={tealGradId} x1="103" y1="6" x2="177" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#36E0CC" />
          <stop offset="55%" stopColor="#20C9B7" />
          <stop offset="100%" stopColor="#12AD9D" />
        </linearGradient>
      </defs>

      {/* "VID" — Crisp White Geometric Letterforms */}
      <g fill={fill === '#F5F7F7' || fill === '#FFFFFF' ? `url(#${whiteGradId})` : fill}>
        {/* V */}
        <path d="M 2 6 H 9.4 L 19 29.5 L 28.6 6 H 36 L 22.8 38 H 15.2 Z" />

        {/* I */}
        <path d="M 45 6 H 52 V 38 H 45 Z" />

        {/* D */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 62 6 H 77.5 C 88.5 6, 95 12.2, 95 22 C 95 31.8, 88.5 38, 77.5 38 H 62 Z M 69 12.4 V 31.6 H 77 C 84.2 31.6, 87.8 27.6, 87.8 22 C 87.8 16.4, 84.2 12.4, 77 12.4 Z"
        />
      </g>

      {/* "YA" — Subtle Midnight Teal Gradient with Integrated Geometric A */}
      <g fill={accentColor === '#20C9B7' ? `url(#${tealGradId})` : accentColor}>
        {/* Y */}
        <path d="M 103 6 H 110.6 L 120 20.5 L 129.4 6 H 137 L 123.6 25.5 V 38 H 116.4 V 25.5 Z" />

        {/* A — Clean geometric A with integrated crossbar & balanced triangular counter */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 155.8 6 H 163.2 L 177 38 H 169.4 L 166.2 30.2 H 152.8 L 149.6 38 H 142 Z M 159.5 14 L 155.2 24.5 H 163.8 Z"
        />
      </g>
    </svg>
  );
}
