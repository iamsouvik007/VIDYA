import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_OS_LESSONS,
  OS_COURSE,
} from '../content/operating-systems/course';
import { evaluateTotalQuestStats } from '../content/operating-systems/knowledgeQuest';
import type { OSLessonMeta, PersonalNote, PYQStudyStatus } from '../content/operating-systems/types';

export const PROGRESS_STORAGE_KEY_V2 = 'vidya_os_learning_progress_v2';
export const LEGACY_PROGRESS_STORAGE_KEY_V1 = 'vidya_os_learning_progress_v1';
export const LEGACY_PROGRESS_BACKUP_KEY_V1 = 'vidya_os_learning_progress_v1_backup';
export const NOTES_STORAGE_KEY = 'vidya_os_personal_notes_v1';
const CHANGE_EVENT = 'vidya_os_learning_progress_updated';

export interface QuizAttempt {
  attemptId: string;
  lessonId: string;
  score: number;
  total: number;
  accuracy: number;
  difficultyFilter: string;
  missedQuestionIds: string[];
  timestamp: string;
}

export interface LessonQuizRecord {
  bestScore: number;
  bestTotal: number;
  bestAccuracy: number;
  attemptsCount: number;
  lastAttemptAt: string;
}

export interface FlashcardReviewState {
  status: 'known' | 'needs-revision';
  reviewCount: number;
  lastReviewedAt: string;
  nextReviewAt: string;
}

export interface QuestStageProgress {
  stageId: string;
  bestAccuracy: number;
  stars: 0 | 1 | 2 | 3;
  attempts: number;
  passed: boolean;
  xpAwarded: boolean;
  coinsAwarded: boolean;
  missedTopics: string[];
  lastAttemptAt: string;
}

export type CoinTransactionCategory =
  | 'quest-stage'
  | 'unit-completion'
  | 'lesson-milestone';

export interface CoinTransaction {
  txId: string;
  sourceId: string;
  amount: number;
  category: CoinTransactionCategory;
  reason: string;
  timestamp: string;
}

export interface DailyActivityRecord {
  lessonsCompleted: number;
  quizzesCompleted: number;
  minutesStudied: number;
}

export interface LessonReadingProgress {
  scrollPct: number;
  bookPage: number;
  highestBookPage: number;
  totalBookPages: number;
  lastMode?: 'scroll' | 'book';
}

export interface LearningProgressStateV2 {
  schemaVersion: 2;
  migratedFromV1: boolean;
  lastLessonId: string | null;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  revisedLessonIds: string[];
  quickCheckResolvedIds: string[];
  studiedQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  pyqStatuses: Record<string, PYQStudyStatus>;
  readingProgress: Record<string, LessonReadingProgress>;
  quizHistory: QuizAttempt[];
  quizScores: Record<string, LessonQuizRecord>;
  flashcardReviews: Record<string, FlashcardReviewState>;
  questProgress: Record<string, QuestStageProgress>;
  coinBalance: number;
  coinTransactions: CoinTransaction[];
  dailyActivity: Record<string, DailyActivityRecord>;
  totalMinutesStudied: number;
  updatedAt: string;
}

const VALID_LESSON_ID_SET = new Set(ALL_OS_LESSONS.map((l) => l.id));

function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createInitialProgressStateV2(migratedFromV1 = false): LearningProgressStateV2 {
  return {
    schemaVersion: 2,
    migratedFromV1,
    lastLessonId: null,
    completedLessonIds: [],
    bookmarkedLessonIds: [],
    revisedLessonIds: [],
    quickCheckResolvedIds: [],
    studiedQuestionIds: [],
    bookmarkedQuestionIds: [],
    pyqStatuses: {},
    readingProgress: {},
    quizHistory: [],
    quizScores: {},
    flashcardReviews: {},
    questProgress: {},
    coinBalance: 0,
    coinTransactions: [],
    dailyActivity: {},
    totalMinutesStudied: 0,
    updatedAt: '',
  };
}

