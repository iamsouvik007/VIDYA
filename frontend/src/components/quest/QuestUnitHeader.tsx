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
      className="relative rounded-3xl overflow-hidden border border-[rgba(59,130,246,0.32)] bg-gradient-to-br from-[#111C32] via-[#080D1A] to-[#111C32] p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)]"
    >
      {/* Restrained Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(167,139,250,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3B82F6]/16 border border-[rgba(59,130,246,0.4)] text-[10.5px] font-mono font-bold uppercase tracking-widest text-[#93C5FD]">
              <Sparkles size={11} />
              <span>{unit.unitNumber} · KNOWLEDGE QUEST</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#A78BFA]/15 border border-[rgba(167,139,250,0.35)] text-[10.5px] font-mono font-semibold text-[#C4B5FD]">
              <Trophy size={11} />
              <span>{rank}</span>
            </span>

            {streakDays > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4A261]/14 border border-[rgba(244,162,97,0.35)] text-[10.5px] font-mono font-semibold text-[#FDBA74] tabular-nums">
                <Flame size={11} />
                <span>{streakDays}d Streak</span>
              </span>
            )}
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] tracking-tight">
              {unit.questTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
              {unit.subtitle}
            </p>
          </div>

          {/* Metrics Strip */}
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#070B14]/75 border border-[rgba(148,163,184,0.16)] text-[#CBD5E1] tabular-nums">
              <Zap size={13} className="text-[#60A5FA]" />
              <span>
                {totalXpEarned} / {totalXpPossible} XP
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#070B14]/75 border border-[rgba(148,163,184,0.16)] text-[#CBD5E1] tabular-nums">
              <Star size={13} className="text-[#F4A261] fill-[#F4A261]" />
              <span>
                {totalStarsEarned} / {totalStarsPossible} Stars
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#070B14]/75 border border-[rgba(244,162,97,0.28)] text-[#FDBA74] tabular-nums">
              <Coins size={13} className="text-[#F4A261]" />
              <span>
                {totalCoinsEarned} / {totalCoinsPossible} Coins
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#070B14]/75 border border-[rgba(148,163,184,0.16)] text-[#94A3B8] tabular-nums">
              <span>
                Lessons: {completedLessonsInModule}/{totalLessonsInModule}
              </span>
              <span className="text-[#515F5E]">·</span>
              <span className="text-[#93C5FD]">
                Stages: {stagesPassedCount}/{totalStages}
              </span>
            </span>
          </div>
        </div>

        {/* Action & Stage Completion Ring */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 shrink-0">
          {moduleUnlocked ? (
            <button
              type="button"
              onClick={onContinueQuest}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] text-[#070B14] font-display font-bold text-xs sm:text-sm shadow-[0_10px_28px_rgba(59,130,246,0.28)] hover:brightness-105 transition-all cursor-pointer"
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
            <div className="rounded-2xl bg-[#070B14]/85 border border-[rgba(244,162,97,0.34)] p-3.5 max-w-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F4A261]">
                <Lock size={13} />
                <span>Quest Locked · Finish Lessons First</span>
              </div>
              <p className="text-[11px] text-[#94A3B8] leading-snug">
                Complete all {totalLessonsInModule} module lessons ({completedLessonsInModule}/
                {totalLessonsInModule} completed) to open Stage 01.
              </p>
              {nextIncompleteLesson && (
                <button
                  type="button"
                  onClick={() => onJumpToLesson(nextIncompleteLesson)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#60A5FA] hover:underline cursor-pointer"
                >
                  <BookOpen size={12} />
                  <span>Go to Lesson {nextIncompleteLesson.lessonNumber}: {nextIncompleteLesson.title}</span>
                </button>
              )}
            </div>
          )}

          {/* Slim Stage Progress Bar */}
          <div className="w-full sm:w-52 space-y-1">
            <div className="flex items-center justify-between text-[10.5px] font-mono text-[#94A3B8]">
              <span>Quest Progress</span>
              <span className="text-[#93C5FD] font-bold tabular-nums">{stagePct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#070B14] border border-[rgba(148,163,184,0.14)] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#A78BFA] transition-all duration-500 motion-reduce:transition-none"
                style={{ width: `${stagePct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
