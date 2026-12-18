import React from 'react';
import { Trophy, Lock, Check, Sparkles } from 'lucide-react';
import type { EvaluatedQuestUnit } from '../../content/operating-systems/knowledgeQuest';

interface KnowledgeQuestSidebarItemProps {
  questSummary: EvaluatedQuestUnit;
  isActive: boolean;
  isLastInBranch: boolean;
  onSelect: () => void;
}

export default function KnowledgeQuestSidebarItem({
  questSummary,
  isActive,
  isLastInBranch,
  onSelect,
}: KnowledgeQuestSidebarItemProps) {
  const { moduleUnlocked, stagesPassedCount, unit, isUnitCompleted } = questSummary;
  const totalStages = unit.stages.length;

  return (
    <div className="relative pl-4 pt-1 pb-0.5">
      {/* Upper vertical stem — white illuminated when Quest itself is selected */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-px ${
          isActive
            ? 'h-[21px] tree-branch-active-line z-10'
            : isLastInBranch
              ? 'h-[21px] bg-[#1C2633]'
              : 'bottom-0 bg-[#1C2633]'
        }`}
      />
      {/* Lower muted continuation if anything ever follows */}
      {isActive && !isLastInBranch && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[6px] top-[21px] bottom-0 w-px bg-[#1C2633]"
        />
      )}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-[10px] h-[21px] rounded-bl-[7px] border-l border-b ${
          isActive ? 'tree-branch-active-arm z-10' : 'border-[#1C2633]'
        }`}
      />

      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        className={`group w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors duration-150 motion-reduce:transition-none cursor-pointer border ${
          isActive
            ? 'bg-[#0C1D24] border-[#2D7D7B]/48 border-l-2 border-l-[#6FB2AE] text-[#E2F4F2] shadow-[0_0_0_1px_rgba(111,178,174,0.16)]'
            : 'bg-[#090E14]/90 border-[#1C2633] hover:bg-[#0B1017] hover:border-[#4C5E9B]/55 text-[#95A2B0]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#72A386]/16 border-[#72A386]/40 text-[#72A386]'
                : moduleUnlocked
                ? 'bg-[#4C5E9B]/18 border-[#4C5E9B]/42 text-[#8A9AD8]'
                : 'bg-[#060A0E] border-[#1C2633] text-[#4E5A68]'
            }`}
          >
            {isUnitCompleted ? (
              <Check size={11} strokeWidth={2.5} />
            ) : moduleUnlocked ? (
              <Trophy size={11} />
            ) : (
              <Lock size={10} />
            )}
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <Sparkles size={9.5} className="text-[#9687DC] shrink-0" />
              <span
                className={`font-mono font-medium text-[10.5px] tracking-wider uppercase ${
                  isActive ? 'text-[#8CC8C4]' : 'text-[#8A9AD8]'
                }`}
              >
                Knowledge Quest
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#6C7A89] truncate mt-0.5 tabular-nums">
              {moduleUnlocked
                ? `${stagesPassedCount}/${totalStages} stages · mastery path`
                : `Locked · complete lessons`}
            </div>
          </div>
        </div>

        <span
          className={`shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-mono font-normal tabular-nums border ${
            isUnitCompleted
              ? 'bg-[#72A386]/14 border-[#72A386]/36 text-[#72A386]'
              : moduleUnlocked
              ? 'bg-[#4C5E9B]/16 border-[#4C5E9B]/36 text-[#8A9AD8]'
              : 'bg-[#040608] border-[#1C2633] text-[#4E5A68]'
          }`}
        >
          {stagesPassedCount}/{totalStages}
        </span>
      </button>
    </div>
  );
}
