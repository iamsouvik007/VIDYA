import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, BarChart3, Compass, Layers } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import DashboardPreview from './DashboardPreview';

const WORKSPACE_CAPABILITIES = [
  {
    icon: BookOpen,
    title: 'Structured Computer Science Learning',
    description:
      'Six-unit university-aligned Operating Systems notes with interactive diagrams, simulators, and Book Mode.',
  },
  {
    icon: BarChart3,
    title: 'Progress and Skill Tracking',
    description:
      'Track lesson completion, reading checkpoints, quiz accuracy, and study consistency in one dashboard.',
  },
  {
    icon: Compass,
    title: 'Personalized Next-Step Guidance',
    description:
      'Pick up right where you paused or target weak concepts highlighted from recent quiz results.',
  },
];

export default function DashboardShowcase() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <section
      id="workspace"
      className="py-20 sm:py-28 relative bg-[#080D1A] border-t border-[#1E293B] overflow-hidden"
    >
      {/* Subtle radial spotlight behind dashboard showcase */}
      <div
        className="pointer-events-none absolute top-16 right-[10%] w-[720px] h-[460px] rounded-full blur-[130px] opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.45) 0%, rgba(17, 28, 50, 0.15) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <div ref={containerRef} className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-4 mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#60A5FA]">
            <Layers size={12} />
            <span>YOUR PERSONAL LEARNING WORKSPACE</span>
          </div>

          <h2
            className="font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.2rem)' }}
          >
            One workspace for your{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] to-[#93C5FD] bg-clip-text text-transparent">
              entire learning journey.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
            Learn, practice, track your progress and discover what to learn next — all within VIDYA.
          </p>
        </motion.div>

        {/* Vercel-Style Asymmetric Showcase: ~33% Supporting Rail + ~67% Product Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left ~33% Supporting Content */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-5"
          >
            <div className="space-y-3.5">
              {WORKSPACE_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="rounded-xl bg-[#0F172A]/85 border border-[#1E293B] hover:border-[#334155] p-4 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#111C32] border border-[#1E293B] flex items-center justify-center text-[#60A5FA] shrink-0">
                        <Icon size={14} />
                      </div>
                      <h3 className="font-display font-semibold text-sm text-[#F8FAFC]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#94A3B8] leading-relaxed pl-9">
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-1">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#111C32] border border-[#334155] hover:border-[#3B82F6]/60 text-xs font-semibold text-[#F8FAFC] transition-all group"
              >
                <span>Explore the Platform</span>
                <ArrowRight
                  size={14}
                  className="text-[#60A5FA] transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </motion.div>

          {/* Right ~67% Large Product Interface Preview */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 min-w-0"
          >
            <DashboardPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
