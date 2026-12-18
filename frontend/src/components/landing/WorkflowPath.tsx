import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, RotateCcw } from 'lucide-react';
import type { WorkflowStageItem } from './workflowData';
import WorkflowNode from './WorkflowNode';

interface WorkflowPathProps {
  stages: WorkflowStageItem[];
  activeIdx: number;
  reducedMotion: boolean;
  isAnimRunning: boolean;
  onSelectStage: (index: number) => void;
}

const NODE_POSITIONS = [
  { leftClass: 'left-[10%]', topPx: 104 },
  { leftClass: 'left-[30%]', topPx: 58 },
  { leftClass: 'left-[50%]', topPx: 104 },
  { leftClass: 'left-[70%]', topPx: 58 },
  { leftClass: 'left-[90%]', topPx: 104 },
] as const;

const FORWARD_SEGMENTS = [
  {
    id: 'seg-0',
    d: 'M 120 104 C 204 104, 276 58, 360 58',
    fromColor: '#14B8A6',
    toColor: '#2DD4BF',
  },
  {
    id: 'seg-1',
    d: 'M 360 58 C 444 58, 516 104, 600 104',
    fromColor: '#2DD4BF',
    toColor: '#22D3EE',
  },
  {
    id: 'seg-2',
    d: 'M 600 104 C 684 104, 756 58, 840 58',
    fromColor: '#22D3EE',
    toColor: '#6366F1',
  },
  {
    id: 'seg-3',
    d: 'M 840 58 C 924 58, 996 104, 1080 104',
    fromColor: '#6366F1',
    toColor: '#8B5CF6',
  },
] as const;

const RETURN_FEEDBACK_PATH =
  'M 1080 104 C 1152 104, 1166 170, 1150 228 C 1134 272, 1074 276, 976 276 L 224 276 C 126 276, 66 272, 50 228 C 34 170, 48 104, 120 104';

