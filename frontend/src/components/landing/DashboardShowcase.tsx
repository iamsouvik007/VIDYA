import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import DashboardPreview from './DashboardPreview';

const WORKSPACE_FEATURE_LIST = [
  { label: 'Structured CS Learning', status: 'Live' },
  { label: 'Progress & Streak Tracking', status: 'Live' },
  { label: 'Interactive OS Simulators', status: 'Live' },
  { label: 'AI Tutor & Roadmaps', status: 'Planned Preview' },
] as const;

export default function DashboardShowcase() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <section
      id="workspace"
      className="py-24 sm:py-32 lg:py-36 relative bg-[#080D1A] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Subtle radial teal spotlight strictly behind upper showcase horizon */}
      <div
        className="pointer-events-none absolute top-24 left-[18%] w-[860px] h-[440px] rounded-full blur-[150px] opacity-16 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(32, 201, 183, 0.34) 0%, rgba(17, 28, 50, 0.12) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      {/* Side Edge Vignette on Background Layer */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div ref={containerRef} className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Vercel Editorial Heading Composition */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4 mb-12 sm:mb-16"
        >
          <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-[#36E0CC]">
            Personal Learning Workspace
          </p>

          <h2
            className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.04]"
            style={{ fontSize: 'clamp(2.3rem, 4.1vw, 3.5rem)' }}
          >
            One workspace for your{' '}
            <span className="text-[#36E0CC]">entire learning journey.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
            Structured Computer Science lessons, real progress tracking, and guided next steps inside a calm dark workspace.
          </p>
        </motion.div>

        {/* Asymmetric Vercel Showcase: Large Wide Product Preview + Minimal Editorial Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Wide Product Interface Preview (~72% on Desktop) fading seamlessly toward bottom */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-9 min-w-0 relative"
          >
            <div className="lp-fade-bottom-lg">
              <DashboardPreview />
            </div>
            {/* Seamless Bottom Blending Veil into #080D1A Section Surface */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/75 to-transparent"
              aria-hidden="true"
            />
          </motion.div>

          {/* Clean Borderless Editorial Rail on Right (~28% on Desktop) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-8 lg:pt-8"
          >
            <p className="text-base sm:text-[17px] text-[#F8FAFC] leading-relaxed font-medium">
              Operating Systems CS-301{' '}
              <span className="text-[#94A3B8] font-normal">
                connects 56 structured lessons, visual steppers, and university PYQs inside VIDYA today.
              </span>
            </p>

            <div className="space-y-3 border-t border-[#1E293B] pt-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
                Workspace Capabilities
              </div>
              <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
                {WORKSPACE_FEATURE_LIST.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[#F8FAFC]">{item.label}</span>
                    <span className="font-mono text-[10px] text-[#64748B]">{item.status}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#111C32] border border-[#1E293B] hover:border-[#20C9B7]/60 text-xs font-semibold text-[#F8FAFC] transition-colors group"
              >
                <span>Open Student Dashboard</span>
                <ArrowRight
                  size={14}
                  className="text-[#36E0CC] transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/learn/operating-systems"
                className="inline-flex items-center gap-2 px-1 py-1 text-xs font-medium text-[#94A3B8] hover:text-[#80E8DA] transition-colors"
              >
                <BookOpen size={13} className="text-[#36E0CC]" />
                <span>Jump to CS-301 Lessons</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
