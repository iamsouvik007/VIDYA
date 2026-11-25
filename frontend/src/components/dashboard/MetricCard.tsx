import React from 'react';
import { motion } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MetricCardProps {
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  sublabel: string;
  accentColor: string;
  icon: React.ReactNode;
  visual: React.ReactNode;
  inView: boolean;
  delay?: number;
}

export default function MetricCard({
  label,
  value,
  decimals = 0,
  suffix = '',
  sublabel,
  accentColor,
  icon,
  visual,
  inView,
  delay = 0,
}: MetricCardProps) {
  const reducedMotion = useReducedMotion();
  const formatted = useCountUp({
    end: value,
    decimals,
    enabled: inView,
  });

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={inView || reducedMotion ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl bg-[#080D0E]/90 border border-[rgba(150,190,185,0.13)] hover:border-[rgba(32,201,183,0.34)] p-4 sm:p-5 flex flex-col justify-between gap-3.5 overflow-hidden transition-colors duration-300"
    >
      {/* Subtle top accent hairline */}
      <div
        className="absolute inset-x-0 top-0 h-px opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
        aria-hidden="true"
      />

      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono tracking-[0.12em] uppercase text-[#748483]">
          {label}
        </span>
        <span style={{ color: accentColor }}>{icon}</span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-2xl sm:text-[26px] font-display font-bold text-[#F5F7F7] tracking-tight tabular-nums">
            {formatted}
            {suffix && (
              <span className="text-sm font-mono font-normal text-[#A3B1B0] ml-1">
                {suffix}
              </span>
            )}
          </div>
          <div className="mt-1 text-[11px] font-mono" style={{ color: accentColor }}>
            {sublabel}
          </div>
        </div>

        <div className="shrink-0">{visual}</div>
      </div>
    </motion.div>
  );
}
