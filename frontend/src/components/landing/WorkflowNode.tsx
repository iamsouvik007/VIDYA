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
      style={{ top: `${topPx - 32}px` }}
      className={`group absolute -translate-x-1/2 flex flex-col items-center text-center focus-visible:outline-none cursor-pointer z-20 w-[132px] md:w-[140px] lg:w-[186px] xl:w-[224px] ${positionClass}`}
    >
      {/* Circular Stage Hub Riding Directly on the SVG Wave (64px) */}
      <div className="relative flex items-center justify-center w-16 h-16">
        <span
          className={`pointer-events-none absolute inset-[-10px] rounded-full transition-opacity duration-500 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: `radial-gradient(circle, ${theme.accentHex}4A 0%, transparent 72%)`,
          }}
          aria-hidden="true"
        />

        <span
          className={`relative z-10 w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            isActive
              ? 'scale-110'
              : 'group-hover:scale-105 group-focus-visible:scale-105'
          }`}
          style={{
            backgroundColor: isActive
              ? '#111827'
              : isCompleted
                ? '#0F172A'
                : '#080B14',
            borderColor: isActive
              ? theme.accentHex
              : isCompleted
                ? `${theme.accentHex}90`
                : '#273449',
            boxShadow: isActive ? theme.glowShadow : '0 10px 24px rgba(2, 6, 23, 0.6)',
          }}
        >
          <span
            className="w-11 h-11 rounded-full flex items-center justify-center border transition-colors duration-300"
            style={{
              backgroundColor: isActive
                ? theme.softBg
                : isCompleted
                  ? 'rgba(23, 32, 51, 0.82)'
                  : 'rgba(15, 23, 42, 0.72)',
              borderColor: isActive
                ? `${theme.secondaryHex}95`
                : isCompleted
                  ? `${theme.accentHex}55`
                  : 'rgba(39, 52, 73, 0.75)',
              color: isActive
                ? theme.textColor
                : isCompleted
                  ? theme.accentHex
                  : '#94A3B8',
            }}
          >
            <Icon size={21} />
          </span>
        </span>
      </div>

      {/* Stage Number, Title, and Concise Description */}
      <div
        className={`mt-3 px-2.5 py-2 rounded-xl transition-all duration-300 border ${
          isActive
            ? 'bg-[#111827]/95 backdrop-blur-sm shadow-[0_10px_24px_rgba(2,6,23,0.45)]'
            : 'bg-transparent border-transparent group-hover:bg-[#111827]/60'
        }`}
        style={
          isActive
            ? { borderColor: `${theme.accentHex}65` }
            : undefined
        }
      >
        <div
          className="font-mono text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors"
          style={{ color: isActive || isCompleted ? theme.textColor : '#64748B' }}
        >
          Stage {stage.num}
        </div>
        <div
          className={`mt-0.5 font-display font-bold text-[15px] lg:text-[17px] leading-tight transition-colors ${
            isActive ? 'text-[#F8FAFC]' : 'text-[#CBD5E1] group-hover:text-[#F8FAFC]'
          }`}
        >
          {stage.title}
        </div>
        <div className="mt-1 text-[11.5px] lg:text-[12.5px] leading-snug text-[#94A3B8]">
          {stage.shortDesc}
        </div>
      </div>
    </button>
  );
}
