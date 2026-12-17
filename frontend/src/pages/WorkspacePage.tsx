import React, { useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Coins,
  GraduationCap,
  NotebookPen,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react';
import LearningWorkspaceHeader from '../components/workspace/LearningWorkspaceHeader';
import OSCurriculumSidebar from '../components/workspace/OSCurriculumSidebar';
import OSNotesRenderer from '../components/workspace/OSNotesRenderer';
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

type WorkspaceTab = 'theory' | 'quiz' | 'revision' | 'qa' | 'notes';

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
    coinBalance,
    touchLesson,
    toggleComplete,
    toggleBookmark,
    markRevised,
    markQuickCheckResolved,
    toggleExamQuestionBookmarked,
    setPyqStudyStatus,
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

  const [mdxCache, setMdxCache] = useState<Record<string, CachedNoteEntry>>({});
  const [scrollPctByLesson, setScrollPctByLesson] = useState<Record<string, number>>({});
  const mainScrollRef = useRef<HTMLElement>(null);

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
    setSearchParams({ lesson: lesson.id, tab: activeTab });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectKnowledgeQuest = (unit: OSUnitMeta) => {
    const fallbackLesson = unit.lessons[unit.lessons.length - 1]?.id ?? activeLesson.id;
    setSearchParams({ lesson: fallbackLesson, quest: unit.id });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (nextTab: WorkspaceTab) => {
    setSearchParams({ lesson: activeLesson.id, tab: nextTab });
  };

  const handleNotesScroll = () => {
    if (isQuestMode || activeTab !== 'theory' || !mainScrollRef.current) return;
    const el = mainScrollRef.current;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const pct =
      maxScroll <= 40 ? 100 : Math.min(100, Math.round((el.scrollTop / maxScroll) * 100));
    setScrollPctByLesson((prev) =>
      (prev[activeLesson.id] ?? 0) >= pct
        ? prev
        : { ...prev, [activeLesson.id]: pct }
    );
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
  const scrollPct = isCompleted ? 100 : scrollPctByLesson[activeLesson.id] ?? 0;

  const wordCount = markdown ? markdown.trim().split(/\s+/).length : 0;
  const computedReadMinutes =
    wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 200)) : activeLesson.estimatedMinutes;

  const lessonQuestionsCount = getQuizQuestionsForLesson(activeLesson.id).length;
  const lessonExamQaCount = getPyqsForLesson(activeLesson.id).length;
  const previousQuizRecord = state.quizScores[activeLesson.id];

  return (
    <div className="h-screen bg-[#080D0E] text-[#F5F7F7] flex flex-col overflow-hidden antialiased selection:bg-[#20C9B7]/25 selection:text-[#36E0CC]">
      <LearningWorkspaceHeader
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleSidebarToggle}
        subjectTitle={OS_COURSE.title}
        moduleTitle={activeUnit.title}
        lessonTitle={activeQuestUnit ? activeQuestUnit.questTitle : activeLesson.title}
        lessonProgressPct={scrollPct}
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
          className="flex-1 overflow-y-auto bg-[#080D0E]"
        >
          {!isQuestMode && activeTab === 'theory' && (
            <div className="sticky top-0 z-20 bg-[#080D0E]/90 backdrop-blur-md border-b border-[rgba(150,190,185,0.1)]">
              <div className="h-[2.5px] w-full bg-[#101819]">
                <div
                  className="h-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] transition-all duration-150 motion-reduce:transition-none"
                  style={{ width: `${scrollPct}%` }}
                />
              </div>
              <div className="mx-auto max-w-[940px] px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-[11px] font-mono text-[#889B9A]">
                <span className="truncate">
                  {activeUnit.unitNumber} · Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                </span>
                <div className="flex items-center gap-3 shrink-0 pl-3">
                  <span className="inline-flex items-center gap-1 text-[#FDBA74]">
                    <Coins size={11} className="text-[#F4A261]" />
                    {coinBalance}
                  </span>
                  <span className="text-[#36E0CC] tabular-nums">{scrollPct}% read</span>
                </div>
              </div>
            </div>
          )}

          <div className="p-4 sm:p-6 lg:p-8 pb-24">
            <div className="mx-auto max-w-[940px] space-y-6">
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
                  {/* Lesson Identity Header */}
                  <div className="space-y-4 pb-5 border-b border-[rgba(150,190,185,0.14)]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="text-[11px] font-mono text-[#20C9B7] font-semibold">
                          {activeUnit.unitNumber} · {activeUnit.title} ({activeUnit.teachingHours} hrs)
                        </div>
                        <h1 className="font-display font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.16] text-[#F5F7F7] tracking-tight">
                          Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                        </h1>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleComplete(activeLesson)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            isCompleted
                              ? 'bg-[#34D399]/16 border-[#34D399] text-[#6EE7B7]'
                              : 'bg-[#142021] border-[rgba(32,201,183,0.34)] text-[#36E0CC] hover:bg-[#192728]'
                          }`}
                        >
                          <CheckCircle2 size={14} />
                          <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleBookmark(activeLesson.id)}
                          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
                          className={`p-2 rounded-xl border transition-colors cursor-pointer sm:hidden ${
                            isBookmarked
                              ? 'bg-[#142021] border-[#36E0CC] text-[#36E0CC]'
                              : 'bg-[#0D1415] border-[rgba(150,190,185,0.15)] text-[#A3B1B0]'
                          }`}
                        >
                          <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    {/* Lesson Metadata Strip */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#A3B1B0]">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.28)]">
                        {OS_COURSE.subjectCode} · MAKAUT 2023–24
                      </span>
                      <span className="tabular-nums">~{computedReadMinutes} min read</span>
                      <span className="text-[#515F5E]">·</span>
                      <span className="tabular-nums">
                        {activeLesson.syllabusTopics.length} syllabus topics
                      </span>
                      <span className="text-[#515F5E]">·</span>
                      <span className="inline-flex items-center gap-1 text-[#FDBA74]">
                        <Coins size={12} className="text-[#F4A261]" />
                        {coinBalance} Coins
                      </span>
                    </div>

                    {/* Exact 5 Primary Workspace Sections: 1. Theory, 2. Quiz, 3. Revision, 4. Questions & Answers, 5. My Notes */}
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 pt-2"
                      role="tablist"
                      aria-label="Lesson workspace tabs"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'theory'}
                          onClick={() => handleTabChange('theory')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'theory'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <BookOpen size={14} />
                          <span>Theory</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'quiz'}
                          onClick={() => handleTabChange('quiz')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'quiz'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <Target size={14} />
                          <span>Quiz ({lessonQuestionsCount})</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'revision'}
                          onClick={() => handleTabChange('revision')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'revision'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <RotateCcw size={14} />
                          <span>Revision</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'qa'}
                          onClick={() => handleTabChange('qa')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'qa'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <GraduationCap size={14} />
                          <span>Questions &amp; Answers ({lessonExamQaCount})</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'notes'}
                          onClick={() => handleTabChange('notes')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'notes'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <NotebookPen size={14} />
                          <span>My Notes</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectKnowledgeQuest(activeUnit)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#20C9B7]/14 to-[#A78BFA]/16 border border-[rgba(167,139,250,0.34)] hover:border-[#36E0CC]/55 text-xs font-mono font-bold text-[#C4B5FD] hover:text-[#5EEAD4] transition-all cursor-pointer"
                      >
                        <Trophy size={13} />
                        <span>{activeUnit.unitNumber} Quest</span>
                      </button>
                    </div>
                  </div>

                  {/* Tab 1: Theory (MDX Notes + Diagrams + Simulators + Inline Quick Checks) */}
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

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[rgba(150,190,185,0.14)]">
                        {prevLesson ? (
                          <button
                            type="button"
                            onClick={() => handleSelectLesson(prevLesson)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D1415] hover:bg-[#142021] text-[#F5F7F7] border border-[rgba(150,190,185,0.16)] text-xs font-display font-bold transition-colors cursor-pointer"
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
                            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-display font-bold transition-all cursor-pointer ${
                              isCompleted
                                ? 'bg-[#34D399]/16 border-[#34D399] text-[#6EE7B7]'
                                : 'bg-[#142021] border-[rgba(150,190,185,0.18)] text-[#F5F7F7] hover:border-[#20C9B7]'
                            }`}
                          >
                            <CheckCircle2 size={14} />
                            <span>{isCompleted ? 'Completed' : 'Mark Lesson Complete'}</span>
                          </button>

                          {nextLesson ? (
                            <button
                              type="button"
                              onClick={() => handleSelectLesson(nextLesson)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs shadow-md shadow-[#20C9B7]/20 hover:brightness-105 transition-all cursor-pointer"
                            >
                              <span>Next: {nextLesson.title}</span>
                              <ArrowRight size={14} />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSelectKnowledgeQuest(activeUnit)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#20C9B7] to-[#A78BFA] text-[#080D0E] font-display font-bold text-xs shadow-md hover:brightness-105 transition-all cursor-pointer"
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
    </div>
  );
}
