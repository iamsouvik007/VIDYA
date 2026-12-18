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
              ? 'h-[21px] bg-[#293A48]'
              : 'bottom-0 bg-[#293A48]'
        }`}
      />
      {/* Lower muted continuation if anything ever follows */}
      {isActive && !isLastInBranch && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[6px] top-[21px] bottom-0 w-px bg-[#293A48]"
        />
      )}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-[10px] h-[21px] rounded-bl-[7px] border-l border-b ${
          isActive ? 'tree-branch-active-arm z-10' : 'border-[#293A48]'
        }`}
      />

      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        className={`group w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors duration-150 motion-reduce:transition-none cursor-pointer border ${
          isActive
            ? 'bg-[#182735] border-[#344653] border-l-2 border-l-[#E8EEF2] text-[#E8EEF2] shadow-[0_0_0_1px_rgba(155,138,229,0.16)]'
            : 'bg-[#101B25]/80 border-[#293A48] hover:bg-[#131E29] hover:border-[#5368AA]/55 text-[#AEBBC5]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#78AE8D]/16 border-[#78AE8D]/45 text-[#78AE8D]'
                : moduleUnlocked
                ? 'bg-[#5368AA]/18 border-[#5368AA]/45 text-[#8E9FE0]'
                : 'bg-[#0C151D] border-[#293A48] text-[#647482]'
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
              <Sparkles size={9.5} className="text-[#9B8AE5] shrink-0" />
              <span
                className={`font-mono font-medium text-[10.5px] tracking-wider uppercase ${
                  isActive ? 'text-[#E8EEF2]' : 'text-[#8E9FE0]'
                }`}
              >
                Knowledge Quest
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#82919D] truncate mt-0.5 tabular-nums">
              {moduleUnlocked
                ? `${stagesPassedCount}/${totalStages} stages · mastery path`
                : `Locked · complete lessons`}
            </div>
          </div>
        </div>

        <span
          className={`shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-mono font-normal tabular-nums border ${
            isUnitCompleted
              ? 'bg-[#78AE8D]/14 border-[#78AE8D]/38 text-[#78AE8D]'
              : moduleUnlocked
              ? 'bg-[#5368AA]/16 border-[#5368AA]/38 text-[#8E9FE0]'
              : 'bg-[#080E14] border-[#293A48] text-[#647482]'
          }`}
        >
          {stagesPassedCount}/{totalStages}
        </span>
      </button>
    </div>
  );
}
