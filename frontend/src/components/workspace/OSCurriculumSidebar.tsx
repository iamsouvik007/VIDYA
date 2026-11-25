import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Search,
  Bookmark,
  X,
  ArrowLeft,
  Folder,
  FolderOpen,
  Layers,
  LayoutGrid,
  Play,
} from 'lucide-react';
import {
  OSCurriculumManifest,
  OSLessonDefinition,
  OSModuleDefinition,
} from '../../data/osCurriculum';
import { evaluateModuleQuest } from '../../data/knowledgeQuest';
import type {
  QuizAttemptRecord,
  QuestStageProgress,
} from '../../services/learningProgress';
import LessonStatusIndicator, { LessonNodeStatus } from './LessonStatusIndicator';
import KnowledgeQuestSidebarItem from '../quest/KnowledgeQuestSidebarItem';

interface OSCurriculumSidebarProps {
  manifest: OSCurriculumManifest;
  activeLessonId: string;
  activeModuleId: string;
  activeQuestModuleId?: string | null;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  quizAttempts: Record<string, QuizAttemptRecord>;
  questProgress?: Record<string, QuestStageProgress>;
  onSelectLesson: (lesson: OSLessonDefinition, mod: OSModuleDefinition) => void;
  onSelectKnowledgeQuest?: (mod: OSModuleDefinition) => void;
  onToggleBookmark: (lessonId: string) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface CurriculumLessonProps {
  lesson: OSLessonDefinition;
  status: LessonNodeStatus;
  isActive: boolean;
  isBookmarked: boolean;
  isLastInBranch: boolean;
  quizRecord?: QuizAttemptRecord;
  onSelect: () => void;
  onToggleBookmark: () => void;
}

function CurriculumLesson({
  lesson,
  status,
  isActive,
  isBookmarked,
  isLastInBranch,
  quizRecord,
  onSelect,
  onToggleBookmark,
}: CurriculumLessonProps) {
  return (
    <div className="relative pl-5 py-[3px]">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[7px] top-0 w-px bg-[rgba(150,190,185,0.2)] ${
          isLastInBranch ? 'h-[22px]' : 'bottom-0'
        }`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[7px] top-0 w-[13px] h-[22px] rounded-bl-[9px] border-l border-b border-[rgba(150,190,185,0.22)]"
      />

      <div
        className={`group relative flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition-all duration-200 motion-reduce:transition-none ${
          isActive
            ? 'bg-gradient-to-r from-[#20C9B7]/18 via-[#142929]/95 to-[#101B1C] text-[#F5F7F7] border border-[#36E0CC]/58 shadow-[0_0_16px_rgba(32,201,183,0.16),inset_0_1px_0_rgba(255,255,255,0.06)]'
            : 'border border-transparent text-[#9FB0AF] hover:bg-[#142021]/75 hover:border-[rgba(150,190,185,0.14)] hover:text-[#F5F7F7]'
        }`}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-current={isActive ? 'page' : undefined}
          className="flex items-start gap-2.5 flex-1 text-left min-w-0 cursor-pointer"
        >
          <LessonStatusIndicator status={status} className="mt-0.5" />

          <span className="min-w-0 flex-1">
            <span
              className={`block leading-[1.35] ${
                isActive ? 'font-semibold text-[#F5F7F7]' : 'font-medium'
              }`}
            >
              <span
                className={`font-mono text-[10.5px] mr-1.5 tabular-nums ${
                  isActive ? 'text-[#5EEAD4]' : 'text-[#748483]'
                }`}
              >
                {lesson.lessonNumber}.
              </span>
              {lesson.title}
            </span>

            <span className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#6F8280]">
              <span className="inline-flex items-center gap-1">
                <Play size={8.5} className={isActive ? 'text-[#36E0CC]' : 'text-[#748483]'} />
                <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
              </span>

              {quizRecord && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded-sm bg-[#38BDF8]/10 border border-[#38BDF8]/25 text-[9.5px] text-[#7DD3FC] tabular-nums">
                  Quiz {quizRecord.accuracy}%
                </span>
              )}
            </span>
          </span>
        </button>

        <button
          type="button"
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
          aria-label={
            isBookmarked ? `Remove bookmark for ${lesson.title}` : `Bookmark ${lesson.title}`
          }
          aria-pressed={isBookmarked}
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark();
          }}
          className={`p-1 rounded-md shrink-0 transition-colors cursor-pointer ${
            isBookmarked
              ? 'text-[#36E0CC]'
              : 'text-[#515F5E] opacity-70 group-hover:opacity-100 hover:text-[#A3B1B0]'
          }`}
        >
          <Bookmark size={12.5} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

interface CurriculumModuleProps {
  moduleItem: OSModuleDefinition;
  lessons: OSLessonDefinition[];
  showQuestItem: boolean;
  isExpanded: boolean;
  isActiveModule: boolean;
  isLastModule: boolean;
  activeLessonId: string;
  activeQuestModuleId?: string | null;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  quizAttempts: Record<string, QuizAttemptRecord>;
  questProgress: Record<string, QuestStageProgress>;
  onToggleExpand: () => void;
  onSelectLesson: (lesson: OSLessonDefinition, mod: OSModuleDefinition) => void;
  onSelectKnowledgeQuest?: (mod: OSModuleDefinition) => void;
  onToggleBookmark: (lessonId: string) => void;
}

function CurriculumModule({
  moduleItem,
  lessons,
  showQuestItem,
  isExpanded,
  isActiveModule,
  isLastModule,
  activeLessonId,
  activeQuestModuleId,
  completedLessonIds,
  bookmarkedLessonIds,
  quizAttempts,
  questProgress,
  onToggleExpand,
  onSelectLesson,
  onSelectKnowledgeQuest,
  onToggleBookmark,
}: CurriculumModuleProps) {
  const modCompleted = moduleItem.lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const allModCompleted =
    moduleItem.lessons.length > 0 && modCompleted === moduleItem.lessons.length;

  const questSummary = evaluateModuleQuest(
    moduleItem,
    completedLessonIds,
    questProgress
  );

  return (
    <div className="relative pl-5">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[7px] top-0 w-px bg-[rgba(150,190,185,0.2)] ${
          isLastModule && !isExpanded ? 'h-[20px]' : isLastModule ? 'bottom-4' : 'bottom-0'
        }`}
      />

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[4.5px] top-[18px] w-1.5 h-1.5 rounded-full transition-colors ${
          isActiveModule || isExpanded
            ? 'bg-[#20C9B7] shadow-[0_0_8px_rgba(32,201,183,0.65)]'
            : 'bg-[#515F5E]'
        }`}
      />

      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className={`w-full px-2 py-2.5 rounded-xl flex items-center justify-between gap-2 text-left transition-colors duration-150 cursor-pointer ${
          isExpanded
            ? 'bg-[#142021]/65 text-[#F5F7F7]'
            : 'hover:bg-[#142021]/45 text-[#D1DBDA]'
        }`}
      >
        <div className="flex items-start gap-2.5 min-w-0">
          <span
            className={`mt-0.5 shrink-0 transition-colors ${
              allModCompleted
                ? 'text-[#34D399]'
                : isActiveModule || isExpanded
                ? 'text-[#20C9B7]'
                : 'text-[#20C9B7]/75'
            }`}
          >
            {isExpanded ? <FolderOpen size={16} /> : <Folder size={16} />}
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-mono text-[#748483] font-medium leading-none">
                {moduleItem.moduleNumber}
              </span>
              <span
                className={`text-[10px] font-mono tabular-nums ${
                  allModCompleted ? 'text-[#34D399]' : 'text-[#5E706F]'
                }`}
              >
                {modCompleted}/{moduleItem.lessons.length}
              </span>
            </div>
            <span className="font-display font-bold text-[13px] text-[#F5F7F7] leading-snug block mt-0.5">
              {moduleItem.title}
            </span>
          </div>
        </div>

        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
            isExpanded ? 'rotate-180 text-[#36E0CC]' : 'rotate-0 text-[#748483]'
          }`}
        />
      </button>