/**
 * Safely migrates legacy `v1` records without falsely mapping retired 20-lesson IDs
 * onto new 56-lesson MAKAUT IDs. Only valid activity telemetry & valid IDs carry over.
 */
export function migrateV1ToV2(v1Raw: unknown): LearningProgressStateV2 {
  const fresh = createInitialProgressStateV2(true);
  if (!v1Raw || typeof v1Raw !== 'object') return fresh;
  const legacy = v1Raw as Record<string, unknown>;

  const filterValidIds = (arr: unknown): string[] =>
    Array.isArray(arr)
      ? arr.filter((id): id is string => typeof id === 'string' && VALID_LESSON_ID_SET.has(id))
      : [];

  fresh.completedLessonIds = filterValidIds(legacy.completedLessonIds);
  fresh.bookmarkedLessonIds = filterValidIds(legacy.bookmarkedLessonIds);
  fresh.revisedLessonIds = filterValidIds(legacy.revisedLessonIds);
  if (typeof legacy.lastLessonId === 'string' && VALID_LESSON_ID_SET.has(legacy.lastLessonId)) {
    fresh.lastLessonId = legacy.lastLessonId;
  }

  if (legacy.dailyActivity && typeof legacy.dailyActivity === 'object') {
    const cleanedActivity: Record<string, DailyActivityRecord> = {};
    for (const [k, v] of Object.entries(legacy.dailyActivity as Record<string, unknown>)) {
      if (v && typeof v === 'object') {
        const rec = v as Partial<DailyActivityRecord>;
        cleanedActivity[k] = {
          lessonsCompleted: Number(rec.lessonsCompleted) || 0,
          quizzesCompleted: Number(rec.quizzesCompleted) || 0,
          minutesStudied: Number(rec.minutesStudied) || 0,
        };
      }
    }
    fresh.dailyActivity = cleanedActivity;
  }

  if (typeof legacy.totalMinutesStudied === 'number' && Number.isFinite(legacy.totalMinutesStudied)) {
    fresh.totalMinutesStudied = Math.max(0, legacy.totalMinutesStudied);
  }

  fresh.updatedAt =
    typeof legacy.updatedAt === 'string' ? legacy.updatedAt : new Date().toISOString();
  return fresh;
}

/**
 * Pure immutable coin ledger append preventing duplicate rewards for the same `sourceId`.
 */
export function appendCoinTransactionSafely(
  state: LearningProgressStateV2,
  entry: {
    sourceId: string;
    amount: number;
    category: CoinTransactionCategory;
    reason: string;
    timestamp?: string;
  }
): LearningProgressStateV2 {
  if (entry.amount <= 0) return state;
  const alreadyAwarded = state.coinTransactions.some((tx) => tx.sourceId === entry.sourceId);
  if (alreadyAwarded) {
    return state;
  }

  const ts = entry.timestamp ?? new Date().toISOString();
  const tx: CoinTransaction = {
    txId: `ctx-${state.coinTransactions.length + 1}-${entry.sourceId}`,
    sourceId: entry.sourceId,
    amount: Math.floor(entry.amount),
    category: entry.category,
    reason: entry.reason,
    timestamp: ts,
  };

  const nextTransactions = [tx, ...state.coinTransactions];
  const nextBalance = nextTransactions.reduce((sum, item) => sum + item.amount, 0);

  return {
    ...state,
    coinBalance: nextBalance,
    coinTransactions: nextTransactions,
    updatedAt: ts,
  };
}

