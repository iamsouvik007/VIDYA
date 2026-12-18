import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { WORKFLOW_STAGES } from './workflowData';
import WorkflowPath from './WorkflowPath';
import WorkflowDetailPanel from './WorkflowDetailPanel';

const AUTO_ADVANCE_MS = 4000;

export default function LearningWorkflow() {
  const reducedMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(() => !reducedMotion);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState<boolean>(false);
  const [hasManualSelection, setHasManualSelection] = useState<boolean>(false);

  const effectiveAutoPlay = !reducedMotion && isAutoPlaying;
  const shouldCycle = effectiveAutoPlay && !isHoveredOrFocused;

  useEffect(() => {
    if (!shouldCycle) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [shouldCycle]);

  const handleManualSelect = (index: number) => {
    setActiveIdx(index);
    setHasManualSelection(true);
    setIsAutoPlaying(false);
  };

  const handleToggleAutoPlay = () => {
    if (reducedMotion) return;
    setIsAutoPlaying((prev) => !prev);
  };

  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 lg:py-32 relative bg-[#080D16] border-t border-[#1E293B] scroll-mt-28 overflow-x-clip"
    >
      {/* Subtle Architectural Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22] z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(29, 56, 52, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(29, 56, 52, 0.35) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
          maskImage: 'radial-gradient(ellipse 82% 72% at 50% 48%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 72% at 50% 48%, black 30%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Ambient Turquoise + Violet Glow */}
      <div
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[1080px] h-[340px] rounded-full blur-[150px] opacity-18 z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(45, 212, 191, 0.28) 0%, rgba(139, 92, 246, 0.22) 55%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      {/* Side Edge Vignette on Background Layer */}
      <div className="lp-edge-vignette pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      {/* Wide Container Matching FeatureBoard Alignment */}
      <div className="w-[calc(100%-32px)] sm:w-[calc(100%-48px)] lg:w-[calc(100%-64px)] max-w-[1400px] mx-auto relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1B19]/90 border border-[#1D3834] text-[11px] font-mono tracking-[0.16em] uppercase text-[#2DD4BF]">
              <RotateCcw size={12} className="text-[#5EEAD4]" />
              <span>HOW VIDYA WORKS</span>
            </div>

            <h2
              className="font-display font-bold text-[#F8FAFC] tracking-[-0.035em] leading-[1.04]"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)' }}
            >
              One continuous loop from{' '}
              <span className="text-[#2DD4BF]">concept to mastery.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              Every learning session connects understanding with active practice, measurable evaluation and targeted improvement.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#0D1B19]/80 border border-[#1D3834] text-[11px] font-mono text-[#CBD5E1] shrink-0 self-start lg:self-auto">
            <span className="md:hidden text-[#5EEAD4]">Tap any stage to inspect</span>
            <span className="hidden md:inline text-[#5EEAD4]">Click or use ← → keys</span>
            <span className="text-[#334155]">·</span>
            <span className="text-[#94A3B8]">5 Connected Stages</span>
          </div>
        </div>

        {/* Unified Interactive Workflow Board: Pathway + Integrated Stage Showcase */}
        <div
          className="rounded-[22px] border border-[#1D3834]/90 bg-gradient-to-b from-[#091416]/95 via-[#071014]/96 to-[#060C10]/98 shadow-[inset_0_1px_0_rgba(248,250,252,0.06),0_26px_70px_rgba(2,6,23,0.65)] overflow-hidden"
          onMouseEnter={() => setIsHoveredOrFocused(true)}
          onMouseLeave={() => setIsHoveredOrFocused(false)}
          onFocusCapture={() => setIsHoveredOrFocused(true)}
          onBlurCapture={() => setIsHoveredOrFocused(false)}
        >
          {/* Upper Visual Pathway Zone */}
          <div className="px-4 sm:px-6 lg:px-8 pt-7 pb-5 sm:pt-8 sm:pb-6">
            <WorkflowPath
              stages={WORKFLOW_STAGES}
              activeIdx={activeIdx}
              reducedMotion={reducedMotion}
              isAnimRunning={shouldCycle}
              onSelectStage={handleManualSelect}
            />
          </div>

          {/* Integrated Lower Stage Showcase */}
          <WorkflowDetailPanel
            stages={WORKFLOW_STAGES}
            activeIdx={activeIdx}
            reducedMotion={reducedMotion}
            isAutoPlaying={effectiveAutoPlay}
            isHoveredOrFocused={isHoveredOrFocused}
            hasManualSelection={hasManualSelection}
            onToggleAutoPlay={handleToggleAutoPlay}
            onSelectStage={handleManualSelect}
          />
        </div>
      </div>
    </section>
  );
}
