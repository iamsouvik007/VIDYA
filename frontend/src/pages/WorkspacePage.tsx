import React, { useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Trophy,
} from 'lucide-react';
import LearningWorkspaceHeader from '../components/workspace/LearningWorkspaceHeader';
import {
  LearningModeCapsule,
  type WorkspaceTab,
} from '../components/workspace/LearningModeCapsule';
import OSCurriculumSidebar from '../components/workspace/OSCurriculumSidebar';
import OSNotesRenderer from '../components/workspace/OSNotesRenderer';
import { BookModeReader } from '../components/workspace/BookModeReader';
import LessonQuizView from '../components/workspace/LessonQuizView';
import LessonRevisionView from '../components/workspace/LessonRevisionView';
import { ExamQaView } from '../components/workspace/ExamQaView';
import { MyNotesView } from '../components/workspace/MyNotesView';
import VidyaAssistantWidget from '../components/workspace/VidyaAssistantWidget';
import KnowledgeQuestPage from '../components/quest/KnowledgeQuestPage';
import {
  ALL_OS_LESSONS,
  OS_COURSE,
  findOSLessonById,
  findOSUnitById,
  loadOSLessonMarkdown,
} from '../content/operating-systems/course';
import { getQuizQuestionsForLesson } from '../content/operating-systems/quizzes';
import { getPyqsForLesson } from '../content/operating-systems/pyq';
import type { OSLessonMeta, OSUnitMeta } from '../content/operating-systems/types';
import { useLearningProgress } from '../services/learningProgress';

interface CachedNoteEntry {
  content?: string;
  error?: string;
}

function normalizeTab(raw: string | null): WorkspaceTab {
  if (raw === 'quiz' || raw === 'revision' || raw === 'qa' || raw === 'notes') {
    return raw;
  }
  return 'theory';
}

