import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronsUpDown,
  Clock,
  Search,
  Bookmark,
  X,
  ArrowLeft,
  Folder,
  FolderOpen,
  Layers,
  LayoutGrid,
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
  isOnActivePath: boolean;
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
  isOnActivePath,
  isBookmarked,
  isLastInBranch,
  quizRecord,
  onSelect,
  onToggleBookmark,
}: CurriculumLessonProps) {
  return (
    <div className="relative pl-[36px] py-[2px]">
      {/* Vertical branch spine aligned exactly beneath parent unit folder icon center (left: 21px) */}
      {isActive ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[21px] top-0 h-[20px] w-px tree-branch-active-line z-10"
          />
          {!isLastInBranch && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[21px] top-[20px] bottom-0 w-px bg-[#273449]"
            />
          )}
        </>
      ) : (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-[21px] top-0 w-px ${
            isLastInBranch ? 'h-[20px]' : 'bottom-0'
          } ${isOnActivePath ? 'tree-branch-active-line z-10' : 'bg-[#273449]'}`}
        />
      )}

      {/* Curved horizontal branch arm joining spine cleanly into the lesson row */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[21px] top-0 w-[14px] h-[20px] rounded-bl-[6px] border-l border-b ${
          isActive ? 'tree-branch-active-arm z-10' : 'border-[#273449]'
        }`}
      />

      <div
        className={`group relative flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg text-[12px] transition-colors duration-150 motion-reduce:transition-none ${
          isActive
            ? 'bg-[#11192C] text-[#F1F5F9] border border-[#273449] border-l-2 border-l-[#3B82F6]'
            : 'border border-transparent text-[#94A3B8] hover:bg-[#0D1424] hover:border-[#1E293B] hover:text-[#E2E8F0]'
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
              className={`block leading-[1.38] ${
                isActive
                  ? 'font-medium text-[#F1F5F9]'
                  : 'font-normal text-[#94A3B8] group-hover:text-[#E2E8F0]'
              }`}
            >
              <span
                className={`font-mono text-[10px] mr-1.5 tabular-nums ${
                  isActive ? 'text-[#60A5FA]' : 'text-[#475569]'
                }`}
              >
                {lesson.lessonNumber}.
              </span>
              {lesson.title}
            </span>

            <span className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#64748B]">
              <span className="inline-flex items-center gap-1">
                <Clock size={9.5} className={isActive ? 'text-[#60A5FA]' : 'text-[#475569]'} />
                <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
              </span>

              {quizRecord && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-[#080D17] border border-[#F59E0B]/28 text-[9.5px] text-[#F59E0B] tabular-nums">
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
          className={`p-1 rounded-md shrink-0 transition-colors cursor-pointer ${
            isBookmarked
              ? 'text-[#F59E0B] bg-[#F59E0B]/10'
              : isActive
                ? 'text-[#64748B] opacity-85 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10'
                : 'text-[#475569] opacity-0 group-hover:opacity-100 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10'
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
  const modProgressPct =
    moduleItem.lessons.length > 0
      ? Math.round((modCompleted / moduleItem.lessons.length) * 100)
      : 0;

  const questSummary = evaluateModuleQuest(
    moduleItem,
    completedLessonIds,
    questProgress
  );

  const isQuestActiveHere = activeQuestModuleId === moduleItem.id;
  const activeLessonIdx = isActiveModule
    ? isQuestActiveHere
      ? lessons.length
      : lessons.findIndex((l) => l.id === activeLessonId)
    : -1;

  return (
    <div className="relative pl-5">
      {/* Outer unit-to-unit vertical connector aligned cleanly at left: 7px */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[7px] top-0 w-px bg-[#273449] ${
          isLastModule && !isExpanded ? 'h-[21px]' : isLastModule ? 'bottom-3' : 'bottom-0'
        }`}
      />

      {/* Unit Header Row — structurally distinct from lessons, neutral/dark by default */}
      <div className="relative">
        {/* Highlighted branch stub leading strictly into the active unit node */}
        {isActiveModule && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[13px] top-[20.5px] w-[13px] h-px tree-branch-active-line z-10"
          />
        )}

        {/* Unit node marker centered cleanly on outer spine (7px - 3px = 4.5px -> -left-[15.5px]) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -left-[15.5px] top-[18px] w-1.5 h-1.5 rounded-full transition-colors z-10 ${
            isActiveModule
              ? 'tree-dot-active'
              : isExpanded
                ? 'bg-[#60A5FA]/70'
                : 'bg-[#334155]'
          }`}
        />

        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          className={`group/unit relative w-full px-2.5 py-2.5 rounded-lg flex flex-col gap-2 text-left transition-colors duration-150 cursor-pointer border overflow-hidden ${
            isActiveModule
              ? 'bg-[#0D1628] border-[#273449]'
              : isExpanded
                ? 'bg-[#0B1220] border-[#1E293B] hover:border-[#273449]'
                : 'bg-transparent border-transparent hover:bg-[#0D1424] hover:border-[#1E293B]'
          }`}
        >
          <div className="flex items-start justify-between gap-2 w-full">
            <div className="flex items-start gap-2.5 min-w-0">
              {/* Folder icon: 22px wide centered at x=21px relative to unit button so child spine aligns underneath */}
              <span
                className={`mt-0.5 w-[22px] h-[22px] rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  isActiveModule
                    ? 'bg-[#172033] border-[#3B82F6]/38 text-[#60A5FA]'
                    : allModCompleted
                      ? 'bg-[#34D399]/10 border-[#34D399]/30 text-[#34D399]'
                      : isExpanded
                        ? 'bg-[#111827] border-[#273449] text-[#60A5FA]/80'
                        : 'bg-[#0B1120] border-[#1E293B] text-[#64748B] group-hover/unit:text-[#94A3B8]'
                }`}
              >
                {isExpanded ? <FolderOpen size={12.5} /> : <Folder size={12.5} />}
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[9.5px] font-mono font-semibold uppercase tracking-[0.08em] leading-none ${
                      isActiveModule ? 'text-[#60A5FA]' : 'text-[#64748B]'
                    }`}
                  >
                    {moduleItem.unitNumber}
                  </span>
                  <span
                    className={`inline-flex items-center px-1.5 py-0.2 rounded border text-[9.5px] font-mono font-medium tabular-nums ${
                      allModCompleted
                        ? 'bg-[#34D399]/10 border-[#34D399]/30 text-[#6EE7B7]'
                        : isActiveModule
                          ? 'bg-[#111827] border-[#273449] text-[#93C5FD]'
                          : 'bg-[#080D17] border-[#1E293B] text-[#64748B]'
                    }`}
                  >
                    {modCompleted}/{moduleItem.lessons.length}
                  </span>
                </div>
                <span
                  className={`font-display font-semibold text-[12.5px] leading-snug tracking-[-0.01em] block mt-1 ${
                    isActiveModule
                      ? 'text-[#F1F5F9]'
                      : 'text-[#CBD5E1] group-hover/unit:text-[#F1F5F9]'
                  }`}
                >
                  {moduleItem.title}
                </span>
              </div>
            </div>

            <ChevronDown
              size={14}
              className={`shrink-0 mt-1 transition-transform duration-150 motion-reduce:transition-none ${
                isExpanded
                  ? isActiveModule
                    ? 'rotate-180 text-[#60A5FA]'
                    : 'rotate-180 text-[#94A3B8]'
                  : 'rotate-0 text-[#475569] group-hover/unit:text-[#94A3B8]'
              }`}
            />
          </div>

          {/* Subtle per-unit progress hairline */}
          <div className="w-full h-[2px] rounded-full bg-[#1E293B] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                allModCompleted ? 'bg-[#34D399]' : 'bar-primary-blue'
              }`}
              style={{ width: `${modProgressPct}%` }}
            />
          </div>
        </button>
      </div>

      {/* Nested Lesson Branch aligned strictly beneath the unit's Folder icon center (left: 21px) */}
      {isExpanded && (
        <div className="relative mt-1 mb-2.5 space-y-0.5">
          {/* Seamless vertical bridge from active unit bottom edge into child branch spine */}
          {isActiveModule && activeLessonIdx >= 0 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[21px] -top-1 h-1 w-px tree-branch-active-line z-10"
            />
          )}
          {lessons.map((lesson, idx) => {
            const isActive = !activeQuestModuleId && lesson.id === activeLessonId;
            const isOnActivePath = isActiveModule && activeLessonIdx > idx;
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
                isOnActivePath={isOnActivePath}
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
              isActive={isQuestActiveHere}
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

  const allExpanded = manifest.units.every(
    (m) => expandedOverrides[m.id] ?? m.id === activeModuleId
  );

  const handleToggleAllModules = () => {
    const nextState = !allExpanded;
    const next: Record<string, boolean> = {};
    manifest.units.forEach((m) => {
      next[m.id] = nextState;
    });
    setExpandedOverrides(next);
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
    <div className="app-learn-sidebar flex flex-col h-full select-none">
      <div className="px-3.5 pt-3.5 pb-3.5 border-b border-[#1E293B] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Link
            to="/learn"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#F1F5F9] transition-colors"
          >
            <ArrowLeft size={13.5} />
            <span>Subjects</span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleToggleAllModules}
              aria-label={allExpanded ? 'Collapse all units' : 'Expand all units'}
              title={allExpanded ? 'Collapse all units' : 'Expand all units'}
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#60A5FA] hover:bg-[#111827] transition-colors cursor-pointer"
            >
              <ChevronsUpDown size={13.5} />
            </button>

            <button
              type="button"
              onClick={() => searchInputRef.current?.focus()}
              aria-label="Focus lesson search"
              title="Search lessons"
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#60A5FA] hover:bg-[#111827] transition-colors cursor-pointer"
            >
              <Search size={13.5} />
            </button>

            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close curriculum menu"
                className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:text-[#F1F5F9] hover:bg-[#111827] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Course Summary Card — restrained matte surface */}
        <div className="rounded-xl bg-[#0D1424] border border-[#1E293B] p-3 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#111827] border border-[#273449] flex items-center justify-center text-[#60A5FA] shrink-0">
              <Layers size={15} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-semibold text-[13.5px] text-[#F1F5F9] truncate">
                  {manifest.title}
                </h2>
                <span className="shrink-0 inline-flex items-center px-1.5 py-0.5 rounded bg-[#080D17] text-[#94A3B8] border border-[#1E293B] text-[9.5px] font-mono font-medium">
                  {manifest.subjectCode}
                </span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono font-normal mt-0.5">
                <span className="text-[#64748B] tabular-nums">
                  {completedCount} / {totalLessons} completed
                </span>
                <span className="text-[#34D399] font-semibold tabular-nums">{progressPct}%</span>
              </div>
            </div>
          </div>

          <div className="w-full h-[2.5px] bg-[#1E293B] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bar-primary-blue transition-all duration-500 motion-reduce:transition-none"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="relative">
          <Search
            size={13}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons..."
            aria-label="Search Operating Systems lessons and quests"
            className="w-full pl-8 pr-7 py-2 rounded-lg bg-[#0B1120] border border-[#1E293B] text-xs font-normal text-[#F1F5F9] placeholder-[#475569] focus:outline-hidden focus:border-[#3B82F6] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F1F5F9] cursor-pointer"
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
        <div className="flex items-center justify-between px-2 pb-1.5">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#64748B]">
            Curriculum Units
          </span>
          <span className="text-[10px] font-mono text-[#475569] tabular-nums">
            {manifest.units.length} units
          </span>
        </div>

        {filteredModules.length === 0 ? (
          <div className="py-8 px-3 text-center text-xs text-[#64748B]">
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

      <div className="p-3 border-t border-[#1E293B]">
        <Link
          to="/learn"
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0D1424] hover:bg-[#111827] border border-[#1E293B] hover:border-[#334155] text-xs font-medium text-[#94A3B8] hover:text-[#F1F5F9] transition-colors"
        >
          <LayoutGrid size={14} className="text-[#60A5FA]" />
          <span>All Subjects</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-[296px] xl:w-[308px] shrink-0 border-r border-[#1E293B] h-full overflow-hidden">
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
            className="fixed inset-0 bg-[#080B14]/85 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[88vw] h-full border-r border-[#1E293B] shadow-2xl z-10 overflow-hidden">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
