import React from 'react';

export type GlassColorVariant =
  | 'teal'
  | 'cyan'
  | 'indigo'
  | 'graphite'
  | 'violet'
  | 'emerald';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  colorVariant?: GlassColorVariant;
  glowPosition?: 'top-right' | 'top-left' | 'center' | 'bottom-right';
  hoverEffect?: boolean;
}

const COLOR_STYLES: Record<
  GlassColorVariant,
  {
    bg: string;
    border: string;
    borderHover: string;
    glow: string;
    topHighlight: string;
    innerShadow: string;
  }
> = {
  teal: {
    bg: 'bg-[#142021]/90 backdrop-blur-md',
    border: 'border-[rgba(32,201,183,0.26)]',
    borderHover: 'group-hover:border-[#36E0CC]/60',
    glow: 'from-[#20C9B7]/18 via-[#0D9488]/8 to-transparent',
    topHighlight: 'via-[#36E0CC]/35',
    innerShadow: 'shadow-[inset_0_1px_1px_0_rgba(128,232,218,0.14)]',
  },
  cyan: {
    bg: 'bg-[#0D1415]/92 backdrop-blur-md',
    border: 'border-[rgba(56,189,248,0.24)]',
    borderHover: 'group-hover:border-[#38BDF8]/60',
    glow: 'from-[#38BDF8]/18 via-[#0284C7]/8 to-transparent',
    topHighlight: 'via-[#38BDF8]/35',
    innerShadow: 'shadow-[inset_0_1px_1px_0_rgba(56,189,248,0.16)]',
  },
  indigo: {
    bg: 'bg-[#0F1522]/92 backdrop-blur-md',
    border: 'border-[rgba(129,140,248,0.24)]',
    borderHover: 'group-hover:border-[#818CF8]/60',
    glow: 'from-[#818CF8]/18 via-[#4F46E5]/8 to-transparent',
    topHighlight: 'via-[#818CF8]/35',
    innerShadow: 'shadow-[inset_0_1px_1px_0_rgba(129,140,248,0.16)]',
  },
  graphite: {
    bg: 'bg-[#101819]/92 backdrop-blur-md',
    border: 'border-[rgba(56,189,248,0.22)]',
    borderHover: 'group-hover:border-[#38BDF8]/55',
    glow: 'from-[#38BDF8]/16 via-[#20C9B7]/8 to-transparent',
    topHighlight: 'via-[#38BDF8]/30',
    innerShadow: 'shadow-[inset_0_1px_1px_0_rgba(150,190,185,0.12)]',
  },
  violet: {
    bg: 'bg-[#151224]/92 backdrop-blur-md',
    border: 'border-[rgba(167,139,250,0.24)]',
    borderHover: 'group-hover:border-[#A78BFA]/60',
    glow: 'from-[#A78BFA]/18 via-[#7C3AED]/8 to-transparent',
    topHighlight: 'via-[#A78BFA]/35',
    innerShadow: 'shadow-[inset_0_1px_1px_0_rgba(167,139,250,0.16)]',
  },
  emerald: {
    bg: 'bg-[#0D1A17]/92 backdrop-blur-md',
    border: 'border-[rgba(52,211,153,0.24)]',
    borderHover: 'group-hover:border-[#34D399]/60',
    glow: 'from-[#34D399]/18 via-[#059669]/8 to-transparent',
    topHighlight: 'via-[#34D399]/35',
    innerShadow: 'shadow-[inset_0_1px_1px_0_rgba(52,211,153,0.16)]',
  },
};

export default function LiquidGlassCard({
  children,
  className = '',
  colorVariant = 'teal',
  glowPosition = 'top-right',
  hoverEffect = true,
}: LiquidGlassCardProps) {
  const styles = COLOR_STYLES[colorVariant];

  const glowPosClasses = {
    'top-right': '-top-28 -right-28',
    'top-left': '-top-28 -left-28',
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'bottom-right': '-bottom-28 -right-28',
  }[glowPosition];

  return (
    <div
      className={`group relative rounded-3xl border ${styles.border} ${styles.borderHover} ${styles.bg} ${styles.innerShadow} p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-300 ${
        hoverEffect ? 'hover:-translate-y-0.5 hover:shadow-[0_26px_60px_rgba(0,0,0,0.8)]' : ''
      } ${className}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent ${styles.topHighlight} to-transparent pointer-events-none`}
        aria-hidden="true"
      />

      <div
        className={`absolute ${glowPosClasses} w-72 h-72 rounded-full blur-3xl bg-radial ${styles.glow} pointer-events-none opacity-40 group-hover:opacity-65 transition-opacity duration-500`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full justify-between">{children}</div>
    </div>
  );
}