export default function WorkspacePage() {
  const { moduleId: routeQuestUnitId } = useParams<{ moduleId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    state,
    streakDays,
    touchLesson,
    toggleComplete,
    toggleBookmark,
    markRevised,
    markQuickCheckResolved,
    toggleExamQuestionBookmarked,
    setPyqStudyStatus,
    updateLessonReadingProgress,
    recordFlashcardReview,
    recordQuizAttempt,
    recordQuestStageAttempt,
  } = useLearningProgress();

  const paramLessonId = searchParams.get('lesson') || state.lastLessonId;
  const paramQuestUnitId = searchParams.get('quest') || routeQuestUnitId || null;
  const activeTab = normalizeTab(searchParams.get('tab'));

  const isQuestMode = Boolean(paramQuestUnitId);
  const activeQuestUnit = isQuestMode ? findOSUnitById(paramQuestUnitId) : null;

  const { lesson: activeLesson, unit: lessonUnit } = findOSLessonById(paramLessonId);
  const activeUnit = activeQuestUnit ?? lessonUnit;

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [bookMode, setBookMode] = useState(false);
  const [bookTooltipOpen, setBookTooltipOpen] = useState(false);

  const [mdxCache, setMdxCache] = useState<Record<string, CachedNoteEntry>>({});
  const [liveScrollByLesson, setLiveScrollByLesson] = useState<Record<string, number>>({});
  const mainScrollRef = useRef<HTMLElement>(null);
  const pointerGlowRef = useRef<HTMLDivElement>(null);
  const glowFrameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (glowFrameRef.current !== null) {
        window.cancelAnimationFrame(glowFrameRef.current);
      }
    };
  }, []);

  const handleWorkspacePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!pointerGlowRef.current || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const x = e.clientX;
    const y = e.clientY;
    if (glowFrameRef.current !== null) {
      window.cancelAnimationFrame(glowFrameRef.current);
    }
    glowFrameRef.current = window.requestAnimationFrame(() => {
      if (!pointerGlowRef.current) return;
      pointerGlowRef.current.style.setProperty('--glow-x', `${x}px`);
      pointerGlowRef.current.style.setProperty('--glow-y', `${y}px`);
      pointerGlowRef.current.style.opacity = '1';
    });
  };

  const handleWorkspacePointerLeave = () => {
    if (pointerGlowRef.current) {
      pointerGlowRef.current.style.opacity = '0';
    }
  };

  const currentNoteEntry = mdxCache[activeLesson.id];
  const mdxLoading = !currentNoteEntry;
  const mdxError = currentNoteEntry?.error ?? null;
  const markdown = currentNoteEntry?.content ?? '';

  useEffect(() => {
    let cancelled = false;

    if (currentNoteEntry) {
      if (state.lastLessonId !== activeLesson.id) {
        const timerId = window.setTimeout(() => touchLesson(activeLesson.id), 0);
        return () => window.clearTimeout(timerId);
      }
      return;
    }

    loadOSLessonMarkdown(activeLesson)
      .then((content) => {
        if (!cancelled) {
          setMdxCache((prev) => ({
            ...prev,
            [activeLesson.id]: { content },
          }));
          touchLesson(activeLesson.id);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setMdxCache((prev) => ({
            ...prev,
            [activeLesson.id]: {
              error: err instanceof Error ? err.message : 'Unable to load lesson notes.',
            },
          }));
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeLesson, currentNoteEntry, touchLesson, state.lastLessonId]);

  const handleSelectLesson = (lesson: OSLessonMeta) => {
    setBookMode(false);
    setSearchParams({ lesson: lesson.id, tab: activeTab });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectKnowledgeQuest = (unit: OSUnitMeta) => {
    setBookMode(false);
    const fallbackLesson = unit.lessons[unit.lessons.length - 1]?.id ?? activeLesson.id;
    setSearchParams({ lesson: fallbackLesson, quest: unit.id });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (nextTab: WorkspaceTab) => {
    if (nextTab !== 'theory') {
      setBookMode(false);
    }
    setSearchParams({ lesson: activeLesson.id, tab: nextTab });
  };

  const handleNotesScroll = () => {
    if (isQuestMode || bookMode || activeTab !== 'theory' || !mainScrollRef.current) return;
    const el = mainScrollRef.current;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const pct =
      maxScroll <= 40 ? 100 : Math.min(100, Math.round((el.scrollTop / maxScroll) * 100));
    setLiveScrollByLesson((prev) =>
      prev[activeLesson.id] === pct ? prev : { ...prev, [activeLesson.id]: pct }
    );
    updateLessonReadingProgress(activeLesson.id, {
      scrollPct: pct,
      lastMode: 'scroll',
    });
  };

  const handleSidebarToggle = () => {
    if (window.innerWidth < 1024) {
      setMobileDrawerOpen((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  };

  const currentIndex = ALL_OS_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = currentIndex > 0 ? ALL_OS_LESSONS[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < ALL_OS_LESSONS.length - 1 ? ALL_OS_LESSONS[currentIndex + 1] : null;

  const isCompleted = state.completedLessonIds.includes(activeLesson.id);
  const isBookmarked = state.bookmarkedLessonIds.includes(activeLesson.id);
  const isRevised = state.revisedLessonIds.includes(activeLesson.id);

  const persistedReading = state.readingProgress[activeLesson.id];
  const currentScrollPct = liveScrollByLesson[activeLesson.id] ?? 0;
  const highestReadPct = Math.max(persistedReading?.scrollPct ?? 0, currentScrollPct);

  const lessonQuestionsCount = getQuizQuestionsForLesson(activeLesson.id).length;
  const lessonExamQaCount = getPyqsForLesson(activeLesson.id).length;
  const previousQuizRecord = state.quizScores[activeLesson.id];

  const isBookActive = bookMode && !isQuestMode && activeTab === 'theory' && !mdxLoading && !mdxError;

  return (
    <div className="h-screen bg-[#050606] text-[#F5F7F7] flex flex-col overflow-hidden antialiased selection:bg-[#20C9B7]/25 selection:text-[#36E0CC]">
      {isBookActive && (
        <BookModeReader
          key={`book-${activeLesson.id}`}
          unit={activeUnit}
          lesson={activeLesson}
          markdown={markdown}
          readingProgress={persistedReading}
          isCompleted={isCompleted}
          resolvedQuickCheckIds={state.quickCheckResolvedIds}
          onResolveQuickCheck={markQuickCheckResolved}
          onUpdateReadingProgress={(patch) =>
            updateLessonReadingProgress(activeLesson.id, patch)
          }
          onToggleComplete={() => toggleComplete(activeLesson)}
          onExit={() => setBookMode(false)}
          hasNextLesson={Boolean(nextLesson)}
          nextLessonTitle={nextLesson?.title}
          onGoToNextLesson={
            nextLesson ? () => handleSelectLesson(nextLesson) : undefined
          }
        />
      )}

      {!isBookActive && (
        <>
          <LearningWorkspaceHeader
            sidebarOpen={sidebarOpen}
            onToggleSidebar={handleSidebarToggle}
            subjectTitle={OS_COURSE.title}
            moduleTitle={activeUnit.title}
            lessonTitle={activeQuestUnit ? activeQuestUnit.questTitle : activeLesson.title}
            lessonProgressPct={highestReadPct}
            isCompleted={isCompleted}
            isBookmarked={isBookmarked}
            onToggleBookmark={() => toggleBookmark(activeLesson.id)}
            focusMode={focusMode}
            onToggleFocusMode={() => setFocusMode((prev) => !prev)}
            onSelectSubjectOverview={() => handleTabChange('theory')}
          />

          <div className="flex-1 flex overflow-hidden">
            {!focusMode && sidebarOpen && (
              <OSCurriculumSidebar
                manifest={OS_COURSE}
                activeLessonId={activeLesson.id}
                activeModuleId={activeUnit.id}
                activeQuestModuleId={activeQuestUnit?.id ?? null}
                completedLessonIds={state.completedLessonIds}
                bookmarkedLessonIds={state.bookmarkedLessonIds}
                quizAttempts={state.quizScores}
                questProgress={state.questProgress}
                onSelectLesson={handleSelectLesson}
                onSelectKnowledgeQuest={handleSelectKnowledgeQuest}
                onToggleBookmark={toggleBookmark}
                mobileOpen={mobileDrawerOpen}
                onCloseMobile={() => setMobileDrawerOpen(false)}
              />
            )}

            {!focusMode && !sidebarOpen && mobileDrawerOpen && (
              <OSCurriculumSidebar
                manifest={OS_COURSE}
                activeLessonId={activeLesson.id}
                activeModuleId={activeUnit.id}
                activeQuestModuleId={activeQuestUnit?.id ?? null}
                completedLessonIds={state.completedLessonIds}
                bookmarkedLessonIds={state.bookmarkedLessonIds}
                quizAttempts={state.quizScores}
                questProgress={state.questProgress}
                onSelectLesson={handleSelectLesson}
                onSelectKnowledgeQuest={handleSelectKnowledgeQuest}
                onToggleBookmark={toggleBookmark}
                mobileOpen={mobileDrawerOpen}
                onCloseMobile={() => setMobileDrawerOpen(false)}
              />
            )}

            <main
              ref={mainScrollRef}
              onScroll={handleNotesScroll}
              onMouseMove={handleWorkspacePointerMove}
              onMouseLeave={handleWorkspacePointerLeave}
              className="relative flex-1 min-w-0 overflow-y-auto overflow-x-hidden bg-[#050606]"
            >
              {/* Subtle Pointer-Follow Ambient Glow on Desktop (Touch-Disabled, Zero Rerenders) */}
              <div
                ref={pointerGlowRef}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500 motion-reduce:hidden"
                style={{
                  background:
                    'radial-gradient(620px circle at var(--glow-x, 50%) var(--glow-y, 35%), rgba(32, 201, 183, 0.055), rgba(32, 201, 183, 0.015) 45%, transparent 72%)',
                }}
              />

              {/* Compact Top-Right Utility Toolbar (Aligned to Far-Right Corner) */}
              {!isQuestMode && (
                <div className="sticky top-0 z-20 border-b border-white/[0.06] bg-[#050606]/92 backdrop-blur-md">
                  {activeTab === 'theory' && (
                    <div className="h-[2px] w-full bg-white/[0.04]">
                      <div
                        className="h-full bg-[#20C9B7] transition-all duration-150 motion-reduce:transition-none"
                        style={{ width: `${highestReadPct}%` }}
                      />
                    </div>
                  )}

                  <div className="flex w-full items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
                    {/* Left: Subtle Lesson & Scroll Indicator */}
                    <div className="flex min-w-0 items-center gap-2.5 text-[11px] font-mono font-normal text-[#6B7A79]">
                      <span className="truncate text-[#8E9F9E]">
                        {activeUnit.unitNumber} · L{activeLesson.lessonNumber}
                      </span>
                      {activeTab === 'theory' && (
                        <>
                          <span className="text-[#364140]">/</span>
                          <span className="tabular-nums text-[#748483]">
                            {currentScrollPct}%
                            {persistedReading && persistedReading.totalBookPages > 1
                              ? ` · p.${persistedReading.highestBookPage}/${persistedReading.totalBookPages}`
                              : ''}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Far-Right Utility Controls (Book Mode + Focus + 5 Learning Modes) */}
                    <div className="flex items-center justify-end gap-1.5 ml-auto shrink-0">
                      {activeTab === 'theory' && (
                        <div className="flex items-center gap-1 pr-1.5 mr-0.5 border-r border-white/[0.08]">
                          <div className="relative">
                            <button
                              type="button"
                              disabled={mdxLoading || Boolean(mdxError)}
                              onClick={() => setBookMode(true)}
                              onMouseEnter={() => setBookTooltipOpen(true)}
                              onMouseLeave={() => setBookTooltipOpen(false)}
                              onFocus={() => setBookTooltipOpen(true)}
                              onBlur={() => setBookTooltipOpen(false)}
                              aria-label="Read in Book Mode"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0A0D0E] text-[#8E9F9E] transition-colors hover:border-[#20C9B7]/45 hover:text-[#36E0CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#20C9B7] disabled:opacity-40 cursor-pointer"
                            >
                              <BookOpen size={14} />
                            </button>
                            {bookTooltipOpen && (
                              <div
                                role="tooltip"
                                className="pointer-events-none absolute right-0 top-full z-40 mt-1.5 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#0A0D0E] px-2.5 py-1 text-[11px] font-normal text-[#F5F7F7] shadow-lg"
                              >
                                Book Mode
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setFocusMode((prev) => !prev)}
                            title={focusMode ? 'Exit focus mode' : 'Focus mode'}
                            aria-label={focusMode ? 'Exit focus mode' : 'Focus mode'}
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                              focusMode
                                ? 'border-[#20C9B7]/35 bg-[#20C9B7]/12 text-[#36E0CC]'
                                : 'border-white/[0.08] bg-[#0A0D0E] text-[#8E9F9E] hover:text-[#F5F7F7] hover:border-white/[0.16]'
                            }`}
                          >
                            {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                          </button>
                        </div>
                      )}

                      <LearningModeCapsule
                        activeTab={activeTab}
                        onSelectTab={handleTabChange}
                        quizCount={lessonQuestionsCount}
                        qaCount={lessonExamQaCount}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="relative z-10 px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8 pb-24">
                <div
                  className={`mx-auto w-full space-y-6 ${
                    activeTab === 'theory' && !isQuestMode
                      ? 'max-w-[1360px]'
                      : 'max-w-[1040px]'
                  }`}
                >
                  {activeQuestUnit ? (
                    <KnowledgeQuestPage
                      key={activeQuestUnit.id}
                      unitDef={activeQuestUnit}
                      completedLessonIds={state.completedLessonIds}
                      questProgress={state.questProgress}
                      streakDays={streakDays}
                      onRecordStageAttempt={recordQuestStageAttempt}
                      onJumpToLesson={(lesson) => {
                        setSearchParams({ lesson: lesson.id, tab: 'theory' });
                        mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onReturnToCurriculum={() => {
                        const firstLesson = activeQuestUnit.lessons[0] ?? activeLesson;
                        setSearchParams({ lesson: firstLesson.id, tab: 'theory' });
                      }}
                    />
                  ) : (
                    <>
                      {/* Minimal Clean Lesson Header (Unit Eyebrow + Dominant Title + Mark Complete) */}
                      <div className="pb-5 border-b border-white/[0.07]">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1.5 min-w-0">
                            <div className="text-[11px] font-mono font-normal text-[#20C9B7]">
                              {activeUnit.unitNumber} · {activeUnit.title}
                            </div>
                            <h1 className="font-display font-semibold text-[26px] sm:text-[32px] lg:text-[35px] leading-[1.18] text-[#F5F7F7] tracking-tight">
                              Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                            </h1>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 pt-1">
                            <button
                              type="button"
                              onClick={() => toggleComplete(activeLesson)}
                              className={`inline-flex h-8.5 items-center gap-1.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                                isCompleted
                                  ? 'bg-[#34D399]/12 border-[#34D399]/40 text-[#6EE7B7]'
                                  : 'bg-[#0A0D0E] border-white/[0.1] text-[#CBD8D7] hover:border-[#20C9B7]/45 hover:text-[#36E0CC]'
                              }`}
                            >
                              <CheckCircle2 size={13.5} />
                              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleBookmark(activeLesson.id)}
                              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
                              className={`inline-flex h-8.5 w-8.5 items-center justify-center rounded-lg border transition-colors cursor-pointer sm:hidden ${
                                isBookmarked
                                  ? 'bg-[#20C9B7]/12 border-[#20C9B7]/35 text-[#36E0CC]'
                                  : 'bg-[#0A0D0E] border-white/[0.1] text-[#8E9F9E]'
                              }`}
                            >
                              <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Tab 1: Theory (MDX Notes + Sticky TOC + Diagrams + Simulators + Inline Quick Checks) */}
                      {activeTab === 'theory' && (
                        <>
                          {mdxLoading && (
                            <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-8 space-y-4 animate-pulse">
                              <div className="h-6 w-2/3 bg-[#142021] rounded-lg" />
                              <div className="h-4 w-full bg-[#142021] rounded-lg" />
                              <div className="h-4 w-5/6 bg-[#142021] rounded-lg" />
                              <div className="h-40 w-full bg-[#142021] rounded-xl" />
                            </div>
                          )}

                          {!mdxLoading && mdxError && (
                            <div className="rounded-2xl bg-[#0D1415] border border-[rgba(251,113,133,0.35)] p-6 flex items-start gap-3 text-sm text-[#FB7185]">
                              <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                              <div>
                                <div className="font-bold">Could not load lesson notes</div>
                                <p className="text-xs text-[#A3B1B0] mt-1">{mdxError}</p>
                              </div>
                            </div>
                          )}

                          {!mdxLoading && !mdxError && (
                            <OSNotesRenderer
                              lesson={activeLesson}
                              markdown={markdown}
                              scrollContainerRef={mainScrollRef}
                              resolvedQuickCheckIds={state.quickCheckResolvedIds}
                              onResolveQuickCheck={markQuickCheckResolved}
                            />
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/[0.07]">
                            {prevLesson ? (
                              <button
                                type="button"
                                onClick={() => handleSelectLesson(prevLesson)}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A0D0E] hover:bg-white/[0.04] text-[#E2ECEB] border border-white/[0.08] text-xs font-medium transition-colors cursor-pointer"
                              >
                                <ArrowLeft size={14} />
                                <span>Prev: {prevLesson.title}</span>
                              </button>
                            ) : (
                              <div />
                            )}

                            <div className="flex items-center gap-2.5 ml-auto">
                              <button
                                type="button"
                                onClick={() => toggleComplete(activeLesson)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                  isCompleted
                                    ? 'bg-[#34D399]/12 border-[#34D399]/40 text-[#6EE7B7]'
                                    : 'bg-[#0A0D0E] border-white/[0.1] text-[#CBD8D7] hover:border-[#20C9B7]/45'
                                }`}
                              >
                                <CheckCircle2 size={14} />
                                <span>{isCompleted ? 'Completed' : 'Mark Lesson Complete'}</span>
                              </button>

                              {nextLesson ? (
                                <button
                                  type="button"
                                  onClick={() => handleSelectLesson(nextLesson)}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#20C9B7] hover:bg-[#36E0CC] text-[#050606] font-medium text-xs transition-colors cursor-pointer"
                                >
                                  <span>Next: {nextLesson.title}</span>
                                  <ArrowRight size={14} />
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleSelectKnowledgeQuest(activeUnit)}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#20C9B7]/16 border border-[#20C9B7]/40 hover:border-[#36E0CC] text-[#5EEAD4] font-medium text-xs transition-colors cursor-pointer"
                                >
                                  <Trophy size={14} />
                                  <span>Start {activeUnit.unitNumber} Quest</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </>
                      )}

                      {/* Tab 2: Multi-Format Lesson Quiz + History */}
                      {activeTab === 'quiz' && (
                        <LessonQuizView
                          key={`quiz-${activeLesson.id}`}
                          lesson={activeLesson}
                          previousRecord={previousQuizRecord}
                          attemptHistory={state.quizHistory}
                          onRecordAttempt={recordQuizAttempt}
                        />
                      )}

                      {/* Tab 3: Revision Lab (Flashcards + Glossary + Compare + Active Recall) */}
                      {activeTab === 'revision' && (
                        <LessonRevisionView
                          key={`rev-${activeLesson.id}`}
                          lesson={activeLesson}
                          unit={activeUnit}
                          isRevised={isRevised}
                          flashcardReviews={state.flashcardReviews}
                          onMarkRevised={markRevised}
                          onRecordFlashcardReview={recordFlashcardReview}
                        />
                      )}

                      {/* Tab 4: MAKAUT / WBUT PYQ & Syllabus Questions & Answers */}
                      {activeTab === 'qa' && (
                        <ExamQaView
                          key={`qa-${activeLesson.id}`}
                          lesson={activeLesson}
                          unit={activeUnit}
                          pyqStatuses={state.pyqStatuses}
                          bookmarkedQuestionIds={state.bookmarkedQuestionIds}
                          onChangeStatus={setPyqStudyStatus}
                          onToggleBookmark={toggleExamQuestionBookmarked}
                          onJumpToLesson={(targetLessonId) => {
                            setSearchParams({ lesson: targetLessonId, tab: 'qa' });
                            mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                        />
                      )}

                      {/* Tab 5: Persistent Personal Study Notes Editor */}
                      {activeTab === 'notes' && (
                        <MyNotesView
                          key={`notes-${activeLesson.id}`}
                          lesson={activeLesson}
                          unit={activeUnit}
                        />
                      )}
                    </>
                  )}
                </div>
              </div>
            </main>
          </div>

          <VidyaAssistantWidget
            lesson={activeLesson}
            moduleTitle={activeUnit.title}
            markdownContent={markdown}
            activeTab={activeTab}
          />
        </>
      )}
    </div>
  );
}
