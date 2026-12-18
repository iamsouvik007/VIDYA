import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type FeatureAccent = 'teal' | 'blue' | 'violet' | 'green' | 'amber';

interface FeatureCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: FeatureAccent;
  delay?: number;
}

/**
 * Perceptually calibrated dark-mode color-science tokens per semantic accent:
 * - Subtle edge luminance lift on hover
 * - Restrained corner radial atmospheric light (~8% peak alpha to preserve contrast)
 * - Soft specular top hairline for liquid glass thickness
 */
const ACCENT_MAP: Record<
  FeatureAccent,
  {
    spotlight: string;
    ambientBottom: string;
    borderBase: string;
    borderHover: string;
    topLine: string;
    hoverShadow: string;
  }
> = {
  teal: {
    spotlight: 'rgba(59, 130, 246, 0.11)',
    ambientBottom: 'rgba(37, 99, 235, 0.06)',
    borderBase: 'border-white/[0.085]',
    borderHover: 'hover:border-[rgba(147,197,253,0.34)]',
    topLine: 'via-[#93C5FD]/55',
    hoverShadow: 'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_64px_-12px_rgba(2,6,23,0.65),0_0_32px_-8px_rgba(59,130,246,0.14)]',
  },
  blue: {
    spotlight: 'rgba(56, 189, 248, 0.11)',
    ambientBottom: 'rgba(2, 132, 199, 0.06)',
    borderBase: 'border-white/[0.085]',
    borderHover: 'hover:border-[rgba(125,211,252,0.34)]',
    topLine: 'via-[#7DD3FC]/55',
    hoverShadow: 'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_64px_-12px_rgba(2,6,23,0.65),0_0_32px_-8px_rgba(56,189,248,0.14)]',
  },
  violet: {
    spotlight: 'rgba(167, 139, 250, 0.11)',
    ambientBottom: 'rgba(124, 58, 237, 0.06)',
    borderBase: 'border-white/[0.085]',
    borderHover: 'hover:border-[rgba(196,181,253,0.34)]',
    topLine: 'via-[#C4B5FD]/55',
    hoverShadow: 'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_64px_-12px_rgba(2,6,23,0.65),0_0_32px_-8px_rgba(167,139,250,0.14)]',
  },
  green: {
    spotlight: 'rgba(52, 211, 153, 0.11)',
    ambientBottom: 'rgba(5, 150, 105, 0.06)',
    borderBase: 'border-white/[0.085]',
    borderHover: 'hover:border-[rgba(110,231,183,0.34)]',
    topLine: 'via-[#6EE7B7]/55',
    hoverShadow: 'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_64px_-12px_rgba(2,6,23,0.65),0_0_32px_-8px_rgba(52,211,153,0.14)]',
  },
  amber: {
    spotlight: 'rgba(244, 162, 97, 0.10)',
    ambientBottom: 'rgba(217, 119, 6, 0.05)',
    borderBase: 'border-white/[0.085]',
    borderHover: 'hover:border-[rgba(253,186,116,0.32)]',
    topLine: 'via-[#FCD34D]/45',
    hoverShadow: 'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_64px_-12px_rgba(2,6,23,0.65),0_0_32px_-8px_rgba(244,162,97,0.12)]',
  },
};

export default function FeatureCard({
  children,
  className = '',
  accent = 'teal',
  delay = 0,
}: FeatureCardProps) {
  const reducedMotion = useReducedMotion();
  const style = ACCENT_MAP[accent];

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative rounded-[24px] border ${style.borderBase} ${style.borderHover} p-5 sm:p-6 lg:p-7 flex flex-col justify-between overflow-hidden transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-14px_rgba(2,6,23,0.55)] ${style.hoverShadow} ${className}`}
      style={{
        background:
          'linear-gradient(160deg, rgba(20, 32, 34, 0.72) 0%, rgba(11, 17, 19, 0.88) 55%, rgba(8, 13, 14, 0.94) 100%)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
      }}
    >
      {/* Calibrated Top Specular Refraction Rim */}
      <div
        className={`absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${style.topLine} to-transparent opacity-65 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
        aria-hidden="true"
      />

      {/* Restrained Diagonal Glass Sheen Sweep */}
      <div
        className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/[0.025] to-transparent -rotate-12 translate-x-[-30%] group-hover:translate-x-[35%] transition-transform duration-700 pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft Corner Radial Atmospheric Light */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none opacity-55 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${style.spotlight} 0%, transparent 68%)`,
        }}
        aria-hidden="true"
      />

      {/* Subtle Grounding Bottom Tint */}
      <div
        className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full pointer-events-none opacity-60"
        style={{
          background: `radial-gradient(circle, ${style.ambientBottom} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-5">
        {children}
      </div>
    </motion.article>
  );
}
