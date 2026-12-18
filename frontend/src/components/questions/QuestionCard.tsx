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
  A: 'border-[#6FB2AE]/35 bg-[#2D7D7B]/12 text-[#8CC8C4]',
  B: 'border-[#4FA7BD]/35 bg-[#315F83]/18 text-[#8EC5E8]',
  C: 'border-[#273545] bg-[#101722] text-[#95A2B0]',
};

const STATUS_BADGE: Record<PYQStudyStatus, { label: string; cls: string }> = {
  unsolved: { label: 'Unsolved', cls: 'border-[#1C2633] bg-[#101722] text-[#95A2B0]' },
  studied: { label: 'Studied', cls: 'border-[#4FA7BD]/40 bg-[#315F83]/22 text-[#8EC5E8]' },
  needs_revision: {
    label: 'Needs Revision',
    cls: 'border-[#CCA068]/40 bg-[#CCA068]/12 text-[#CCA068]',
  },
  mastered: { label: 'Mastered', cls: 'border-[#6FB2AE]/45 bg-[#2D7D7B]/16 text-[#8CC8C4]' },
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
    <article className="overflow-hidden rounded-2xl border border-[#1C2633] bg-[#0B1017] transition hover:border-[#9687DC]/42">
      <div className="p-4 sm:p-5 space-y-3">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono">
            <span className="rounded-md border border-[#1C2633] bg-[#06090D] px-2 py-0.5 font-semibold text-[#EEF2F6]">
              {pyq.id}
            </span>
            {pyq.group && (
              <span className={`rounded-md border px-2 py-0.5 font-semibold ${GROUP_STYLES[pyq.group]}`}>
                Group {pyq.group}
              </span>
            )}
            {pyq.marks !== undefined && (
              <span className="rounded-md border border-[#2D7D7B]/30 bg-[#2D7D7B]/12 px-2 py-0.5 font-semibold text-[#8CC8C4]">
                {pyq.marks} {pyq.marks === 1 ? 'Mark' : 'Marks'}
              </span>
            )}
            <span className="rounded-md border border-[#1C2633] bg-[#101722] px-2 py-0.5 text-[#95A2B0]">
              {pyq.type.replace('_', ' ')}
            </span>
            <RepetitionBadge
              isRepeated={pyq.isRepeated}
              referenceCount={pyq.examReferences.length}
            />
            {pyq.requiresVerification && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#CCA068]/40 bg-[#CCA068]/12 px-2 py-0.5 text-[#CCA068]">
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
                ? 'border-[#CCA068]/45 bg-[#CCA068]/14 text-[#CCA068]'
                : 'border-[#1C2633] bg-[#101722] text-[#6C7A89] hover:text-[#EEF2F6]'
                }`}
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Question Prompt */}
        <h3 className="font-display text-base font-semibold leading-snug text-[#EEF2F6]">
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
                className="inline-flex items-center gap-1 rounded-lg border border-[#1C2633] bg-[#101722] px-2.5 py-1.5 text-[11px] font-mono text-[#95A2B0] hover:border-[#2D7D7B]/45 hover:text-[#8CC8C4] cursor-pointer"
              >
                <span>Open Lesson</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}

            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={onToggleExpand}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2D7D7B]/45 bg-[#101722] px-3.5 py-1.5 text-xs font-semibold text-[#8CC8C4] transition hover:bg-[#151E2C] cursor-pointer"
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
