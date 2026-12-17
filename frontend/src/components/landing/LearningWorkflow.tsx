import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  Pause,
  Play,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface WorkflowStageItem {
  num: string;
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Compass;
  detail: string;
  outputLabel: string;
  nodeActiveClass: string;
  nodeDoneClass: string;
  badgeTextClass: string;
  cardActiveClass: string;
  barGradientClass: string;
  glowColor: string;
}

const STAGES: WorkflowStageItem[] = [
  {
    num: '01',
    id: 'discover',
    title: 'Discover',
    subtitle: 'Map concepts & prerequisites',
    icon: Compass,
    detail:
      'Start with a clear view of the CS curriculum, syllabus scope, and dependency relationships before diving into implementation.',
    outputLabel: 'Clear study path calibrated to university modules',
    nodeActiveClass:
      'bg-[#1E293B] border-[#80E8DA] text-[#F8FAFC] shadow-[0_0_22px_rgba(128,232,218,0.42)]',
    nodeDoneClass: 'bg-[#111C32] border-[#64748B] text-[#80E8DA]',
    badgeTextClass: 'text-[#80E8DA]',
    cardActiveClass: 'bg-[#111C32] border-[#80E8DA]/60 shadow-[0_14px_34px_rgba(128,232,218,0.14)]',
    barGradientClass: 'bg-gradient-to-r from-[#20C9B7] to-[#80E8DA]',
    glowColor: 'rgba(128, 232, 218, 0.30)',
  },
  {
    num: '02',
    id: 'learn',
    title: 'Learn',
    subtitle: 'Visual theory & simulations',
    icon: BookOpen,
    detail:
      'Read structured notes paired with inline diagrams, interactive state steppers, worked examples, and distraction-free lesson reading.',
    outputLabel: 'Mental models reinforced before memorization',
    nodeActiveClass:
      'bg-[#0D9488] border-[#5EEAD4] text-[#F8FAFC] shadow-[0_0_26px_rgba(32,201,183,0.58)]',
    nodeDoneClass: 'bg-[#111C32] border-[#20C9B7]/60 text-[#36E0CC]',
    badgeTextClass: 'text-[#36E0CC]',
    cardActiveClass: 'bg-[#111C32] border-[#20C9B7]/75 shadow-[0_14px_36px_rgba(32,201,183,0.2)]',
    barGradientClass: 'bg-gradient-to-r from-[#0D9488] to-[#36E0CC]',
    glowColor: 'rgba(32, 201, 183, 0.36)',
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
    nodeActiveClass:
      'bg-[#6366F1] border-[#A5B4FC] text-[#F8FAFC] shadow-[0_0_26px_rgba(129,140,248,0.54)]',
    nodeDoneClass: 'bg-[#111C32] border-[#818CF8]/55 text-[#A5B4FC]',
    badgeTextClass: 'text-[#818CF8]',
    cardActiveClass: 'bg-[#111936] border-[#818CF8]/70 shadow-[0_14px_36px_rgba(129,140,248,0.18)]',
    barGradientClass: 'bg-gradient-to-r from-[#4F46E5] to-[#818CF8]',
    glowColor: 'rgba(129, 140, 248, 0.34)',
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
    nodeActiveClass:
      'bg-[#7C3AED] border-[#C4B5FD] text-[#F8FAFC] shadow-[0_0_24px_rgba(167,139,250,0.52)]',
    nodeDoneClass: 'bg-[#151530] border-[#A78BFA]/55 text-[#C4B5FD]',
    badgeTextClass: 'text-[#A78BFA]',
    cardActiveClass: 'bg-[#141730] border-[#A78BFA]/70 shadow-[0_14px_36px_rgba(167,139,250,0.18)]',
    barGradientClass: 'bg-gradient-to-r from-[#7C3AED] to-[#C4B5FD]',
    glowColor: 'rgba(167, 139, 250, 0.32)',
  },
  {
    num: '05',
    id: 'improve',
    title: 'Improve',
    subtitle: 'Targeted revision & retention',
    icon: TrendingUp,
    detail:
      'Review flashcards, personal lesson notes, and missed-topic recommendations so gaps convert into durable long-term recall.',
    outputLabel: 'Loops forward into the next milestone cleanly',
    nodeActiveClass:
      'bg-[#EC4899] border-[#F9A8D4] text-[#F8FAFC] shadow-[0_0_26px_rgba(244,114,182,0.56)]',
    nodeDoneClass: 'bg-[#211224] border-[#F472B6]/55 text-[#F9A8D4]',
    badgeTextClass: 'text-[#F472B6]',
    cardActiveClass: 'bg-[#181226] border-[#F472B6]/70 shadow-[0_14px_36px_rgba(244,114,182,0.18)]',
    barGradientClass: 'bg-gradient-to-r from-[#EC4899] to-[#F9A8D4]',
    glowColor: 'rgba(244, 114, 182, 0.34)',
  },
];

