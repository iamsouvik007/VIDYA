import React, { useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Loader2,
  Trophy,
} from 'lucide-react';
import '../styles/app-theme.css';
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
import { ChatProvider } from '../components/ai-assistant/ChatContext';
import AskVIDYAButton from '../components/ai-assistant/AskVIDYAButton';
import AskVIDYASidebar from '../components/ai-assistant/AskVIDYASidebar';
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
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const completeTimerRef = useRef<number | null>(null);
  const assistantFabRef = useRef<HTMLButtonElement | null>(null);
  const wasAssistantOpenRef = useRef(false);

  // Restore keyboard focus cleanly to the floating robot button when chat closes
  useEffect(() => {
    if (wasAssistantOpenRef.current && !assistantOpen) {
      window.setTimeout(() => assistantFabRef.current?.focus(), 0);
    }
    wasAssistantOpenRef.current = assistantOpen;
  }, [assistantOpen]);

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
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  const handleToggleCompleteSafe = () => {
    if (isCompleting) return;
    setIsCompleting(true);
    toggleComplete(activeLesson);
    completeTimerRef.current = window.setTimeout(() => {
      setIsCompleting(false);
      completeTimerRef.current = null;
    }, 260);
  };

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
    <ChatProvider
      lesson={activeLesson}
      moduleTitle={activeUnit.title}
      markdownContent={markdown}
      activeTab={activeTab}
      isOpen={assistantOpen}
      onOpenChange={setAssistantOpen}
    >
      <div className="app-deep-slate h-screen bg-[#080B14] text-[#CBD5E1] flex flex-col overflow-hidden antialiased selection:bg-[#2563EB]/32 selection:text-[#F8FAFC]">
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
            onToggleComplete={handleToggleCompleteSafe}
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
                className="app-workspace-bg relative flex-1 min-w-0 overflow-y-auto overflow-x-hidden"
              >
                {/* Very subtle pointer-follow obsidian atmosphere (touch-disabled, zero rerenders) */}
                <div
                  ref={pointerGlowRef}
                  aria-hidden="true"
                  className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-500 motion-reduce:hidden"
                  style={{
                    background:
                      'radial-gradient(640px circle at var(--glow-x, 50%) var(--glow-y, 35%), rgba(150, 135, 220, 0.032), rgba(37, 99, 235, 0.018) 46%, transparent 72%)',
                  }}
                />

                {/* Sticky Row 2 Multi-Accent Workspace Toolbar — 44px Controls */}
                {!isQuestMode && (
                  <div className="sticky top-0 z-30 border-b border-[#1E293B]/80 bg-[#080D17]/94 backdrop-blur-md">
                    {activeTab === 'theory' && (
                      <div className="h-[1.5px] w-full bg-[#111827]">
                        <div
                          className="h-full bg-[#3B82F6]/65 transition-all duration-150 motion-reduce:transition-none"
                          style={{ width: `${highestReadPct}%` }}
                        />
                      </div>
                    )}

                    <div className="flex w-full min-w-0 items-center justify-between gap-1.5 sm:gap-2.5 px-2.5 py-2 sm:px-6 lg:px-8">
                      {/* Left: Subtle Lesson & Scroll Indicator */}
                      <div className="hidden sm:flex min-w-0 items-center gap-2 font-mono text-[11.5px] text-[#94A3B8]">
                        <span className="truncate text-[#94A3B8]">
                          {activeUnit.unitNumber} · L{activeLesson.lessonNumber}
                        </span>
                        {activeTab === 'theory' && (
                          <>
                            <span className="text-[#334155]">/</span>
                            <span className="tabular-nums text-[#94A3B8]">
                              {currentScrollPct}%
                              {persistedReading && persistedReading.totalBookPages > 1
                                ? ` · p.${persistedReading.highestBookPage}/${persistedReading.totalBookPages}`
                                : ''}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Right: Refined Book Mode Pill (46px) + Unified Glass Segmented Control (46px) */}
                      <div className="flex flex-1 sm:flex-initial min-w-0 items-center justify-end gap-2 sm:gap-3 ml-auto">
                        {activeTab === 'theory' && (
                          <div className="relative flex items-center gap-2 sm:gap-3 shrink-0">
                            <button
                              type="button"
                              disabled={mdxLoading || Boolean(mdxError)}
                              onClick={() => setBookMode(true)}
                              onMouseEnter={() => setBookTooltipOpen(true)}
                              onMouseLeave={() => setBookTooltipOpen(false)}
                              onFocus={() => setBookTooltipOpen(true)}
                              onBlur={() => setBookTooltipOpen(false)}
                              aria-label="Read in Book Mode"
                              className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-[13px] border border-[#273449] bg-[#0B1120]/84 sm:backdrop-blur-md px-3 sm:px-3.5 lg:px-4 text-[13px] font-medium text-[#F1F5F9] shadow-[inset_0_1px_0_rgba(241,245,249,0.06),0_8px_22px_rgba(2,6,23,0.3)] transition-[background-color,border-color,box-shadow] duration-200 hover:border-[#60A5FA]/48 hover:bg-[#111C32]/90 hover:shadow-[inset_0_1px_0_rgba(147,197,253,0.12),0_10px_24px_rgba(2,6,23,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] disabled:opacity-40 cursor-pointer"
                            >
                              <BookOpen
                                size={18}
                                className="text-[#60A5FA] transition-transform duration-200 group-hover:scale-[1.04]"
                              />
                              <span
                                className={
                                  assistantOpen
                                    ? 'hidden 2xl:inline whitespace-nowrap leading-none'
                                    : 'hidden lg:inline whitespace-nowrap leading-none'
                                }
                              >
                                Book Mode
                              </span>
                            </button>
                            <span
                              aria-hidden="true"
                              className="hidden sm:block h-5 w-px bg-[#1E293B]"
                            />
                            {bookTooltipOpen && (
                              <div
                                role="tooltip"
                                className="pointer-events-none absolute right-0 top-full z-40 mt-2 whitespace-nowrap rounded-lg border border-[#273449] bg-[#080D17]/95 px-2.5 py-1 text-[11px] font-medium text-[#F1F5F9] shadow-lg lg:hidden"
                              >
                                Book Mode
                              </div>
                            )}
                          </div>
                        )}

                        <LearningModeCapsule
                          activeTab={activeTab}
                          onSelectTab={handleTabChange}
                          quizCount={lessonQuestionsCount}
                          qaCount={lessonExamQaCount}
                          compact={assistantOpen}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative z-10 px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8 pb-24">
                  <div
                    className={`mx-auto w-full space-y-6 ${activeTab === 'theory' && !isQuestMode
                      ? assistantOpen
                        ? 'max-w-[1120px]'
                        : 'max-w-[1360px]'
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
                        {/* Clean Lesson Header (Unit Eyebrow + Title + 44px Mark Complete) */}
                        <div className="pb-5 border-b border-[#273449]">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div className="space-y-1.5 min-w-0 flex-1">
                              <div className="text-[11.5px] font-mono font-medium text-[#60A5FA]">
                                {activeUnit.unitNumber} · {activeUnit.title}
                              </div>
                              <h1 className="font-display font-semibold text-[26px] sm:text-[30px] lg:text-[34px] leading-[1.2] text-[#F8FAFC] tracking-tight">
                                Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                              </h1>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 sm:pt-1 self-start">
                              <button
                                type="button"
                                disabled={isCompleting}
                                aria-busy={isCompleting}
                                onClick={handleToggleCompleteSafe}
                                className={`inline-flex h-11 items-center gap-2 px-4 rounded-xl text-[13px] font-medium border whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] disabled:opacity-75 cursor-pointer ${isCompleted
                                  ? 'bg-[#34D399]/16 border-[#34D399]/46 text-[#6EE7B7] hover:bg-[#34D399]/22'
                                  : 'bg-[#111827] border-[#334155] text-[#F8FAFC] hover:border-[#34D399]/48 hover:bg-[#172033] hover:text-[#6EE7B7]'
                                  }`}
                              >
                                {isCompleting ? (
                                  <Loader2
                                    size={17}
                                    className="animate-spin motion-reduce:animate-none"
                                  />
                                ) : (
                                  <CheckCircle2 size={18} className={isCompleted ? 'text-[#34D399]' : 'text-[#34D399]/85'} />
                                )}
                                <span>
                                  {isCompleting
                                    ? 'Updating...'
                                    : isCompleted
                                      ? 'Completed'
                                      : 'Mark Complete'}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => toggleBookmark(activeLesson.id)}
                                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
                                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer sm:hidden ${isBookmarked
                                  ? 'bg-[#F59E0B]/14 border-[#F59E0B]/46 text-[#F59E0B]'
                                  : 'bg-[#111827] border-[#273449] text-[#F59E0B]/80'
                                  }`}
                              >
                                <Bookmark size={17} fill={isBookmarked ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Tab 1: Theory */}
                        {activeTab === 'theory' && (
                          <>
                            {mdxLoading && (
                              <div className="rounded-2xl bg-[#111827] border border-[#273449] p-8 space-y-4 animate-pulse motion-reduce:animate-none">
                                <div className="h-6 w-2/3 bg-[#172033] rounded-lg" />
                                <div className="h-4 w-full bg-[#172033] rounded-lg" />
                                <div className="h-4 w-5/6 bg-[#172033] rounded-lg" />
                                <div className="h-40 w-full bg-[#0F172A] rounded-xl" />
                              </div>
                            )}

                            {!mdxLoading && mdxError && (
                              <div className="rounded-2xl bg-[#111827] border border-[#F59E0B]/36 p-6 flex items-start gap-3 text-sm text-[#F8FAFC]">
                                <AlertTriangle size={18} className="shrink-0 mt-0.5 text-[#F59E0B]" />
                                <div>
                                  <div className="font-semibold">Could not load lesson notes</div>
                                  <p className="text-xs text-[#94A3B8] mt-1">{mdxError}</p>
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
                                collapseTocRail={assistantOpen}
                              />
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[#273449]">
                              {prevLesson ? (
                                <button
                                  type="button"
                                  onClick={() => handleSelectLesson(prevLesson)}
                                  className="inline-flex h-11 items-center gap-2 px-4 rounded-xl bg-[#111827] hover:bg-[#172033] text-[#CBD5E1] hover:text-[#F8FAFC] border border-[#273449] hover:border-[#334155] text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] cursor-pointer"
                                >
                                  <ArrowLeft size={16} className="text-[#94A3B8]" />
                                  <span className="truncate max-w-[220px] sm:max-w-xs">
                                    Prev: {prevLesson.title}
                                  </span>
                                </button>
                              ) : (
                                <div />
                              )}

                              <div className="flex flex-wrap items-center gap-2.5 ml-auto">
                                <button
                                  type="button"
                                  disabled={isCompleting}
                                  onClick={handleToggleCompleteSafe}
                                  className={`inline-flex h-11 items-center gap-2 px-4 rounded-xl border text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#34D399] disabled:opacity-75 cursor-pointer ${isCompleted
                                    ? 'bg-[#34D399]/16 border-[#34D399]/46 text-[#6EE7B7]'
                                    : 'bg-[#111827] border-[#334155] text-[#F8FAFC] hover:border-[#34D399]/48 hover:bg-[#172033]'
                                    }`}
                                >
                                  {isCompleting ? (
                                    <Loader2
                                      size={16}
                                      className="animate-spin motion-reduce:animate-none"
                                    />
                                  ) : (
                                    <CheckCircle2 size={16} className="text-[#34D399]" />
                                  )}
                                  <span>
                                    {isCompleting
                                      ? 'Updating...'
                                      : isCompleted
                                        ? 'Completed'
                                        : 'Mark Lesson Complete'}
                                  </span>
                                </button>

                                {nextLesson ? (
                                  <button
                                    type="button"
                                    onClick={() => handleSelectLesson(nextLesson)}
                                    className="inline-flex h-11 items-center gap-2 px-4 rounded-xl btn-metallic-teal font-semibold text-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] cursor-pointer"
                                  >
                                    <span className="truncate max-w-[220px] sm:max-w-xs">
                                      Next: {nextLesson.title}
                                    </span>
                                    <ArrowRight size={16} />
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleSelectKnowledgeQuest(activeUnit)}
                                    className="inline-flex h-11 items-center gap-2 px-4 rounded-xl bg-[#0F1422] border border-[#4C5E9B]/55 hover:border-[#8B5CF6]/60 text-[#A6B3E5] font-medium text-[13px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] cursor-pointer"
                                  >
                                    <Trophy size={16} className="text-[#8B5CF6]" />
                                    <span>Start {activeUnit.unitNumber} Quest</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </>
                        )}

                        {/* Tab 2: Quiz */}
                        {activeTab === 'quiz' && (
                          <LessonQuizView
                            key={`quiz-${activeLesson.id}`}
                            lesson={activeLesson}
                            previousRecord={previousQuizRecord}
                            attemptHistory={state.quizHistory}
                            onRecordAttempt={recordQuizAttempt}
                          />
                        )}

                        {/* Tab 3: Revision Lab */}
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

                        {/* Tab 4: Exam Q&A */}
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

                        {/* Tab 5: My Notes */}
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

              <AskVIDYASidebar />
            </div>

            {!assistantOpen && (
              <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] sm:bottom-7 sm:right-7 z-40">
                <AskVIDYAButton
                  variant="fab"
                  buttonRef={assistantFabRef}
                  isOpen={assistantOpen}
                  onClick={() => setAssistantOpen(true)}
                />
              </div>
            )}
          </>
        )}
      </div>
    </ChatProvider>
  );
}
