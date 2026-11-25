import { useState, useEffect, useCallback } from 'react';
import { ALL_OS_LESSONS, OS_CURRICULUM } from '../data/osCurriculum';

export interface QuizAttemptRecord {
  score: number;
  total: number;
  accuracy: number;
  missedTopics: string[];
  attemptedAt: string;
}

export interface QuestStageProgress {
  bestAccuracy: number;
  stars: 0 | 1 | 2 | 3;
  attempts: number;
  passed: boolean;
  xpAwarded: number;
  lastMissedTopics: string[];
  lastCompletedAt: string;
}

export interface LearningProgressState {
  activeLessonId: string;
  openedLessonIds: string[];
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  revisionStatus: Record<string, 'revised' | 'needs-review'>;
  lessonScrollProgress: Record<string, number>;
  quizAttempts: Record<string, QuizAttemptRecord>;
  questProgress: Record<string, QuestStageProgress>;
  activityByDate: Record<string, number>;
  lastVisitedAt: string | null;
}

const STORAGE_KEY = 'vidya_os_learning_progress_v1';

const DEFAULT_STATE: LearningProgressState = {
  activeLessonId: ALL_OS_LESSONS[0].id,
  openedLessonIds: [],
  completedLessonIds: [],
  bookmarkedLessonIds: [],
  revisionStatus: {},
  lessonScrollProgress: {},
  quizAttempts: {},
  questProgress: {},
  activityByDate: {},
  lastVisitedAt: null,
};

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function readStoredProgress(): LearningProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      openedLessonIds: Array.isArray(parsed.openedLessonIds) ? parsed.openedLessonIds : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds) ? parsed.bookmarkedLessonIds : [],
      revisionStatus: parsed.revisionStatus && typeof parsed.revisionStatus === 'object' ? parsed.revisionStatus : {},
      lessonScrollProgress:
        parsed.lessonScrollProgress && typeof parsed.lessonScrollProgress === 'object'
          ? parsed.lessonScrollProgress
          : {},
      quizAttempts:
        parsed.quizAttempts && typeof parsed.quizAttempts === 'object' ? parsed.quizAttempts : {},
      questProgress:
        parsed.questProgress && typeof parsed.questProgress === 'object' ? parsed.questProgress : {},
      activityByDate:
        parsed.activityByDate && typeof parsed.activityByDate === 'object'
          ? parsed.activityByDate
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeStoredProgress(next: LearningProgressState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('vidya-progress-updated'));
  } catch {
    // Ignore storage quota / private mode issues gracefully
  }
}

export function computeStreakDays(activityByDate: Record<string, number>): number {
  const today = new Date();
  let streak = 0;

  for (let offset = 0; offset < 365; offset++) {
    const probe = new Date(today);
    probe.setDate(today.getDate() - offset);
    const key = `${probe.getFullYear()}-${String(probe.getMonth() + 1).padStart(2, '0')}-${String(
      probe.getDate()
    ).padStart(2, '0')}`;
    const count = activityByDate[key] ?? 0;

    if (count > 0) {
      streak++;
    } else if (offset === 0) {
      // If user hasn't studied yet today, allow streak from yesterday to stay intact
      continue;
    } else {
      break;
    }
  }
  return streak;
}