function readProgressState(): LearningProgressStateV2 {
  if (typeof window === 'undefined') return createInitialProgressStateV2(false);

  try {
    const rawV2 = window.localStorage.getItem(PROGRESS_STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<LearningProgressStateV2>;
      const base = createInitialProgressStateV2(Boolean(parsed.migratedFromV1));
      const txs = Array.isArray(parsed.coinTransactions) ? parsed.coinTransactions : [];
      const verifiedBalance = txs.reduce((s, tx) => s + (Number(tx.amount) || 0), 0);

      return {
        ...base,
        ...parsed,
        schemaVersion: 2,
        completedLessonIds: Array.isArray(parsed.completedLessonIds)
          ? parsed.completedLessonIds.filter((id) => VALID_LESSON_ID_SET.has(id))
          : [],
        bookmarkedLessonIds: Array.isArray(parsed.bookmarkedLessonIds)
          ? parsed.bookmarkedLessonIds.filter((id) => VALID_LESSON_ID_SET.has(id))
          : [],
        revisedLessonIds: Array.isArray(parsed.revisedLessonIds)
          ? parsed.revisedLessonIds.filter((id) => VALID_LESSON_ID_SET.has(id))
          : [],
        quickCheckResolvedIds: Array.isArray(parsed.quickCheckResolvedIds)
          ? parsed.quickCheckResolvedIds
          : [],
        studiedQuestionIds: Array.isArray(parsed.studiedQuestionIds)
          ? parsed.studiedQuestionIds
          : [],
        bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
          ? parsed.bookmarkedQuestionIds
          : [],
        pyqStatuses:
          parsed.pyqStatuses && typeof parsed.pyqStatuses === 'object'
            ? parsed.pyqStatuses
            : {},
        readingProgress:
          parsed.readingProgress && typeof parsed.readingProgress === 'object'
            ? parsed.readingProgress
            : {},
        quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
        quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
        flashcardReviews:
          parsed.flashcardReviews && typeof parsed.flashcardReviews === 'object'
            ? parsed.flashcardReviews
            : {},
        questProgress:
          parsed.questProgress && typeof parsed.questProgress === 'object'
            ? parsed.questProgress
            : {},
        coinTransactions: txs,
        coinBalance: verifiedBalance,
        dailyActivity:
          parsed.dailyActivity && typeof parsed.dailyActivity === 'object'
            ? parsed.dailyActivity
            : {},
      };
    }

    const rawV1 = window.localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY_V1);
    if (rawV1) {
      window.localStorage.setItem(LEGACY_PROGRESS_BACKUP_KEY_V1, rawV1);
      const migrated = migrateV1ToV2(JSON.parse(rawV1));
      window.localStorage.setItem(PROGRESS_STORAGE_KEY_V2, JSON.stringify(migrated));
      return migrated;
    }
  } catch {
    return createInitialProgressStateV2(false);
  }

  return createInitialProgressStateV2(false);
}

function writeProgressState(next: LearningProgressStateV2) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY_V2, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  } catch {
    // ignore storage quota failures cleanly
  }
}

