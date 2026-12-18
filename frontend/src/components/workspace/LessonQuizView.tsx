import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  History,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { getQuizQuestionsForLesson } from '../../content/operating-systems/quizzes';
import type {
  OSLessonMeta,
  QuestionDifficulty,
  QuizQuestion,
} from '../../content/operating-systems/types';
import type { LessonQuizRecord, QuizAttempt } from '../../services/learningProgress';

interface LessonQuizViewProps {
  lesson: OSLessonMeta;
  previousRecord?: LessonQuizRecord;
  attemptHistory: QuizAttempt[];
  onRecordAttempt: (
    lessonId: string,
    score: number,
    total: number,
    options?: { difficultyFilter?: string; missedQuestionIds?: string[] }
  ) => void;
}

const DIFFICULTY_STYLES: Record<QuestionDifficulty, string> = {
  Easy: 'border-[#34D399]/38 bg-[#34D399]/12 text-[#6EE7B7]',
  Medium: 'border-[#F59E0B]/38 bg-[#F59E0B]/12 text-[#F59E0B]',
  Hard: 'border-[#F87171]/38 bg-[#F87171]/12 text-[#D698AA]',
};

type AnswerMap = Record<
  string,
  {
    selectedIndices?: number[];
    textAnswer?: string;
    matchingMap?: Record<string, string>; // pairId -> chosen right string
  }
>;

function isQuestionAnswered(q: QuizQuestion, ans: AnswerMap[string] | undefined): boolean {
  if (!ans) return false;
  if (q.type === 'fill-blank') {
    return Boolean(ans.textAnswer?.trim()) || (ans.selectedIndices?.length ?? 0) > 0;
  }
  if (q.type === 'matching' && q.pairs) {
    return q.pairs.every((p) => Boolean(ans.matchingMap?.[p.id]));
  }
  return (ans.selectedIndices?.length ?? 0) > 0;
}

function isQuestionCorrect(q: QuizQuestion, ans: AnswerMap[string] | undefined): boolean {
  if (!ans) return false;
  if (q.type === 'fill-blank') {
    if (ans.selectedIndices && ans.selectedIndices.length > 0) {
      return ans.selectedIndices[0] === q.correctAnswer[0];
    }
    const clean = (ans.textAnswer ?? '').trim().toLowerCase();
    if (!clean) return false;
    const expectedOption = (q.options[q.correctAnswer[0]] ?? '').trim().toLowerCase();
    const accepted = q.acceptedTextAnswers?.map((s) => s.trim().toLowerCase()) ?? [];
    return clean === expectedOption || accepted.includes(clean);
  }
  if (q.type === 'matching' && q.pairs) {
    return q.pairs.every((p) => ans.matchingMap?.[p.id] === p.right);
  }
  if (q.type === 'multiple-select') {
    const picked = [...(ans.selectedIndices ?? [])].sort((a, b) => a - b);
    const expected = [...q.correctAnswer].sort((a, b) => a - b);
    return picked.length === expected.length && picked.every((v, i) => v === expected[i]);
  }
  return (ans.selectedIndices ?? [])[0] === q.correctAnswer[0];
}

