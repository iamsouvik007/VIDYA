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
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
        {/* A. Restrained Elevated Welcome Panel */}
        <section className="app-elevated rounded-2xl border border-[#344653] px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#63BFB2] font-semibold">
              <Sparkles size={13} className="text-[#9B8AE5]" />
              <span>Student Overview · CS-301 Workspace Active</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#E8EEF2] tracking-tight">
              Welcome back.
            </h1>
            <p className="text-sm text-[#AEBBC5] max-w-2xl leading-relaxed">
              Your learning journey is progressing. Jump back into Operating Systems or review recent activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to={`/learn/operating-systems?lesson=${encodeURIComponent(activeLesson.id)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#379E91] hover:bg-[#63BFB2] text-[#080E14] font-display font-bold text-xs tracking-wide transition-colors"
            >
              <span>Continue Learning</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#101B25] hover:bg-[#1D2E3D] text-[#E8EEF2] border border-[#293A48] hover:border-[#75A8CC]/45 text-xs font-display font-semibold transition-colors"
            >
              <BookOpen size={14} className="text-[#75A8CC]" />
              <span>Subject Library</span>
            </Link>
          </div>
        </section>

        {/* B. Multi-Accent Learning Statistics Row */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="app-card app-card-interactive rounded-xl border-[#379E91]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#82919D]">Overall Progress</span>
              <span className="w-7 h-7 rounded-lg bg-[#379E91]/14 border border-[#379E91]/32 flex items-center justify-center shrink-0">
                <TrendingUp size={14} className="text-[#63BFB2]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#E8EEF2] tabular-nums">
              {overallProgressPct}%
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#080E14] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#379E91] to-[#63BFB2] transition-all duration-500"
                style={{ width: `${overallProgressPct}%` }}
              />
            </div>
          </div>

          <div className="app-card app-card-interactive rounded-xl border-[#78AE8D]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#82919D]">Completed</span>
              <span className="w-7 h-7 rounded-lg bg-[#78AE8D]/14 border border-[#78AE8D]/32 flex items-center justify-center shrink-0">
                <CheckCircle2 size={14} className="text-[#78AE8D]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#E8EEF2] tabular-nums">
              {completedCount} <span className="text-sm font-mono font-normal text-[#82919D]">/ {totalLessons}</span>
            </div>
            <div className="text-[11px] font-mono text-[#82919D]">Operating Systems</div>
          </div>

          <div className="app-card app-card-interactive rounded-xl border-[#D9A66C]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#82919D]">Study Streak</span>
              <span className="w-7 h-7 rounded-lg bg-[#D9A66C]/14 border border-[#D9A66C]/32 flex items-center justify-center shrink-0">
                <Flame size={14} className="text-[#D9A66C]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#E8EEF2] tabular-nums">
              {streakDays} <span className="text-sm font-mono font-normal text-[#82919D]">day{streakDays === 1 ? '' : 's'}</span>
            </div>
            <div className="text-[11px] font-mono text-[#82919D]">
              {revisedCount} lesson{revisedCount === 1 ? '' : 's'} revised
            </div>
          </div>

          <div className="app-card app-card-interactive rounded-xl border-[#75A8CC]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#82919D]">Quiz Accuracy</span>
              <span className="w-7 h-7 rounded-lg bg-[#75A8CC]/14 border border-[#75A8CC]/32 flex items-center justify-center shrink-0">
                <Target size={14} className="text-[#75A8CC]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#E8EEF2] tabular-nums">
              {averageQuizAccuracy !== null ? `${averageQuizAccuracy}%` : '—'}
            </div>
            <div className="text-[11px] font-mono text-[#82919D]">
              {attemptedQuizEntries.length} quiz attempt{attemptedQuizEntries.length === 1 ? '' : 's'}
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 app-card app-card-interactive rounded-xl border-[#9B8AE5]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#82919D]">XP &amp; Coin Wallet</span>
              <span className="w-7 h-7 rounded-lg bg-[#9B8AE5]/14 border border-[#9B8AE5]/32 flex items-center justify-center shrink-0">
                <Coins size={14} className="text-[#D9A66C]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#E8EEF2] tabular-nums">
              {coinBalance} <span className="text-xs font-mono font-normal text-[#D9A66C]">Coins</span>
            </div>
            <div className="text-[11px] font-mono text-[#82919D] tabular-nums">
              <span className="text-[#9B8AE5]">{xpPoints} XP</span> · {questSummary.starsEarned}/{questSummary.totalStars} ★ · {estimatedMinutesStudied}m
            </div>
          </div>
        </section>

        {/* Honest local persistence notice */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#09131A] border border-[#293A48] text-xs text-[#AEBBC5]">
          <div className="flex items-center gap-2">
            <Info size={14} className="text-[#75A8CC] shrink-0" />
            <span>
              Progress metrics reflect genuine study actions stored locally in this browser (no cloud backend persistence service configured yet).
            </span>
          </div>
          {(completedCount > 0 || attemptedQuizEntries.length > 0 || bookmarkedItems.length > 0) && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#82919D] hover:text-[#E8EEF2] transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Reset Local Progress</span>
            </button>
          )}
        </div>

        {/* C. Continue Learning Card + Recommended Next */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 app-elevated rounded-2xl border border-[#379E91]/40 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#379E91]/14 border border-[#379E91]/32 text-[11px] font-mono font-semibold text-[#63BFB2]">
                  <Cpu size={12} />
                  <span>CONTINUE LEARNING · CS-301</span>
                </span>
                <span className="text-xs font-mono text-[#AEBBC5]">{activeModule.unitNumber}</span>
              </div>

              <div>
                <div className="text-xs font-mono text-[#63BFB2]">Operating Systems</div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#E8EEF2] mt-1">
                  Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                </h2>
                <p className="text-xs text-[#AEBBC5] mt-1">{activeModule.title}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#82919D]">
                    Status:{' '}
                    <strong className="text-[#E8EEF2] font-semibold">
                      {state.completedLessonIds.includes(activeLesson.id)
                        ? 'Completed'
                        : state.lastLessonId === activeLesson.id
                          ? 'In Progress'
                          : 'Ready to Begin'}
                    </strong>
                  </span>
                  <span className="text-[#63BFB2] font-semibold tabular-nums">{activeLessonPct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#080E14] overflow-hidden border border-[#293A48]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#379E91] to-[#63BFB2] transition-all duration-500"
                    style={{ width: `${activeLessonPct}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] font-mono text-[#82919D]">
                  ~{activeLesson.estimatedMinutes} min read · Notes, Quiz &amp; Revision
                </span>
                <Link
                  to={`/learn/operating-systems?lesson=${encodeURIComponent(activeLesson.id)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#379E91] hover:bg-[#63BFB2] text-[#080E14] font-display font-bold text-xs uppercase tracking-wide transition-colors"
                >
                  <span>Resume Learning</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 app-card rounded-2xl border border-[#9B8AE5]/28 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#9B8AE5] flex items-center gap-1.5">
                  <Compass size={13} />
                  <span>Recommended Next</span>
                </span>
                <span className="text-[11px] font-mono text-[#82919D]">
                  Lesson {nextRecommendedLesson.lessonNumber}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-[#E8EEF2]">
                {nextRecommendedLesson.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {nextRecommendedLesson.coreConcepts.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-md bg-[#182735] border border-[#293A48] text-[11px] font-mono text-[#AEBBC5]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {allMissedTopics.length > 0 ? (
              <div className="p-3.5 rounded-xl bg-[#1A1C22] border border-[#D9A66C]/35 space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#D9A66C] font-semibold">
                  Improvement Focus From Quizzes
                </span>
                <p className="text-xs text-[#E8EEF2]">{allMissedTopics.join(' · ')}</p>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#0C151D] border border-[#293A48] text-xs text-[#AEBBC5]">
                Complete a lesson quiz to unlock targeted topic recommendations.
              </div>
            )}

            <Link
              to={`/learn/operating-systems?lesson=${encodeURIComponent(nextRecommendedLesson.id)}`}
              className="w-full py-2.5 rounded-lg bg-[#17192B] hover:bg-[#1D2038] text-[#B4A7EE] border border-[#9B8AE5]/38 hover:border-[#9B8AE5]/60 font-display font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5"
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
          <div className="lg:col-span-7 app-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#243840]">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-[#35B4A5]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#E8EFF1]">
                  Operating Systems Curriculum Progress (MAKAUT 6 Units)
                </h3>
              </div>
              <span className="text-xs font-mono text-[#63C8B9] font-medium tabular-nums">
                {completedCount} / {totalLessons} Lessons
              </span>
            </div>

            <div className="space-y-3">
              {unitProgress.map((mod) => (
                <div key={mod.unitId} className="p-3.5 rounded-xl bg-[#0D181D] border border-[#243840] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-display font-semibold text-[#E8EFF1]">
                      <span className="font-mono text-[#35B4A5] mr-2">{mod.unitNumber}</span>
                      {mod.title}
                    </span>
                    <span className="font-mono text-[#B3C0C5] tabular-nums shrink-0">
                      {mod.completedCount} / {mod.totalCount} ({mod.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#0A1216] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#269B8D] to-[#35B4A5] transition-all duration-500"
                      style={{ width: `${mod.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 app-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#243840]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#35B4A5]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#E8EFF1]">
                  Recent Completions &amp; Quizzes
                </h3>
              </div>
              <span className="text-[11px] font-mono text-[#82939A]">Latest</span>
            </div>

            {recentCompleted.length === 0 && attemptedQuizEntries.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-xs font-medium text-[#E8EFF1]">No completed lessons yet</p>
                <p className="text-[11px] text-[#82939A] max-w-xs mx-auto leading-relaxed">
                  Mark lessons complete inside Operating Systems or take a topic quiz to populate your completion history.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {recentCompleted.map(({ lesson, unit }) => (
                  <Link
                    key={lesson.id}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0D181D] hover:bg-[#1A2D34] border border-[#269B8D]/28 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#E8EFF1] truncate">
                        {lesson.lessonNumber}. {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#82939A]">{unit.unitNumber}</div>
                    </div>
                    <span className="text-[10px] font-mono text-[#63C8B9] font-medium shrink-0 ml-2">
                      Completed
                    </span>
                  </Link>
                ))}

                {attemptedQuizEntries.slice(-2).map(({ lesson, record }) => (
                  <Link
                    key={`quiz-${lesson.id}`}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}&tab=quiz`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0D181D] hover:bg-[#1A2D34] border border-[#315F83]/45 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#E8EFF1] truncate">
                        Quiz: {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#82939A]">
                        Best {record.bestScore} / {record.bestTotal} ({record.attemptsCount} runs)
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#4FA7BD] tabular-nums ml-2">
                      {record.bestAccuracy}%
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* E2. Coin Wallet & Immutable Reward Ledger */}
        <section className="app-card rounded-2xl border-[#D9A66C]/24 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#293A48]">
            <div className="flex items-center gap-2">
              <History size={16} className="text-[#D9A66C]" />
              <h3 className="font-display font-bold text-sm sm:text-base text-[#E8EEF2]">
                Coin Wallet &amp; Transaction History
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9A66C]/35 bg-[#D9A66C]/10 px-3 py-1 text-xs font-mono font-semibold text-[#D9A66C]">
              <Coins size={12} className="text-[#D9A66C]" />
              {coinBalance} Coins Earned ({questSummary.stagesCompleted}/{questSummary.totalStages} Quests Cleared)
            </span>
          </div>

          {coinTransactions.length === 0 ? (
            <p className="text-xs text-[#82919D]">
              Clear Knowledge Quest stages or complete full curriculum units to earn unique, non-duplicable Coin rewards logged here.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {coinTransactions.slice(0, 10).map((tx) => (
                <div
                  key={tx.txId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#293A48] bg-[#0C151D] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-[#E8EEF2] truncate">{tx.reason}</div>
                    <div className="text-[10.5px] font-mono text-[#82919D]">
                      {new Date(tx.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-[#D9A66C] shrink-0">
                    +{tx.amount} Coins
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* F. Bookmarks & Milestones */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="app-card rounded-2xl border-[#D9A66C]/22 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#293A48]">
              <div className="flex items-center gap-2">
                <Bookmark size={16} className="text-[#D9A66C]" />
                <h3 className="font-display font-bold text-sm text-[#E8EEF2]">Bookmarked Lessons</h3>
              </div>
              <span className="text-[11px] font-mono text-[#82919D] tabular-nums">
                {bookmarkedItems.length} Saved
              </span>
            </div>

            {bookmarkedItems.length === 0 ? (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#182735] border border-[#293A48] flex items-center justify-center text-[#D9A66C]/80">
                  <Bookmark size={17} />
                </div>
                <p className="text-xs text-[#E8EEF2] font-medium">No Bookmarked Lessons</p>
                <p className="text-[11px] text-[#82919D] max-w-xs leading-relaxed">
                  Bookmark any lesson inside the Operating Systems curriculum sidebar to revisit it quickly.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {bookmarkedItems.map(({ lesson, unit }) => (
                  <Link
                    key={lesson.id}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0C151D] hover:bg-[#182735] border border-[#293A48] hover:border-[#D9A66C]/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#E8EEF2] truncate">
                        {lesson.lessonNumber}. {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#82919D]">{unit.title}</div>
                    </div>
                    <ArrowRight size={13} className="text-[#D9A66C] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="app-card rounded-2xl border-[#5368AA]/34 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#293A48]">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-[#8E9FE0]" />
                <h3 className="font-display font-bold text-sm text-[#E8EEF2]">Learning Milestones</h3>
              </div>
              <span className="text-[11px] font-mono text-[#82919D] tabular-nums">
                {unlockedMilestonesCount} / {milestones.length} Earned
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {milestones.map((ms) => (
                <div
                  key={ms.id}
                  className={`p-3.5 rounded-xl border transition-colors ${
                    ms.unlocked
                      ? 'bg-[#182735] border-[#78AE8D]/45'
                      : 'bg-[#0C151D] border-[#293A48]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-display font-semibold ${ms.unlocked ? 'text-[#E8EEF2]' : 'text-[#AEBBC5]'}`}>
                      {ms.title}
                    </span>
                    <CheckCircle2
                      size={14}
                      className={ms.unlocked ? 'text-[#78AE8D]' : 'text-[#647482]'}
                    />
                  </div>
                  <p className="text-[11px] text-[#82919D] mt-1">{ms.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </StudentLayout>
  );
}