export function computeStreakDays(dailyActivity: Record<string, DailyActivityRecord>): number {
  let streak = 0;
  const cursor = new Date();
  const todayKey = getLocalDateKey(cursor);

  const hasActivityOn = (key: string) => {
    const rec = dailyActivity[key];
    return Boolean(
      rec && (rec.lessonsCompleted > 0 || rec.quizzesCompleted > 0 || rec.minutesStudied > 0)
    );
  };

  if (!hasActivityOn(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  for (let i = 0; i < 365; i++) {
    const key = getLocalDateKey(cursor);
    if (hasActivityOn(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export interface UnitProgressSummary {
  unitId: string;
  unitNumber: string;
  title: string;
  completedCount: number;
  totalCount: number;
  percent: number;
}

export function useLearningProgress() {
  const [state, setState] = useState<LearningProgressStateV2>(() => readProgressState());

  useEffect(() => {
    const onExternalUpdate = () => setState(readProgressState());
    window.addEventListener('storage', onExternalUpdate);
    window.addEventListener(CHANGE_EVENT, onExternalUpdate);
    return () => {
      window.removeEventListener('storage', onExternalUpdate);
      window.removeEventListener(CHANGE_EVENT, onExternalUpdate);
    };
  }, []);

  const updateState = useCallback(
    (updater: (prev: LearningProgressStateV2) => LearningProgressStateV2) => {
      const current = readProgressState();
      const next = {
        ...updater(current),
        schemaVersion: 2 as const,
        updatedAt: new Date().toISOString(),
      };
      writeProgressState(next);
      setState(next);
      return next;
    },
    []
  );

  const touchLesson = useCallback(
    (lessonId: string) => {
      if (!VALID_LESSON_ID_SET.has(lessonId)) return;
      updateState((prev) => ({
        ...prev,
        lastLessonId: lessonId,
      }));
    },
    [updateState]
  );

  const toggleComplete = useCallback(
    (lesson: OSLessonMeta) => {
      updateState((prev) => {
        const exists = prev.completedLessonIds.includes(lesson.id);
        const completedLessonIds = exists
          ? prev.completedLessonIds.filter((id) => id !== lesson.id)
          : [...prev.completedLessonIds, lesson.id];

        const todayKey = getLocalDateKey();
        const prevDay = prev.dailyActivity[todayKey] ?? {
          lessonsCompleted: 0,
          quizzesCompleted: 0,
          minutesStudied: 0,
        };

        let nextState: LearningProgressStateV2 = {
          ...prev,
          lastLessonId: lesson.id,
          completedLessonIds,
          totalMinutesStudied: !exists
            ? prev.totalMinutesStudied + lesson.estimatedMinutes
            : Math.max(0, prev.totalMinutesStudied - lesson.estimatedMinutes),
          dailyActivity: {
            ...prev.dailyActivity,
            [todayKey]: !exists
              ? {
                  ...prevDay,
                  lessonsCompleted: prevDay.lessonsCompleted + 1,
                  minutesStudied: prevDay.minutesStudied + lesson.estimatedMinutes,
                }
              : prevDay,
          },
        };

        // Award unit completion bonus coins once if the entire unit just hit 100%
        if (!exists) {
          const unit = OS_COURSE.units.find((u) => u.id === lesson.unitId);
          if (unit && unit.lessons.every((l) => completedLessonIds.includes(l.id))) {
            nextState = appendCoinTransactionSafely(nextState, {
              sourceId: `unit-complete-${unit.id}`,
              amount: 40,
              category: 'unit-completion',
              reason: `Completed all ${unit.lessons.length} lessons in ${unit.unitNumber}: ${unit.title}`,
            });
          }
        }

        return nextState;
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

  const markRevised = useCallback(
    (lessonId: string) => {
      updateState((prev) => {
        if (prev.revisedLessonIds.includes(lessonId)) return prev;
        return {
          ...prev,
          revisedLessonIds: [...prev.revisedLessonIds, lessonId],
        };
      });
    },
    [updateState]
  );

  const markQuickCheckResolved = useCallback(
    (checkId: string) => {
      updateState((prev) => {
        if (prev.quickCheckResolvedIds.includes(checkId)) return prev;
        return {
          ...prev,
          quickCheckResolvedIds: [...prev.quickCheckResolvedIds, checkId],
        };
      });
    },
    [updateState]
  );

  const toggleExamQuestionStudied = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.studiedQuestionIds.includes(questionId);
        return {
          ...prev,
          studiedQuestionIds: exists
            ? prev.studiedQuestionIds.filter((id) => id !== questionId)
            : [...prev.studiedQuestionIds, questionId],
        };
      });
    },
    [updateState]
  );

  const toggleExamQuestionBookmarked = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.bookmarkedQuestionIds.includes(questionId);
        return {
          ...prev,
          bookmarkedQuestionIds: exists
            ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
            : [...prev.bookmarkedQuestionIds, questionId],
        };
      });
    },
    [updateState]
  );

  const setPyqStudyStatus = useCallback(
    (questionId: string, status: PYQStudyStatus) => {
      updateState((prev) => {
        const studied = new Set(prev.studiedQuestionIds);
        if (status === 'studied' || status === 'mastered') {
          studied.add(questionId);
        } else if (status === 'unsolved') {
          studied.delete(questionId);
        }
        return {
          ...prev,
          pyqStatuses: {
            ...prev.pyqStatuses,
            [questionId]: status,
          },
          studiedQuestionIds: Array.from(studied),
        };
      });
    },
    [updateState]
  );

  /**
   * Tracks scroll reading %, current book page, and highest book page reached WITHOUT
   * falsely auto-completing the lesson.
   */
  const updateLessonReadingProgress = useCallback(
    (
      lessonId: string,
      patch: {
        scrollPct?: number;
        bookPage?: number;
        totalBookPages?: number;
        lastMode?: 'scroll' | 'book';
      }
    ) => {
      updateState((prev) => {
        const existing = prev.readingProgress[lessonId] ?? {
          scrollPct: 0,
          bookPage: 1,
          highestBookPage: 1,
          totalBookPages: 1,
          lastMode: 'scroll' as const,
        };
        const nextTotal = Math.max(
          1,
          patch.totalBookPages ?? existing.totalBookPages ?? 1
        );
        const nextBookPage = Math.max(
          1,
          Math.min(nextTotal, patch.bookPage ?? existing.bookPage ?? 1)
        );
        const nextHighestBookPage = Math.max(
          existing.highestBookPage ?? 1,
          nextBookPage
        );
        const bookRatioPct =
          nextTotal > 1 ? Math.round((nextHighestBookPage / nextTotal) * 100) : 0;
        const nextScrollPct = Math.min(
          100,
          Math.max(existing.scrollPct ?? 0, patch.scrollPct ?? 0, bookRatioPct)
        );
        const nextMode = patch.lastMode ?? existing.lastMode;

        if (
          existing.scrollPct === nextScrollPct &&
          existing.bookPage === nextBookPage &&
          existing.highestBookPage === nextHighestBookPage &&
          existing.totalBookPages === nextTotal &&
          existing.lastMode === nextMode
        ) {
          return prev;
        }

        return {
          ...prev,
          readingProgress: {
            ...prev.readingProgress,
            [lessonId]: {
              scrollPct: nextScrollPct,
              bookPage: nextBookPage,
              highestBookPage: nextHighestBookPage,
              totalBookPages: nextTotal,
              lastMode: nextMode,
            },
          },
        };
      });
    },
    [updateState]
  );

  const recordFlashcardReview = useCallback(
    (cardId: string, status: 'known' | 'needs-revision') => {
      updateState((prev) => {
        const now = new Date();
        const prior = prev.flashcardReviews[cardId];
        const reviewCount = (prior?.reviewCount ?? 0) + 1;
        // Spaced-repetition interval: known -> +3 days, needs-revision -> +4 hours
        const nextDue = new Date(
          now.getTime() +
            (status === 'known' ? Math.min(14, reviewCount * 2) * 86_400_000 : 4 * 3_600_000)
        );
        return {
          ...prev,
          flashcardReviews: {
            ...prev.flashcardReviews,
            [cardId]: {
              status,
              reviewCount,
              lastReviewedAt: now.toISOString(),
              nextReviewAt: nextDue.toISOString(),
            },
          },
        };
      });
    },
    [updateState]
  );

  const recordQuizAttempt = useCallback(
    (
      lessonId: string,
      score: number,
      total: number,
      options?: { difficultyFilter?: string; missedQuestionIds?: string[] }
    ) => {
      const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
      updateState((prev) => {
        const nowIso = new Date().toISOString();
        const todayKey = getLocalDateKey();
        const prevDay = prev.dailyActivity[todayKey] ?? {
          lessonsCompleted: 0,
          quizzesCompleted: 0,
          minutesStudied: 0,
        };
        const attempt: QuizAttempt = {
          attemptId: `qa-${prev.quizHistory.length + 1}-${Date.now()}`,
          lessonId,
          score,
          total,
          accuracy,
          difficultyFilter: options?.difficultyFilter ?? 'All',
          missedQuestionIds: options?.missedQuestionIds ?? [],
          timestamp: nowIso,
        };
        const existingBest = prev.quizScores[lessonId];
        const bestRecord: LessonQuizRecord =
          !existingBest || accuracy >= existingBest.bestAccuracy
            ? {
                bestScore: score,
                bestTotal: total,
                bestAccuracy: accuracy,
                attemptsCount: (existingBest?.attemptsCount ?? 0) + 1,
                lastAttemptAt: nowIso,
              }
            : {
                ...existingBest,
                attemptsCount: existingBest.attemptsCount + 1,
                lastAttemptAt: nowIso,
              };

        return {
          ...prev,
          quizHistory: [attempt, ...prev.quizHistory],
          quizScores: {
            ...prev.quizScores,
            [lessonId]: bestRecord,
          },
          dailyActivity: {
            ...prev.dailyActivity,
            [todayKey]: {
              ...prevDay,
              quizzesCompleted: prevDay.quizzesCompleted + 1,
              minutesStudied: prevDay.minutesStudied + 4,
            },
          },
          totalMinutesStudied: prev.totalMinutesStudied + 4,
        };
      });
    },
    [updateState]
  );

  const recordQuestStageAttempt = useCallback(
    (
      stageId: string,
      accuracy: number,
      stars: 0 | 1 | 2 | 3,
      passed: boolean,
      xpReward: number,
      missedTopics: string[],
      coinReward = 0
    ) => {
      updateState((prev) => {
        const nowIso = new Date().toISOString();
        const prior = prev.questProgress[stageId];
        const todayKey = getLocalDateKey();
        const prevDay = prev.dailyActivity[todayKey] ?? {
          lessonsCompleted: 0,
          quizzesCompleted: 0,
          minutesStudied: 0,
        };

        const alreadyClaimedXp = Boolean(prior?.xpAwarded);
        const alreadyClaimedCoins = Boolean(prior?.coinsAwarded);
        const grantXpNow = passed && !alreadyClaimedXp;
        const grantCoinsNow = passed && !alreadyClaimedCoins && coinReward > 0;

        let nextState: LearningProgressStateV2 = {
          ...prev,
          questProgress: {
            ...prev.questProgress,
            [stageId]: {
              stageId,
              bestAccuracy: Math.max(prior?.bestAccuracy ?? 0, accuracy),
              stars: Math.max(prior?.stars ?? 0, stars) as 0 | 1 | 2 | 3,
              attempts: (prior?.attempts ?? 0) + 1,
              passed: Boolean(prior?.passed) || passed,
              xpAwarded: alreadyClaimedXp || grantXpNow,
              coinsAwarded: alreadyClaimedCoins || grantCoinsNow,
              missedTopics,
              lastAttemptAt: nowIso,
            },
          },
          dailyActivity: {
            ...prev.dailyActivity,
            [todayKey]: {
              ...prevDay,
              quizzesCompleted: passed
                ? prevDay.quizzesCompleted + 1
                : prevDay.quizzesCompleted,
              minutesStudied: prevDay.minutesStudied + 5,
            },
          },
          totalMinutesStudied: prev.totalMinutesStudied + 5,
        };

        if (grantCoinsNow) {
          nextState = appendCoinTransactionSafely(nextState, {
            sourceId: `quest-stage-${stageId}`,
            amount: coinReward,
            category: 'quest-stage',
            reason: `Cleared Knowledge Quest stage (${stageId}) with ${accuracy}% accuracy (${stars}★)`,
            timestamp: nowIso,
          });
        }

        // Preserve xpReward reference cleanly
        void xpReward;
        return nextState;
      });
    },
    [updateState]
  );

  const resetProgress = useCallback(() => {
    const fresh = createInitialProgressStateV2(false);
    writeProgressState(fresh);
    setState(fresh);
  }, []);

  const totalLessons = ALL_OS_LESSONS.length;
  const completedCount = state.completedLessonIds.length;
  const overallProgressPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const quizEntries = Object.values(state.quizScores);
  const averageQuizAccuracy =
    quizEntries.length > 0
      ? Math.round(
          quizEntries.reduce((sum, entry) => sum + entry.bestAccuracy, 0) /
            quizEntries.length
        )
      : null;

  const unitProgress: UnitProgressSummary[] = useMemo(
    () =>
      OS_COURSE.units.map((unit) => {
        const total = unit.lessons.length;
        const done = unit.lessons.filter((l) =>
          state.completedLessonIds.includes(l.id)
        ).length;
        return {
          unitId: unit.id,
          unitNumber: unit.unitNumber,
          title: unit.title,
          completedCount: done,
          totalCount: total,
          percent: total > 0 ? Math.round((done / total) * 100) : 0,
        };
      }),
    [state.completedLessonIds]
  );

  const questSummary = useMemo(
    () =>
      evaluateTotalQuestStats(
        OS_COURSE.units,
        state.completedLessonIds,
        state.questProgress
      ),
    [state.completedLessonIds, state.questProgress]
  );

  const streakDays = computeStreakDays(state.dailyActivity);

  const xpPoints =
    completedCount * 50 +
    quizEntries.length * 25 +
    state.revisedLessonIds.length * 15 +
    questSummary.questXp;

  return {
    state,
    totalLessons,
    completedCount,
    overallProgressPct,
    averageQuizAccuracy,
    revisedCount: state.revisedLessonIds.length,
    streakDays,
    unitProgress,
    /** Alias for components still referring to moduleProgress */
    moduleProgress: unitProgress,
    estimatedMinutesStudied: state.totalMinutesStudied,
    xpPoints,
    coinBalance: state.coinBalance,
    coinTransactions: state.coinTransactions,
    questSummary,
    touchLesson,
    toggleComplete,
    toggleBookmark,
    markRevised,
    markQuickCheckResolved,
    toggleExamQuestionStudied,
    toggleExamQuestionBookmarked,
    setPyqStudyStatus,
    updateLessonReadingProgress,
    recordFlashcardReview,
    recordQuizAttempt,
    recordQuestStageAttempt,
    resetProgress,
  };
}

// ---------- PERSONAL NOTES REPOSITORY (LocalStorage Adapter) ----------

function readAllPersonalNotes(): PersonalNote[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PersonalNote[]) : [];
  } catch {
    return [];
  }
}

