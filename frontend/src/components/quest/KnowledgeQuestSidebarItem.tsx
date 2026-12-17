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
            ? 'bg-[#3B82F6]/[0.08] border-[#3B82F6]/35 border-l-2 border-l-[#3B82F6] text-[#F8FAFC]'
            : 'bg-white/[0.02] border-white/[0.07] hover:bg-white/[0.04] hover:border-[#3B82F6]/30 text-[#CBD5E1]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
              isUnitCompleted
                ? 'bg-[#34D399]/15 border-[#34D399]/45 text-[#6EE7B7]'
                : moduleUnlocked
                ? 'bg-[#3B82F6]/12 border-[#3B82F6]/35 text-[#60A5FA]'
                : 'bg-[#0F172A] border-white/[0.1] text-[#64748B]'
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
              <Sparkles size={9.5} className="text-[#3B82F6] shrink-0" />
              <span className="font-mono font-medium text-[10.5px] tracking-wider uppercase text-[#93C5FD]">
                Knowledge Quest
              </span>
            </div>
            <div className="text-[10px] font-mono text-[#64748B] truncate mt-0.5 tabular-nums">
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
              ? 'bg-[#3B82F6]/14 border-[#3B82F6]/35 text-[#93C5FD]'
              : 'bg-[#070B14] border-[rgba(148,163,184,0.16)] text-[#64748B]'
          }`}
        >
          {stagesPassedCount}/{totalStages}
        </span>
      </button>
    </div>
  );
}
