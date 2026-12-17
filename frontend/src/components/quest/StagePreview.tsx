import React from 'react';
import {
  X,
  Play,
  RotateCcw,
  Lock,
  Clock,
  Layers,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import type { EvaluatedQuestStage } from '../../content/operating-systems/knowledgeQuest';
import type { OSLessonMeta } from '../../content/operating-systems/types';
import StarRating from './StarRating';
import XPReward from './XPReward';
import { CoinBadge } from './CoinBadge';

interface StagePreviewProps {
  evaluatedStage: EvaluatedQuestStage;
  nextIncompleteLesson: OSLessonMeta | null;
  onClose: () => void;
  onStartStage: () => void;
  onJumpToLesson?: (lesson: OSLessonMeta) => void;
}

export default function StagePreview({
  evaluatedStage,
  nextIncompleteLesson,
  onClose,
  onStartStage,
  onJumpToLesson,
}: StagePreviewProps) {
  const { stage, state, unlockReason, progress } = evaluatedStage;
  const isLocked = state === 'locked';
  const isPassed = state === 'completed' || state === 'perfect';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={`Stage ${stage.stageNumber}: ${stage.displayName}`}
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-[#122022] via-[#0D1415] to-[#0A1012] border border-[rgba(32,201,183,0.34)] p-6 sm:p-7 shadow-[0_32px_80px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.08)] space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#20C9B7]/14 border border-[rgba(32,201,183,0.34)] text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#5EEAD4]">
                Stage {stage.stageNumber} · {stage.subtitle}
              </span>
              <XPReward
                xp={stage.xpReward}
                alreadyClaimed={Boolean(progress?.xpAwarded)}
              />
              <CoinBadge
                coins={stage.coinReward}
                alreadyClaimed={Boolean(progress?.coinsAwarded)}
              />
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F5F7F7] pt-1">
              {stage.displayName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close stage overview"
            className="p-2 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.16)] text-[#889B9A] hover:text-[#F5F7F7] transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-sm text-[#CBD8D7] leading-relaxed">{stage.objective}</p>

        {/* Stage Meta Metrics */}
        <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#080D0E]/90 border border-[rgba(150,190,185,0.13)]">
            <div className="flex items-center gap-1.5 text-[#748483] text-[10.5px]">
              <Layers size={12} className="text-[#38BDF8]" />
              <span>Tasks</span>
            </div>
            <div className="text-[#F5F7F7] font-bold mt-1 tabular-nums">
              {stage.tasks.length} Challenges
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#080D0E]/90 border border-[rgba(150,190,185,0.13)]">
            <div className="flex items-center gap-1.5 text-[#748483] text-[10.5px]">
              <Clock size={12} className="text-[#20C9B7]" />
              <span>Duration</span>
            </div>
            <div className="text-[#F5F7F7] font-bold mt-1 tabular-nums">
              ~{stage.estimatedMinutes} min
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#080D0E]/90 border border-[rgba(150,190,185,0.13)]">
            <div className="text-[#748483] text-[10.5px]">Best Record</div>
            <div className="mt-1 flex items-center gap-1.5">
              {progress ? (
                <>
                  <span className="text-[#5EEAD4] font-bold tabular-nums">
                    {progress.bestAccuracy}%
                  </span>
                  <StarRating stars={progress.stars} size={11} />
                </>
              ) : (
                <span className="text-[#5E706F]">Not attempted</span>
              )}
            </div>
          </div>
        </div>

        {/* Covered Topics */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#748483]">
            Topics Explored
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stage.topicsCovered.map((topic) => (
              <span
                key={topic}
                className="px-2.5 py-1 rounded-lg bg-[#142021] border border-[rgba(150,190,185,0.16)] text-xs font-mono text-[#CBD8D7]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Weak Topics Reminder if previously missed */}
        {progress && progress.missedTopics.length > 0 && (
          <div className="rounded-xl bg-[#F4A261]/10 border border-[rgba(244,162,97,0.3)] px-3.5 py-2.5 flex items-start gap-2.5 text-xs">
            <AlertCircle size={15} className="text-[#F4A261] shrink-0 mt-0.5" />
            <div>
              <span className="font-mono font-bold text-[#FDBA74]">Focus areas from last run: </span>
              <span className="text-[#E3ECEB]">{progress.missedTopics.join(' · ')}</span>
            </div>
          </div>
        )}

        {/* Lock Status vs Action Buttons */}
        {isLocked ? (
          <div className="rounded-2xl bg-[#080D0E] border border-[rgba(244,162,97,0.34)] p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <Lock size={16} className="text-[#F4A261] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#FDBA74]">
                  Stage Locked
                </div>
                <p className="text-xs text-[#B7C7C6] leading-relaxed">{unlockReason}</p>
              </div>
            </div>

            {nextIncompleteLesson && onJumpToLesson && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToLesson(nextIncompleteLesson);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] border border-[rgba(32,201,183,0.36)] text-xs font-display font-bold text-[#36E0CC] transition-colors cursor-pointer"
              >
                <BookOpen size={14} />
                <span>
                  Go to Lesson {nextIncompleteLesson.lessonNumber}: {nextIncompleteLesson.title}
                </span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[rgba(150,190,185,0.12)]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] border border-[rgba(150,190,185,0.18)] text-xs font-display font-semibold text-[#CBD8D7] transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onStartStage}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs sm:text-sm shadow-lg shadow-[#20C9B7]/25 hover:brightness-105 transition-all cursor-pointer"
            >
              {isPassed ? <RotateCcw size={14} /> : <Play size={14} fill="currentColor" />}
              <span>{isPassed ? 'Replay Stage' : 'Start Stage'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