export function useLearningProgress() {
  const [state, setState] = useState<LearningProgressState>(() => readStoredProgress());

  useEffect(() => {
    const sync = () => setState(readStoredProgress());
    window.addEventListener('storage', sync);
    window.addEventListener('vidya-progress-updated', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('vidya-progress-updated', sync);
    };
  }, []);

  const updateState = useCallback(
    (updater: (prev: LearningProgressState) => LearningProgressState) => {
      setState((prev) => {
        const next = updater(prev);
        writeStoredProgress(next);
        return next;
      });
    },
    []
  );

  const markLessonOpened = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        const opened = prev.openedLessonIds.includes(lessonId)
          ? prev.openedLessonIds
          : [...prev.openedLessonIds, lessonId];
        return {
          ...prev,
          activeLessonId: lessonId,
          openedLessonIds: opened,
          lastVisitedAt: new Date().toISOString(),
        };
      });
    },
    [updateState]
  );

  const updateScrollProgress = useCallback(
    (lessonId: string, pct: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(pct)));
      updateState((prev) => {
        const current = prev.lessonScrollProgress[lessonId] ?? 0;
        if (clamped <= current) return prev;
        return {
          ...prev,
          lessonScrollProgress: {
            ...prev.lessonScrollProgress,
            [lessonId]: clamped,
          },
        };
      });
    },
    [updateState]
  );

  const toggleLessonComplete = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        const already = prev.completedLessonIds.includes(lessonId);
        const today = getTodayIso();
        const completedLessonIds = already
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId];

        const activityByDate = already
          ? prev.activityByDate
          : {
              ...prev.activityByDate,
              [today]: (prev.activityByDate[today] ?? 0) + 1,
            };

        return {
          ...prev,
          completedLessonIds,
          lessonScrollProgress: already
            ? prev.lessonScrollProgress
            : { ...prev.lessonScrollProgress, [lessonId]: 100 },
          activityByDate,
        };
      });
    },
    [updateState]
  );

  const toggleBookmark = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedLessonIds.includes(lessonId);
        return {
          ...prev,
          bookmarkedLessonIds: exists
            ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
            : [...prev.bookmarkedLessonIds, lessonId],
        };
      });
    },
    [updateState]
  );

  const recordQuizAttempt = useCallback(
    (lessonId: string, score: number, total: number, missedTopics: string[]) => {
      const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
      const today = getTodayIso();
      updateState((prev) => ({
        ...prev,
        quizAttempts: {
          ...prev.quizAttempts,
          [lessonId]: {
            score,
            total,
            accuracy,
            missedTopics,
            attemptedAt: new Date().toISOString(),
          },
        },
        activityByDate: {
          ...prev.activityByDate,
          [today]: (prev.activityByDate[today] ?? 0) + 1,
        },
      }));
    },
    [updateState]
  );

  const recordQuestStageAttempt = useCallback(
    (
      stageId: string,
      accuracy: number,
      stars: 0 | 1 | 2 | 3,
      passed: boolean,
      stageXpReward: number,
      missedTopics: string[]
    ) => {
      const today = getTodayIso();
      updateState((prev) => {
        const existing = prev.questProgress[stageId];
        const nextBestAccuracy = Math.max(existing?.bestAccuracy ?? 0, accuracy);
        const nextStars = Math.max(existing?.stars ?? 0, stars) as 0 | 1 | 2 | 3;
        const nextPassed = Boolean(existing?.passed || passed);
        // Replay protection: never award completion XP more than once per stage
        const nextXpAwarded = existing?.xpAwarded
          ? existing.xpAwarded
          : passed
          ? stageXpReward
          : 0;

        return {
          ...prev,
          questProgress: {
            ...prev.questProgress,
            [stageId]: {
              bestAccuracy: nextBestAccuracy,
              stars: nextStars,
              attempts: (existing?.attempts ?? 0) + 1,
              passed: nextPassed,
              xpAwarded: nextXpAwarded,
              lastMissedTopics: missedTopics,
              lastCompletedAt: new Date().toISOString(),
            },
          },
          activityByDate: {
            ...prev.activityByDate,
            [today]: (prev.activityByDate[today] ?? 0) + 1,
          },
        };
      });
    },
    [updateState]
  );

  const setRevisionState = useCallback(
    (lessonId: string, status: 'revised' | 'needs-review' | null) => {
      const today = getTodayIso();
      updateState((prev) => {
        const nextRev = { ...prev.revisionStatus };
        if (status === null) {
          delete nextRev[lessonId];
        } else {
          nextRev[lessonId] = status;
        }
        return {
          ...prev,
          revisionStatus: nextRev,
          activityByDate:
            status === 'revised'
              ? {
                  ...prev.activityByDate,
                  [today]: (prev.activityByDate[today] ?? 0) + 1,
                }
              : prev.activityByDate,
        };
      });
    },
    [updateState]
  );

  const resetProgress = useCallback(() => {
    writeStoredProgress(DEFAULT_STATE);
    setState(DEFAULT_STATE);
  }, []);

  const totalLessons = ALL_OS_LESSONS.length;
  const completedCount = state.completedLessonIds.filter((id) =>
    ALL_OS_LESSONS.some((l) => l.id === id)
  ).length;
  const overallProgressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const quizValues = Object.values(state.quizAttempts);
  const averageQuizAccuracy =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((sum, item) => sum + item.accuracy, 0) / quizValues.length)
      : null;

  const revisedCount = Object.values(state.revisionStatus).filter((v) => v === 'revised').length;
  const streakDays = computeStreakDays(state.activityByDate);

  const moduleProgress = OS_CURRICULUM.modules.map((mod) => {
    const done = mod.lessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
    return {
      id: mod.id,
      moduleNumber: mod.moduleNumber,
      title: mod.title,
      completed: done,
      total: mod.lessons.length,
      pct: mod.lessons.length > 0 ? Math.round((done / mod.lessons.length) * 100) : 0,
    };
  });

  const estimatedMinutesStudied = ALL_OS_LESSONS.reduce((sum, lesson) => {
    if (state.completedLessonIds.includes(lesson.id)) {
      return sum + lesson.estimatedMinutes;
    }
    const pct = state.lessonScrollProgress[lesson.id] ?? 0;
    return sum + Math.round((lesson.estimatedMinutes * pct) / 100);
  }, 0);

  const questXpEarned = Object.values(state.questProgress).reduce(
    (sum, item) => sum + item.xpAwarded,
    0
  );
  const xpPoints = completedCount * 25 + quizValues.length * 15 + revisedCount * 10 + questXpEarned;

  return {
    progress: state,
    totalLessons,
    completedCount,
    overallProgressPct,
    averageQuizAccuracy,
    revisedCount,
    streakDays,
    moduleProgress,
    estimatedMinutesStudied,
    questXpEarned,
    xpPoints,
    markLessonOpened,
    updateScrollProgress,
    toggleLessonComplete,
    toggleBookmark,
    recordQuizAttempt,
    recordQuestStageAttempt,
    setRevisionState,
    resetProgress,
  };
}
