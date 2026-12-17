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
import type {
  OSCourseManifest,
  OSLessonMeta,
  OSUnitMeta,
} from '../../content/operating-systems/types';
import { evaluateModuleQuest } from '../../content/operating-systems/knowledgeQuest';
import type {
  LessonQuizRecord,
  QuestStageProgress,
} from '../../services/learningProgress';
import LessonStatusIndicator, { LessonNodeStatus } from './LessonStatusIndicator';
import KnowledgeQuestSidebarItem from '../quest/KnowledgeQuestSidebarItem';

interface OSCurriculumSidebarProps {
  manifest: OSCourseManifest;
  activeLessonId: string;
  activeModuleId: string;
  activeQuestModuleId?: string | null;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  quizAttempts: Record<string, LessonQuizRecord>;
  questProgress?: Record<string, QuestStageProgress>;
  onSelectLesson: (lesson: OSLessonMeta, mod: OSUnitMeta) => void;
  onSelectKnowledgeQuest?: (mod: OSUnitMeta) => void;
  onToggleBookmark: (lessonId: string) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface CurriculumLessonProps {
  lesson: OSLessonMeta;
  status: LessonNodeStatus;
  isActive: boolean;
  isBookmarked: boolean;
  isLastInBranch: boolean;
  quizRecord?: LessonQuizRecord;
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
    <div className="relative pl-4 py-[2px]">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-px bg-white/[0.08] ${
          isLastInBranch ? 'h-[19px]' : 'bottom-0'
        }`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[6px] top-0 w-[10px] h-[19px] rounded-bl-[7px] border-l border-b border-white/[0.08]"
      />

      <div
        className={`group relative flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] transition-colors duration-150 motion-reduce:transition-none ${
          isActive
            ? 'bg-[#20C9B7]/[0.08] text-[#F5F7F7] border border-[#20C9B7]/35 border-l-2 border-l-[#20C9B7]'
            : 'border border-transparent text-[#8B9A99] hover:bg-white/[0.03] hover:text-[#DCE6E5]'
        }`}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-current={isActive ? 'page' : undefined}
          className="flex items-start gap-2 flex-1 text-left min-w-0 cursor-pointer"
        >
          <LessonStatusIndicator status={status} className="mt-0.5" />

          <span className="min-w-0 flex-1">
            <span
              className={`block leading-[1.35] ${
                isActive ? 'font-medium text-[#F5F7F7]' : 'font-normal'
              }`}
            >
              <span
                className={`font-mono text-[10px] mr-1.5 tabular-nums ${
                  isActive ? 'text-[#5EEAD4]' : 'text-[#5B6968]'
                }`}
              >
                {lesson.lessonNumber}.
              </span>
              {lesson.title}
            </span>

            <span className="mt-0.5 flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#5B6968]">
              <span className="inline-flex items-center gap-1">
                <Play size={8} className={isActive ? 'text-[#20C9B7]' : 'text-[#5B6968]'} />
                <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
              </span>

              {quizRecord && (
                <span className="inline-flex items-center gap-1 px-1 py-0.2 rounded bg-white/[0.04] border border-white/[0.08] text-[9.5px] text-[#7DD3FC] tabular-nums">
                  Quiz {quizRecord.bestAccuracy}%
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
          className={`p-1 rounded shrink-0 transition-colors cursor-pointer ${
            isBookmarked
              ? 'text-[#36E0CC]'
              : 'text-[#4B5857] opacity-0 group-hover:opacity-100 hover:text-[#A3B1B0]'
          }`}
        >
          <Bookmark size={12} fill={isBookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}

interface CurriculumModuleProps {
  moduleItem: OSUnitMeta;
  lessons: OSLessonMeta[];
  showQuestItem: boolean;
  isExpanded: boolean;
  isActiveModule: boolean;
  isLastModule: boolean;
  activeLessonId: string;
  activeQuestModuleId?: string | null;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  quizAttempts: Record<string, LessonQuizRecord>;
  questProgress: Record<string, QuestStageProgress>;
  onToggleExpand: () => void;
  onSelectLesson: (lesson: OSLessonMeta, mod: OSUnitMeta) => void;
  onSelectKnowledgeQuest?: (mod: OSUnitMeta) => void;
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
    <div className="relative pl-4">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-px bg-white/[0.08] ${
          isLastModule && !isExpanded ? 'h-[18px]' : isLastModule ? 'bottom-3' : 'bottom-0'
        }`}
      />

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[3.5px] top-[15px] w-1.5 h-1.5 rounded-full transition-colors ${
          isActiveModule || isExpanded ? 'bg-[#20C9B7]' : 'bg-[#364140]'
        }`}
      />

      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className={`w-full px-2 py-2 rounded-lg flex items-center justify-between gap-2 text-left transition-colors duration-150 cursor-pointer ${
          isExpanded
            ? 'bg-white/[0.035] text-[#F5F7F7]'
            : 'hover:bg-white/[0.025] text-[#B9C5C4]'
        }`}
      >
        <div className="flex items-start gap-2 min-w-0">
          <span
            className={`mt-0.5 shrink-0 transition-colors ${
              allModCompleted
                ? 'text-[#34D399]'
                : isActiveModule || isExpanded
                ? 'text-[#20C9B7]'
                : 'text-[#6B7A79]'
            }`}
          >
            {isExpanded ? <FolderOpen size={14.5} /> : <Folder size={14.5} />}
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#6B7A79] font-normal leading-none">
                {moduleItem.unitNumber}
              </span>
              <span
                className={`text-[10px] font-mono font-normal tabular-nums ${
                  allModCompleted ? 'text-[#34D399]' : 'text-[#556362]'
                }`}
              >
                {modCompleted}/{moduleItem.lessons.length}
              </span>
            </div>
            <span className="font-sans font-medium text-[12.5px] text-[#DCE6E5] leading-snug block mt-0.5">
              {moduleItem.title}
            </span>
          </div>
        </div>

        <ChevronDown
          size={14}
          className={`shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
            isExpanded ? 'rotate-180 text-[#36E0CC]' : 'rotate-0 text-[#5B6968]'
          }`}
        />
      </button>

      {isExpanded && (
        <div className="mt-1 mb-2 ml-1.5 space-y-0.5">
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

  const totalLessons = manifest.units.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = manifest.units.reduce(
    (acc, m) => acc + m.lessons.filter((l) => completedLessonIds.includes(l.id)).length,
    0
  );
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredModules = manifest.units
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
    <div className="flex flex-col h-full bg-[#050606] select-none">
      <div className="px-3.5 pt-3 pb-3.5 border-b border-white/[0.06] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 text-xs font-normal text-[#8E9F9E] hover:text-[#F5F7F7] transition-colors"
          >
            <ArrowLeft size={13.5} />
            <span>Back</span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => searchInputRef.current?.focus()}
              aria-label="Focus lesson search"
              title="Search lessons"
              className="p-1.5 rounded-lg text-[#8E9F9E] hover:text-[#36E0CC] hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <Search size={13.5} />
            </button>

            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close curriculum menu"
                className="lg:hidden p-1.5 rounded-lg text-[#8E9F9E] hover:text-[#F5F7F7] hover:bg-white/[0.04] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#0A0D0E] border border-white/[0.08] flex items-center justify-center text-[#20C9B7] shrink-0">
            <Layers size={15} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-semibold text-[14px] text-[#F1F5F5] truncate">
                {manifest.title}
              </h2>
              <span className="shrink-0 inline-flex items-center px-1.5 py-0.5 rounded bg-white/[0.03] text-[#748483] border border-white/[0.08] text-[10px] font-mono font-normal">
                {manifest.subjectCode}
              </span>
            </div>

            <div className="flex items-center justify-between text-[10.5px] font-mono font-normal mt-1">
              <span className="text-[#6B7A79] tabular-nums">
                {completedCount} / {totalLessons} completed
              </span>
              <span className="text-[#A3B1B0] font-medium tabular-nums">{progressPct}%</span>
            </div>
          </div>
        </div>

        <div className="w-full h-[3px] bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-[#20C9B7] transition-all duration-500 motion-reduce:transition-none"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="relative">
          <Search
            size={13}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#5B6968]"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons..."
            aria-label="Search Operating Systems lessons and quests"
            className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-[#0A0D0E] border border-white/[0.08] text-xs font-normal text-[#E2ECEB] placeholder-[#5B6968] focus:outline-hidden focus:border-[#20C9B7]/60 transition-colors"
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
        className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1"
      >
        {filteredModules.length === 0 ? (
          <div className="py-8 px-3 text-center text-xs text-[#6B7A79]">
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

      <div className="p-3 border-t border-white/[0.06]">
        <Link
          to="/learn"
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A0D0E] hover:bg-white/[0.04] border border-white/[0.08] hover:border-[#20C9B7]/40 text-xs font-medium text-[#CBD8D7] transition-colors"
        >
          <LayoutGrid size={14} className="text-[#20C9B7]" />
          <span>All Subjects</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-[288px] xl:w-[300px] shrink-0 border-r border-white/[0.06] h-full overflow-hidden">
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
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[88vw] h-full border-r border-white/[0.08] shadow-2xl z-10 overflow-hidden">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
