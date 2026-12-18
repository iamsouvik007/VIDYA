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
    <div className="relative pl-4 py-[2px]">
      {/* Vertical branch line: white glow above/to selected lesson, muted slate below */}
      {isActive ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[6px] top-0 h-[19px] w-px tree-branch-active-line z-10"
          />
          {!isLastInBranch && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[6px] top-[19px] bottom-0 w-px bg-[#273449]"
            />
          )}
        </>
      ) : (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-[6px] top-0 w-px ${isLastInBranch ? 'h-[19px]' : 'bottom-0'
            } ${isOnActivePath ? 'tree-branch-active-line z-10' : 'bg-[#273449]'}`}
        />
      )}

      {/* Curved horizontal connector arm into row */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-[10px] h-[19px] rounded-bl-[7px] border-l border-b ${isActive ? 'tree-branch-active-arm z-10' : 'border-[#273449]'
          }`}
      />

      <div
        className={`group relative flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg text-[12px] transition-all duration-150 motion-reduce:transition-none ${isActive
          ? 'bg-[#142442] text-[#F8FAFC] border border-[#2563EB]/48 border-l-2 border-l-[#60A5FA] shadow-[0_0_0_1px_rgba(96,165,250,0.14),0_8px_20px_rgba(2,6,23,0.46)]'
          : 'border border-transparent text-[#94A3B8] hover:bg-[#0F172A] hover:border-[#273449] hover:text-[#F8FAFC]'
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
              className={`block leading-[1.38] ${isActive
                ? 'font-semibold text-[#F8FAFC]'
                : 'font-normal text-[#9BAAB8] group-hover:text-[#F8FAFC]'
                }`}
            >
              <span
                className={`font-mono text-[10px] mr-1.5 tabular-nums ${isActive ? 'text-[#93C5FD]' : 'text-[#566675]'
                  }`}
              >
                {lesson.lessonNumber}.
              </span>
              {lesson.title}
            </span>

            <span className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#94A3B8]">
              <span className="inline-flex items-center gap-1">
                <Clock size={9.5} className={isActive ? 'text-[#60A5FA]' : 'text-[#64748B]'} />
                <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
              </span>

              {quizRecord && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.2 rounded bg-[#0F172A] border border-[#F59E0B]/32 text-[9.5px] text-[#F59E0B] tabular-nums">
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
          className={`p-1 rounded-md shrink-0 transition-colors cursor-pointer ${isBookmarked
            ? 'text-[#F59E0B] bg-[#F59E0B]/10'
            : isActive
              ? 'text-[#94A3B8] opacity-80 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10'
              : 'text-[#64748B] opacity-0 group-hover:opacity-100 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10'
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
    <div className="relative pl-4">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-[6px] top-0 w-px bg-[#273449] ${isLastModule && !isExpanded ? 'h-[18px]' : isLastModule ? 'bottom-3' : 'bottom-0'
          }`}
      />

      {/* Dynamic wrapper around the unit button so active white node/connector never breaks when titles wrap */}
      <div className="relative">
        {isActiveModule && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[10px] top-[17.5px] w-[10px] h-px tree-branch-active-line z-10"
          />
        )}

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -left-[12.5px] top-[15px] w-1.5 h-1.5 rounded-full transition-colors z-10 ${isActiveModule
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
          className={`group/unit relative w-full px-2.5 py-2.5 rounded-xl flex flex-col gap-2 text-left transition-all duration-150 cursor-pointer border overflow-hidden ${isActiveModule
            ? 'bg-[#0A1920] border-[#2563EB]/44 shadow-[inset_0_1px_0_rgba(147,197,253,0.10),0_8px_20px_rgba(2,6,23,0.34)]'
            : isExpanded
              ? 'bg-[#090F1D] border-[#1B253A] hover:border-[#2563EB]/34'
              : 'bg-[#070B16]/60 border-transparent hover:bg-[#0A101E] hover:border-[#1B253A]'
            }`}
        >
          <div className="flex items-start justify-between gap-2 w-full">
            <div className="flex items-start gap-2.5 min-w-0">
              <span
                className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${isActiveModule
                  ? 'bg-[#2563EB]/16 border-[#60A5FA]/40 text-[#93C5FD]'
                  : allModCompleted
                    ? 'bg-[#34D399]/12 border-[#34D399]/36 text-[#34D399]'
                    : isExpanded
                      ? 'bg-[#60A5FA]/10 border-[#60A5FA]/28 text-[#60A5FA]'
                      : 'bg-[#0A101E] border-[#192236] text-[#94A3B8] group-hover/unit:text-[#60A5FA] group-hover/unit:border-[#2563EB]/32'
                  }`}
              >
                {isExpanded ? <FolderOpen size={13} /> : <Folder size={13} />}
              </span>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[9.5px] font-mono font-semibold uppercase tracking-[0.08em] leading-none ${isActiveModule ? 'text-[#60A5FA]' : 'text-[#94A3B8]'
                      }`}
                  >
                    {moduleItem.unitNumber}
                  </span>
                  <span
                    className={`inline-flex items-center px-1.5 py-0.2 rounded-full border text-[9.5px] font-mono font-medium tabular-nums ${allModCompleted
                      ? 'bg-[#34D399]/12 border-[#34D399]/34 text-[#6EE7B7]'
                      : isActiveModule
                        ? 'bg-[#2563EB]/14 border-[#60A5FA]/34 text-[#93C5FD]'
                        : 'bg-[#060A15] border-[#192236] text-[#94A3B8]'
                      }`}
                  >
                    {modCompleted}/{moduleItem.lessons.length}
                  </span>
                </div>
                <span
                  className={`font-display font-semibold text-[12.5px] leading-snug tracking-[-0.01em] block mt-1 ${isActiveModule
                    ? 'text-[#F8FAFC]'
                    : 'text-[#CBD5E1] group-hover/unit:text-[#F8FAFC]'
                    }`}
                >
                  {moduleItem.title}
                </span>
              </div>
            </div>

            <ChevronDown
              size={14}
              className={`shrink-0 mt-1 transition-transform duration-150 motion-reduce:transition-none ${isExpanded
                ? isActiveModule
                  ? 'rotate-180 text-[#93C5FD]'
                  : 'rotate-180 text-[#60A5FA]'
                : 'rotate-0 text-[#5C6D7C] group-hover/unit:text-[#60A5FA]'
                }`}
            />
          </div>

          {/* Subtle per-unit progress hairline */}
          <div className="w-full h-[2px] rounded-full bg-[#12202A] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${allModCompleted ? 'bg-[#34D399]' : 'bar-metallic-teal'
                }`}
              style={{ width: `${modProgressPct}%` }}
            />
          </div>
        </button>
      </div>

      {isExpanded && (
        <div className="relative mt-1 mb-2 ml-1.5 space-y-0.5">
          {/* Dynamic bridge connecting bottom edge of active unit header directly to child branch spine */}
          {isActiveModule && activeLessonIdx >= 0 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[6px] -top-1 h-1 w-px tree-branch-active-line z-10"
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
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7C8E9E] hover:text-[#F8FAFC] transition-colors"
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
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#60A5FA] hover:bg-[#0B1120] transition-colors cursor-pointer"
            >
              <ChevronsUpDown size={13.5} />
            </button>

            <button
              type="button"
              onClick={() => searchInputRef.current?.focus()}
              aria-label="Focus lesson search"
              title="Search lessons"
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#60A5FA] hover:bg-[#0B151D] transition-colors cursor-pointer"
            >
              <Search size={13.5} />
            </button>

            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close curriculum menu"
                className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#0B151D] cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-[#0F172A]/90 border border-[#273449] p-3 space-y-2.5 shadow-[inset_0_1px_0_rgba(248,250,252,0.035)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0E1D22] border border-[#2563EB]/45 flex items-center justify-center text-[#60A5FA] shrink-0">
              <Layers size={15} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-semibold text-[14px] text-[#F8FAFC] truncate">
                  {manifest.title}
                </h2>
                <span className="shrink-0 inline-flex items-center px-1.5 py-0.5 rounded bg-[#060C11] text-[#94A3B8] border border-[#1E2E3A] text-[9.5px] font-mono font-medium">
                  {manifest.subjectCode}
                </span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono font-normal mt-0.5">
                <span className="text-[#94A3B8] tabular-nums">
                  {completedCount} / {totalLessons} completed
                </span>
                <span className="text-[#34D399] font-semibold tabular-nums">{progressPct}%</span>
              </div>
            </div>
          </div>

          <div className="w-full h-[3px] bg-[#12202A] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bar-metallic-teal transition-all duration-500 motion-reduce:transition-none"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="relative">
          <Search
            size={13}
            className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons..."
            aria-label="Search Operating Systems lessons and quests"
            className="w-full pl-8 pr-7 py-2 rounded-lg bg-[#080E1B] border border-[#192236] text-xs font-normal text-[#F8FAFC] placeholder-[#4E5E6D] focus:outline-hidden focus:border-[#60A5FA] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
            >
              <X size={12} />
            </button>
          )}
        </div>
      </div>

      <nav
        aria-label="Operating Systems curriculum tree"
        className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1.5"
      >
        <div className="flex items-center justify-between px-2 pb-1">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
            Curriculum Units
          </span>
          <span className="text-[10px] font-mono text-[#5C6D7C] tabular-nums">
            {manifest.units.length} units
          </span>
        </div>

        {filteredModules.length === 0 ? (
          <div className="py-8 px-3 text-center text-xs text-[#94A3B8]">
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

      <div className="p-3 border-t border-[#192236] space-y-2">
        <Link
          to="/learn"
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0A101E] hover:bg-[#10182C] border border-[#192236] hover:border-[#334155] text-xs font-medium text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors shadow-[inset_0_1px_0_rgba(248,250,252,0.04)]"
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
