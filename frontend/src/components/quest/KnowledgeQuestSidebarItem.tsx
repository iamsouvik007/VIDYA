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
    <div className="relative pl-[36px] pt-1 pb-0.5">
      {/* Vertical branch spine aligned exactly to unit folder icon center (left: 21px) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[21px] top-0 w-px ${
          isActive
            ? 'h-[22px] tree-branch-active-line z-10'
            : isLastInBranch
              ? 'h-[22px] bg-[#273449]'
              : 'bottom-0 bg-[#273449]'
        }`}
      />
      {isActive && !isLastInBranch && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[21px] top-[22px] bottom-0 w-px bg-[#273449]"
        />
      )}
      {/* Curved horizontal connector into Quest row */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[21px] top-0 w-[14px] h-[22px] rounded-bl-[6px] border-l border-b ${
          isActive ? 'tree-branch-active-arm z-10' : 'border-[#273449]'
        }`}
      />

      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        className={`group w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition-colors duration-150 motion-reduce:transition-none cursor-pointer border ${
          isActive
            ? 'bg-[#11192C] border-[#273449] border-l-2 border-l-[#3B82F6] text-[#F1F5F9]'
            : 'bg-[#0B1220] border-[#1E293B] hover:bg-[#0F172A] hover:border-[#334155] text-[#94A3B8]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#34D399]/14 border-[#34D399]/38 text-[#34D399]'
                : moduleUnlocked
                ? 'bg-[#6366F1]/14 border-[#6366F1]/36 text-[#818CF8]'
                : 'bg-[#080D17] border-[#1E293B] text-[#475569]'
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
              <Sparkles size={9.5} className="text-[#A78BFA] shrink-0" />
              <span
                className={`font-mono font-medium text-[10.5px] tracking-wider uppercase ${
                  isActive ? 'text-[#93C5FD]' : 'text-[#818CF8]'
                }`}
              >
                Knowledge Quest
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#64748B] truncate mt-0.5 tabular-nums">
              {moduleUnlocked
                ? `${stagesPassedCount}/${totalStages} stages · mastery path`
                : 'Locked · complete lessons'}
            </div>
          </div>
        </div>

        <span
          className={`shrink-0 px-1.5 py-0.5 rounded text-[9.5px] font-mono font-normal tabular-nums border ${
            isUnitCompleted
              ? 'bg-[#34D399]/12 border-[#34D399]/32 text-[#34D399]'
              : moduleUnlocked
              ? 'bg-[#6366F1]/12 border-[#6366F1]/30 text-[#A5B4FC]'
              : 'bg-[#080B14] border-[#1E293B] text-[#475569]'
          }`}
        >
          {stagesPassedCount}/{totalStages}
        </span>
      </button>
    </div>
  );
}
