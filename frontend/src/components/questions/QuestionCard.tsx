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
  A: 'border-[#34D399]/35 bg-[#34D399]/10 text-[#34D399]',
  B: 'border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]',
  C: 'border-[#A78BFA]/35 bg-[#A78BFA]/10 text-[#C4B5FD]',
};

const STATUS_BADGE: Record<PYQStudyStatus, { label: string; cls: string }> = {
  unsolved: { label: 'Unsolved', cls: 'border-white/10 bg-[#142021] text-[#A3B1B0]' },
  studied: { label: 'Studied', cls: 'border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#7DD3FC]' },
  needs_revision: {
    label: 'Needs Revision',
    cls: 'border-[#F4A261]/45 bg-[#F4A261]/15 text-[#FDBA74]',
  },
  mastered: { label: 'Mastered', cls: 'border-[#34D399]/45 bg-[#34D399]/15 text-[#34D399]' },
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
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#101819]/95 transition hover:border-[#20C9B7]/35">
      <div className="p-4 sm:p-5 space-y-3">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono">
            <span className="rounded-md border border-white/10 bg-[#080D0E] px-2 py-0.5 font-bold text-[#F5F7F7]">
              {pyq.id}
            </span>
            {pyq.group && (
              <span className={`rounded-md border px-2 py-0.5 font-bold ${GROUP_STYLES[pyq.group]}`}>
                Group {pyq.group}
              </span>
            )}
            {pyq.marks !== undefined && (
              <span className="rounded-md bg-[#20C9B7]/15 px-2 py-0.5 font-bold text-[#36E0CC]">
                {pyq.marks} {pyq.marks === 1 ? 'Mark' : 'Marks'}
              </span>
            )}
            <span className="rounded-md border border-white/10 bg-[#142021] px-2 py-0.5 text-[#A3B1B0]">
              {pyq.type.replace('_', ' ')}
            </span>
            <RepetitionBadge
              isRepeated={pyq.isRepeated}
              referenceCount={pyq.examReferences.length}
            />
            {pyq.requiresVerification && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#FB7185]/40 bg-[#FB7185]/12 px-2 py-0.5 text-[#FDA4AF]">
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
              className={`rounded-lg border p-1.5 transition cursor-pointer ${
                isBookmarked
                  ? 'border-[#F4A261]/50 bg-[#F4A261]/15 text-[#F4A261]'
                  : 'border-white/10 bg-[#142021] text-[#748483] hover:text-[#F5F7F7]'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Question Prompt */}
        <h3 className="font-display text-base font-bold leading-snug text-[#F5F7F7]">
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
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#142021] px-2.5 py-1.5 text-[11px] font-mono text-[#A3B1B0] hover:border-[#20C9B7]/40 hover:text-[#36E0CC] cursor-pointer"
              >
                <span>Open Lesson</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            )}

            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={onToggleExpand}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#20C9B7]/45 bg-[#20C9B7]/12 px-3.5 py-1.5 text-xs font-bold text-[#36E0CC] transition hover:bg-[#20C9B7]/22 cursor-pointer"
            >
              <span>{isExpanded ? 'Hide Answer' : 'Show Answer'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  isExpanded ? 'rotate-180' : ''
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
