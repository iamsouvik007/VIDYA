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
        <section className="app-elevated rounded-2xl border border-[#334155] px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#60A5FA] font-semibold">
              <Sparkles size={13} className="text-[#8B5CF6]" />
              <span>Student Overview · CS-301 Workspace Active</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9] tracking-tight">
              Welcome back.
            </h1>
            <p className="text-sm text-[#94A3B8] max-w-2xl leading-relaxed">
              Your learning journey is progressing. Jump back into Operating Systems or review recent activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to={`/learn/operating-systems?lesson=${encodeURIComponent(activeLesson.id)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F8FAFC] font-display font-bold text-xs tracking-wide transition-colors"
            >
              <span>Continue Learning</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#111827] hover:bg-[#1E293B] text-[#F1F5F9] border border-[#273449] hover:border-[#22D3EE]/45 text-xs font-display font-semibold transition-colors"
            >
              <BookOpen size={14} className="text-[#22D3EE]" />
              <span>Subject Library</span>
            </Link>
          </div>
        </section>

        {/* B. Multi-Accent Learning Statistics Row */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="app-card app-card-interactive rounded-xl border-[#2563EB]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Overall Progress</span>
              <span className="w-7 h-7 rounded-lg bg-[#2563EB]/14 border border-[#2563EB]/32 flex items-center justify-center shrink-0">
                <TrendingUp size={14} className="text-[#60A5FA]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#F1F5F9] tabular-nums">
              {overallProgressPct}%
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#080B14] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500"
                style={{ width: `${overallProgressPct}%` }}
              />
            </div>
          </div>

          <div className="app-card app-card-interactive rounded-xl border-[#34D399]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Completed</span>
              <span className="w-7 h-7 rounded-lg bg-[#34D399]/14 border border-[#34D399]/32 flex items-center justify-center shrink-0">
                <CheckCircle2 size={14} className="text-[#34D399]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#F1F5F9] tabular-nums">
              {completedCount} <span className="text-sm font-mono font-normal text-[#64748B]">/ {totalLessons}</span>
            </div>
            <div className="text-[11px] font-mono text-[#64748B]">Operating Systems</div>
          </div>

          <div className="app-card app-card-interactive rounded-xl border-[#F59E0B]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Study Streak</span>
              <span className="w-7 h-7 rounded-lg bg-[#F59E0B]/14 border border-[#F59E0B]/32 flex items-center justify-center shrink-0">
                <Flame size={14} className="text-[#F59E0B]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#F1F5F9] tabular-nums">
              {streakDays} <span className="text-sm font-mono font-normal text-[#64748B]">day{streakDays === 1 ? '' : 's'}</span>
            </div>
            <div className="text-[11px] font-mono text-[#64748B]">
              {revisedCount} lesson{revisedCount === 1 ? '' : 's'} revised
            </div>
          </div>

          <div className="app-card app-card-interactive rounded-xl border-[#22D3EE]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Quiz Accuracy</span>
              <span className="w-7 h-7 rounded-lg bg-[#22D3EE]/14 border border-[#22D3EE]/32 flex items-center justify-center shrink-0">
                <Target size={14} className="text-[#22D3EE]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#F1F5F9] tabular-nums">
              {averageQuizAccuracy !== null ? `${averageQuizAccuracy}%` : '—'}
            </div>
            <div className="text-[11px] font-mono text-[#64748B]">
              {attemptedQuizEntries.length} quiz attempt{attemptedQuizEntries.length === 1 ? '' : 's'}
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 app-card app-card-interactive rounded-xl border-[#8B5CF6]/28 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">XP &amp; Coin Wallet</span>
              <span className="w-7 h-7 rounded-lg bg-[#8B5CF6]/14 border border-[#8B5CF6]/32 flex items-center justify-center shrink-0">
                <Coins size={14} className="text-[#F59E0B]" />
              </span>
            </div>
            <div className="font-display text-[26px] leading-none font-bold text-[#F1F5F9] tabular-nums">
              {coinBalance} <span className="text-xs font-mono font-normal text-[#F59E0B]">Coins</span>
            </div>
            <div className="text-[11px] font-mono text-[#64748B] tabular-nums">
              <span className="text-[#8B5CF6]">{xpPoints} XP</span> · {questSummary.starsEarned}/{questSummary.totalStars} ★ · {estimatedMinutesStudied}m
            </div>
          </div>
        </section>

        {/* Honest local persistence notice */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#0B1120] border border-[#273449] text-xs text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <Info size={14} className="text-[#22D3EE] shrink-0" />
            <span>
              Progress metrics reflect genuine study actions stored locally in this browser (no cloud backend persistence service configured yet).
            </span>
          </div>
          {(completedCount > 0 || attemptedQuizEntries.length > 0 || bookmarkedItems.length > 0) && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#64748B] hover:text-[#F1F5F9] transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Reset Local Progress</span>
            </button>
          )}
        </div>

        {/* C. Continue Learning Card + Recommended Next */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 app-elevated rounded-2xl border border-[#2563EB]/40 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#2563EB]/14 border border-[#2563EB]/32 text-[11px] font-mono font-semibold text-[#60A5FA]">
                  <Cpu size={12} />
                  <span>CONTINUE LEARNING · CS-301</span>
                </span>
                <span className="text-xs font-mono text-[#94A3B8]">{activeModule.unitNumber}</span>
              </div>

              <div>
                <div className="text-xs font-mono text-[#60A5FA]">Operating Systems</div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-[#F1F5F9] mt-1">
                  Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                </h2>
                <p className="text-xs text-[#94A3B8] mt-1">{activeModule.title}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#64748B]">
                    Status:{' '}
                    <strong className="text-[#F1F5F9] font-semibold">
                      {state.completedLessonIds.includes(activeLesson.id)
                        ? 'Completed'
                        : state.lastLessonId === activeLesson.id
                          ? 'In Progress'
                          : 'Ready to Begin'}
                    </strong>
                  </span>
                  <span className="text-[#60A5FA] font-semibold tabular-nums">{activeLessonPct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#080B14] overflow-hidden border border-[#273449]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500"
                    style={{ width: `${activeLessonPct}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] font-mono text-[#64748B]">
                  ~{activeLesson.estimatedMinutes} min read · Notes, Quiz &amp; Revision
                </span>
                <Link
                  to={`/learn/operating-systems?lesson=${encodeURIComponent(activeLesson.id)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] text-[#F8FAFC] font-display font-bold text-xs uppercase tracking-wide transition-colors"
                >
                  <span>Resume Learning</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 app-card rounded-2xl border border-[#8B5CF6]/28 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#8B5CF6] flex items-center gap-1.5">
                  <Compass size={13} />
                  <span>Recommended Next</span>
                </span>
                <span className="text-[11px] font-mono text-[#64748B]">
                  Lesson {nextRecommendedLesson.lessonNumber}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-[#F1F5F9]">
                {nextRecommendedLesson.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {nextRecommendedLesson.coreConcepts.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-md bg-[#172033] border border-[#273449] text-[11px] font-mono text-[#94A3B8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {allMissedTopics.length > 0 ? (
              <div className="p-3.5 rounded-xl bg-[#1B1A20] border border-[#F59E0B]/35 space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#F59E0B] font-semibold">
                  Improvement Focus From Quizzes
                </span>
                <p className="text-xs text-[#F1F5F9]">{allMissedTopics.join(' · ')}</p>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#0B1120] border border-[#273449] text-xs text-[#94A3B8]">
                Complete a lesson quiz to unlock targeted topic recommendations.
              </div>
            )}

            <Link
              to={`/learn/operating-systems?lesson=${encodeURIComponent(nextRecommendedLesson.id)}`}
              className="w-full py-2.5 rounded-lg bg-[#17162B] hover:bg-[#22203E] text-[#A78BFA] border border-[#8B5CF6]/38 hover:border-[#8B5CF6]/60 font-display font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5"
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
            <div className="flex items-center justify-between pb-3 border-b border-[#273449]">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-[#3B82F6]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#F1F5F9]">
                  Operating Systems Curriculum Progress (MAKAUT 6 Units)
                </h3>
              </div>
              <span className="text-xs font-mono text-[#60A5FA] font-medium tabular-nums">
                {completedCount} / {totalLessons} Lessons
              </span>
            </div>

            <div className="space-y-3">
              {unitProgress.map((mod) => (
                <div key={mod.unitId} className="p-3.5 rounded-xl bg-[#0F172A] border border-[#273449] space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-display font-semibold text-[#F1F5F9]">
                      <span className="font-mono text-[#3B82F6] mr-2">{mod.unitNumber}</span>
                      {mod.title}
                    </span>
                    <span className="font-mono text-[#94A3B8] tabular-nums shrink-0">
                      {mod.completedCount} / {mod.totalCount} ({mod.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#080B14] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#3B82F6] transition-all duration-500"
                      style={{ width: `${mod.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 app-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#273449]">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#3B82F6]" />
                <h3 className="font-display font-bold text-sm sm:text-base text-[#F1F5F9]">
                  Recent Completions &amp; Quizzes
                </h3>
              </div>
              <span className="text-[11px] font-mono text-[#64748B]">Latest</span>
            </div>

            {recentCompleted.length === 0 && attemptedQuizEntries.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-xs font-medium text-[#F1F5F9]">No completed lessons yet</p>
                <p className="text-[11px] text-[#64748B] max-w-xs mx-auto leading-relaxed">
                  Mark lessons complete inside Operating Systems or take a topic quiz to populate your completion history.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {recentCompleted.map(({ lesson, unit }) => (
                  <Link
                    key={lesson.id}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0F172A] hover:bg-[#1A2D34] border border-[#2563EB]/28 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F1F5F9] truncate">
                        {lesson.lessonNumber}. {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#64748B]">{unit.unitNumber}</div>
                    </div>
                    <span className="text-[10px] font-mono text-[#60A5FA] font-medium shrink-0 ml-2">
                      Completed
                    </span>
                  </Link>
                ))}

                {attemptedQuizEntries.slice(-2).map(({ lesson, record }) => (
                  <Link
                    key={`quiz-${lesson.id}`}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}&tab=quiz`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0F172A] hover:bg-[#1A2D34] border border-[#3B82F6]/45 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F1F5F9] truncate">
                        Quiz: {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#64748B]">
                        Best {record.bestScore} / {record.bestTotal} ({record.attemptsCount} runs)
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#22D3EE] tabular-nums ml-2">
                      {record.bestAccuracy}%
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* E2. Coin Wallet & Immutable Reward Ledger */}
        <section className="app-card rounded-2xl border-[#F59E0B]/24 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#273449]">
            <div className="flex items-center gap-2">
              <History size={16} className="text-[#F59E0B]" />
              <h3 className="font-display font-bold text-sm sm:text-base text-[#F1F5F9]">
                Coin Wallet &amp; Transaction History
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3 py-1 text-xs font-mono font-semibold text-[#F59E0B]">
              <Coins size={12} className="text-[#F59E0B]" />
              {coinBalance} Coins Earned ({questSummary.stagesCompleted}/{questSummary.totalStages} Quests Cleared)
            </span>
          </div>

          {coinTransactions.length === 0 ? (
            <p className="text-xs text-[#64748B]">
              Clear Knowledge Quest stages or complete full curriculum units to earn unique, non-duplicable Coin rewards logged here.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {coinTransactions.slice(0, 10).map((tx) => (
                <div
                  key={tx.txId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#273449] bg-[#0B1120] px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-[#F1F5F9] truncate">{tx.reason}</div>
                    <div className="text-[10.5px] font-mono text-[#64748B]">
                      {new Date(tx.timestamp).toLocaleString()}
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-[#F59E0B] shrink-0">
                    +{tx.amount} Coins
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* F. Bookmarks & Milestones */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="app-card rounded-2xl border-[#F59E0B]/22 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#273449]">
              <div className="flex items-center gap-2">
                <Bookmark size={16} className="text-[#F59E0B]" />
                <h3 className="font-display font-bold text-sm text-[#F1F5F9]">Bookmarked Lessons</h3>
              </div>
              <span className="text-[11px] font-mono text-[#64748B] tabular-nums">
                {bookmarkedItems.length} Saved
              </span>
            </div>

            {bookmarkedItems.length === 0 ? (
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#172033] border border-[#273449] flex items-center justify-center text-[#F59E0B]/80">
                  <Bookmark size={17} />
                </div>
                <p className="text-xs text-[#F1F5F9] font-medium">No Bookmarked Lessons</p>
                <p className="text-[11px] text-[#64748B] max-w-xs leading-relaxed">
                  Bookmark any lesson inside the Operating Systems curriculum sidebar to revisit it quickly.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {bookmarkedItems.map(({ lesson, unit }) => (
                  <Link
                    key={lesson.id}
                    to={`/learn/operating-systems?lesson=${encodeURIComponent(lesson.id)}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#0B1120] hover:bg-[#172033] border border-[#273449] hover:border-[#F59E0B]/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F1F5F9] truncate">
                        {lesson.lessonNumber}. {lesson.title}
                      </div>
                      <div className="text-[10px] font-mono text-[#64748B]">{unit.title}</div>
                    </div>
                    <ArrowRight size={13} className="text-[#F59E0B] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="app-card rounded-2xl border-[#6366F1]/34 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#273449]">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-[#818CF8]" />
                <h3 className="font-display font-bold text-sm text-[#F1F5F9]">Learning Milestones</h3>
              </div>
              <span className="text-[11px] font-mono text-[#64748B] tabular-nums">
                {unlockedMilestonesCount} / {milestones.length} Earned
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {milestones.map((ms) => (
                <div
                  key={ms.id}
                  className={`p-3.5 rounded-xl border transition-colors ${ms.unlocked
                    ? 'bg-[#172033] border-[#34D399]/45'
                    : 'bg-[#0B1120] border-[#273449]'
                    }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-display font-semibold ${ms.unlocked ? 'text-[#F1F5F9]' : 'text-[#94A3B8]'}`}>
                      {ms.title}
                    </span>
                    <CheckCircle2
                      size={14}
                      className={ms.unlocked ? 'text-[#34D399]' : 'text-[#475569]'}
                    />
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-1">{ms.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </StudentLayout>
  );
}
