import React from 'react';
import { JourneyStageConfig } from './journeyData';

interface JourneyStageProps {
  stage: JourneyStageConfig;
  isActive: boolean;
  onSelect: () => void;
  className?: string;
}

export default function JourneyStage({
  stage,
  isActive,
  onSelect,
  className = '',
}: JourneyStageProps) {
  const Icon = stage.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      aria-pressed={isActive}
      className={`group text-left rounded-2xl p-3.5 sm:p-4 transition-all duration-300 cursor-pointer border min-w-[144px] sm:min-w-[162px] focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
        isActive
          ? 'bg-[#111827]/95 shadow-[0_12px_32px_rgba(2,6,23,0.65)] scale-[1.03]'
          : 'bg-[#0F172A]/88 border-[rgba(148,163,184,0.14)] hover:bg-[#111827]/92'
      } ${className}`}
      style={{
        borderColor: isActive ? stage.borderAccent : undefined,
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2">
          <span
            className="w-6 h-6 rounded-lg text-[11px] font-mono font-bold flex items-center justify-center transition-colors"
            style={{
              backgroundColor: isActive ? stage.accent : 'rgba(148, 163, 184, 0.1)',
              color: isActive ? '#080B14' : '#94A3B8',
            }}
          >
            {stage.step}
          </span>
          <span className="text-xs sm:text-[13px] font-display font-bold tracking-wide text-[#F8FAFC]">
            {stage.title}
          </span>
        </div>

        <Icon
          size={15}
          style={{ color: isActive ? stage.accent : '#748483' }}
          className="transition-colors shrink-0"
        />
      </div>

      <div
        className="text-[11px] font-mono truncate transition-colors"
        style={{ color: isActive ? stage.accent : '#748483' }}
      >
        {stage.shortLabel}
      </div>
    </button>
  );
}
