import React, { useState } from 'react';
import {
  Trophy,
  RotateCcw,
  ArrowRight,
  Map,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  QUEST_CONFIG,
  type KnowledgeQuestUnit,
  type QuestStageDefinition,
} from '../../content/operating-systems/knowledgeQuest';
import StarRating from './StarRating';
import XPReward from './XPReward';
import MasteryTrial from './MasteryTrial';
import QuestMascot from './QuestMascot';

export interface QuestTaskOutcome {
  taskId: string;
  topicTag: string;
  prompt: string;
  correct: boolean;
  userAnswerSummary: string;
  expectedAnswerSummary: string;
  explanation: string;
}

interface QuestCompletionScreenProps {
  unit: KnowledgeQuestUnit;
  stage: QuestStageDefinition;
  outcomes: QuestTaskOutcome[];
  accuracy: number;
  stars: 0 | 1 | 2 | 3;
  passed: boolean;
  xpAwardedThisRun: number;
  alreadyClaimedXpBefore: boolean;
  hasNextStage: boolean;
  onUnlockAndNextStage?: () => void;
  onReplayStage: () => void;
  onReturnToQuestMap: () => void;
  onReturnToCurriculum: () => void;
}

export default function QuestCompletionScreen({
  unit,
  stage,
  outcomes,
  accuracy,
  stars,
  passed,
  xpAwardedThisRun,
  alreadyClaimedXpBefore,
  hasNextStage,
  onUnlockAndNextStage,
  onReplayStage,
  onReturnToQuestMap,
  onReturnToCurriculum,
}: QuestCompletionScreenProps) {
  const [showMistakes, setShowMistakes] = useState(false);

  const missedOutcomes = outcomes.filter((o) => !o.correct);
  const strengthTopics = Array.from(
    new Set(outcomes.filter((o) => o.correct).map((o) => o.topicTag))
  );
  const reviseTopics = Array.from(new Set(missedOutcomes.map((o) => o.topicTag)));
  const isMasteryStage = stage.role === 'mastery';

  return (
    <div className="space-y-6">
      {isMasteryStage && passed ? (
        <MasteryTrial
          unit={unit}
          accuracy={accuracy}
          stars={stars}
          xpEarnedThisRun={stage.xpReward}
          alreadyClaimed={alreadyClaimedXpBefore}
        />
      ) : (
        <div className="rounded-3xl bg-gradient-to-br from-[#122628] via-[#0D1415] to-[#141422] border border-[rgba(32,201,183,0.3)] p-6 sm:p-8 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#142021] border border-[rgba(32,201,183,0.38)] text-[#36E0CC] mx-auto">
            <Trophy size={26} />
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#5EEAD4]">
              Stage {stage.stageNumber} · {stage.displayName}
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F7F7]">
              {passed
                ? stars === 3
                  ? 'Mastery Perfection!'
                  : 'Stage Completed!'
                : `Almost There (${accuracy}%)`}
            </h3>
            <p className="text-xs sm:text-sm text-[#A3B1B0] max-w-md mx-auto">
              {passed
                ? `You scored ${accuracy}% across ${outcomes.length} challenges and cleared the ${QUEST_CONFIG.passThresholdPct}% threshold.`
                : `Score at least ${QUEST_CONFIG.passThresholdPct}% to unlock the next stage. Review your weak topics below and retry anytime!`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <StarRating stars={stars} size={22} animated={passed} />
            {passed && (
              <XPReward
                xp={alreadyClaimedXpBefore ? stage.xpReward : xpAwardedThisRun}
                alreadyClaimed={alreadyClaimedXpBefore}
                size="md"
              />
            )}
            <span className="px-3 py-1 rounded-full bg-[#080D0E] border border-[rgba(150,190,185,0.2)] text-xs font-mono font-bold text-[#F5F7F7] tabular-nums">
              {outcomes.filter((o) => o.correct).length} / {outcomes.length} Correct ({accuracy}%)
            </span>
          </div>
        </div>
      )}

      {/* Strengths & Topics to Revise Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-[#0D1415] border border-[rgba(52,211,153,0.25)] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#34D399]">
            <CheckCircle2 size={14} />
            <span>Areas of Strength</span>
          </div>
          {strengthTopics.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {strengthTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-lg bg-[#34D399]/10 border border-[rgba(52,211,153,0.25)] text-xs font-mono text-[#6EE7B7]"
                >
                  {topic}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#889B9A]">
              Retry to build topic strengths across these concepts.
            </p>
          )}
        </div>

        <div className="rounded-2xl bg-[#0D1415] border border-[rgba(244,162,97,0.25)] p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F4A261]">
            <AlertCircle size={14} />
            <span>Areas to Revise</span>
          </div>
          {reviseTopics.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {reviseTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-lg bg-[#F4A261]/10 border border-[rgba(244,162,97,0.28)] text-xs font-mono text-[#FDBA74]"
                >
                  {topic}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#6EE7B7]">
              Zero weak spots on this stage—every topic cleared cleanly!
            </p>
          )}
        </div>
      </div>

      {/* Expandable Review Mistakes Panel */}
      {missedOutcomes.length > 0 && (
        <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.16)] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowMistakes((prev) => !prev)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-[#142021] transition-colors cursor-pointer"
          >
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#FDBA74]">
              Review Mistakes ({missedOutcomes.length})
            </span>
            {showMistakes ? (
              <ChevronUp size={15} className="text-[#A3B1B0]" />
            ) : (
              <ChevronDown size={15} className="text-[#A3B1B0]" />
            )}
          </button>

          {showMistakes && (
            <div className="p-5 pt-2 space-y-3 border-t border-[rgba(150,190,185,0.1)]">
              {missedOutcomes.map((item) => (
                <div
                  key={item.taskId}
                  className="rounded-xl bg-[#080D0E] border border-[rgba(248,113,113,0.24)] p-4 space-y-2 text-xs"
                >
                  <div className="font-mono text-[#FCA5A5] font-bold">{item.topicTag}</div>
                  <div className="font-semibold text-[#F5F7F7]">{item.prompt}</div>
                  <div className="text-[#A3B1B0]">
                    <span className="text-[#FCA5A5] font-mono">Your answer: </span>
                    {item.userAnswerSummary}
                  </div>
                  <div className="text-[#DCE7E6]">
                    <span className="text-[#34D399] font-mono font-bold">Expected: </span>
                    {item.expectedAnswerSummary}
                  </div>
                  <p className="text-[#9FB0AF] pt-1 leading-relaxed">{item.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mascot Nudge + Navigation Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pt-2">
        <QuestMascot
          mood={passed ? 'celebrate' : 'guide'}
          message={
            passed
              ? 'Clean reasoning! Collect your progress and keep climbing the unit path.'
              : 'Every mistake reveals an OS insight. Peek at the explanation and try again!'
          }
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onReturnToCurriculum}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0D1415] hover:bg-[#142021] border border-[rgba(150,190,185,0.18)] text-xs font-display font-semibold text-[#CBD8D7] transition-colors cursor-pointer"
          >
            <BookOpen size={13.5} />
            <span>Return to Curriculum</span>
          </button>

          <button
            type="button"
            onClick={onReturnToQuestMap}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] border border-[rgba(150,190,185,0.2)] text-xs font-display font-semibold text-[#F5F7F7] transition-colors cursor-pointer"
          >
            <Map size={13.5} />
            <span>Quest Path</span>
          </button>

          <button
            type="button"
            onClick={onReplayStage}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] border border-[rgba(32,201,183,0.36)] text-xs font-display font-bold text-[#5EEAD4] transition-colors cursor-pointer"
          >
            <RotateCcw size={13.5} />
            <span>Replay Stage</span>
          </button>

          {passed && hasNextStage && onUnlockAndNextStage && (
            <button
              type="button"
              onClick={onUnlockAndNextStage}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs shadow-lg shadow-[#20C9B7]/25 hover:brightness-105 transition-all cursor-pointer"
            >
              <span>Unlock Next Stage</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