      {isExpanded && (
        <div className="mt-1 mb-2.5 ml-2 space-y-0.5">
          {lessons.map((lesson, idx) => {
            const isActive = !activeQuestModuleId && lesson.id === activeLessonId;
            const isDone = completedLessonIds.includes(lesson.id);
            const isBookmarked = bookmarkedLessonIds.includes(lesson.id);
            const status: LessonNodeStatus = isActive
              ? 'active'
              : isDone
              ? 'completed'
              : 'not-started';

            return (
              <CurriculumLesson
                key={lesson.id}
                lesson={lesson}
                status={status}
                isActive={isActive}
                isBookmarked={isBookmarked}
                isLastInBranch={!showQuestItem && idx === lessons.length - 1}
                quizRecord={quizAttempts[lesson.id]}
                onSelect={() => onSelectLesson(lesson, moduleItem)}
                onToggleBookmark={() => onToggleBookmark(lesson.id)}
              />
            );
          })}

          {showQuestItem && (
            <KnowledgeQuestSidebarItem
              questSummary={questSummary}
              isActive={activeQuestModuleId === moduleItem.id}
              isLastInBranch={true}
              onSelect={() => onSelectKnowledgeQuest?.(moduleItem)}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default function OSCurriculumSidebar({
  manifest,
  activeLessonId,
  activeModuleId,
  activeQuestModuleId = null,
  completedLessonIds,
  bookmarkedLessonIds,
  quizAttempts,
  questProgress = {},
  onSelectLesson,
  onSelectKnowledgeQuest,
  onToggleBookmark,
  mobileOpen = false,
  onCloseMobile,
}: OSCurriculumSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedOverrides, setExpandedOverrides] = useState<Record<string, boolean>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const toggleModule = (moduleId: string) => {
    setExpandedOverrides((prev) => {
      const current = prev[moduleId] ?? moduleId === activeModuleId;
      return {
        ...prev,
        [moduleId]: !current,
      };
    });
  };

  const totalLessons = manifest.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = manifest.modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => completedLessonIds.includes(l.id)).length,
    0
  );
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredModules = manifest.modules
    .map((mod) => {
      const matchingLessons = mod.lessons.filter(
        (lesson) =>
          !trimmedQuery ||
          lesson.title.toLowerCase().includes(trimmedQuery) ||
          lesson.lessonNumber.includes(trimmedQuery) ||
          lesson.coreConcepts.some((c) => c.toLowerCase().includes(trimmedQuery))
      );
      const questMatches =
        !trimmedQuery ||
        'knowledge quest mastery trial'.includes(trimmedQuery) ||
        mod.questTitle.toLowerCase().includes(trimmedQuery);

      return {
        moduleItem: mod,
        lessons: matchingLessons,
        showQuestItem: questMatches,
      };
    })
    .filter(({ lessons, showQuestItem }) => lessons.length > 0 || showQuestItem || !trimmedQuery);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0C1314] select-none">
      <div className="px-4 pt-3.5 pb-4 border-b border-[rgba(150,190,185,0.11)] space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A3B1B0] hover:text-[#F5F7F7] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => searchInputRef.current?.focus()}
              aria-label="Focus lesson search"
              title="Search lessons"
              className="p-1.5 rounded-lg text-[#A3B1B0] hover:text-[#36E0CC] hover:bg-[#142021] transition-colors cursor-pointer"
            >
              <Search size={14} />
            </button>

            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close curriculum menu"
                className="lg:hidden p-1.5 rounded-lg text-[#A3B1B0] hover:text-[#F5F7F7] hover:bg-[#142021] cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#163432] to-[#0D1617] border border-[rgba(32,201,183,0.34)] flex items-center justify-center text-[#36E0CC] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] shrink-0">
            <Layers size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-[15px] text-[#F5F7F7] truncate">
                {manifest.subjectTitle}
              </h2>
              <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full bg-[#20C9B7]/12 text-[#36E0CC] border border-[rgba(32,201,183,0.32)] text-[10px] font-mono font-bold">
                {manifest.subjectCode}
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono mt-1.5">
              <span className="text-[#8E9F9E] tabular-nums">
                {completedCount} / {totalLessons} Lessons Completed
              </span>
              <span className="text-[#F5F7F7] font-bold tabular-nums">{progressPct}%</span>
            </div>
          </div>
        </div>

        <div className="w-full h-1.5 bg-[#080D0E] rounded-full overflow-hidden border border-[rgba(150,190,185,0.12)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] transition-all duration-500 motion-reduce:transition-none"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="relative">
          <Search
            size={13.5}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#748483]"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons, quest..."
            aria-label="Search Operating Systems lessons and quests"
            className="w-full pl-8.5 pr-7 py-2 rounded-xl bg-[#080D0E] border border-[rgba(150,190,185,0.15)] text-xs text-[#F5F7F7] placeholder-[#6E7E7D] focus:outline-hidden focus:border-[#20C9B7] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#748483] hover:text-[#F5F7F7] cursor-pointer"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      <nav
        aria-label="Operating Systems curriculum tree"
        className="flex-1 overflow-y-auto px-3 py-3.5 space-y-1"
      >
        {filteredModules.length === 0 ? (
          <div className="py-8 px-3 text-center text-xs text-[#748483]">
            No lessons match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          filteredModules.map(({ moduleItem, lessons, showQuestItem }, idx) => {
            const isExpanded =
              trimmedQuery.length > 0 ||
              (expandedOverrides[moduleItem.id] ?? moduleItem.id === activeModuleId);

            return (
              <CurriculumModule
                key={moduleItem.id}
                moduleItem={moduleItem}
                lessons={lessons}
                showQuestItem={showQuestItem}
                isExpanded={isExpanded}
                isActiveModule={moduleItem.id === activeModuleId}
                isLastModule={idx === filteredModules.length - 1}
                activeLessonId={activeLessonId}
                activeQuestModuleId={activeQuestModuleId}
                completedLessonIds={completedLessonIds}
                bookmarkedLessonIds={bookmarkedLessonIds}
                quizAttempts={quizAttempts}
                questProgress={questProgress}
                onToggleExpand={() => toggleModule(moduleItem.id)}
                onSelectLesson={(lesson, mod) => {
                  onSelectLesson(lesson, mod);
                  onCloseMobile?.();
                }}
                onSelectKnowledgeQuest={(mod) => {
                  onSelectKnowledgeQuest?.(mod);
                  onCloseMobile?.();
                }}
                onToggleBookmark={onToggleBookmark}
              />
            );
          })
        )}
      </nav>

      <div className="p-3.5 border-t border-[rgba(150,190,185,0.11)]">
        <Link
          to="/learn"
          className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#101819] hover:bg-[#142021] border border-[rgba(150,190,185,0.16)] hover:border-[rgba(32,201,183,0.38)] text-xs font-display font-semibold text-[#F5F7F7] transition-all"
        >
          <LayoutGrid size={15} className="text-[#20C9B7]" />
          <span>All Subjects</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-[296px] xl:w-[312px] shrink-0 border-r border-[rgba(150,190,185,0.13)] h-full overflow-hidden">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Operating Systems Curriculum Navigation"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[88vw] h-full border-r border-[rgba(150,190,185,0.16)] shadow-2xl z-10 overflow-hidden">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