export default function LessonQuizView({
  lesson,
  previousRecord,
  attemptHistory,
  onRecordAttempt,
}: LessonQuizViewProps) {
  const allQuestions = useMemo(() => getQuizQuestionsForLesson(lesson.id), [lesson.id]);
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | QuestionDifficulty>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const questions = useMemo(() => {
    if (difficultyFilter === 'All') return allQuestions;
    const filtered = allQuestions.filter((q) => q.difficulty === difficultyFilter);
    return filtered.length > 0 ? filtered : allQuestions;
  }, [allQuestions, difficultyFilter]);

  const lessonHistory = useMemo(
    () => attemptHistory.filter((a) => a.lessonId === lesson.id),
    [attemptHistory, lesson.id]
  );

  const currentQuestion = questions[Math.min(activeIndex, Math.max(0, questions.length - 1))];

  const answeredCount = questions.filter((q) => isQuestionAnswered(q, answers[q.id])).length;
  const correctCount = questions.filter((q) => isQuestionCorrect(q, answers[q.id])).length;
  const accuracy = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  const setOptionChoice = (q: QuizQuestion, optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => {
      const existing = prev[q.id]?.selectedIndices ?? [];
      if (q.type === 'multiple-select') {
        const next = existing.includes(optIdx)
          ? existing.filter((i) => i !== optIdx)
          : [...existing, optIdx];
        return { ...prev, [q.id]: { ...prev[q.id], selectedIndices: next } };
      }
      return { ...prev, [q.id]: { ...prev[q.id], selectedIndices: [optIdx] } };
    });
  };

  const setMatchChoice = (qId: string, pairId: string, rightValue: string) => {
    if (submitted) return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        matchingMap: { ...(prev[qId]?.matchingMap ?? {}), [pairId]: rightValue },
      },
    }));
  };

  const finalizeSubmission = () => {
    const missedIds = questions
      .filter((q) => !isQuestionCorrect(q, answers[q.id]))
      .map((q) => q.id);
    setSubmitted(true);
    setConfirmingSubmit(false);
    onRecordAttempt(lesson.id, correctCount, questions.length, {
      difficultyFilter,
      missedQuestionIds: missedIds,
    });
  };

  const handleRestart = () => {
    setAnswers({});
    setActiveIndex(0);
    setSubmitted(false);
    setConfirmingSubmit(false);
  };

  if (questions.length === 0 || !currentQuestion) {
    return (
      <div className="rounded-2xl border border-[#273449] bg-[#111827] p-8 text-center text-sm text-[#94A3B8]">
        No quiz items are configured for this lesson yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls — Muted Amber Quiz Identity */}
      <div className="rounded-2xl border border-[#F59E0B]/32 bg-[#111827] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/38 bg-[#F59E0B]/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Multi-Format Lesson Quiz</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
              Practice Check — {lesson.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {questions.length} syllabus-aligned questions covering conceptual, scenario &amp; numerical mastery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {previousRecord && (
              <div className="rounded-xl border border-[#273449] bg-[#172033] px-3.5 py-2 text-right">
                <div className="text-[11px] text-[#94A3B8]">Best Accuracy</div>
                <div className="font-mono text-sm font-semibold text-[#93C5FD] tabular-nums">
                  {previousRecord.bestAccuracy}% ({previousRecord.attemptsCount} tries)
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#273449] bg-[#172033] px-3 text-xs font-medium text-[#94A3B8] hover:border-[#334155] hover:bg-[#1E293B] hover:text-[#F8FAFC] cursor-pointer"
            >
              <History className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>History ({lessonHistory.length})</span>
            </button>
          </div>
        </div>

        {/* Difficulty Filter + Palette */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#273449] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                disabled={submitted}
                onClick={() => {
                  setDifficultyFilter(diff);
                  setActiveIndex(0);
                }}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition disabled:opacity-50 cursor-pointer ${difficultyFilter === diff
                  ? 'border-[#2563EB]/60 bg-[#172033] text-[#93C5FD]'
                  : 'border-[#273449] bg-[#0B1120] text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
              >
                {diff}
              </button>
            ))}
          </div>

          {/* Question Number Palette */}
          <div className="flex flex-wrap items-center gap-1.5">
            {questions.map((q, idx) => {
              const answered = isQuestionAnswered(q, answers[q.id]);
              const correct = submitted && isQuestionCorrect(q, answers[q.id]);
              const wrong = submitted && !correct;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-8 w-8 rounded-lg font-mono text-xs font-semibold transition cursor-pointer ${idx === activeIndex
                    ? 'ring-2 ring-[#60A5FA] ring-offset-1 ring-offset-[#111827]'
                    : ''
                    } ${wrong
                      ? 'bg-[#F87171]/18 text-[#FCA5A5] border border-[#F87171]/45'
                      : correct
                        ? 'bg-[#2563EB]/20 text-[#93C5FD] border border-[#60A5FA]/45'
                        : answered
                          ? 'bg-[#315F83]/28 text-[#8EC5E8] border border-[#22D3EE]/40'
                          : 'bg-[#0B1120] text-[#94A3B8] border border-[#273449]'
                    }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Persistent Attempt History Drawer */}
      {showHistory && (
        <div className="rounded-2xl border border-[#334155] bg-[#111827] p-4">
          <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
            Recorded Quiz Attempts (Persisted Locally)
          </h3>
          {lessonHistory.length === 0 ? (
            <p className="mt-2 text-xs text-[#94A3B8]">
              Complete a quiz attempt to start tracking your score timeline.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {lessonHistory.slice(0, 8).map((attempt) => (
                <div
                  key={attempt.attemptId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#273449] bg-[#172033] px-3 py-2 text-xs"
                >
                  <span className="font-mono text-[#94A3B8]">
                    {new Date(attempt.timestamp).toLocaleString()}
                  </span>
                  <span className="text-[#94A3B8]">Filter: {attempt.difficultyFilter}</span>
                  <span className="font-mono font-semibold text-[#93C5FD] tabular-nums">
                    {attempt.score}/{attempt.total} ({attempt.accuracy}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Results Banner when submitted */}
      {submitted && (
        <div className="rounded-2xl border border-[#2563EB]/40 bg-[#172033] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                Attempt Recorded
              </div>
              <div className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC] tabular-nums">
                Score: {correctCount} / {questions.length} ({accuracy}%)
              </div>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Navigate through questions above to inspect step-by-step explanations.
              </p>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl btn-metallic-teal px-4 text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
            </button>
          </div>
        </div>
      )}

      {/* Active Question Card */}
      <div className="rounded-2xl border border-[#F59E0B]/28 bg-[#111827] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
          <span className="rounded-md bg-[#F59E0B]/14 border border-[#F59E0B]/35 px-2 py-0.5 font-mono text-[#F59E0B]">
            Q{activeIndex + 1} / {questions.length}
          </span>
          <span className={`rounded-md border px-2 py-0.5 ${DIFFICULTY_STYLES[currentQuestion.difficulty]}`}>
            {currentQuestion.difficulty}
          </span>
          <span className="rounded-md border border-[#273449] bg-[#172033] px-2 py-0.5 text-[#94A3B8]">
            {currentQuestion.type.replace('-', ' ')}
          </span>
          <span className="rounded-md border border-[#273449] bg-[#0B1120] px-2 py-0.5 text-[#94A3B8]">
            {currentQuestion.topicTag}
          </span>
        </div>

        {currentQuestion.scenarioContext && (
          <div className="mt-4 rounded-xl border border-[#315F83]/45 bg-[#315F83]/14 p-3.5 text-xs leading-relaxed text-[#F8FAFC]">
            <strong className="text-[#8EC5E8]">Scenario: </strong>
            {currentQuestion.scenarioContext}
          </div>
        )}

        <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#F8FAFC]">
          {currentQuestion.prompt}
        </h3>

        {/* Input body per question format */}
        {currentQuestion.type === 'matching' && currentQuestion.pairs ? (
          <div className="mt-5 space-y-3">
            {currentQuestion.pairs.map((pair) => {
              const selectedVal = answers[currentQuestion.id]?.matchingMap?.[pair.id] ?? '';
              const rightOptions = currentQuestion.pairs!.map((p) => p.right);
              const pairOk = submitted && selectedVal === pair.right;
              const pairBad = submitted && selectedVal !== pair.right;
              return (
                <div
                  key={pair.id}
                  className={`flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between ${pairOk
                    ? 'border-[#60A5FA]/50 bg-[#2563EB]/12'
                    : pairBad
                      ? 'border-[#F87171]/50 bg-[#F87171]/12'
                      : 'border-[#273449] bg-[#172033]'
                    }`}
                >
                  <span className="text-sm font-medium text-[#F8FAFC]">{pair.left}</span>
                  <select
                    disabled={submitted}
                    value={selectedVal}
                    onChange={(e) => setMatchChoice(currentQuestion.id, pair.id, e.target.value)}
                    className="rounded-lg border border-[#334155] bg-[#0B1120] px-3 py-2 text-xs text-[#F8FAFC] outline-none focus:border-[#2563EB] sm:max-w-[300px]"
                  >
                    <option value="">-- Select matching definition --</option>
                    {rightOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        ) : currentQuestion.type === 'fill-blank' ? (
          <div className="mt-5 space-y-3">
            <input
              type="text"
              disabled={submitted}
              value={answers[currentQuestion.id]?.textAnswer ?? ''}
              onChange={(e) =>
                setAnswers((prev) => ({
                  ...prev,
                  [currentQuestion.id]: {
                    ...prev[currentQuestion.id],
                    textAnswer: e.target.value,
                    selectedIndices: [],
                  },
                }))
              }
              placeholder="Type your answer or select a suggestion below..."
              className="w-full rounded-xl border border-[#334155] bg-[#0B1120] px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected =
                  (answers[currentQuestion.id]?.selectedIndices ?? []).includes(idx);
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setOptionChoice(currentQuestion, idx)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${isSelected
                      ? 'border-[#2563EB] bg-[#172033] text-[#93C5FD]'
                      : 'border-[#273449] bg-[#0B1120] text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-2.5">
            {currentQuestion.type === 'multiple-select' && (
              <p className="text-xs text-[#22D3EE]">Select all correct statements.</p>
            )}
            {currentQuestion.options.map((opt, idx) => {
              const selectedList = answers[currentQuestion.id]?.selectedIndices ?? [];
              const isSelected = selectedList.includes(idx);
              const isExpected = currentQuestion.correctAnswer.includes(idx);
              const showGreen = submitted && isExpected;
              const showRed = submitted && isSelected && !isExpected;

              return (
                <button
                  key={`${currentQuestion.id}-${idx}`}
                  type="button"
                  disabled={submitted}
                  onClick={() => setOptionChoice(currentQuestion, idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition cursor-pointer ${showGreen
                    ? 'border-[#60A5FA]/55 bg-[#2563EB]/14 text-[#F8FAFC]'
                    : showRed
                      ? 'border-[#F87171]/55 bg-[#F87171]/14 text-[#F2CFD6]'
                      : isSelected
                        ? 'border-[#2563EB]/70 bg-[#172033] text-[#F8FAFC]'
                        : 'border-[#273449] bg-[#0B1120] text-[#D2DCDF] hover:border-[#334155] hover:bg-[#172033]/80'
                    }`}
                >
                  <span>{opt}</span>
                  {showGreen && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#93C5FD]" />}
                  {showRed && <XCircle className="h-4 w-4 shrink-0 text-[#FCA5A5]" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Explanation after submit */}
        {submitted && (
          <div className="mt-5 rounded-xl border border-[#273449] bg-[#0B1120] p-4 text-xs leading-relaxed text-[#94A3B8]">
            <strong className="text-[#93C5FD]">Explanation: </strong>
            {currentQuestion.explanation}
          </div>
        )}

        {/* Navigation + Confirm Before Submit */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#273449] pt-4">
          <div className="flex gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="h-10 rounded-xl border border-[#273449] bg-[#172033] px-3.5 text-xs font-medium text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex >= questions.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="h-10 rounded-xl border border-[#273449] bg-[#172033] px-3.5 text-xs font-medium text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] disabled:opacity-40 cursor-pointer"
            >
              Next Question
            </button>
          </div>

          {!submitted && (
            confirmingSubmit ? (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/12 px-3.5 py-2 text-xs">
                <AlertCircle className="h-4 w-4 text-[#F59E0B]" />
                <span className="text-[#F8FAFC]">
                  Submit quiz ({answeredCount}/{questions.length} answered)?
                </span>
                <button
                  type="button"
                  onClick={finalizeSubmission}
                  className="rounded-lg btn-metallic-teal px-3 py-1 font-semibold cursor-pointer"
                >
                  Confirm Submit
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingSubmit(false)}
                  className="rounded-lg border border-[#334155] px-2.5 py-1 text-[#94A3B8] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingSubmit(true)}
                className="h-10 rounded-xl bg-[#F59E0B] px-4 text-xs font-semibold text-[#080B14] transition hover:bg-[#FCD34D] cursor-pointer"
              >
                Submit Quiz ({answeredCount}/{questions.length})
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