function writeAllPersonalNotes(notes: PersonalNote[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // ignore quota issues cleanly
  }
}

export function usePersonalNotes(lessonId: string, unitId: string) {
  const [allNotes, setAllNotes] = useState<PersonalNote[]>(() => readAllPersonalNotes());

  const lessonNotes = useMemo(
    () =>
      allNotes
        .filter((n) => n.lessonId === lessonId)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [allNotes, lessonId]
  );

  const upsertNote = useCallback(
    (payload: { noteId?: string; title: string; content: string }): PersonalNote => {
      const now = new Date().toISOString();
      const current = readAllPersonalNotes();
      let saved: PersonalNote | undefined;

      const updated = current.map((n) => {
        if (payload.noteId && n.noteId === payload.noteId) {
          saved = {
            ...n,
            title: payload.title.trim() || 'Untitled Note',
            content: payload.content,
            updatedAt: now,
          };
          return saved;
        }
        return n;
      });

      if (!saved) {
        saved = {
          noteId: `note-${lessonId}-${Date.now()}`,
          studentId: 'local-student',
          courseId: OS_COURSE.courseId,
          unitId,
          lessonId,
          title: payload.title.trim() || 'Study Note',
          content: payload.content,
          createdAt: now,
          updatedAt: now,
        };
        updated.unshift(saved);
      }

      writeAllPersonalNotes(updated);
      setAllNotes(updated);
      return saved;
    },
    [lessonId, unitId]
  );

  const deleteNote = useCallback((noteId: string) => {
    const filtered = readAllPersonalNotes().filter((n) => n.noteId !== noteId);
    writeAllPersonalNotes(filtered);
    setAllNotes(filtered);
  }, []);

  return {
    lessonNotes,
    allNotesCount: allNotes.length,
    upsertNote,
    deleteNote,
  };
}
