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
  Easy: 'border-[#72A386]/38 bg-[#72A386]/12 text-[#94C0A6]',
  Medium: 'border-[#CCA068]/38 bg-[#CCA068]/12 text-[#CCA068]',
  Hard: 'border-[#C07A8E]/38 bg-[#C07A8E]/12 text-[#D698AA]',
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
      <div className="rounded-2xl border border-[#1C2633] bg-[#0B1017] p-8 text-center text-sm text-[#95A2B0]">
        No quiz items are configured for this lesson yet.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls — Muted Amber Quiz Identity */}
      <div className="rounded-2xl border border-[#CCA068]/32 bg-[#0B1017] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CCA068]/38 bg-[#CCA068]/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#CCA068]">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Multi-Format Lesson Quiz</span>
            </div>
            <h2 className="mt-2 font-display text-xl font-semibold text-[#EEF2F6]">
              Practice Check — {lesson.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#6C7A89]">
              {questions.length} syllabus-aligned questions covering conceptual, scenario &amp; numerical mastery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {previousRecord && (
              <div className="rounded-xl border border-[#1C2633] bg-[#101722] px-3.5 py-2 text-right">
                <div className="text-[11px] text-[#6C7A89]">Best Accuracy</div>
                <div className="font-mono text-sm font-semibold text-[#8CC8C4] tabular-nums">
                  {previousRecord.bestAccuracy}% ({previousRecord.attemptsCount} tries)
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#1C2633] bg-[#101722] px-3 text-xs font-medium text-[#95A2B0] hover:border-[#273545] hover:bg-[#151E2C] hover:text-[#EEF2F6] cursor-pointer"
            >
              <History className="h-3.5 w-3.5 text-[#4FA7BD]" />
              <span>History ({lessonHistory.length})</span>
            </button>
          </div>
        </div>

        {/* Difficulty Filter + Palette */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C2633] pt-4">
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
                  ? 'border-[#2D7D7B]/60 bg-[#101722] text-[#8CC8C4]'
                  : 'border-[#1C2633] bg-[#06090D] text-[#6C7A89] hover:text-[#EEF2F6]'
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
                    ? 'ring-2 ring-[#6FB2AE] ring-offset-1 ring-offset-[#0B1017]'
                    : ''
                    } ${wrong
                      ? 'bg-[#C07A8E]/18 text-[#D89FB0] border border-[#C07A8E]/45'
                      : correct
                        ? 'bg-[#2D7D7B]/20 text-[#8CC8C4] border border-[#6FB2AE]/45'
                        : answered
                          ? 'bg-[#315F83]/28 text-[#8EC5E8] border border-[#4FA7BD]/40'
                          : 'bg-[#06090D] text-[#6C7A89] border border-[#1C2633]'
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
        <div className="rounded-2xl border border-[#273545] bg-[#0B1017] p-4">
          <h3 className="font-display text-sm font-semibold text-[#EEF2F6]">
            Recorded Quiz Attempts (Persisted Locally)
          </h3>
          {lessonHistory.length === 0 ? (
            <p className="mt-2 text-xs text-[#6C7A89]">
              Complete a quiz attempt to start tracking your score timeline.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {lessonHistory.slice(0, 8).map((attempt) => (
                <div
                  key={attempt.attemptId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1C2633] bg-[#101722] px-3 py-2 text-xs"
                >
                  <span className="font-mono text-[#95A2B0]">
                    {new Date(attempt.timestamp).toLocaleString()}
                  </span>
                  <span className="text-[#6C7A89]">Filter: {attempt.difficultyFilter}</span>
                  <span className="font-mono font-semibold text-[#8CC8C4] tabular-nums">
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
        <div className="rounded-2xl border border-[#2D7D7B]/40 bg-[#101722] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6FB2AE]">
                Attempt Recorded
              </div>
              <div className="mt-1 font-display text-2xl font-semibold text-[#EEF2F6] tabular-nums">
                Score: {correctCount} / {questions.length} ({accuracy}%)
              </div>
              <p className="mt-1 text-xs text-[#95A2B0]">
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
      <div className="rounded-2xl border border-[#CCA068]/28 bg-[#0B1017] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
          <span className="rounded-md bg-[#CCA068]/14 border border-[#CCA068]/35 px-2 py-0.5 font-mono text-[#CCA068]">
            Q{activeIndex + 1} / {questions.length}
          </span>
          <span className={`rounded-md border px-2 py-0.5 ${DIFFICULTY_STYLES[currentQuestion.difficulty]}`}>
            {currentQuestion.difficulty}
          </span>
          <span className="rounded-md border border-[#1C2633] bg-[#101722] px-2 py-0.5 text-[#95A2B0]">
            {currentQuestion.type.replace('-', ' ')}
          </span>
          <span className="rounded-md border border-[#1C2633] bg-[#06090D] px-2 py-0.5 text-[#6C7A89]">
            {currentQuestion.topicTag}
          </span>
        </div>

        {currentQuestion.scenarioContext && (
          <div className="mt-4 rounded-xl border border-[#315F83]/45 bg-[#315F83]/14 p-3.5 text-xs leading-relaxed text-[#EEF2F6]">
            <strong className="text-[#8EC5E8]">Scenario: </strong>
            {currentQuestion.scenarioContext}
          </div>
        )}

        <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#EEF2F6]">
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
                    ? 'border-[#6FB2AE]/50 bg-[#2D7D7B]/12'
                    : pairBad
                      ? 'border-[#C07A8E]/50 bg-[#C07A8E]/12'
                      : 'border-[#1C2633] bg-[#101722]'
                    }`}
                >
                  <span className="text-sm font-medium text-[#EEF2F6]">{pair.left}</span>
                  <select
                    disabled={submitted}
                    value={selectedVal}
                    onChange={(e) => setMatchChoice(currentQuestion.id, pair.id, e.target.value)}
                    className="rounded-lg border border-[#273545] bg-[#06090D] px-3 py-2 text-xs text-[#EEF2F6] outline-none focus:border-[#2D7D7B] sm:max-w-[300px]"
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
              className="w-full rounded-xl border border-[#273545] bg-[#06090D] px-4 py-2.5 text-sm text-[#EEF2F6] placeholder:text-[#4E5A68] focus:border-[#2D7D7B] focus:outline-none"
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
                      ? 'border-[#2D7D7B] bg-[#101722] text-[#8CC8C4]'
                      : 'border-[#1C2633] bg-[#06090D] text-[#95A2B0] hover:text-[#EEF2F6]'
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
              <p className="text-xs text-[#4FA7BD]">Select all correct statements.</p>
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
                    ? 'border-[#6FB2AE]/55 bg-[#2D7D7B]/14 text-[#EEF2F6]'
                    : showRed
                      ? 'border-[#C07A8E]/55 bg-[#C07A8E]/14 text-[#F2CFD6]'
                      : isSelected
                        ? 'border-[#2D7D7B]/70 bg-[#101722] text-[#EEF2F6]'
                        : 'border-[#1C2633] bg-[#06090D] text-[#D2DCDF] hover:border-[#273545] hover:bg-[#101722]/80'
                    }`}
                >
                  <span>{opt}</span>
                  {showGreen && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8CC8C4]" />}
                  {showRed && <XCircle className="h-4 w-4 shrink-0 text-[#D89FB0]" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Explanation after submit */}
        {submitted && (
          <div className="mt-5 rounded-xl border border-[#1C2633] bg-[#06090D] p-4 text-xs leading-relaxed text-[#95A2B0]">
            <strong className="text-[#8CC8C4]">Explanation: </strong>
            {currentQuestion.explanation}
          </div>
        )}

        {/* Navigation + Confirm Before Submit */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1C2633] pt-4">
          <div className="flex gap-2">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="h-10 rounded-xl border border-[#1C2633] bg-[#101722] px-3.5 text-xs font-medium text-[#95A2B0] hover:bg-[#151E2C] hover:text-[#EEF2F6] disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex >= questions.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="h-10 rounded-xl border border-[#1C2633] bg-[#101722] px-3.5 text-xs font-medium text-[#95A2B0] hover:bg-[#151E2C] hover:text-[#EEF2F6] disabled:opacity-40 cursor-pointer"
            >
              Next Question
            </button>
          </div>

          {!submitted && (
            confirmingSubmit ? (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#CCA068]/40 bg-[#CCA068]/12 px-3.5 py-2 text-xs">
                <AlertCircle className="h-4 w-4 text-[#CCA068]" />
                <span className="text-[#EEF2F6]">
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
                  className="rounded-lg border border-[#273545] px-2.5 py-1 text-[#95A2B0] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingSubmit(true)}
                className="h-10 rounded-xl bg-[#CCA068] px-4 text-xs font-semibold text-[#040608] transition hover:bg-[#DDB788] cursor-pointer"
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
