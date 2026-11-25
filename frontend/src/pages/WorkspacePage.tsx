import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Layers,
  Sparkles,
  Clock,
  Terminal,
  Award,
} from 'lucide-react';
import StudentLayout from '../components/dashboard/StudentLayout';
import LessonSidebar from '../components/workspace/LessonSidebar';
import WorkspaceHeader from '../components/workspace/WorkspaceHeader';
import { OS_WORKSPACE_MANIFEST, LessonItem } from '../components/workspace/workspaceManifest';

export default function WorkspacePage() {
  const manifest = OS_WORKSPACE_MANIFEST;
  const initialLesson = manifest.modules[0].lessons[0];

  const [activeLesson, setActiveLesson] = useState<LessonItem>(initialLesson);
  const [activeModuleTitle, setActiveModuleTitle] = useState<string>(manifest.modules[0].title);
  const [activeTab, setActiveTab] = useState<'lesson' | 'quiz' | 'revision'>('lesson');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [bookmarkedLessons, setBookmarkedLessons] = useState<Set<string>>(new Set());

  const [quizStarted, setQuizStarted] = useState(false);
  const [mockTestStarted, setMockTestStarted] = useState(false);

  const allLessonsWithModule: Array<{ lesson: LessonItem; moduleTitle: string }> = [];
  manifest.modules.forEach((mod) => {
    mod.lessons.forEach((les) => {
      allLessonsWithModule.push({ lesson: les, moduleTitle: mod.title });
    });
  });

  const currentIndex = allLessonsWithModule.findIndex((item) => item.lesson.id === activeLesson.id);
  const prevItem = currentIndex > 0 ? allLessonsWithModule[currentIndex - 1] : null;
  const nextItem =
    currentIndex < allLessonsWithModule.length - 1 ? allLessonsWithModule[currentIndex + 1] : null;

  const handleSelectLesson = (lesson: LessonItem, moduleTitle: string) => {
    setActiveLesson(lesson);
    setActiveModuleTitle(moduleTitle);
    setQuizStarted(false);
    setMockTestStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleBookmark = (lessonId: string) => {
    setBookmarkedLessons((prev) => {
      const next = new Set(prev);
      if (next.has(lessonId)) {
        next.delete(lessonId);
      } else {
        next.add(lessonId);
      }
      return next;
    });
  };

  const isCurrentBookmarked = bookmarkedLessons.has(activeLesson.id);

  return (
    <StudentLayout
      activeModule="learn"
      breadcrumbs={[
        { label: 'Learn', href: '/learn' },
        { label: manifest.subjectTitle, href: '/learn/operating-systems' },
        { label: activeLesson.title },
      ]}
    >
      <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden">
        <WorkspaceHeader
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          subjectTitle={manifest.subjectTitle}
          moduleTitle={activeModuleTitle}
          lessonTitle={activeLesson.title}
          lessonId={activeLesson.id}
          isBookmarked={isCurrentBookmarked}
          onToggleBookmark={() => handleToggleBookmark(activeLesson.id)}
          focusMode={focusMode}
          onToggleFocusMode={() => setFocusMode(!focusMode)}
        />

        <div className="flex-1 flex overflow-hidden">
          {!focusMode && sidebarOpen && (
            <LessonSidebar
              manifest={manifest}
              activeLessonId={activeLesson.id}
              onSelectLesson={handleSelectLesson}
              bookmarkedLessons={bookmarkedLessons}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          <main className="flex-1 overflow-y-auto bg-[#080D0E] p-4 sm:p-6 lg:p-8">
            <div className={`mx-auto space-y-6 ${focusMode ? 'max-w-4xl' : 'max-w-5xl'}`}>
              <div className="space-y-3 pb-4 border-b border-[rgba(150,190,185,0.13)]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#748483]">
                  <Link to="/learn" className="hover:text-[#F5F7F7] transition-colors">
                    Learn
                  </Link>
                  <span>&gt;</span>
                  <span>{manifest.subjectTitle}</span>
                  <span>&gt;</span>
                  <span className="text-[#A3B1B0]">{activeModuleTitle}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F7F7] tracking-tight">
                    Lesson {activeLesson.lessonNumber}: {activeLesson.title}
                  </h1>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#142021] border border-[rgba(32,201,183,0.3)] text-xs font-mono text-[#20C9B7]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#20C9B7]" />
                      In Progress
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A3B1B0]">
                  <span className="px-2 py-0.5 rounded-md bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.3)]">
                    {activeLesson.difficulty}
                  </span>
                  <span>·</span>
                  <span>{activeLesson.conceptCount} core concepts</span>
                  <span>·</span>
                  <span>~{activeLesson.durationMinutes} min read</span>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[rgba(150,190,185,0.1)]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('lesson')}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                      activeTab === 'lesson'
                        ? 'bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.4)] shadow-xs'
                        : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                    }`}
                  >
                    Lesson
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('quiz')}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                      activeTab === 'quiz'
                        ? 'bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.4)] shadow-xs'
                        : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                    }`}
                  >
                    Quiz (3)
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('revision')}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                      activeTab === 'revision'
                        ? 'bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.4)] shadow-xs'
                        : 'text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#0D1415]'
                    }`}
                  >
                    Revision
                  </button>
                </div>
              </div>

              {activeTab === 'lesson' && (
                <div className="space-y-6">
                  <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
                      <h2 className="font-display font-bold text-base text-[#F5F7F7]">
                        Topic Summary & Objectives
                      </h2>
                      <span className="text-[11px] font-mono text-[#748483]">CS-301 Curated</span>
                    </div>

                    <p className="text-sm text-[#A3B1B0] leading-relaxed">
                      {activeLesson.summaryPlaceholder}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
                      <div className="flex items-center gap-2">
                        <BookOpen size={16} className="text-[#20C9B7]" />
                        <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                          Lesson Content Workspace
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-[#748483]">Ready for MDX</span>
                    </div>

                    <div className="rounded-xl border border-dashed border-[rgba(150,190,185,0.18)] bg-[#101819]/65 p-8 text-center space-y-2">
                      <p className="text-sm text-[#F5F7F7] font-medium">
                        Lesson content will appear here.
                      </p>
                      <p className="text-xs text-[#748483] max-w-lg mx-auto leading-relaxed">
                        Ready for MDX parsing, interactive callouts, formatted mathematical expressions, and typography layout once educational notes are provided.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
                      <div className="flex items-center gap-2">
                        <Layers size={16} className="text-[#38BDF8]" />
                        <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                          Architecture & Visual Diagram
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-[#38BDF8]">
                        Interactive SVG Blueprint
                      </span>
                    </div>

                    <div className="rounded-xl border border-[rgba(56,189,248,0.18)] bg-[#080D0E] p-8 text-center space-y-2 relative overflow-hidden">
                      <div className="relative z-10 space-y-2">
                        <p className="text-sm text-[#F5F7F7] font-medium">
                          System architecture diagrams will mount here.
                        </p>
                        <p className="text-xs text-[#748483] max-w-md mx-auto">
                          Supports interactive process lifecycle graphs, virtual memory page tables, and hardware register flowcharts.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
                      <div className="flex items-center gap-2">
                        <Terminal size={16} className="text-[#38BDF8]" />
                        <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                          Kernel Implementation Code (C / Rust)
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-[#748483]">POSIX Standard</span>
                    </div>

                    <div className="rounded-xl border border-[rgba(150,190,185,0.13)] bg-[#080D0E] p-5 font-mono text-xs text-[#A3B1B0] space-y-2">
                      <div className="flex items-center gap-2 text-[#748483] text-[11px] pb-2 border-b border-[rgba(150,190,185,0.1)]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F4A261]/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/80" />
                        <span className="ml-2 text-[#F5F7F7]">process_thread_demo.c</span>
                      </div>
                      <p className="text-[#748483] pt-2 italic">
                        // Kernel system call examples and C thread routines will be displayed with syntax highlighting here.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-[rgba(150,190,185,0.13)]">
                    {prevItem ? (
                      <button
                        type="button"
                        onClick={() => handleSelectLesson(prevItem.lesson, prevItem.moduleTitle)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D1415] hover:bg-[#142021] text-[#F5F7F7] border border-[rgba(150,190,185,0.15)] text-xs font-display font-bold transition-colors cursor-pointer"
                      >
                        <ArrowLeft size={14} />
                        <span>Previous: Lesson {prevItem.lesson.lessonNumber}</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextItem ? (
                      <button
                        type="button"
                        onClick={() => handleSelectLesson(nextItem.lesson, nextItem.moduleTitle)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs shadow-md shadow-[#20C9B7]/20 hover:shadow-[#20C9B7]/35 transition-all cursor-pointer"
                      >
                        <span>Next: Lesson {nextItem.lesson.lessonNumber}</span>
                        <ArrowRight size={14} />
                      </button>
                    ) : (
                      <div className="text-xs font-mono text-[#34D399]">Module Completed!</div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'quiz' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-[#142021] border border-[rgba(32,201,183,0.3)] flex items-center justify-center text-[#20C9B7]">
                          <Award size={20} />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-base text-[#F5F7F7]">
                            Active Lesson Quiz
                          </h3>
                          <p className="text-xs text-[#A3B1B0] mt-1.5 leading-relaxed">
                            Test your knowledge of the active lesson material. Consists of 3 conceptual questions with a 30-second timer per question.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setQuizStarted(!quizStarted);
                          setMockTestStarted(false);
                        }}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs tracking-wider uppercase shadow-md shadow-[#20C9B7]/20 transition-all text-center cursor-pointer"
                      >
                        {quizStarted ? 'Close Quiz Preview' : 'Start Quiz (+30 XP)'}
                      </button>
                    </div>

                    <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-[#142021] border border-[rgba(56,189,248,0.3)] flex items-center justify-center text-[#38BDF8]">
                          <Clock size={20} />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-base text-[#F5F7F7]">
                            Timed Mock Test
                          </h3>
                          <p className="text-xs text-[#A3B1B0] mt-1.5 leading-relaxed">
                            Take a full 10-question test on Operating Systems. You have 5 minutes total to submit.{' '}
                            <strong className="text-[#F5F7F7]">
                              Completing this mock test awards +1 Streak day!
                            </strong>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setMockTestStarted(!mockTestStarted);
                          setQuizStarted(false);
                        }}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#A78BFA] text-[#080D0E] font-display font-bold text-xs tracking-wider uppercase shadow-md shadow-[#38BDF8]/20 transition-all text-center cursor-pointer"
                      >
                        {mockTestStarted ? 'Close Test Preview' : 'Start Test (+1 Streak)'}
                      </button>
                    </div>
                  </div>

                  {quizStarted && (
                    <div className="rounded-2xl bg-[#0D1415] border border-[rgba(32,201,183,0.38)] p-6 space-y-5">
                      <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.13)]">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#20C9B7]">
                            QUESTION 1 OF 3
                          </span>
                          <span className="text-xs text-[#748483]">·</span>
                          <span className="text-xs text-[#A3B1B0]">Single Choice</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-[#FB7185]">
                          <Clock size={13} />
                          <span>00:30</span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-dashed border-[rgba(150,190,185,0.18)] bg-[#101819]/65 p-5 text-sm text-[#F5F7F7]">
                        Question prompt and technical scenario will render here.
                      </div>

                      <div className="space-y-2">
                        {['A', 'B', 'C', 'D'].map((opt) => (
                          <div
                            key={opt}
                            className="p-3 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.13)] text-xs text-[#A3B1B0] flex items-center gap-3 hover:border-[rgba(32,201,183,0.38)] transition-colors cursor-pointer"
                          >
                            <span className="w-6 h-6 rounded-lg bg-[#142021] border border-[rgba(150,190,185,0.15)] flex items-center justify-center font-mono font-bold text-[#F5F7F7] text-[11px]">
                              {opt}
                            </span>
                            <span>Option {opt} description placeholder</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[rgba(150,190,185,0.13)]">
                        <span className="text-xs font-mono text-[#748483]">
                          Select an option to enable submission
                        </span>
                        <button
                          type="button"
                          className="px-5 py-2 rounded-xl bg-[#142021] text-[#36E0CC] border border-[rgba(32,201,183,0.38)] font-display font-bold text-xs cursor-pointer"
                        >
                          Submit Answer
                        </button>
                      </div>
                    </div>
                  )}

                  {mockTestStarted && (
                    <div className="rounded-2xl bg-[#0D1415] border border-[rgba(56,189,248,0.38)] p-6 space-y-5">
                      <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.13)]">
                        <div>
                          <h4 className="font-display font-bold text-sm text-[#F5F7F7]">
                            Operating Systems Comprehensive Mock Exam
                          </h4>
                          <span className="text-xs font-mono text-[#748483]">
                            10 Questions · 5 Minutes
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#142021] border border-[rgba(56,189,248,0.3)] text-xs font-mono text-[#38BDF8]">
                          <Clock size={13} />
                          <span>05:00 Remaining</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <span
                            key={i}
                            className={`w-7 h-7 rounded-lg text-xs font-mono font-bold flex items-center justify-center border ${
                              i === 0
                                ? 'bg-[#142021] text-[#36E0CC] border-[rgba(32,201,183,0.45)]'
                                : 'bg-[#080D0E] text-[#748483] border-[rgba(150,190,185,0.12)]'
                            }`}
                          >
                            {i + 1}
                          </span>
                        ))}
                      </div>

                      <div className="rounded-xl border border-dashed border-[rgba(150,190,185,0.18)] bg-[#101819]/65 p-5 text-sm text-[#F5F7F7]">
                        Comprehensive mock test simulator ready for full-length assessments.
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'revision' && (
                <div className="space-y-6">
                  <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
                      <div className="flex items-center gap-2">
                        <RotateCcw size={16} className="text-[#20C9B7]" />
                        <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                          Key Concept Revision Notes
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-[#748483]">Rapid Recall</span>
                    </div>

                    <div className="rounded-xl border border-dashed border-[rgba(150,190,185,0.18)] bg-[#101819]/65 p-6 text-center space-y-2">
                      <p className="text-sm text-[#F5F7F7] font-medium">
                        Revision summary bullets and memory anchors will appear here.
                      </p>
                      <p className="text-xs text-[#748483] max-w-md mx-auto">
                        Designed for rapid pre-interview review, formula reference sheets, and quick architectural cheatsheets.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-6 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[rgba(150,190,185,0.11)]">
                      <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-[#A78BFA]" />
                        <h3 className="font-display font-bold text-sm text-[#F5F7F7]">
                          Spaced Repetition Flashcards
                        </h3>
                      </div>
                      <span className="text-[11px] font-mono text-[#A78BFA]">4 Flashcards</span>
                    </div>

                    <div className="rounded-xl border border-[rgba(167,139,250,0.2)] bg-[#080D0E] p-8 text-center space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#748483]">
                        CARD 1 OF 4 · FLIP TO REVEAL
                      </span>
                      <p className="text-sm font-medium text-[#F5F7F7] max-w-sm mx-auto">
                        Flashcard front and back interactive card structure will render here.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </StudentLayout>
  );
}
