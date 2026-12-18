import React from 'react';
import { Crown, Sparkles } from 'lucide-react';
import type { KnowledgeQuestUnit } from '../../content/operating-systems/knowledgeQuest';
import StarRating from './StarRating';
import XPReward from './XPReward';

interface MasteryTrialProps {
  unit: KnowledgeQuestUnit;
  accuracy: number;
  stars: 0 | 1 | 2 | 3;
  xpEarnedThisRun: number;
  alreadyClaimed: boolean;
}

export default function MasteryTrial({
  unit,
  accuracy,
  stars,
  xpEarnedThisRun,
  alreadyClaimed,
}: MasteryTrialProps) {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#111C32] via-[#0F172A] to-[#1D1631] border border-[rgba(52,211,153,0.48)] p-6 sm:p-8 text-center space-y-4 shadow-[0_24px_60px_rgba(2,6,23,0.5)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-12 h-40 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(52,211,153,0.28) 0%, rgba(167,139,250,0.14) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center space-y-3">
        <div className="w-16 h-16 rounded-2xl bg-[#34D399]/18 border border-[#34D399]/65 flex items-center justify-center text-[#6EE7B7] shadow-[0_0_24px_rgba(52,211,153,0.3)]">
          <Crown size={30} />
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3B82F6]/16 border border-[rgba(59,130,246,0.4)] text-[10.5px] font-mono font-bold uppercase tracking-widest text-[#93C5FD]">
          <Sparkles size={11} />
          <span>{unit.unitNumber} · Mastery Trial Achieved</span>
        </span>

        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC]">
          {unit.questTitle} Completed
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <StarRating stars={stars} size={22} animated={true} />
          <XPReward
            xp={xpEarnedThisRun}
            alreadyClaimed={alreadyClaimed}
            size="md"
          />
          <span className="px-3 py-1 rounded-full bg-[#070B14]/80 border border-[rgba(52,211,153,0.35)] text-xs font-mono font-bold text-[#6EE7B7] tabular-nums">
            {accuracy}% Accuracy
          </span>
        </div>
      </div>
    </div>
  );
}
