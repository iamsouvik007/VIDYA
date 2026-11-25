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

const ACCENT_MAP: Record<
  FeatureAccent,
  {
    spotlight: string;
    borderHover: string;
    topLine: string;
  }
> = {
  teal: {
    spotlight: 'rgba(32, 201, 183, 0.09)',
    borderHover: 'hover:border-[rgba(32,201,183,0.34)]',
    topLine: 'via-[#20C9B7]/45',
  },
  blue: {
    spotlight: 'rgba(56, 189, 248, 0.08)',
    borderHover: 'hover:border-[rgba(56,189,248,0.32)]',
    topLine: 'via-[#38BDF8]/40',
  },
  violet: {
    spotlight: 'rgba(167, 139, 250, 0.08)',
    borderHover: 'hover:border-[rgba(167,139,250,0.32)]',
    topLine: 'via-[#A78BFA]/40',
  },
  green: {
    spotlight: 'rgba(52, 211, 153, 0.08)',
    borderHover: 'hover:border-[rgba(52,211,153,0.32)]',
    topLine: 'via-[#34D399]/40',
  },
  amber: {
    spotlight: 'rgba(244, 162, 97, 0.08)',
    borderHover: 'hover:border-[rgba(244,162,97,0.3)]',
    topLine: 'via-[#F4A261]/35',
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
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#142021]/92 to-[#0D1415]/96 border border-[rgba(150,190,185,0.13)] ${style.borderHover} p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_20px_52px_rgba(0,0,0,0.55)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_26px_64px_rgba(0,0,0,0.75)] ${className}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${style.topLine} to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
        aria-hidden="true"
      />

      <div
        className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${style.spotlight} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        {children}
      </div>
    </motion.article>
  );
}