export default function WorkflowPath({
  stages,
  activeIdx,
  reducedMotion,
  isAnimRunning,
  onSelectStage,
}: WorkflowPathProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isFeedbackLit = activeIdx === stages.length - 1;

  const handleKeyDown = (idx: number, event: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIdx = (idx + 1) % stages.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIdx = (idx - 1 + stages.length) % stages.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = stages.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      onSelectStage(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div>
      {/* DESKTOP & TABLET (md+): Continuous Connected Sinuous SVG Wave + Return Feedback Loop */}
      <div
        className="hidden md:block relative h-[320px] select-none"
        role="tablist"
        aria-label="VIDYA 5-stage continuous learning pathway"
      >
        {/* Sinuous Flowing Path SVG Layer */}
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            {FORWARD_SEGMENTS.map((seg) => (
              <linearGradient key={seg.id} id={`lp-${seg.id}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={seg.fromColor} />
                <stop offset="100%" stopColor={seg.toColor} />
              </linearGradient>
            ))}

            <linearGradient id="lp-return-grad" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>

            <linearGradient id="lp-travel-light" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
              <stop offset="55%" stopColor="#F8FAFC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#818CF8" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="lp-return-light" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
              <stop offset="50%" stopColor="#E879F9" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Base Return Feedback Loop Track (Always Visible Dotted Return Arc) */}
          <path
            d={RETURN_FEEDBACK_PATH}
            stroke={isFeedbackLit ? '#8B5CF6' : '#1D3834'}
            strokeOpacity={isFeedbackLit ? 0.45 : 0.7}
            strokeWidth="1.75"
            strokeDasharray="6 6"
            vectorEffect="non-scaling-stroke"
            className="transition-colors duration-500"
          />

          {/* Illuminated Return Feedback Arc when Improve Stage is Reached */}
          <motion.path
            d={RETURN_FEEDBACK_PATH}
            stroke="url(#lp-return-grad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={false}
            animate={{
              pathLength: isFeedbackLit ? 1 : 0,
              opacity: isFeedbackLit ? 0.85 : 0,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Subtle Travelling Feedback Signal Returning Toward Next Learning Cycle */}
          {!reducedMotion && isFeedbackLit && (
            <path
              d={RETURN_FEEDBACK_PATH}
              pathLength={1000}
              stroke="url(#lp-return-light)"
              strokeWidth="3.2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="lp-workflow-return-travel"
            />
          )}

          {/* Base Hairline Wave Segments Connecting All 5 Stages */}
          {FORWARD_SEGMENTS.map((seg, segIdx) => {
            const isSegmentLit = activeIdx >= segIdx + 1;
            const isActiveTravel = !reducedMotion && isAnimRunning && activeIdx === segIdx;

            return (
              <g key={seg.id}>
                {/* Subtle Dark Resting Track */}
                <path
                  d={seg.d}
                  stroke="#1D3834"
                  strokeWidth="2.2"
                  strokeOpacity="0.85"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Soft Ambient Halo Under Illuminated Segment */}
                <motion.path
                  d={seg.d}
                  stroke={`url(#lp-${seg.id}-grad)`}
                  strokeWidth="6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={false}
                  animate={{
                    pathLength: isSegmentLit ? 1 : 0,
                    opacity: isSegmentLit ? 0.22 : 0,
                  }}
                  transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Crisp Illuminated Progress Curve */}
                <motion.path
                  d={seg.d}
                  stroke={`url(#lp-${seg.id}-grad)`}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={false}
                  animate={{
                    pathLength: isSegmentLit ? 1 : 0,
                    opacity: isSegmentLit ? 1 : 0,
                  }}
                  transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Smooth Moving Light Packet Guiding Attention to Next Stage */}
                {isActiveTravel && (
                  <path
                    d={seg.d}
                    pathLength={1000}
                    stroke="url(#lp-travel-light)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    className="lp-workflow-travel"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Five Interactive Stage Nodes Aligned Exactly to the SVG Wave Coordinates */}
        {stages.map((stage, idx) => {
          const pos = NODE_POSITIONS[idx];
          return (
            <WorkflowNode
              key={stage.id}
              stage={stage}
              index={idx}
              isActive={idx === activeIdx}
              isCompleted={idx < activeIdx}
              positionClass={pos.leftClass}
              topPx={pos.topPx}
              onSelect={onSelectStage}
              onKeyDown={handleKeyDown}
              buttonRef={(el) => {
                tabRefs.current[idx] = el;
              }}
            />
          );
        })}

        {/* Return Direction Chevrons on the Feedback Arc */}
        <div
          className={`pointer-events-none hidden lg:flex items-center justify-center w-5 h-5 rounded-full border absolute left-[20%] bottom-[34px] -translate-x-1/2 z-10 transition-colors duration-500 ${
            isFeedbackLit
              ? 'bg-[#121024] border-[#2DD4BF]/55 text-[#5EEAD4]'
              : 'bg-[#071112] border-[#1D3834] text-[#64748B]'
          }`}
          aria-hidden="true"
        >
          <ChevronLeft size={12} />
        </div>
        <div
          className={`pointer-events-none hidden lg:flex items-center justify-center w-5 h-5 rounded-full border absolute right-[20%] bottom-[34px] translate-x-1/2 z-10 transition-colors duration-500 ${
            isFeedbackLit
              ? 'bg-[#17122B] border-[#8B5CF6]/55 text-[#C4B5FD]'
              : 'bg-[#071112] border-[#1D3834] text-[#64748B]'
          }`}
          aria-hidden="true"
        >
          <ChevronLeft size={12} />
        </div>

        {/* Centered Return Feedback Loop Badge Sitting on the Bottom Return Arc */}
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[29px] z-10">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[10.5px] font-mono transition-colors duration-500 whitespace-nowrap ${
              isFeedbackLit
                ? 'bg-[#17122B] border-[#8B5CF6]/55 text-[#E9D5FF] shadow-[0_0_24px_rgba(139,92,246,0.28)]'
                : 'bg-[#071112] border-[#1D3834] text-[#94A3B8]'
            }`}
          >
            <RotateCcw
              size={11}
              className={isFeedbackLit ? 'text-[#A78BFA]' : 'text-[#2DD4BF]'}
            />
            <span>
              <strong className={isFeedbackLit ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]'}>
                Feedback Loop:
              </strong>{' '}
              Revision insights shape what you discover &amp; practice next
            </span>
          </div>
        </div>
      </div>

      {/* MOBILE (< md): Clean Vertical Connected Timeline */}
      <div
        className="md:hidden relative pl-10 space-y-3"
        role="tablist"
        aria-label="VIDYA 5-stage continuous learning pathway"
      >
        {/* Continuous Vertical Connecting Rail */}
        <div
          className="absolute top-6 bottom-12 left-[21px] w-[2px] bg-[#1D3834] rounded-full overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            className="w-full rounded-full bg-gradient-to-b from-[#14B8A6] via-[#22D3EE] to-[#8B5CF6]"
            initial={false}
            animate={{ height: `${(activeIdx / (stages.length - 1)) * 100}%` }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = idx === activeIdx;
          const isCompleted = idx < activeIdx;
          const { theme } = stage;

          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`workflow-panel-${stage.id}`}
              onClick={() => onSelectStage(idx)}
              className={`relative w-full text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0D1B19]'
                  : 'bg-[#081213]/85 border-[#1D3834]/80 hover:border-[#2DD4BF]/35'
              }`}
              style={
                isActive
                  ? {
                      borderColor: theme.borderColor,
                      boxShadow: '0 10px 26px rgba(2, 6, 23, 0.45)',
                    }
                  : undefined
              }
            >
              {/* Circular Node Aligned on Left Vertical Rail */}
              <span
                className={`absolute -left-10 top-4 w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all ${
                  isActive ? 'scale-105' : ''
                }`}
                style={{
                  backgroundColor: isActive ? '#0B1718' : '#070E13',
                  borderColor: isActive
                    ? theme.accentHex
                    : isCompleted
                      ? `${theme.accentHex}80`
                      : '#1D3834',
                  color: isActive || isCompleted ? theme.textColor : '#64748B',
                  boxShadow: isActive ? theme.glowShadow : undefined,
                }}
                aria-hidden="true"
              >
                <Icon size={16} />
              </span>

              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-semibold text-sm text-[#F8FAFC]">
                  {stage.title}
                </span>
                <span
                  className="font-mono text-[10px] font-semibold"
                  style={{ color: isActive || isCompleted ? theme.textColor : '#64748B' }}
                >
                  STAGE {stage.num}
                </span>
              </div>

              <p className="text-xs text-[#94A3B8] mt-1 leading-snug">{stage.shortDesc}</p>
            </button>
          );
        })}

        {/* Mobile Return Loop Indicator */}
        <div className="flex items-center gap-2 rounded-xl border border-[#8B5CF6]/30 bg-[#121024]/70 px-3.5 py-2.5 text-[11px] font-mono text-[#CBD5E1]">
          <RotateCcw size={13} className="text-[#A78BFA] shrink-0" />
          <span>Improve feeds directly back into your next Discover cycle.</span>
        </div>
      </div>
    </div>
  );
}
