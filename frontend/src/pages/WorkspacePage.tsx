import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useParams } from 'react-router-dom';
import {
  BookOpen,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Bookmark,
  Target,
  AlertTriangle,
  Trophy,
} from 'lucide-react';
import LearningWorkspaceHeader from '../components/workspace/LearningWorkspaceHeader';
import OSCurriculumSidebar from '../components/workspace/OSCurriculumSidebar';
import OSNotesRenderer from '../components/workspace/OSNotesRenderer';
import LessonQuizView from '../components/workspace/LessonQuizView';
import LessonRevisionView from '../components/workspace/LessonRevisionView';
import VidyaAssistantWidget from '../components/workspace/VidyaAssistantWidget';
import KnowledgeQuestPage from '../components/quest/KnowledgeQuestPage';
import {
  OS_CURRICULUM,
  ALL_OS_LESSONS,
  OSLessonDefinition,
  OSModuleDefinition,
  findOSLessonById,
  findOSModuleById,
  loadOSLessonMarkdown,
} from '../data/osCurriculum';
import { OS_LESSON_QUIZZES } from '../data/osQuizzes';
import { OS_LESSON_REVISIONS } from '../data/osRevisions';
import { useLearningProgress } from '../services/learningProgress';

type WorkspaceTab = 'notes' | 'quiz' | 'revision';

interface CachedNoteEntry {
  content?: string;
  error?: string;
}

