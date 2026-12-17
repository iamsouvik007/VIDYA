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
    <div className="relative pl-5 pt-1.5 pb-1">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[7px] top-0 w-px bg-[rgba(167,139,250,0.32)] ${
          isLastInBranch ? 'h-[25px]' : 'bottom-0'
        }`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[7px] top-0 w-[13px] h-[25px] rounded-bl-[9px] border-l border-b border-[rgba(167,139,250,0.38)]"
      />

      <button
        type="button"
        onClick={onSelect}
        aria-current={isActive ? 'page' : undefined}
        className={`group w-full flex items-center justify-between gap-2 px-2.5 py-2.5 rounded-xl text-left text-xs transition-all duration-200 motion-reduce:transition-none cursor-pointer border ${
          isActive
            ? 'bg-gradient-to-r from-[#20C9B7]/22 via-[#18272E] to-[#A78BFA]/20 border-[#36E0CC]/65 text-[#F5F7F7] shadow-[0_0_20px_rgba(32,201,183,0.18),inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'bg-gradient-to-r from-[#111D20] via-[#131B22] to-[#161522] border-[rgba(167,139,250,0.28)] hover:border-[rgba(54,224,204,0.52)] text-[#E2ECEB]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-[22px] h-[22px] rounded-lg flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#34D399]/20 border-[#34D399]/70 text-[#6EE7B7]'
                : moduleUnlocked
                ? 'bg-gradient-to-br from-[#20C9B7]/25 to-[#A78BFA]/25 border-[#5EEAD4]/55 text-[#5EEAD4]'
                : 'bg-[#101819] border-[rgba(150,190,185,0.2)] text-[#8B9D9C]'
            }`}
          >
            {isUnitCompleted ? (
              <Check size={12.5} strokeWidth={2.8} />
            ) : moduleUnlocked ? (
              <Trophy size={12} />
            ) : (
              <Lock size={11} />
            )}
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Sparkles size={10} className="text-[#C4B5FD] shrink-0" />
              <span className="font-mono font-bold text-[10.5px] tracking-wider uppercase bg-gradient-to-r from-[#5EEAD4] to-[#C4B5FD] bg-clip-text text-transparent">
                KNOWLEDGE QUEST
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#8A9C9B] truncate mt-0.5 tabular-nums">
              {moduleUnlocked
                ? `${stagesPassedCount}/${totalStages} Stages · Mastery Path`
                : `Locked · Complete Lessons`}
            </div>
          </div>
        </div>

        <span
          className={`shrink-0 px-1.5 py-0.5 rounded-md text-[9.5px] font-mono font-bold tabular-nums border ${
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
