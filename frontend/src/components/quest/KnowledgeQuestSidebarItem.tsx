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
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-px bg-white/[0.08] ${
          isLastInBranch ? 'h-[21px]' : 'bottom-0'
        }`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[6px] top-0 w-[10px] h-[21px] rounded-bl-[7px] border-l border-b border-white/[0.08]"
      />

      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        className={`group w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors duration-150 motion-reduce:transition-none cursor-pointer border ${
          isActive
            ? 'bg-[#20C9B7]/[0.08] border-[#20C9B7]/35 border-l-2 border-l-[#20C9B7] text-[#F5F7F7]'
            : 'bg-white/[0.02] border-white/[0.07] hover:bg-white/[0.04] hover:border-[#20C9B7]/30 text-[#C8D4D3]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#34D399]/15 border-[#34D399]/45 text-[#6EE7B7]'
                : moduleUnlocked
                ? 'bg-[#20C9B7]/12 border-[#20C9B7]/35 text-[#36E0CC]'
                : 'bg-[#0A0D0E] border-white/[0.1] text-[#6B7A79]'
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
              <Sparkles size={9.5} className="text-[#20C9B7] shrink-0" />
              <span className="font-mono font-medium text-[10.5px] tracking-wider uppercase text-[#5EEAD4]">
                Knowledge Quest
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#6B7A79] truncate mt-0.5 tabular-nums">
              {moduleUnlocked
                ? `${stagesPassedCount}/${totalStages} stages · mastery path`
                : `Locked · complete lessons`}
            </div>
          </div>
        </div>

        <span
          className={`shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-mono font-normal tabular-nums border ${
            isUnitCompleted
              ? 'bg-[#34D399]/16 border-[#34D399]/40 text-[#6EE7B7]'
              : moduleUnlocked
              ? 'bg-[#20C9B7]/14 border-[#20C9B7]/35 text-[#5EEAD4]'
              : 'bg-[#080D0E] border-[rgba(150,190,185,0.16)] text-[#748483]'
          }`}
        >
          {stagesPassedCount}/{totalStages}
        </span>
      </button>
    </div>
  );
}
