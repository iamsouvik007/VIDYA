import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SectionHeaderProps {
  eyebrow: string;
  eyebrowIcon?: React.ReactNode;
  title: React.ReactNode;
  accentTitle?: React.ReactNode;
  subtitle?: string;
  subtitleClassName?: string;
  align?: 'left' | 'center' | 'split';
  rightSlot?: React.ReactNode;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  eyebrowIcon,
  title,
  accentTitle,
  subtitle,
  subtitleClassName = 'text-[#A3B1B0]',
  align = 'left',
  rightSlot,
  className = '',
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotion();

  const initialProps = reducedMotion ? false : { opacity: 0, y: 18 };
  const animateProps = reducedMotion ? {} : { opacity: 1, y: 0 };

  const headingStyle: React.CSSProperties = {
    fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: 'clamp(0.95rem, 1.15vw, 1.125rem)',
  };

  if (align === 'split') {
    return (
      <motion.div
        initial={initialProps}
        whileInView={animateProps}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12 mb-12 sm:mb-14 ${className}`}
      >
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1415] border border-[rgba(32,201,183,0.28)] text-[11px] font-mono tracking-[0.14em] uppercase text-[#20C9B7]">
            {eyebrowIcon}
            <span>{eyebrow}</span>
          </div>

          <h2
            style={headingStyle}
            className="font-display font-bold text-[#F5F7F7] tracking-[-0.03em] leading-[1.06]"
          >
            {title}
            {accentTitle && (
              <>
                {' '}
                <span className="bg-gradient-to-r from-[#20C9B7] to-[#36E0CC] bg-clip-text text-transparent">
                  {accentTitle}
                </span>
              </>
            )}
          </h2>
        </div>

        <div className="max-w-lg space-y-3 lg:pb-1">
          {subtitle && (
            <p style={subtitleStyle} className={`${subtitleClassName} leading-relaxed`}>
              {subtitle}
            </p>
          )}
          {rightSlot}
        </div>
      </motion.div>
    );
  }

  const isCentered = align === 'center';

  return (
    <motion.div
      initial={initialProps}
      whileInView={animateProps}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${isCentered ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-left max-w-2xl'
        } mb-12 sm:mb-14 ${className}`}
    >
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1415] border border-[rgba(32,201,183,0.28)] text-[11px] font-mono tracking-[0.14em] uppercase text-[#20C9B7] mb-4">
        {eyebrowIcon}
        <span>{eyebrow}</span>
      </div>

      <h2
        style={headingStyle}
        className="font-display font-bold text-[#F5F7F7] tracking-[-0.03em] leading-[1.06]"
      >
        {title}
        {accentTitle && (
          <>
            {' '}
            <span className="bg-gradient-to-r from-[#20C9B7] to-[#36E0CC] bg-clip-text text-transparent">
              {accentTitle}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          style={subtitleStyle}
          className={`mt-4 ${subtitleClassName} leading-relaxed ${
            isCentered ? 'max-w-2xl' : 'max-w-xl'
          }`}
        >
          {subtitle}
        </p>
      )}

      {rightSlot && <div className="mt-5">{rightSlot}</div>}
    </motion.div>
  );
}
