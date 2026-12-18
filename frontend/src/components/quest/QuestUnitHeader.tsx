import React from 'react';
import {
  Sparkles,
  Trophy,
  Zap,
  Star,
  Coins,
  Flame,
  ArrowRight,
  Lock,
  BookOpen,
} from 'lucide-react';
import type { EvaluatedQuestUnit } from '../../content/operating-systems/knowledgeQuest';
import type { OSLessonMeta } from '../../content/operating-systems/types';

interface QuestUnitHeaderProps {
  evaluatedUnit: EvaluatedQuestUnit;
  streakDays: number;
  onContinueQuest: () => void;
  onJumpToLesson: (lesson: OSLessonMeta) => void;
}

export default function QuestUnitHeader({
  evaluatedUnit,
  streakDays,
  onContinueQuest,
  onJumpToLesson,
}: QuestUnitHeaderProps) {
  const {
    unit,
    moduleUnlocked,
    completedLessonsInModule,
    totalLessonsInModule,
    nextIncompleteLesson,
    stagesPassedCount,
    totalXpEarned,
    totalXpPossible,
    totalCoinsEarned,
    totalCoinsPossible,
    totalStarsEarned,
    totalStarsPossible,
    rank,
    isUnitCompleted,
  } = evaluatedUnit;

  const totalStages = unit.stages.length;
  const stagePct = totalStages > 0 ? Math.round((stagesPassedCount / totalStages) * 100) : 0;

  return (
    <section
      aria-label={`${unit.unitNumber}: ${unit.questTitle}`}
      className="relative rounded-3xl overflow-hidden border border-[#243840] bg-gradient-to-br from-[#15262D] via-[#111F25] to-[#0D181D] p-5 sm:p-7 shadow-[0_20px_54px_rgba(0,0,0,0.38)]"
    >
      {/* Restrained Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(38,155,141,0.22) 0%, rgba(49,95,131,0.14) 46%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#269B8D]/14 border border-[#269B8D]/35 text-[10.5px] font-mono font-semibold uppercase tracking-widest text-[#63C8B9]">
              <Sparkles size={11} />
              <span>{unit.unitNumber} · KNOWLEDGE QUEST</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#315F83]/22 border border-[#4FA7BD]/35 text-[10.5px] font-mono font-semibold text-[#8EC5E8]">
              <Trophy size={11} />
              <span>{rank}</span>
            </span>

            {streakDays > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D1965C]/12 border border-[#D1965C]/32 text-[10.5px] font-mono font-semibold text-[#D1965C] tabular-nums">
                <Flame size={11} />
                <span>{streakDays}d Streak</span>
              </span>
            )}
          </div>

          <div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#E8EFF1] tracking-tight">
              {unit.questTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#82939A] mt-1.5 leading-relaxed">
              {unit.subtitle}
            </p>
          </div>

          {/* Metrics Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D181D] border border-[#243840] text-[#B3C0C5] tabular-nums">
              <Zap size={13} className="text-[#4FA7BD]" />
              <span>
                {totalXpEarned} / {totalXpPossible} XP
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D181D] border border-[#243840] text-[#B3C0C5] tabular-nums">
              <Star size={13} className="text-[#D1965C] fill-[#D1965C]" />
              <span>
                {totalStarsEarned} / {totalStarsPossible} Stars
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D181D] border border-[#D1965C]/28 text-[#D1965C] tabular-nums">
              <Coins size={13} className="text-[#D1965C]" />
              <span>
                {totalCoinsEarned} / {totalCoinsPossible} Coins
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D181D] border border-[#243840] text-[#82939A] tabular-nums">
              <span>
                Lessons: {completedLessonsInModule}/{totalLessonsInModule}
              </span>
              <span className="text-[#30464D]">·</span>
              <span className="text-[#63C8B9]">
                Stages: {stagesPassedCount}/{totalStages}
              </span>
            </span>
          </div>
        </div>

        {/* Action & Stage Completion Bar */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 shrink-0">
          {moduleUnlocked ? (
            <button
              type="button"
              onClick={onContinueQuest}
              className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-xl bg-[#269B8D] hover:bg-[#35B4A5] text-[#080F13] font-display font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <span>
                {isUnitCompleted
                  ? 'Replay Mastery Trial'
                  : stagesPassedCount > 0
                    ? 'Continue Journey'
                    : 'Start Quest'}
              </span>
              <ArrowRight size={15} />
            </button>
          ) : (
            <div className="rounded-2xl bg-[#0D181D] border border-[#D1965C]/32 p-3.5 max-w-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#D1965C]">
                <Lock size={13} />
                <span>Quest Locked · Finish Lessons First</span>
              </div>
              <p className="text-[11px] text-[#82939A] leading-snug">
                Complete all {totalLessonsInModule} module lessons ({completedLessonsInModule}/
                {totalLessonsInModule} completed) to open Stage 01.
              </p>
              {nextIncompleteLesson && (
                <button
                  type="button"
                  onClick={() => onJumpToLesson(nextIncompleteLesson)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#63C8B9] hover:underline cursor-pointer"
                >
                  <BookOpen size={12} />
                  <span>Go to Lesson {nextIncompleteLesson.lessonNumber}: {nextIncompleteLesson.title}</span>
                </button>
              )}
            </div>
          )}

          {/* Slim Stage Progress Bar */}
          <div className="w-full sm:w-52 space-y-1">
            <div className="flex items-center justify-between text-[10.5px] font-mono text-[#82939A]">
              <span>Quest Progress</span>
              <span className="text-[#63C8B9] font-semibold tabular-nums">{stagePct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#080F13] border border-[#243840] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#269B8D] via-[#35B4A5] to-[#4FA7BD] transition-all duration-500 motion-reduce:transition-none"
                style={{ width: `${stagePct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
