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
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-[#111C32] via-[#080D1A] to-[#070B14] border border-[rgba(59,130,246,0.34)] p-6 sm:p-7 shadow-[0_32px_80px_rgba(2,6,23,0.68),inset_0_1px_0_rgba(255,255,255,0.08)] space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#3B82F6]/14 border border-[rgba(59,130,246,0.34)] text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#93C5FD]">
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

            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] pt-1">
              {stage.displayName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close stage overview"
            className="p-2 rounded-xl bg-[#070B14] border border-[rgba(148,163,184,0.16)] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-sm text-[#CBD5E1] leading-relaxed">{stage.objective}</p>

        {/* Stage Meta Metrics */}
        <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#070B14]/90 border border-[rgba(148,163,184,0.13)]">
            <div className="flex items-center gap-1.5 text-[#64748B] text-[10.5px]">
              <Layers size={12} className="text-[#38BDF8]" />
              <span>Tasks</span>
            </div>
            <div className="text-[#F8FAFC] font-bold mt-1 tabular-nums">
              {stage.tasks.length} Challenges
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#070B14]/90 border border-[rgba(148,163,184,0.13)]">
            <div className="flex items-center gap-1.5 text-[#64748B] text-[10.5px]">
              <Clock size={12} className="text-[#3B82F6]" />
              <span>Duration</span>
            </div>
            <div className="text-[#F8FAFC] font-bold mt-1 tabular-nums">
              ~{stage.estimatedMinutes} min
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#070B14]/90 border border-[rgba(148,163,184,0.13)]">
            <div className="text-[#64748B] text-[10.5px]">Best Record</div>
            <div className="mt-1 flex items-center gap-1.5">
              {progress ? (
                <>
                  <span className="text-[#93C5FD] font-bold tabular-nums">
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
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
            Topics Explored
          </div>
          <div className="flex flex-wrap gap-1.5">
            {stage.topicsCovered.map((topic) => (
              <span
                key={topic}
                className="px-2.5 py-1 rounded-lg bg-[#0F172A] border border-[rgba(148,163,184,0.16)] text-xs font-mono text-[#CBD5E1]"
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
          <div className="rounded-2xl bg-[#070B14] border border-[rgba(244,162,97,0.34)] p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <Lock size={16} className="text-[#F4A261] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#FDBA74]">
                  Stage Locked
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{unlockReason}</p>
              </div>
            </div>

            {nextIncompleteLesson && onJumpToLesson && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToLesson(nextIncompleteLesson);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#17243B] border border-[rgba(59,130,246,0.36)] text-xs font-display font-bold text-[#60A5FA] transition-colors cursor-pointer"
              >
                <BookOpen size={14} />
                <span>
                  Go to Lesson {nextIncompleteLesson.lessonNumber}: {nextIncompleteLesson.title}
                </span>
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[rgba(148,163,184,0.12)]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#17243B] border border-[rgba(148,163,184,0.18)] text-xs font-display font-semibold text-[#CBD5E1] transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onStartStage}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-[#070B14] font-display font-bold text-xs sm:text-sm shadow-lg shadow-[#3B82F6]/25 hover:brightness-105 transition-all cursor-pointer"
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
