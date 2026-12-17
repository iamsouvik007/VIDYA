import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WorkflowStage {
  num: string;
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Compass;
  detail: string;
  outputLabel: string;
}

const STAGES: WorkflowStage[] = [
  {
    num: '01',
    id: 'discover',
    title: 'Discover',
    subtitle: 'Map concepts & prerequisites',
    icon: Compass,
    detail:
      'Start with a clear view of the CS curriculum, syllabus scope, and dependency relationships before diving into implementation.',
    outputLabel: 'Clear study path calibrated to university modules',
  },
  {
    num: '02',
    id: 'learn',
    title: 'Learn',
    subtitle: 'Visual theory & simulations',
    icon: BookOpen,
    detail:
      'Read structured notes paired with inline diagrams, interactive state steppers, worked numericals, and distraction-free Book Mode.',
    outputLabel: 'Mental models reinforced before memorization',
  },
  {
    num: '03',
    id: 'practice',
    title: 'Practice',
    subtitle: 'Apply algorithms interactively',
    icon: Code2,
    detail:
      'Manipulate real CPU scheduling queues, page replacement frames, disk seeks, and Banker’s matrices directly inside the workspace.',
    outputLabel: 'Hands-on mastery across algorithms & edge cases',
  },
  {
    num: '04',
    id: 'evaluate',
    title: 'Evaluate',
    subtitle: 'Quizzes, PYQs & Quests',
    icon: Target,
    detail:
      'Test understanding through inline Quick Checks, lesson quizzes, university PYQ answer frameworks, and staged Knowledge Quests.',
    outputLabel: 'Exact weak concepts surfaced automatically',
  },
  {
    num: '05',
    id: 'improve',
    title: 'Improve',
    subtitle: 'Targeted revision & retention',
    icon: TrendingUp,
    detail:
      'Review flashcards, personal lesson notes, and missed-topic recommendations so gaps turn into durable long-term recall.',
    outputLabel: 'Loops forward into the next milestone cleanly',
  },
];

export default function LearningWorkflow() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const current = STAGES[activeIdx];
  const progressPct = (activeIdx / (STAGES.length - 1)) * 100;

  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 relative bg-[#080D1A] border-t border-[#1E293B] scroll-mt-24 overflow-hidden"
    >
      {/* Subtle Blueprint Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(30, 41, 59, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.45) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Editorial Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#60A5FA]">
            <RotateCcw size={12} />
            <span>HOW VIDYA WORKS</span>
          </div>

          <h2
            className="font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 3.5vw, 3.15rem)' }}
          >
            One continuous loop from{' '}
            <span className="bg-gradient-to-r from-[#60A5FA] to-[#93C5FD] bg-clip-text text-transparent">
              concept to mastery.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Every study session connects understanding with active practice and measurable revision.
          </p>
        </div>

        {/* Connected 5-Stage Horizontal Track (Desktop) / Vertical Connected Rail (Mobile) */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-[26px] left-[8%] right-[8%] h-px bg-[#1E293B] z-0"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#93C5FD] shadow-[0_0_12px_rgba(59,130,246,0.5)]"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIdx;
              const isCompletedOrActive = idx <= activeIdx;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`group text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer flex flex-col gap-3 ${
                    isActive
                      ? 'bg-[#111C32] border-[#3B82F6]/70 shadow-[0_14px_34px_rgba(59,130,246,0.14)]'
                      : 'bg-[#0F172A]/85 border-[#1E293B] hover:border-[#334155]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#3B82F6] border-[#93C5FD] text-[#F8FAFC] shadow-[0_0_18px_rgba(59,130,246,0.45)]'
                          : isCompletedOrActive
                            ? 'bg-[#111C32] border-[#3B82F6]/45 text-[#93C5FD]'
                            : 'bg-[#070B14] border-[#1E293B] text-[#64748B] group-hover:text-[#CBD5E1]'
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isActive ? 'text-[#93C5FD]' : 'text-[#64748B]'
                      }`}
                    >
                      {stage.num}
                    </span>
                  </div>

                  <div>
                    <div className="font-display font-bold text-sm text-[#F8FAFC]">
                      {stage.title}
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5 leading-snug">
                      {stage.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleek Active Stage Technical Breakdown Strip */}
        <div className="mt-6 rounded-2xl border border-[#1E293B] bg-[#0F172A]/90 px-5 py-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#60A5FA]">
              <span>Stage {current.num}</span>
              <span className="text-[#334155]">•</span>
              <span>{current.title}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              {current.detail}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 border-t md:border-t-0 md:border-l border-[#1E293B] pt-3 md:pt-0 md:pl-5">
            <div className="text-[11px] font-mono text-[#94A3B8] max-w-[230px]">
              <span className="text-[#93C5FD] font-semibold">Output: </span>
              {current.outputLabel}
            </div>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % STAGES.length)}
              aria-label="Inspect next workflow stage"
              className="w-8 h-8 rounded-full bg-[#111C32] hover:bg-[#3B82F6] border border-[#334155] hover:border-[#60A5FA] text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
