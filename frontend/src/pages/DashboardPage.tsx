import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ArrowRight,
  Flame,
  CheckCircle2,
  Bookmark,
  Award,
  Zap,
  Target,
  Compass,
  Cpu,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Info,
} from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap';
import {
  ALL_OS_LESSONS,
  findOSLessonById,
} from '../content/operating-systems/course';
import { getQuizQuestionsForLesson } from '../content/operating-systems/quizzes';
import { useLearningProgress } from '../services/learningProgress';
import { Coins, History } from 'lucide-react';

export default function DashboardPage() {
  const {
    state,
    totalLessons,
    completedCount,
    overallProgressPct,
    averageQuizAccuracy,
    revisedCount,
    streakDays,
    unitProgress,
    estimatedMinutesStudied,
    xpPoints,
    coinBalance,
    coinTransactions,
    questSummary,
    resetProgress,
  } = useLearningProgress();

  const { lesson: activeLesson, unit: activeModule } = findOSLessonById(state.lastLessonId);
  const activeLessonPct = state.completedLessonIds.includes(activeLesson.id) ? 100 : 0;

  const nextRecommendedLesson =
    ALL_OS_LESSONS.find((l) => !state.completedLessonIds.includes(l.id)) ?? activeLesson;

  const recentCompleted = state.completedLessonIds
    .slice(-3)
    .reverse()
    .map((id) => findOSLessonById(id));

  const attemptedQuizEntries = Object.entries(state.quizScores).map(([lessonId, record]) => ({
    lesson: findOSLessonById(lessonId).lesson,
    record,
  }));

  const recentAttemptMistakeTags = state.quizHistory
    .slice(0, 5)
    .flatMap((attempt) => {
      const qs = getQuizQuestionsForLesson(attempt.lessonId);
      return attempt.missedQuestionIds
        .map((id) => qs.find((q) => q.id === id)?.topicTag)
        .filter((t): t is string => Boolean(t));
    });

  const allMissedTopics = Array.from(new Set(recentAttemptMistakeTags)).slice(0, 4);

  const bookmarkedItems = state.bookmarkedLessonIds
    .map((id) => findOSLessonById(id))
    .filter((entry, idx, arr) => arr.findIndex((a) => a.lesson.id === entry.lesson.id) === idx);

  const activityByDate: Record<string, number> = {};
  for (const [day, rec] of Object.entries(state.dailyActivity)) {
    activityByDate[day] = rec.lessonsCompleted + rec.quizzesCompleted;
  }

  const milestones = [
    {
      id: 'first-lesson',
      title: 'First OS Lesson Completed',
      detail: 'Complete any 1 Operating Systems lesson',
      unlocked: completedCount >= 1,
    },
    {
      id: 'unit1-master',
      title: 'Unit 01 Complete',
      detail: 'Complete all 6 lessons in Introduction to OS',
      unlocked: (unitProgress[0]?.completedCount ?? 0) >= (unitProgress[0]?.totalCount ?? 6),
    },
    {
      id: 'quiz-tested',
      title: 'Quiz Challenger',
      detail: 'Score 75%+ on any OS lesson quiz',
      unlocked: attemptedQuizEntries.some((q) => q.record.bestAccuracy >= 75),
    },
    {
      id: 'quest-explorer',
      title: 'Quest Pathfinder',
      detail: 'Clear 3+ Knowledge Quest stages across OS units',
      unlocked: questSummary.stagesCompleted >= 3,
    },
  ];
  const unlockedMilestonesCount = milestones.filter((m) => m.unlocked).length;

  return (
    <StudentLayout activeModule="dashboard">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* A. Compact Welcome & Contextual Action */}
        <section className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.14)] px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#20C9B7] font-semibold">
              <Sparkles size={13} />
              <span>Student Overview · CS-301 Workspace Active</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F7F7] tracking-tight">
              Welcome back.
            </h1>
            <p className="text-sm text-[#A3B1B0]">
              Your learning journey is progressing. Jump back into Operating Systems or review recent activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to={`/learn/operating-systems?lesson=${encodeURIComponent(activeLesson.id)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs tracking-wide shadow-[0_6px_22px_rgba(32,201,183,0.25)] hover:brightness-105 transition-all"
            >
              <span>Continue Learning</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] text-[#F5F7F7] border border-[rgba(150,190,185,0.16)] text-xs font-display font-semibold transition-colors"
            >
              <BookOpen size={14} className="text-[#20C9B7]" />
              <span>Subject Library</span>
            </Link>
          </div>
        </section>

        {/* B. Learning Statistics Row */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[#A3B1B0]">
              <span className="text-[11px] font-mono uppercase tracking-wider">Overall Progress</span>
              <TrendingUp size={15} className="text-[#20C9B7]" />
            </div>
            <div className="font-display text-2xl font-bold text-[#F5F7F7] tabular-nums">
              {overallProgressPct}%
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#142021] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC] transition-all duration-500"
                style={{ width: `${overallProgressPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[#A3B1B0]">
              <span className="text-[11px] font-mono uppercase tracking-wider">Completed</span>
              <CheckCircle2 size={15} className="text-[#34D399]" />
            </div>
            <div className="font-display text-2xl font-bold text-[#F5F7F7] tabular-nums">
              {completedCount} <span className="text-sm font-mono text-[#748483]">/ {totalLessons}</span>
            </div>
            <div className="text-[11px] font-mono text-[#748483]">Operating Systems</div>
          </div>

          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[#A3B1B0]">
              <span className="text-[11px] font-mono uppercase tracking-wider">Study Streak</span>
              <Flame size={15} className="text-[#20C9B7]" />
            </div>
            <div className="font-display text-2xl font-bold text-[#F5F7F7] tabular-nums">
              {streakDays} day{streakDays === 1 ? '' : 's'}
            </div>
            <div className="text-[11px] font-mono text-[#748483]">
              {revisedCount} lesson{revisedCount === 1 ? '' : 's'} revised
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[#A3B1B0]">
              <span className="text-[11px] font-mono uppercase tracking-wider">Quiz Accuracy</span>
              <Target size={15} className="text-[#FB7185]" />
            </div>
            <div className="font-display text-2xl font-bold text-[#F5F7F7] tabular-nums">
              {averageQuizAccuracy !== null ? `${averageQuizAccuracy}%` : '—'}
            </div>
            <div className="text-[11px] font-mono text-[#748483]">
              {attemptedQuizEntries.length} quiz attempt{attemptedQuizEntries.length === 1 ? '' : 's'}
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[#A3B1B0]">
              <span className="text-[11px] font-mono uppercase tracking-wider">XP &amp; Coin Wallet</span>
              <Coins size={15} className="text-[#F4A261]" />
            </div>
            <div className="font-display text-2xl font-bold text-[#F5F7F7] tabular-nums">
              {coinBalance} <span className="text-xs font-mono text-[#F4A261]">Coins</span>
            </div>
            <div className="text-[11px] font-mono text-[#A78BFA] tabular-nums">
              {xpPoints} XP · {questSummary.starsEarned}/{questSummary.totalStars} ★ · {estimatedMinutesStudied}m
            </div>
          </div>
        </section>

        {/* Honest local persistence notice */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#0D1415]/90 border border-[rgba(150,190,185,0.12)] text-xs text-[#A3B1B0]">
          <div className="flex items-center gap-2">
            <Info size={14} className="text-[#38BDF8] shrink-0" />
            <span>
              Progress metrics reflect genuine study actions stored locally in this browser (no cloud backend persistence service configured yet).
            </span>
          </div>
          {(completedCount > 0 || attemptedQuizEntries.length > 0 || bookmarkedItems.length > 0) && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#748483] hover:text-[#FB7185] transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Reset Local Progress</span>
            </button>
          )}
        </div>

        {/* C. Continue Learning Banner Card + Recommended Next */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#132123] via-[#0D1415] to-[#0D1415] border border-[rgba(32,201,183,0.28)] p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#20C9B7]/14 border border-[rgba(32,201,183,0.3)] text-[11px] font-mono font-bold text-[#36E0CC]">
                  <Cpu size={12} />
                  <span>CONTINUE LEARNING · CS-301</span>
                </span>
                <span className="text-xs font-mono text-[#A3B1B0]">{activeModule.unitNumber}</span>
              </div>

              <div>
                <div className="text-xs font-mono text-[#20C9B7]">Operating Systems</div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#F5F7F7] mt-0.5">
                  Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                </h2>
                <p className="text-xs text-[#A3B1B0] mt-1">{activeModule.title}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#A3B1B0]">
                    Status:{' '}
                    <strong className="text-[#F5F7F7]">
                      {state.completedLessonIds.includes(activeLesson.id)
                        ? 'Completed'
                        : state.lastLessonId === activeLesson.id
                        ? 'In Progress'
                        : 'Ready to Begin'}
                    </strong>
                  </span>
                  <span className="text-[#36E0CC] font-bold tabular-nums">{activeLessonPct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#080D0E] overflow-hidden border border-[rgba(150,190,185,0.12)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC] transition-all duration-500"
                    style={{ width: `${activeLessonPct}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] font-mono text-[#748483]">
                  ~{activeLesson.estimatedMinutes} min read · Notes, Quiz &amp; Revision
                </span>
                <Link
                  to={`/learn/operating-systems?lesson=${encodeURIComponent(activeLesson.id)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs uppercase tracking-wide hover:brightness-105 transition-all"
                >
                  <span>Resume Learning</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#38BDF8] flex items-center gap-1.5">
                  <Compass size={13} />
                  <span>Recommended Next</span>
                </span>
                <span className="text-[11px] font-mono text-[#748483]">
                  Lesson {nextRecommendedLesson.lessonNumber}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-[#F5F7F7]">
                {nextRecommendedLesson.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {nextRecommendedLesson.coreConcepts.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-[#142021] border border-[rgba(150,190,185,0.13)] text-[11px] font-mono text-[#A3B1B0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {allMissedTopics.length > 0 ? (
              <div className="p-3 rounded-xl bg-[#142021] border border-[rgba(244,162,97,0.28)] space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#F4A261] font-bold">
                  Improvement Focus From Quizzes
                </span>
                <p className="text-xs text-[#F5F7F7]">{allMissedTopics.join(' · ')}</p>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.1)] text-xs text-[#A3B1B0]">
                Complete a lesson quiz to unlock targeted topic recommendations.
              </div>
            )}

            <Link
              to={`/learn/operating-systems?lesson=${encodeURIComponent(nextRecommendedLesson.id)}`}
              className="w-full py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] text-[#38BDF8] border border-[rgba(56,189,248,0.3)] font-display font-bold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-1.5"
            >
              <span>Open Next Lesson</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* D. Weekly Activity Heatmap */}
        <section>
          <ActivityHeatmap activityByDate={activityByDate} daysCount={84} />
        </section>

        {/* E. Subject-Wise Progress & Recent Completions */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-[#20C9B7]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#F5F7F7]">
                  Operating Systems Curriculum Progress (MAKAUT 6 Units)
                </h3>
              </div>
              <span className="text-xs font-mono text-[#20C9B7] font-semibold tabular-nums">
                {completedCount} / {totalLessons} Lessons
              </span>
            </div>

            <div className="space-y-3.5">
              {unitProgress.map((mod) => (
                <div key={mod.unitId} className="p-3.5 rounded-xl bg-[#101819] border border-[rgba(150,190,185,0.1)] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-display font-bold text-[#F5F7F7]">
                      <span className="font-mono text-[#20C9B7] mr-2">{mod.unitNumber}</span>
                      {mod.title}
                    </span>
                    <span className="font-mono text-[#A3B1B0] tabular-nums shrink-0">
                      {mod.completedCount} / {mod.totalCount} ({mod.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#080D0E] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC] transition-all duration-500"
                      style={{ width: `${mod.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#34D399]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#F5F7F7]">
                  Recent Completions &amp; Quizzes
                </h3>
              </div>
              <span className="text-[11px] font-mono text-[#748483]">Latest</span>
            </div>

            {recentCompleted.length === 0 && attemptedQuizEntries.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-xs font-medium text-[#F5F7F7]">No completed lessons yet</p>
                <p className="text-[11px] text-[#748483] max-w-xs mx-auto leading-relaxed">
                  Mark lessons complete inside Operating Systems or take a topic quiz to populate your completion history.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {recentCompleted.map(({ lesson, unit }) => (
                  <Link
                    key={lesson.id}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#101819] hover:bg-[#142021] border border-[rgba(52,211,153,0.22)] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F5F7F7] truncate">
                        {lesson.lessonNumber}. {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#748483]">{unit.unitNumber}</div>
                    </div>
                    <span className="text-[10px] font-mono text-[#34D399] font-semibold shrink-0 ml-2">
                      Completed
                    </span>
                  </Link>
                ))}

                {attemptedQuizEntries.slice(-2).map(({ lesson, record }) => (
                  <Link
                    key={`quiz-${lesson.id}`}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}&tab=quiz`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#101819] hover:bg-[#142021] border border-[rgba(56,189,248,0.22)] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F5F7F7] truncate">
                        Quiz: {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#748483]">
                        Best {record.bestScore} / {record.bestTotal} ({record.attemptsCount} runs)
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums ml-2">
                      {record.bestAccuracy}%
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* E2. Coin Wallet & Immutable Reward Ledger */}
        <section className="rounded-2xl bg-[#0D1415] border border-[rgba(244,162,97,0.22)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[rgba(150,190,185,0.11)]">
            <div className="flex items-center gap-2">
              <History size={16} className="text-[#F4A261]" />
              <h3 className="font-display font-bold text-sm sm:text-base text-[#F5F7F7]">
                Coin Wallet &amp; Transaction History
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F4A261]/35 bg-[#F4A261]/10 px-3 py-1 text-xs font-mono font-bold text-[#FDBA74]">
              <Coins size={12} className="text-[#F4A261]" />
              {coinBalance} Coins Earned ({questSummary.stagesCompleted}/{questSummary.totalStages} Quests Cleared)
            </span>
          </div>

          {coinTransactions.length === 0 ? (
            <p className="text-xs text-[#748483]">
              Clear Knowledge Quest stages or complete full curriculum units to earn unique, non-duplicable Coin rewards logged here.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {coinTransactions.slice(0, 10).map((tx) => (
                <div
                  key={tx.txId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#101819] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-[#F5F7F7] truncate">{tx.reason}</div>
                    <div className="text-[10.5px] font-mono text-[#748483]">
                      {new Date(tx.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <span className="font-mono font-bold text-[#FDBA74] shrink-0">
                    +{tx.amount} Coins
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* F. Bookmarks & Milestones */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
              <div className="flex items-center gap-2">
                <Bookmark size={16} className="text-[#20C9B7]" />
                <h3 className="font-display font-bold text-sm text-[#F5F7F7]">Bookmarked Lessons</h3>
              </div>
              <span className="text-[11px] font-mono text-[#748483] tabular-nums">
                {bookmarkedItems.length} Saved
              </span>
            </div>

            {bookmarkedItems.length === 0 ? (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#142021] border border-[rgba(150,190,185,0.15)] flex items-center justify-center text-[#748483]">
                  <Bookmark size={17} />
                </div>
                <p className="text-xs text-[#F5F7F7] font-medium">No Bookmarked Lessons</p>
                <p className="text-[11px] text-[#748483] max-w-xs leading-relaxed">
                  Bookmark any lesson inside the Operating Systems curriculum sidebar to revisit it quickly.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {bookmarkedItems.map(({ lesson, unit }) => (
                  <Link
                    key={lesson.id}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#101819] hover:bg-[#142021] border border-[rgba(150,190,185,0.12)] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F5F7F7] truncate">
                        {lesson.lessonNumber}. {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#748483]">{unit.title}</div>
                    </div>
                    <ArrowRight size={13} className="text-[#20C9B7] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-[#34D399]" />
                <h3 className="font-display font-bold text-sm text-[#F5F7F7]">Learning Milestones</h3>
              </div>
              <span className="text-[11px] font-mono text-[#748483] tabular-nums">
                {unlockedMilestonesCount} / {milestones.length} Earned
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {milestones.map((ms) => (
                <div
                  key={ms.id}
                  className={`p-3.5 rounded-xl border transition-colors ${
                    ms.unlocked
                      ? 'bg-[#101E1B] border-[rgba(52,211,153,0.34)]'
                      : 'bg-[#101819]/75 border-[rgba(150,190,185,0.1)] opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-display font-bold text-[#F5F7F7]">
                      {ms.title}
                    </span>
                    <CheckCircle2
                      size={14}
                      className={ms.unlocked ? 'text-[#34D399]' : 'text-[#515F5E]'}
                    />
                  </div>
                  <p className="text-[11px] text-[#A3B1B0] mt-1">{ms.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </StudentLayout>
  );
}
