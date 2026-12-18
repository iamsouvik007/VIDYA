import React, { useMemo, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import {
  ALL_OS_PYQS,
  getPyqsForLesson,
  getPyqsForUnit,
} from '../../content/operating-systems/pyq';
import type {
  OSLessonMeta,
  OSUnitMeta,
  PYQQuestionGroup,
  PYQQuestionType,
  PYQStudyStatus,
} from '../../content/operating-systems/types';
import { QuestionFilters, type QuestionScope } from './QuestionFilters';
import { QuestionCard } from './QuestionCard';

interface QuestionBankProps {
  lesson: OSLessonMeta;
  unit: OSUnitMeta;
  pyqStatuses: Record<string, PYQStudyStatus>;
  bookmarkedQuestionIds: string[];
  onChangeStatus: (questionId: string, status: PYQStudyStatus) => void;
  onToggleBookmark: (questionId: string) => void;
  onJumpToLesson?: (lessonId: string) => void;
}

export const QuestionBank: React.FC<QuestionBankProps> = ({
  lesson,
  unit,
  pyqStatuses,
  bookmarkedQuestionIds,
  onChangeStatus,
  onToggleBookmark,
  onJumpToLesson,
}) => {
  const [scope, setScope] = useState<QuestionScope>('lesson');
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState<'All' | PYQQuestionGroup>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | PYQQuestionType>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | PYQStudyStatus>('All');
  const [onlyRepeated, setOnlyRepeated] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [onlyNeedsVerification, setOnlyNeedsVerification] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const pool = useMemo(() => {
    if (scope === 'lesson') return getPyqsForLesson(lesson.id);
    if (scope === 'unit') return getPyqsForUnit(unit.id);
    return ALL_OS_PYQS;
  }, [scope, lesson.id, unit.id]);

  const availableTypes = useMemo(() => {
    const set = new Set<PYQQuestionType>();
    pool.forEach((q) => set.add(q.type));
    return Array.from(set);
  }, [pool]);

  const availableYears = useMemo(() => {
    const years = new Set<string>();
    pool.forEach((q) =>
      q.examReferences.forEach((ref) => {
        if (ref.year) years.add(`${ref.university} ${ref.year}`);
      })
    );
    return Array.from(years).sort().reverse();
  }, [pool]);

  const filteredQuestions = useMemo(() => {
    const qText = search.trim().toLowerCase();
    return pool.filter((item) => {
      const currentStatus: PYQStudyStatus = pyqStatuses[item.id] ?? 'unsolved';
      if (groupFilter !== 'All' && item.group !== groupFilter) return false;
      if (typeFilter !== 'All' && item.type !== typeFilter) return false;
      if (statusFilter !== 'All' && currentStatus !== statusFilter) return false;
      if (onlyRepeated && !item.isRepeated) return false;
      if (onlyBookmarked && !bookmarkedQuestionIds.includes(item.id)) return false;
      if (onlyNeedsVerification && !item.requiresVerification) return false;
      if (
        yearFilter !== 'All' &&
        !item.examReferences.some((r) => `${r.university} ${r.year ?? ''}` === yearFilter)
      ) {
        return false;
      }
      if (!qText) return true;
      return (
        item.id.toLowerCase().includes(qText) ||
        item.question.toLowerCase().includes(qText) ||
        item.topicTitle.toLowerCase().includes(qText) ||
        item.examReferences.some((r) => r.rawLabel.toLowerCase().includes(qText))
      );
    });
  }, [
    pool,
    pyqStatuses,
    groupFilter,
    typeFilter,
    statusFilter,
    onlyRepeated,
    onlyBookmarked,
    onlyNeedsVerification,
    yearFilter,
    bookmarkedQuestionIds,
    search,
  ]);

  const repeatedCount = pool.filter((q) => q.isRepeated).length;
  const verificationCount = pool.filter((q) => q.requiresVerification).length;
  const studiedOrMasteredCount = pool.filter((q) => {
    const st = pyqStatuses[q.id];
    return st === 'studied' || st === 'mastered';
  }).length;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#9B8AE5]/30 bg-[#131E29] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md border border-[#9B8AE5]/36 bg-[#9B8AE5]/14 px-2 py-0.5 text-[10.5px] font-mono font-medium uppercase tracking-wider text-[#B4A7EE]">
              <GraduationCap className="h-3 w-3" />
              <span>MAKAUT &amp; WBUT Master PYQ Bank · {unit.unitNumber}</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold text-[#E8EEF2]">
              Questions &amp; Exam Answers — {lesson.title}
            </h2>
            <p className="mt-1 text-xs text-[#82919D]">
              All canonical PYQs &amp; syllabus practice answers mapped to this topic, preserving exam years, marks, and repetition records.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <div className="rounded-xl border border-[#293A48] bg-[#0C151D] px-3 py-1.5 text-right">
              <div className="text-[10px] text-[#82919D]">Scope Pool</div>
              <div className="font-mono text-xs font-medium text-[#B4A7EE] tabular-nums">
                {pool.length} Qs ({repeatedCount} Repeated)
              </div>
            </div>
            <div className="rounded-xl border border-[#293A48] bg-[#0C151D] px-3 py-1.5 text-right">
              <div className="text-[10px] text-[#82919D]">Studied / Mastered</div>
              <div className="font-mono text-xs font-medium text-[#75A8CC] tabular-nums">
                {studiedOrMasteredCount} / {pool.length}
              </div>
            </div>
          </div>
        </div>

        <QuestionFilters
          scope={scope}
          unitNumber={unit.unitNumber}
          onScopeChange={(nextScope) => {
            setScope(nextScope);
            setTypeFilter('All');
            setYearFilter('All');
          }}
          search={search}
          onSearchChange={setSearch}
          groupFilter={groupFilter}
          onGroupFilterChange={setGroupFilter}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          availableTypes={availableTypes}
          yearFilter={yearFilter}
          onYearFilterChange={setYearFilter}
          availableYears={availableYears}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onlyRepeated={onlyRepeated}
          onToggleRepeated={() => setOnlyRepeated((v) => !v)}
          onlyBookmarked={onlyBookmarked}
          onToggleBookmarked={() => setOnlyBookmarked((v) => !v)}
          onlyNeedsVerification={onlyNeedsVerification}
          onToggleNeedsVerification={() => setOnlyNeedsVerification((v) => !v)}
          verificationCountInPool={verificationCount}
        />
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-[#243840] bg-[#111F25] p-8 text-center text-sm text-[#B3C0C5]">
          No questions match these filters. Try clearing filters or switching to Full {unit.unitNumber} / All OS PYQs.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((pyq) => (
            <QuestionCard
              key={pyq.id}
              pyq={pyq}
              isExpanded={Boolean(expandedIds[pyq.id])}
              isBookmarked={bookmarkedQuestionIds.includes(pyq.id)}
              status={pyqStatuses[pyq.id] ?? 'unsolved'}
              showLessonLink={scope !== 'lesson' && pyq.lessonId !== lesson.id}
              onToggleExpand={() => toggleExpand(pyq.id)}
              onToggleBookmark={() => onToggleBookmark(pyq.id)}
              onChangeStatus={(st) => onChangeStatus(pyq.id, st)}
              onJumpToCanonicalLesson={onJumpToLesson}
            />
          ))}
        </div>
      )}
    </div>
  );
};
