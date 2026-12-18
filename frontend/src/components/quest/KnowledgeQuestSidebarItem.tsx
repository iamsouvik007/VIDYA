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
              ? 'h-[21px] bg-[#273449]'
              : 'bottom-0 bg-[#273449]'
        }`}
      />
      {/* Lower muted continuation if anything ever follows */}
      {isActive && !isLastInBranch && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[6px] top-[21px] bottom-0 w-px bg-[#273449]"
        />
      )}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-[10px] h-[21px] rounded-bl-[7px] border-l border-b ${
          isActive ? 'tree-branch-active-arm z-10' : 'border-[#273449]'
        }`}
      />

      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        className={`group w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors duration-150 motion-reduce:transition-none cursor-pointer border ${
          isActive
            ? 'bg-[#142442] border-[#2563EB]/48 border-l-2 border-l-[#60A5FA] text-[#F8FAFC] shadow-[0_0_0_1px_rgba(96,165,250,0.16)]'
            : 'bg-[#0F172A]/90 border-[#273449] hover:bg-[#111827] hover:border-[#4C5E9B]/55 text-[#94A3B8]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#34D399]/16 border-[#34D399]/40 text-[#34D399]'
                : moduleUnlocked
                ? 'bg-[#4C5E9B]/18 border-[#4C5E9B]/42 text-[#8A9AD8]'
                : 'bg-[#0B1120] border-[#273449] text-[#64748B]'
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
              <Sparkles size={9.5} className="text-[#8B5CF6] shrink-0" />
              <span
                className={`font-mono font-medium text-[10.5px] tracking-wider uppercase ${
                  isActive ? 'text-[#93C5FD]' : 'text-[#8A9AD8]'
                }`}
              >
                Knowledge Quest
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#94A3B8] truncate mt-0.5 tabular-nums">
              {moduleUnlocked
                ? `${stagesPassedCount}/${totalStages} stages · mastery path`
                : `Locked · complete lessons`}
            </div>
          </div>
        </div>

        <span
          className={`shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-mono font-normal tabular-nums border ${
            isUnitCompleted
              ? 'bg-[#34D399]/14 border-[#34D399]/36 text-[#34D399]'
              : moduleUnlocked
              ? 'bg-[#4C5E9B]/16 border-[#4C5E9B]/36 text-[#8A9AD8]'
              : 'bg-[#080B14] border-[#273449] text-[#64748B]'
          }`}
        >
          {stagesPassedCount}/{totalStages}
        </span>
      </button>
    </div>
  );
}
