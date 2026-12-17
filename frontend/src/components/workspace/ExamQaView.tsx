import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  FileText,
  GraduationCap,
  Search,
} from 'lucide-react';
import {
  getExamQaForLesson,
  getExamQaForUnit,
} from '../../content/operating-systems/examQa';
import type { OSLessonMeta, OSUnitMeta, QuestionDifficulty } from '../../content/operating-systems/types';

interface ExamQaViewProps {
  lesson: OSLessonMeta;
  unit: OSUnitMeta;
  studiedQuestionIds: string[];
  bookmarkedQuestionIds: string[];
  onToggleStudied: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
}

const DIFFICULTY_STYLES: Record<QuestionDifficulty, string> = {
  Easy: 'border-[#34D399]/35 bg-[#34D399]/10 text-[#34D399]',
  Medium: 'border-[#F4A261]/35 bg-[#F4A261]/10 text-[#F4A261]',
  Hard: 'border-[#FB7185]/35 bg-[#FB7185]/10 text-[#FB7185]',
};

export const ExamQaView: React.FC<ExamQaViewProps> = ({
  lesson,
  unit,
  studiedQuestionIds,
  bookmarkedQuestionIds,
  onToggleStudied,
  onToggleBookmark,
}) => {
  const [scope, setScope] = useState<'lesson' | 'unit'>('lesson');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | QuestionDifficulty>('All');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const rawQuestions = useMemo(
    () => (scope === 'lesson' ? getExamQaForLesson(lesson.id) : getExamQaForUnit(unit.id)),
    [scope, lesson.id, unit.id]
  );

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rawQuestions.filter((item) => {
      if (difficultyFilter !== 'All' && item.difficulty !== difficultyFilter) return false;
      if (onlyBookmarked && !bookmarkedQuestionIds.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.topicTag.toLowerCase().includes(q) ||
        item.answer.definition.toLowerCase().includes(q)
      );
    });
  }, [rawQuestions, difficultyFilter, onlyBookmarked, bookmarkedQuestionIds, search]);

  const studiedCountInUnit = useMemo(() => {
    const unitQs = getExamQaForUnit(unit.id);
    return unitQs.filter((q) => studiedQuestionIds.includes(q.id)).length;
  }, [unit.id, studiedQuestionIds]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !(prev[id] ?? scope === 'lesson') }));
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-[#20C9B7]/25 bg-[#101819]/90 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#20C9B7]/35 bg-[#20C9B7]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#36E0CC]">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>University Exam Bank · 5 Marks</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-[#F5F7F7]">
              Questions &amp; Model Answers
            </h2>
            <p className="mt-1 text-xs text-[#A3B1B0]">
              Structured MAKAUT 5-mark answers with definition, clear step-by-step derivation, key points, and conclusion.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#142021] px-4 py-2.5 text-right">
            <div className="text-[11px] text-[#748483]">{unit.unitNumber} Exam Readiness</div>
            <div className="font-mono text-base font-bold text-[#34D399]">
              {studiedCountInUnit} / {getExamQaForUnit(unit.id).length} Studied
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
          <div className="flex rounded-xl border border-white/10 bg-[#0D1415] p-1 text-xs">
            <button
              type="button"
              onClick={() => setScope('lesson')}
              className={`rounded-lg px-3 py-1 font-medium transition ${
                scope === 'lesson'
                  ? 'bg-[#20C9B7] text-[#080D0E]'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              This Lesson
            </button>
            <button
              type="button"
              onClick={() => setScope('unit')}
              className={`rounded-lg px-3 py-1 font-medium transition ${
                scope === 'unit'
                  ? 'bg-[#20C9B7] text-[#080D0E]'
                  : 'text-[#A3B1B0] hover:text-[#F5F7F7]'
              }`}
            >
              Full {unit.unitNumber}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  difficultyFilter === diff
                    ? 'border-[#20C9B7] bg-[#20C9B7]/15 text-[#36E0CC]'
                    : 'border-white/10 bg-[#142021] text-[#A3B1B0] hover:text-[#F5F7F7]'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              onlyBookmarked
                ? 'border-[#F4A261]/50 bg-[#F4A261]/15 text-[#F4A261]'
                : 'border-white/10 bg-[#142021] text-[#A3B1B0] hover:text-[#F5F7F7]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" /> Saved
          </button>

          <div className="relative ml-auto min-w-[200px] flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#748483]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search exam questions..."
              className="w-full rounded-xl border border-white/10 bg-[#080D0E] py-1.5 pl-8 pr-3 text-xs text-[#F5F7F7] placeholder:text-[#748483] focus:border-[#20C9B7] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#101819] p-8 text-center text-sm text-[#A3B1B0]">
          No exam questions match the selected filters.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((item) => {
            const isExpanded = expandedIds[item.id] ?? scope === 'lesson';
            const isStudied = studiedQuestionIds.includes(item.id);
            const isBookmarked = bookmarkedQuestionIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#101819]/95 transition hover:border-[#20C9B7]/35"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 p-4 sm:p-5">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(item.id)}
                    className="flex flex-1 items-start gap-3 text-left"
                  >
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-[#20C9B7] transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-semibold uppercase tracking-wider">
                        <span className="rounded-md bg-[#20C9B7]/15 px-2 py-0.5 font-mono text-[#36E0CC]">
                          {item.marks} Marks
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 ${DIFFICULTY_STYLES[item.difficulty]}`}
                        >
                          {item.difficulty}
                        </span>
                        <span className="rounded-md border border-white/10 bg-[#142021] px-2 py-0.5 text-[#A3B1B0]">
                          {item.topicTag}
                        </span>
                        <span className="rounded-md border border-white/10 bg-black/20 px-2 py-0.5 text-[#748483]">
                          {item.source === 'teacher-supplied' ? 'Faculty Bank' : 'MAKAUT Syllabus'}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold leading-snug text-[#F5F7F7]">
                        {item.question}
                      </h3>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(item.id)}
                      aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark exam question'}
                      className={`rounded-lg border p-2 transition ${
                        isBookmarked
                          ? 'border-[#F4A261]/50 bg-[#F4A261]/15 text-[#F4A261]'
                          : 'border-white/10 bg-[#142021] text-[#748483] hover:text-[#F5F7F7]'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleStudied(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        isStudied
                          ? 'border-[#34D399]/50 bg-[#34D399]/15 text-[#34D399]'
                          : 'border-white/10 bg-[#142021] text-[#A3B1B0] hover:border-[#20C9B7]/40 hover:text-[#F5F7F7]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{isStudied ? 'Studied' : 'Mark Studied'}</span>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="space-y-4 border-t border-white/10 bg-[#0B1213] p-5 text-sm leading-relaxed text-[#D7E2E1]">
                    <div className="rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD]">
                        1. Core Definition
                      </div>
                      <p className="mt-1 text-[#F5F7F7]">{item.answer.definition}</p>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                        2. Structured Explanation
                      </div>
                      <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-[#20C9B7]">
                        {item.answer.explanation.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    {item.answer.workedExampleOrDiagram && (
                      <div className="rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                          <FileText className="h-3.5 w-3.5" />
                          <span>Diagram / Worked Trace Guide</span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-[#E2E8F0]">
                          {item.answer.workedExampleOrDiagram}
                        </p>
                      </div>
                    )}

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#34D399]">
                        3. Examiner Key Points
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-[#A3B1B0]">
                        {item.answer.keyPoints.map((kp, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
                            <span>{kp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-white/10 pt-3 text-xs italic text-[#A3B1B0]">
                      <strong className="not-italic text-[#36E0CC]">Conclusion: </strong>
                      {item.answer.conclusion}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
