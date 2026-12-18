import React from 'react';
import type { WorkflowStageItem } from './workflowData';

interface WorkflowNodeProps {
  stage: WorkflowStageItem;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  positionClass: string;
  topPx: number;
  onSelect: (index: number) => void;
  onKeyDown: (index: number, event: React.KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}

export default function WorkflowNode({
  stage,
  index,
  isActive,
  isCompleted,
  positionClass,
  topPx,
  onSelect,
  onKeyDown,
  buttonRef,
}: WorkflowNodeProps) {
  const Icon = stage.icon;
  const { theme } = stage;

  return (
    <button
      ref={buttonRef}
      type="button"
      role="tab"
      id={`workflow-tab-${stage.id}`}
      aria-selected={isActive}
      aria-controls={`workflow-panel-${stage.id}`}
      tabIndex={isActive ? 0 : -1}
      onClick={() => onSelect(index)}
      onKeyDown={(e) => onKeyDown(index, e)}
      style={{ top: `${topPx - 28}px` }}
      className={`group absolute -translate-x-1/2 flex flex-col items-center text-center focus-visible:outline-none cursor-pointer z-20 w-[128px] md:w-[136px] lg:w-[176px] xl:w-[214px] ${positionClass}`}
    >
      {/* Circular Stage Hub Riding Directly on the SVG Wave */}
      <div className="relative flex items-center justify-center w-14 h-14">
        {/* Controlled Outer Halo Only on the Active Node */}
        <span
          className={`pointer-events-none absolute inset-[-6px] rounded-full transition-opacity duration-500 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: `radial-gradient(circle, ${theme.accentHex}38 0%, transparent 72%)`,
          }}
          aria-hidden="true"
        />

        {/* Outer Ring Indicator */}
        <span
          className={`relative z-10 w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            isActive
              ? 'scale-110'
              : 'group-hover:scale-105 group-focus-visible:scale-105'
          }`}
          style={{
            backgroundColor: isActive
              ? '#0B1718'
              : isCompleted
                ? '#091517'
                : '#070E13',
            borderColor: isActive
              ? theme.accentHex
              : isCompleted
                ? `${theme.accentHex}85`
                : '#1D3834',
            boxShadow: isActive ? theme.glowShadow : '0 8px 22px rgba(2, 6, 23, 0.55)',
          }}
        >
          {/* Inner Crisp Ring */}
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-300"
            style={{
              backgroundColor: isActive
                ? theme.softBg
                : isCompleted
                  ? 'rgba(16, 37, 35, 0.7)'
                  : 'rgba(13, 27, 25, 0.65)',
              borderColor: isActive
                ? `${theme.secondaryHex}80`
                : isCompleted
                  ? `${theme.accentHex}45`
                  : 'rgba(29, 56, 52, 0.7)',
              color: isActive
                ? theme.textColor
                : isCompleted
                  ? theme.accentHex
                  : '#94A3B8',
            }}
          >
            <Icon size={18} />
          </span>
        </span>
      </div>

      {/* Stage Number, Title, and Concise Description */}
      <div
        className={`mt-3 px-2 py-1.5 rounded-xl transition-all duration-300 border ${
          isActive
            ? 'bg-[#0D1B19]/90 backdrop-blur-sm'
            : 'bg-transparent border-transparent group-hover:bg-[#0D1B19]/55'
        }`}
        style={
          isActive
            ? { borderColor: `${theme.accentHex}50` }
            : undefined
        }
      >
        <div
          className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors"
          style={{ color: isActive || isCompleted ? theme.textColor : '#64748B' }}
        >
          Stage {stage.num}
        </div>
        <div
          className={`mt-0.5 font-display font-semibold text-[14px] lg:text-[15.5px] leading-tight transition-colors ${
            isActive ? 'text-[#F8FAFC]' : 'text-[#CBD5E1] group-hover:text-[#F8FAFC]'
          }`}
        >
          {stage.title}
        </div>
        <div className="mt-1 text-[11px] lg:text-[12px] leading-snug text-[#94A3B8] line-clamp-2">
          {stage.shortDesc}
        </div>
      </div>
    </button>
  );
}
