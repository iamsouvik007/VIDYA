import React from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  ChevronDown,
} from 'lucide-react';
import type { CanonicalPYQ, PYQStudyStatus } from '../../content/operating-systems/types';
import { ExamReferenceList } from './ExamReferenceList';
import { RepetitionBadge } from './RepetitionBadge';
import { AnswerRenderer } from './AnswerRenderer';

interface QuestionCardProps {
  pyq: CanonicalPYQ;
  isExpanded: boolean;
  isBookmarked: boolean;
  status: PYQStudyStatus;
  showLessonLink?: boolean;
  onToggleExpand: () => void;
  onToggleBookmark: () => void;
  onChangeStatus: (status: PYQStudyStatus) => void;
  onJumpToCanonicalLesson?: (lessonId: string) => void;
}

const GROUP_STYLES: Record<'A' | 'B' | 'C', string> = {
  A: 'border-[#60A5FA]/35 bg-[#2563EB]/12 text-[#93C5FD]',
  B: 'border-[#22D3EE]/35 bg-[#315F83]/18 text-[#8EC5E8]',
  C: 'border-[#334155] bg-[#172033] text-[#94A3B8]',
};

const STATUS_BADGE: Record<PYQStudyStatus, { label: string; cls: string }> = {
  unsolved: { label: 'Unsolved', cls: 'border-[#273449] bg-[#172033] text-[#94A3B8]' },
  studied: { label: 'Studied', cls: 'border-[#22D3EE]/40 bg-[#315F83]/22 text-[#8EC5E8]' },
  needs_revision: {
    label: 'Needs Revision',
    cls: 'border-[#F59E0B]/40 bg-[#F59E0B]/12 text-[#F59E0B]',
  },
  mastered: { label: 'Mastered', cls: 'border-[#60A5FA]/45 bg-[#2563EB]/16 text-[#93C5FD]' },
};

export const QuestionCard: React.FC<QuestionCardProps> = ({
  pyq,
  isExpanded,
  isBookmarked,
  status,
  showLessonLink = false,
  onToggleExpand,
  onToggleBookmark,
  onChangeStatus,
  onJumpToCanonicalLesson,
}) => {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#273449] bg-[#111827] transition hover:border-[#8B5CF6]/42">
      <div className="p-4 sm:p-5 space-y-3">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono">
            <span className="rounded-md border border-[#273449] bg-[#0B1120] px-2 py-0.5 font-semibold text-[#F8FAFC]">
              {pyq.id}
            </span>
            {pyq.group && (
              <span className={`rounded-md border px-2 py-0.5 font-semibold ${GROUP_STYLES[pyq.group]}`}>
                Group {pyq.group}
              </span>
            )}
            {pyq.marks !== undefined && (
              <span className="rounded-md border border-[#2563EB]/30 bg-[#2563EB]/12 px-2 py-0.5 font-semibold text-[#93C5FD]">
                {pyq.marks} {pyq.marks === 1 ? 'Mark' : 'Marks'}
              </span>
            )}
            <span className="rounded-md border border-[#273449] bg-[#172033] px-2 py-0.5 text-[#94A3B8]">
              {pyq.type.replace('_', ' ')}
            </span>
            <RepetitionBadge
              isRepeated={pyq.isRepeated}
              referenceCount={pyq.examReferences.length}
            />
            {pyq.requiresVerification && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/12 px-2 py-0.5 text-[#F59E0B]">
                <AlertTriangle className="h-3 w-3" /> Verify Source
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label={`Study progress for ${pyq.id}`}
              value={status}
              onChange={(e) => onChangeStatus(e.target.value as PYQStudyStatus)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold outline-none cursor-pointer ${STATUS_BADGE[status].cls}`}
            >
              <option value="unsolved">Unsolved</option>
              <option value="studied">Studied</option>
              <option value="needs_revision">Needs Revision</option>
              <option value="mastered">Mastered</option>
            </select>

            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={isBookmarked ? 'Remove PYQ bookmark' : 'Bookmark PYQ'}
              className={`rounded-lg border p-1.5 transition cursor-pointer ${isBookmarked
                ? 'border-[#F59E0B]/45 bg-[#F59E0B]/14 text-[#F59E0B]'
                : 'border-[#273449] bg-[#172033] text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Question Prompt */}
        <h3 className="font-display text-base font-semibold leading-snug text-[#F8FAFC]">
          {pyq.question}
        </h3>

        {/* Provenance References + Canonical Lesson Jump + Expand Answer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <ExamReferenceList references={pyq.examReferences} compact />

          <div className="flex items-center gap-2 ml-auto">
            {showLessonLink && onJumpToCanonicalLesson && (
              <button
                type="button"
                onClick={() => onJumpToCanonicalLesson(pyq.lessonId)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#273449] bg-[#172033] px-2.5 py-1.5 text-[11px] font-mono text-[#94A3B8] hover:border-[#2563EB]/45 hover:text-[#93C5FD] cursor-pointer"
              >
                <span>Open Lesson</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}

            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={onToggleExpand}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2563EB]/45 bg-[#172033] px-3.5 py-1.5 text-xs font-semibold text-[#93C5FD] transition hover:bg-[#1E293B] cursor-pointer"
            >
              <span>{isExpanded ? 'Hide Answer' : 'Show Answer'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''
                  }`}
              />
            </button>
          </div>
        </div>
      </div>

      {isExpanded && <AnswerRenderer pyq={pyq} />}
    </article>
  );
};