const STAGE_CYCLE_MS = 2500;

export default function LearningWorkflow() {
  const reducedMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [hoveredOrFocused, setHoveredOrFocused] = useState<boolean>(false);
  const [userPaused, setUserPaused] = useState<boolean>(false);

  const isLoopRunning = !reducedMotion && !hoveredOrFocused && !userPaused;

  useEffect(() => {
    if (!isLoopRunning) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, STAGE_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [isLoopRunning]);

  const handleSelectStage = (idx: number) => {
    setActiveIdx(idx);
  };

  const current = STAGES[activeIdx];
  const progressPct = (activeIdx / (STAGES.length - 1)) * 100;
  const trackSignalActive = !reducedMotion && !userPaused;

  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32 relative bg-[#080D1A] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Subtle Blueprint Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.26] z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(30, 41, 59, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.45) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 78% 70% at 50% 50%, black 32%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 70% at 50% 50%, black 32%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Side Vignette Layer */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] text-[11px] font-mono tracking-[0.14em] uppercase text-[#36E0CC]">
            <RotateCcw
              size={12}
              className={isLoopRunning ? 'animate-spin' : ''}
              style={isLoopRunning ? { animationDuration: '8s' } : undefined}
            />
            <span>HOW VIDYA WORKS</span>
          </div>

          <h2
            className="font-display font-bold text-[#F8FAFC] tracking-[-0.03em] leading-[1.06]"
            style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.3rem)' }}
          >
            One continuous loop from{' '}
            <span className="text-[#36E0CC]">concept to mastery.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Watch the learning loop cycle automatically across every stage—or hover or click any step to inspect it closely.
          </p>
        </div>

        {/* Interactive Learning Pathway Container */}
        <div
          onMouseEnter={() => setHoveredOrFocused(true)}
          onMouseLeave={() => setHoveredOrFocused(false)}
          onFocusCapture={() => setHoveredOrFocused(true)}
          onBlurCapture={() => setHoveredOrFocused(false)}
        >
          {/* DESKTOP: Animated Horizontal Loop Track & Dynamic Stage Cards */}
          <div className="hidden lg:block relative">
            {/* SVG Track Layer behind Stage Nodes */}
            <div className="relative h-14 mx-[10%]">
              <svg
                viewBox="0 0 1000 16"
                preserveAspectRatio="none"
                className="w-full h-4 absolute top-1/2 -translate-y-1/2 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="lp-workflow-progress-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#80E8DA" />
                    <stop offset="30%" stopColor="#20C9B7" />
                    <stop offset="65%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#F472B6" />
                  </linearGradient>
                  <linearGradient id="lp-workflow-pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#20C9B7" stopOpacity="0" />
                    <stop offset="50%" stopColor="#F8FAFC" stopOpacity="1" />
                    <stop offset="85%" stopColor="#36E0CC" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Base Hairline Track */}
                <line
                  x1="0"
                  y1="8"
                  x2="1000"
                  y2="8"
                  stroke="#1E293B"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Smoothly Animated Illuminated Line following Active Stage */}
                <motion.line
                  x1="0"
                  y1="8"
                  y2="8"
                  stroke="url(#lp-workflow-progress-grad)"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                  initial={false}
                  animate={{ x2: progressPct * 10 }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Continuous Luminous Electric Signal Travelling Across Track */}
                {trackSignalActive && (
                  <path
                    d="M 0 8 L 1000 8"
                    pathLength={1000}
                    stroke="url(#lp-workflow-pulse-grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="lp-track-signal"
                  />
                )}
              </svg>
            </div>

            {/* Five Stage Selector Cards Dynamically Highlighting in Sequence */}
            <div className="grid grid-cols-5 gap-4 -mt-14 relative z-10">
              {STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;

                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    animate={
                      reducedMotion
                        ? undefined
                        : {
                            y: isActive ? -4 : 0,
                          }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group text-left flex flex-col items-stretch focus-visible:outline-none cursor-pointer"
                  >
                    {/* Centered Circular Node Riding on the Track */}
                    <div className="flex justify-center mb-3.5 relative">
                      {isActive && !reducedMotion && (
                        <span
                          className="lp-node-pulse absolute inset-0 m-auto w-16 h-16 rounded-full pointer-events-none blur-md"
                          style={{ background: stage.glowColor }}
                          aria-hidden="true"
                        />
                      )}
                      <div
                        className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? `${stage.nodeActiveClass} scale-110`
                            : isCompleted
                              ? stage.nodeDoneClass
                              : 'bg-[#070B14] border-[#1E293B] text-[#64748B] group-hover:border-[#334155] group-hover:text-[#CBD5E1]'
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                    </div>

                    {/* Dynamic Stage Card with Active Auto-Sweep Indicator Bar */}
                    <div
                      className={`relative overflow-hidden rounded-2xl border p-4 h-full flex flex-col justify-between gap-2.5 transition-all duration-300 ${
                        isActive
                          ? stage.cardActiveClass
                          : isCompleted
                            ? 'bg-[#0F172A]/90 border-[#334155]/70'
                            : 'bg-[#0F172A]/75 border-[#1E293B] hover:border-[#334155]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10.5px]">
                        <span className={isActive ? stage.badgeTextClass : 'text-[#64748B]'}>
                          STAGE {stage.num}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full transition-colors ${
                            isActive
                              ? 'bg-[#36E0CC] shadow-[0_0_8px_#36E0CC]'
                              : isCompleted
                                ? 'bg-[#20C9B7]/60'
                                : 'bg-[#1E293B]'
                          }`}
                        />
                      </div>

                      <div>
                        <div className="font-ui font-semibold text-[15px] text-[#F8FAFC]">
                          {stage.title}
                        </div>
                        <div className="text-xs text-[#94A3B8] mt-1 leading-snug">
                          {stage.subtitle}
                        </div>
                      </div>

                      {/* Real-time active timer progress bar showing auto-cycle timing */}
                      <div className="h-0.5 w-full rounded-full bg-[#1E293B]/60 overflow-hidden mt-1">
                        {isActive ? (
                          isLoopRunning ? (
                            <div
                              key={`active-bar-${activeIdx}`}
                              className={`h-full w-full ${stage.barGradientClass} lp-stage-bar`}
                            />
                          ) : (
                            <div className={`h-full w-full ${stage.barGradientClass}`} />
                          )
                        ) : isCompleted ? (
                          <div className={`h-full w-full opacity-55 ${stage.barGradientClass}`} />
                        ) : null}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* MOBILE & TABLET (<lg): Animated Vertical Connected Timeline */}
          <div className="lg:hidden relative pl-8 space-y-3">
            {/* Vertical Connecting Line */}
            <div
              className="absolute top-6 bottom-6 left-[18px] w-px bg-[#1E293B]"
              aria-hidden="true"
            >
              <motion.div
                className="w-full bg-gradient-to-b from-[#80E8DA] via-[#20C9B7] to-[#F472B6]"
                initial={false}
                animate={{ height: `${progressPct}%` }}
                transition={{ duration: reducedMotion ? 0 : 0.4 }}
              />
            </div>

            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIdx;
              const isCompleted = idx < activeIdx;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative w-full text-left rounded-2xl border p-4 overflow-hidden transition-all cursor-pointer ${
                    isActive
                      ? stage.cardActiveClass
                      : 'bg-[#0F172A]/85 border-[#1E293B] hover:border-[#334155]'
                  }`}
                >
                  {/* Node Marker Aligned on Vertical Rail */}
                  <div
                    className={`absolute -left-8 top-4 w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                      isActive
                        ? `${stage.nodeActiveClass} scale-105`
                        : isCompleted
                          ? stage.nodeDoneClass
                          : 'bg-[#070B14] border-[#1E293B] text-[#64748B]'
                    }`}
                  >
                    <Icon size={14} />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-ui font-semibold text-sm text-[#F8FAFC]">
                      {stage.title}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? stage.badgeTextClass : 'text-[#64748B]'
                      }`}
                    >
                      {stage.num}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mb-2">{stage.subtitle}</p>

                  {isActive && (
                    <div className="h-0.5 w-full rounded-full bg-[#1E293B]/60 overflow-hidden">
                      <div
                        key={`mobile-bar-${activeIdx}`}
                        className={`h-full w-full ${stage.barGradientClass} ${
                          isLoopRunning ? 'lp-stage-bar' : ''
                        }`}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Dynamic Stage Detail Breakdown Panel synchronized with active loop */}
          <div className="mt-7 rounded-2xl border border-[#1E293B] bg-[#0F172A]/95 px-5 py-4.5 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_16px_44px_rgba(2,6,23,0.6)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5 max-w-2xl"
              >
                <div
                  className={`flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider ${current.badgeTextClass}`}
                >
                  <span>Stage {current.num}</span>
                  <span className="text-[#334155]">•</span>
                  <span>{current.title}</span>
                  <span className="hidden sm:inline text-[#334155]">•</span>
                  <span className="hidden sm:inline text-[#64748B]">
                    {userPaused
                      ? 'Paused'
                      : hoveredOrFocused
                        ? 'Inspecting'
                        : 'Auto-Cycling'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {current.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 shrink-0 border-t md:border-t-0 md:border-l border-[#1E293B] pt-3 md:pt-0 md:pl-5">
              <div className="text-[11px] font-mono text-[#94A3B8] max-w-[230px]">
                <span className={`${current.badgeTextClass} font-semibold`}>Output: </span>
                {current.outputLabel}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-label={userPaused ? 'Resume workflow animation loop' : 'Pause workflow animation loop'}
                    title={userPaused ? 'Resume loop' : 'Pause loop'}
                    className="w-8 h-8 rounded-full bg-[#070B14] hover:bg-[#111C32] border border-[#1E293B] hover:border-[#334155] text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {userPaused ? <Play size={13} /> : <Pause size={13} />}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleSelectStage((activeIdx - 1 + STAGES.length) % STAGES.length)}
                  aria-label="Previous workflow stage"
                  className="w-8 h-8 rounded-full bg-[#070B14] hover:bg-[#111C32] border border-[#1E293B] hover:border-[#334155] text-[#94A3B8] hover:text-[#F8FAFC] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectStage((activeIdx + 1) % STAGES.length)}
                  aria-label="Next workflow stage"
                  className="w-8 h-8 rounded-full bg-[#111C32] hover:bg-[#20C9B7] border border-[#334155] hover:border-[#36E0CC] text-[#F8FAFC] hover:text-[#080D0E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
