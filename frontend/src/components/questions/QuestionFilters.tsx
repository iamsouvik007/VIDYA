import React from 'react';
import { AlertTriangle, Bookmark, Repeat, Search } from 'lucide-react';
import type {
  PYQQuestionGroup,
  PYQQuestionType,
  PYQStudyStatus,
} from '../../content/operating-systems/types';

export type QuestionScope = 'lesson' | 'unit' | 'course';

interface QuestionFiltersProps {
  scope: QuestionScope;
  unitNumber: string;
  onScopeChange: (scope: QuestionScope) => void;
  search: string;
  onSearchChange: (value: string) => void;
  groupFilter: 'All' | PYQQuestionGroup;
  onGroupFilterChange: (val: 'All' | PYQQuestionGroup) => void;
  typeFilter: 'All' | PYQQuestionType;
  onTypeFilterChange: (val: 'All' | PYQQuestionType) => void;
  availableTypes: PYQQuestionType[];
  yearFilter: string;
  onYearFilterChange: (val: string) => void;
  availableYears: string[];
  statusFilter: 'All' | PYQStudyStatus;
  onStatusFilterChange: (val: 'All' | PYQStudyStatus) => void;
  onlyRepeated: boolean;
  onToggleRepeated: () => void;
  onlyBookmarked: boolean;
  onToggleBookmarked: () => void;
  onlyNeedsVerification: boolean;
  onToggleNeedsVerification: () => void;
  verificationCountInPool: number;
}

const TYPE_LABELS: Record<PYQQuestionType, string> = {
  fill_blank: 'One-Mark / Blank',
  mcq: 'MCQ',
  short_answer: 'Short Answer',
  five_mark: '5-Mark Answer',
  long_answer: 'Long Answer',
  numerical: 'Numerical',
  programming: 'C / Code',
  diagram: 'Diagram',
  multi_part: 'Multi-Part',
};

export const QuestionFilters: React.FC<QuestionFiltersProps> = ({
  scope,
  unitNumber,
  onScopeChange,
  search,
  onSearchChange,
  groupFilter,
  onGroupFilterChange,
  typeFilter,
  onTypeFilterChange,
  availableTypes,
  yearFilter,
  onYearFilterChange,
  availableYears,
  statusFilter,
  onStatusFilterChange,
  onlyRepeated,
  onToggleRepeated,
  onlyBookmarked,
  onToggleBookmarked,
  onlyNeedsVerification,
  onToggleNeedsVerification,
  verificationCountInPool,
}) => {
  return (
    <div className="space-y-3 border-t border-[#243840] pt-4 mt-4">
      {/* Row 1: Scope + Search + Quick Toggles */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex rounded-xl border border-[#243840] bg-[#0D181D] p-1 text-xs">
          {(
            [
              ['lesson', 'This Lesson'],
              ['unit', `Full ${unitNumber}`],
              ['course', 'All OS PYQs'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onScopeChange(id)}
              className={`rounded-lg px-3 py-1 font-medium transition cursor-pointer ${
                scope === id
                  ? 'bg-[#269B8D] text-[#080F13]'
                  : 'text-[#B3C0C5] hover:text-[#E8EFF1]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleRepeated}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
            onlyRepeated
              ? 'border-[#D1965C]/45 bg-[#D1965C]/12 text-[#D1965C]'
              : 'border-[#243840] bg-[#15262D] text-[#B3C0C5] hover:text-[#E8EFF1]'
          }`}
        >
          <Repeat className="h-3.5 w-3.5" /> Repeated
        </button>

        <button
          type="button"
          onClick={onToggleBookmarked}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
            onlyBookmarked
              ? 'border-[#269B8D]/50 bg-[#269B8D]/16 text-[#63C8B9]'
              : 'border-[#243840] bg-[#15262D] text-[#B3C0C5] hover:text-[#E8EFF1]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" /> Bookmarked
        </button>

        {verificationCountInPool > 0 && (
          <button
            type="button"
            onClick={onToggleNeedsVerification}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
              onlyNeedsVerification
                ? 'border-[#C97B8A]/50 bg-[#C97B8A]/14 text-[#DF9AA7]'
                : 'border-[#243840] bg-[#15262D] text-[#B3C0C5] hover:text-[#E8EFF1]'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" /> Verify ({verificationCountInPool})
          </button>
        )}

        <div className="relative ml-auto min-w-[210px] flex-1 sm:flex-initial">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#82939A]" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search PYQ, ID, year or topic..."
            className="w-full rounded-xl border border-[#243840] bg-[#0D181D] py-1.5 pl-8 pr-3 text-xs text-[#E8EFF1] placeholder:text-[#627178] focus:border-[#269B8D] focus:outline-none"
          />
        </div>
      </div>

      {/* Row 2: Group, Type, Exam Year, Study Status */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <div className="flex items-center gap-1 rounded-xl border border-[#243840] bg-[#0D181D] px-2 py-1">
          <span className="text-[10.5px] font-mono text-[#82939A] pr-1">Group:</span>
          {(['All', 'A', 'B', 'C'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => onGroupFilterChange(g)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                groupFilter === g
                  ? 'bg-[#269B8D]/22 text-[#63C8B9]'
                  : 'text-[#B3C0C5] hover:text-[#E8EFF1]'
              }`}
            >
              {g === 'All' ? 'All' : `Grp ${g}`}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by question type"
          value={typeFilter}
          onChange={(e) => onTypeFilterChange(e.target.value as 'All' | PYQQuestionType)}
          className="rounded-xl border border-[#243840] bg-[#0D181D] px-2.5 py-1.5 text-xs text-[#E8EFF1] outline-none focus:border-[#269B8D]"
        >
          <option value="All">Type: All Types</option>
          {availableTypes.map((t) => (
            <option key={t} value={t}>
              {TYPE_LABELS[t]}
            </option>
          ))}
        </select>

        {availableYears.length > 0 && (
          <select
            aria-label="Filter by exam year"
            value={yearFilter}
            onChange={(e) => onYearFilterChange(e.target.value)}
            className="rounded-xl border border-[#243840] bg-[#0D181D] px-2.5 py-1.5 text-xs text-[#E8EFF1] outline-none focus:border-[#269B8D]"
          >
            <option value="All">Year: All Papers</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        )}

        <select
          aria-label="Filter by study status"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as 'All' | PYQStudyStatus)}
          className="rounded-xl border border-[#243840] bg-[#0D181D] px-2.5 py-1.5 text-xs text-[#E8EFF1] outline-none focus:border-[#269B8D]"
        >
          <option value="All">Status: All</option>
          <option value="unsolved">Unsolved / New</option>
          <option value="studied">Studied</option>
          <option value="needs_revision">Needs Revision</option>
          <option value="mastered">Mastered</option>
        </select>
      </div>
    </div>
  );
};
