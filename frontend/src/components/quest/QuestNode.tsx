import React from 'react';
import { motion } from 'framer-motion';
import {
  Lightbulb,
  Brain,
  Terminal,
  Cpu,
  Crown,
  Lock,
  Check,
  Sparkles,
} from 'lucide-react';
import type { EvaluatedQuestStage, QuestStageRole } from '../../content/operating-systems/knowledgeQuest';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import StarRating from './StarRating';

interface QuestNodeProps {
  evaluatedStage: EvaluatedQuestStage;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}

const ROLE_ICON: Record<QuestStageRole, React.ComponentType<{ size?: number; className?: string }>> = {
  foundation: Lightbulb,
  explorer: Brain,
  application: Terminal,
  reasoning: Cpu,
  mastery: Crown,
};

export default function QuestNode({
  evaluatedStage,
  isSelected,
  onSelect,
  index,
}: QuestNodeProps) {
  const reducedMotion = useReducedMotion();
  const { stage, state, progress } = evaluatedStage;
  const Icon = ROLE_ICON[stage.role];
  const isMastery = stage.role === 'mastery';

  const circleSize =
    state === 'current' || isMastery
      ? 'w-[84px] h-[84px] sm:w-[96px] sm:h-[96px]'
      : 'w-[74px] h-[74px] sm:w-[86px] sm:h-[86px]';

  const surfaceClasses =
    state === 'perfect'
      ? 'bg-gradient-to-br from-[#1E293B] via-[#111C32] to-[#231F36] border-[#F4A261] text-[#FCD34D] shadow-[0_0_28px_rgba(244,162,97,0.3),0_12px_28px_rgba(2,6,23,0.45)]'
      : state === 'completed'
      ? 'bg-gradient-to-br from-[#0F292E] via-[#0F172A] to-[#080D1A] border-[#34D399] text-[#6EE7B7] shadow-[0_0_22px_rgba(52,211,153,0.22),0_10px_24px_rgba(2,6,23,0.4)]'
      : state === 'current'
      ? 'bg-gradient-to-br from-[#1E3A8A] via-[#111C32] to-[#1E1B4B] border-[#60A5FA] text-[#93C5FD] shadow-[0_0_32px_rgba(96,165,250,0.34),0_12px_28px_rgba(2,6,23,0.48)]'
      : 'bg-[#0F172A] border-[rgba(148,163,184,0.2)] text-[#64748B] shadow-[0_8px_20px_rgba(2,6,23,0.32)]';

  const accuracy = progress?.bestAccuracy ?? 0;
  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference * (1 - accuracy / 100);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
      whileInView={reducedMotion ? {} : { opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.25) }}
      className="relative flex flex-col items-center select-none"
    >
      {/* Current Stage Callout Pill */}
      {state === 'current' && (
        <span className="mb-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#60A5FA] text-[#070B14] text-[10px] font-mono font-extrabold tracking-wider uppercase shadow-[0_4px_14px_rgba(96,165,250,0.45)]">
          <Sparkles size={10} />
          <span>{isMastery ? 'MASTERY TRIAL' : 'NEXT UP'}</span>
        </span>
      )}

      {/* Perfect Mastery Shimmer Crown Badge */}
      {state === 'perfect' && (
        <span className="mb-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F4A261]/18 border border-[#F4A261]/55 text-[#FCD34D] text-[9.5px] font-mono font-bold uppercase">
          Perfect · {progress?.bestAccuracy ?? 100}%
        </span>
      )}

      <div className="relative">
        {/* Restrained Current Glow Halo */}
        {state === 'current' && !reducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.15, 0.55] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-2.5 rounded-full border-2 border-[#60A5FA]/55 pointer-events-none"
          />
        )}

        {/* Active Selection Ring */}
        {isSelected && (
          <span
            aria-hidden="true"
            className="absolute -inset-2 rounded-full ring-2 ring-[#F8FAFC]/65 pointer-events-none"
          />
        )}

        <button
          type="button"
          onClick={onSelect}
          aria-label={`Stage ${stage.stageNumber}: ${stage.displayName} (${state})`}
          className={`group relative ${circleSize} rounded-full border-[2.5px] flex flex-col items-center justify-center transition-transform duration-200 hover:scale-[1.06] active:scale-[0.97] motion-reduce:transition-none cursor-pointer ${surfaceClasses}`}
        >
          {/* SVG Circular Score Progress Arc for Attempted/Passed Nodes */}
          {progress && accuracy > 0 && (
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)] -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="3"
              />
              <circle
                cx="50"
                cy="50"
                r={ringRadius}
                fill="none"
                stroke={state === 'perfect' ? '#F4A261' : '#34D399'}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
          )}

          {state === 'locked' ? (
            <Lock size={isMastery ? 26 : 22} />
          ) : (
            <Icon size={isMastery ? 28 : 24} />
          )}

          <span className="mt-1 text-[9.5px] font-mono font-bold tracking-wider uppercase">
            ST {stage.stageNumber}
          </span>

          {/* Corner Check Badge on Completed Stages */}
          {(state === 'completed' || state === 'perfect') && (
            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#22C55E] border-2 border-[#070B14] text-[#05120A] flex items-center justify-center shadow-md">
              <Check size={12} strokeWidth={3} />
            </span>
          )}
        </button>
      </div>

      {/* Node Label + Star Rating + XP */}
      <div className="mt-2.5 flex flex-col items-center text-center max-w-[165px]">
        <span
          className={`font-display font-bold text-xs sm:text-[13px] leading-tight ${
            state === 'locked' ? 'text-[#64748B]' : 'text-[#F8FAFC]'
          }`}
        >
          {stage.displayName}
        </span>
        <span className="text-[10px] font-mono text-[#7E908F] mt-0.5">{stage.subtitle}</span>

        {(state === 'completed' || state === 'perfect') && progress ? (
          <div className="mt-1.5 flex items-center gap-2">
            <StarRating stars={progress.stars} size={12} />
            <span className="text-[10px] font-mono text-[#6EE7B7] font-semibold tabular-nums">
              {progress.xpAwarded} XP
            </span>
          </div>
        ) : (
          <span
            className={`mt-1 text-[10px] font-mono tabular-nums ${
              state === 'current' ? 'text-[#60A5FA] font-bold' : 'text-[#5E706F]'
            }`}
          >
            +{stage.xpReward} XP
          </span>
        )}
      </div>
    </motion.div>
  );
}