export default function WorkspacePage() {
  const { moduleId: routeQuestModuleId } = useParams<{ moduleId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    progress,
    streakDays,
    markLessonOpened,
    updateScrollProgress,
    toggleLessonComplete,
    toggleBookmark,
    recordQuizAttempt,
    recordQuestStageAttempt,
    setRevisionState,
  } = useLearningProgress();

  const paramLessonId = searchParams.get('lesson') || progress.activeLessonId;
  const paramQuestModuleId = searchParams.get('quest') || routeQuestModuleId || null;
  const paramTab = searchParams.get('tab');

  const isQuestMode = Boolean(paramQuestModuleId);
  const activeQuestModule = isQuestMode ? findOSModuleById(paramQuestModuleId) : null;

  const { lesson: activeLesson, module: lessonModule } = findOSLessonById(paramLessonId);
  const activeModule = activeQuestModule ?? lessonModule;
  const activeTab: WorkspaceTab =
    paramTab === 'quiz' || paramTab === 'revision' ? paramTab : 'notes';

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  const [mdxCache, setMdxCache] = useState<Record<string, CachedNoteEntry>>({});
  const mainScrollRef = useRef<HTMLElement>(null);

  const currentNoteEntry = mdxCache[activeLesson.id];
  const mdxLoading = !currentNoteEntry;
  const mdxError = currentNoteEntry?.error ?? null;
  const markdown = currentNoteEntry?.content ?? '';

  // Dynamically load authentic MDX source for active OS lesson without synchronous setState in effect body
  useEffect(() => {
    let cancelled = false;

    if (currentNoteEntry) {
      if (progress.activeLessonId !== activeLesson.id) {
        const timerId = window.setTimeout(() => markLessonOpened(activeLesson.id), 0);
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
          markLessonOpened(activeLesson.id);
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
  }, [activeLesson, currentNoteEntry, markLessonOpened, progress.activeLessonId]);

  const handleSelectLesson = (lesson: OSLessonDefinition) => {
    setSearchParams({ lesson: lesson.id, tab: activeTab });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectKnowledgeQuest = (mod: OSModuleDefinition) => {
    const fallbackLesson = mod.lessons[mod.lessons.length - 1]?.id ?? activeLesson.id;
    setSearchParams({ lesson: fallbackLesson, quest: mod.id });
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (nextTab: WorkspaceTab) => {
    setSearchParams({ lesson: activeLesson.id, tab: nextTab });
  };

  const handleNotesScroll = () => {
    if (isQuestMode || activeTab !== 'notes' || !mainScrollRef.current) return;
    const el = mainScrollRef.current;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 40) {
      updateScrollProgress(activeLesson.id, 100);
      return;
    }
    const pct = (el.scrollTop / maxScroll) * 100;
    updateScrollProgress(activeLesson.id, pct);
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

  const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
  const isBookmarked = progress.bookmarkedLessonIds.includes(activeLesson.id);
  const scrollPct = isCompleted ? 100 : progress.lessonScrollProgress[activeLesson.id] ?? 0;

  const wordCount = markdown ? markdown.trim().split(/\s+/).length : 0;
  const computedReadMinutes =
    wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 200)) : activeLesson.estimatedMinutes;

  const lessonQuestions = OS_LESSON_QUIZZES[activeLesson.id] ?? [];
  const lessonRevision = OS_LESSON_REVISIONS[activeLesson.id];
  const previousQuizAttempt = progress.quizAttempts[activeLesson.id];

  return (
    <div className="h-screen bg-[#080D0E] text-[#F5F7F7] flex flex-col overflow-hidden antialiased selection:bg-[#20C9B7]/25 selection:text-[#36E0CC]">
      {/* State C: Dedicated Operating Systems Top Header */}
      <LearningWorkspaceHeader
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleSidebarToggle}
        subjectTitle={OS_CURRICULUM.subjectTitle}
        moduleTitle={activeModule.title}
        lessonTitle={activeQuestModule ? activeQuestModule.questTitle : activeLesson.title}
        lessonProgressPct={scrollPct}
        isCompleted={isCompleted}
        isBookmarked={isBookmarked}
        onToggleBookmark={() => toggleBookmark(activeLesson.id)}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode((prev) => !prev)}
        onSelectSubjectOverview={() => handleTabChange('notes')}
      />

      {/* Body Split: OS Curriculum Sidebar + Main Workspace Viewport */}
      <div className="flex-1 flex overflow-hidden">
        {!focusMode && sidebarOpen && (
          <OSCurriculumSidebar
            manifest={OS_CURRICULUM}
            activeLessonId={activeLesson.id}
            activeModuleId={activeModule.id}
            activeQuestModuleId={activeQuestModule?.id ?? null}
            completedLessonIds={progress.completedLessonIds}
            bookmarkedLessonIds={progress.bookmarkedLessonIds}
            quizAttempts={progress.quizAttempts}
            questProgress={progress.questProgress}
            onSelectLesson={handleSelectLesson}
            onSelectKnowledgeQuest={handleSelectKnowledgeQuest}
            onToggleBookmark={toggleBookmark}
            mobileOpen={mobileDrawerOpen}
            onCloseMobile={() => setMobileDrawerOpen(false)}
          />
        )}

        {!focusMode && !sidebarOpen && mobileDrawerOpen && (
          <OSCurriculumSidebar
            manifest={OS_CURRICULUM}
            activeLessonId={activeLesson.id}
            activeModuleId={activeModule.id}
            activeQuestModuleId={activeQuestModule?.id ?? null}
            completedLessonIds={progress.completedLessonIds}
            bookmarkedLessonIds={progress.bookmarkedLessonIds}
            quizAttempts={progress.quizAttempts}
            questProgress={progress.questProgress}
            onSelectLesson={handleSelectLesson}
            onSelectKnowledgeQuest={handleSelectKnowledgeQuest}
            onToggleBookmark={toggleBookmark}
            mobileOpen={mobileDrawerOpen}
            onCloseMobile={() => setMobileDrawerOpen(false)}
          />
        )}

        {/* Main Scrollable Lesson / Knowledge Quest / Quiz / Revision Reading Surface */}
        <main
          ref={mainScrollRef}
          onScroll={handleNotesScroll}
          className="flex-1 overflow-y-auto bg-[#080D0E]"
        >
          {/* Sticky Top Reading Progress Bar inside Notes Scroll Viewport */}
          {!isQuestMode && activeTab === 'notes' && (
            <div className="sticky top-0 z-20 bg-[#080D0E]/90 backdrop-blur-md border-b border-[rgba(150,190,185,0.1)]">
              <div className="h-[2.5px] w-full bg-[#101819]">
                <div
                  className="h-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] transition-all duration-150 motion-reduce:transition-none"
                  style={{ width: `${scrollPct}%` }}
                />
              </div>
              <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-[11px] font-mono text-[#889B9A]">
                <span className="truncate">
                  Lesson {activeLesson.lessonNumber} · {activeLesson.title}
                </span>
                <span className="text-[#36E0CC] tabular-nums shrink-0 pl-3">
                  {scrollPct}% read
                </span>
              </div>
            </div>
          )}

          <div className="p-4 sm:p-6 lg:p-8 pb-24">
            <div className="mx-auto max-w-[940px] space-y-6">
              {activeQuestModule ? (
                <KnowledgeQuestPage
                  key={activeQuestModule.id}
                  moduleDef={activeQuestModule}
                  completedLessonIds={progress.completedLessonIds}
                  questProgress={progress.questProgress}
                  streakDays={streakDays}
                  onRecordStageAttempt={recordQuestStageAttempt}
                  onJumpToLesson={(lesson) => {
                    setSearchParams({ lesson: lesson.id, tab: 'notes' });
                    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onReturnToCurriculum={() => {
                    const firstLesson = activeQuestModule.lessons[0] ?? activeLesson;
                    setSearchParams({ lesson: firstLesson.id, tab: 'notes' });
                  }}
                />
              ) : (
                <>
                  {/* Lesson Identity Header */}
                  <div className="space-y-4 pb-5 border-b border-[rgba(150,190,185,0.14)]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1.5 min-w-0">
                        <div className="text-[11px] font-mono text-[#20C9B7] font-semibold">
                          {activeModule.moduleNumber} · {activeModule.title}
                        </div>
                        <h1 className="font-display font-bold text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.16] text-[#F5F7F7] tracking-tight">
                          Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                        </h1>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleLessonComplete(activeLesson.id)}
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

                    {/* Reliable Lesson Metadata Row */}
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#A3B1B0]">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.28)]">
                        CS-301 · OS
                      </span>
                      <span className="tabular-nums">~{computedReadMinutes} min read</span>
                      <span className="text-[#515F5E]">·</span>
                      <span className="tabular-nums">
                        {activeLesson.coreConcepts.length} core concepts
                      </span>
                      <span className="text-[#515F5E]">·</span>
                      <span className="text-[#36E0CC] tabular-nums">{scrollPct}% read</span>
                    </div>

                    {/* Preserved Three-Mode Tab Bar (Notes / Quiz / Revision) */}
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 pt-2"
                      role="tablist"
                      aria-label="Lesson learning modes"
                    >
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'notes'}
                          onClick={() => handleTabChange('notes')}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'notes'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <BookOpen size={14} />
                          <span>Notes</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'quiz'}
                          onClick={() => handleTabChange('quiz')}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'quiz'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <Target size={14} />
                          <span>Quiz ({lessonQuestions.length})</span>
                        </button>

                        <button
                          type="button"
                          role="tab"
                          aria-selected={activeTab === 'revision'}
                          onClick={() => handleTabChange('revision')}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display font-bold border transition-all cursor-pointer ${
                            activeTab === 'revision'
                              ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.42)] shadow-xs'
                              : 'bg-transparent border-transparent text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                          }`}
                        >
                          <RotateCcw size={14} />
                          <span>Revision</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectKnowledgeQuest(activeModule)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#20C9B7]/14 to-[#A78BFA]/16 border border-[rgba(167,139,250,0.34)] hover:border-[#36E0CC]/55 text-xs font-mono font-bold text-[#C4B5FD] hover:text-[#5EEAD4] transition-all cursor-pointer"
                      >
                        <Trophy size={13} />
                        <span>Module Knowledge Quest</span>
                      </button>
                    </div>
                  </div>

                  {/* Tab 1: Full MDX Educational Notes + Technical Diagrams */}
                  {activeTab === 'notes' && (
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
                        />
                      )}

                      {/* Lesson Footer Navigation */}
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
                            onClick={() => toggleLessonComplete(activeLesson.id)}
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
                              onClick={() => handleSelectKnowledgeQuest(activeModule)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#20C9B7] to-[#A78BFA] text-[#080D0E] font-display font-bold text-xs shadow-md hover:brightness-105 transition-all cursor-pointer"
                            >
                              <Trophy size={14} />
                              <span>Start Knowledge Quest</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Tab 2: Curriculum-Aligned Individual Lesson Quiz */}
                  {activeTab === 'quiz' && (
                    <LessonQuizView
                      key={`quiz-${activeLesson.id}`}
                      lessonTitle={activeLesson.title}
                      questions={lessonQuestions}
                      previousAttempt={previousQuizAttempt}
                      onCompleteQuiz={(score, total, missedTopics) =>
                        recordQuizAttempt(activeLesson.id, score, total, missedTopics)
                      }
                      onReturnToNotes={() => handleTabChange('notes')}
                    />
                  )}

                  {/* Tab 3: Interactive Revision & Flashcard Studio */}
                  {activeTab === 'revision' && lessonRevision && (
                    <LessonRevisionView
                      key={`rev-${activeLesson.id}`}
                      lessonTitle={activeLesson.title}
                      data={lessonRevision}
                      revisionStatus={progress.revisionStatus[activeLesson.id]}
                      onSetRevisionStatus={(status) => setRevisionState(activeLesson.id, status)}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Floating Ask VIDYA Friendly Robot Study Assistant (OS Workspace Only) */}
      <VidyaAssistantWidget
        lesson={activeLesson}
        moduleTitle={activeModule.title}
        markdownContent={markdown}
        activeTab={activeTab}
      />
    </div>
  );
}
