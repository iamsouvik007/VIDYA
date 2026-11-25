import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Award,
  ArrowUp,
  ArrowDown,
  Target,
} from 'lucide-react';
import { LessonQuizQuestion } from '../../data/osQuizzes';
import type { QuizAttemptRecord } from '../../services/learningProgress';

interface LessonQuizViewProps {
  lessonTitle: string;
  questions: LessonQuizQuestion[];
  previousAttempt?: QuizAttemptRecord;
  onCompleteQuiz: (score: number, total: number, missedTopics: string[]) => void;
  onReturnToNotes: () => void;
}

function getInitialSequence(q: LessonQuizQuestion | undefined): number[] {
  return q?.type === 'sequence' ? q.options.map((_, i) => i) : [];
}

export default function LessonQuizView({
  lessonTitle,
  questions,
  previousAttempt,
  onCompleteQuiz,
  onReturnToNotes,
}: LessonQuizViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [sequenceOrder, setSequenceOrder] = useState<number[]>(() =>
    getInitialSequence(questions[0])
  );
  const [submitted, setSubmitted] = useState(false);
  const [isCorrectCurrent, setIsCorrectCurrent] = useState(false);

  const [results, setResults] = useState<Array<{ correct: boolean; topic: string }>>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = questions[currentIdx];

  const resetInteractionForQuestion = (targetIdx: number) => {
    setSelectedOptions([]);
    setSubmitted(false);
    setIsCorrectCurrent(false);
    setSequenceOrder(getInitialSequence(questions[targetIdx]));
  };

  const handleToggleOption = (idx: number) => {
    if (submitted || !currentQuestion) return;
    if (currentQuestion.type === 'multiple-select') {
      setSelectedOptions((prev) =>
        prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
      );
    } else {
      setSelectedOptions([idx]);
    }
  };

  const handleMoveSequence = (posIdx: number, delta: -1 | 1) => {
    if (submitted) return;
    const swapIdx = posIdx + delta;
    if (swapIdx < 0 || swapIdx >= sequenceOrder.length) return;
    setSequenceOrder((prev) => {
      const copy = [...prev];
      const temp = copy[posIdx];
      copy[posIdx] = copy[swapIdx];
      copy[swapIdx] = temp;
      return copy;
    });
  };

  const canSubmit =
    !submitted &&
    (currentQuestion?.type === 'sequence' ? sequenceOrder.length > 0 : selectedOptions.length > 0);

  const handleCheckAnswer = () => {
    if (!currentQuestion || !canSubmit) return;

    let passed = false;
    if (currentQuestion.type === 'sequence') {
      passed =
        sequenceOrder.length === currentQuestion.correctAnswer.length &&
        sequenceOrder.every((val, i) => val === currentQuestion.correctAnswer[i]);
    } else if (currentQuestion.type === 'multiple-select') {
      const sortedPicked = [...selectedOptions].sort((a, b) => a - b);
      const sortedExpected = [...currentQuestion.correctAnswer].sort((a, b) => a - b);
      passed =
        sortedPicked.length === sortedExpected.length &&
        sortedPicked.every((val, i) => val === sortedExpected[i]);
    } else {
      passed = selectedOptions[0] === currentQuestion.correctAnswer[0];
    }

    setIsCorrectCurrent(passed);
    setSubmitted(true);
    setResults((prev) => [...prev, { correct: passed, topic: currentQuestion.topicTag }]);
  };

  const handleNextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      resetInteractionForQuestion(nextIdx);
    } else {
      const finalResults = results;
      const correctCount = finalResults.filter((r) => r.correct).length;
      const missedTopics = Array.from(
        new Set(finalResults.filter((r) => !r.correct).map((r) => r.topic))
      );
      setQuizCompleted(true);
      onCompleteQuiz(correctCount, questions.length, missedTopics);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setResults([]);
    setQuizCompleted(false);
    resetInteractionForQuestion(0);
  };

  if (!currentQuestion) {
    return (
      <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.13)] p-8 text-center text-sm text-[#A3B1B0]">
        No quiz questions available for this lesson.
      </div>
    );
  }

  if (quizCompleted) {
    const correctCount = results.filter((r) => r.correct).length;
    const incorrectCount = questions.length - correctCount;
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const missedTopics = Array.from(
      new Set(results.filter((r) => !r.correct).map((r) => r.topic))
    );

    return (
      <div className="rounded-2xl bg-[#0D1415] border border-[rgba(32,201,183,0.3)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(150,190,185,0.12)]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#20C9B7]/14 border border-[rgba(32,201,183,0.38)] flex items-center justify-center text-[#36E0CC]">
              <Award size={24} />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#20C9B7]">
                Quiz Complete
              </span>
              <h2 className="font-display font-bold text-xl text-[#F5F7F7]">{lessonTitle}</h2>
            </div>
          </div>

          <div className="px-4 py-2 rounded-xl bg-[#080D0E] border border-[rgba(52,211,153,0.3)] text-right font-mono">
            <div className="text-2xl font-bold text-[#34D399] tabular-nums">{accuracy}%</div>
            <div className="text-[10px] text-[#748483]">Accuracy</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
          <div className="p-4 rounded-xl bg-[#080D0E] border border-white/[0.08]">
            <div className="text-xs text-[#748483]">Score</div>
            <div className="text-xl font-bold text-[#F5F7F7] mt-1 tabular-nums">
              {correctCount} / {questions.length}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(52,211,153,0.22)]">
            <div className="text-xs text-[#34D399]">Correct Answers</div>
            <div className="text-xl font-bold text-[#F5F7F7] mt-1 tabular-nums">{correctCount}</div>
          </div>
          <div className="p-4 rounded-xl bg-[#080D0E] border border-[rgba(251,113,133,0.22)]">
            <div className="text-xs text-[#FB7185]">Incorrect</div>
            <div className="text-xl font-bold text-[#F5F7F7] mt-1 tabular-nums">{incorrectCount}</div>
          </div>
        </div>

        {missedTopics.length > 0 ? (
          <div className="p-4 rounded-xl bg-[#F4A261]/[0.07] border border-[rgba(244,162,97,0.3)] space-y-1.5">
            <div className="text-xs font-mono font-bold text-[#F4A261] uppercase">
              Topics to Revisit
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {missedTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-md bg-[#080D0E] border border-[rgba(244,162,97,0.3)] text-xs font-mono text-[#F5F7F7]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-[#34D399]/[0.08] border border-[rgba(52,211,153,0.3)] text-xs text-[#6EE7B7] font-mono font-semibold">
            Every question answered accurately—strong mastery across this lesson!
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#142021] hover:bg-[#192728] text-[#F5F7F7] border border-[rgba(150,190,185,0.2)] text-xs font-display font-bold cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Retry Quiz</span>
          </button>

          <button
            type="button"
            onClick={onReturnToNotes}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] text-xs font-display font-bold cursor-pointer"
          >
            <BookOpen size={14} />
            <span>Return to Notes</span>
          </button>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIdx + (submitted ? 1 : 0)) / questions.length) * 100);

  return (
    <div className="space-y-5">
      {previousAttempt && (
        <div className="px-4 py-2.5 rounded-xl bg-[#0D1415] border border-[rgba(56,189,248,0.24)] flex items-center justify-between text-xs font-mono">
          <span className="text-[#A3B1B0] inline-flex items-center gap-1.5">
            <Target size={13} className="text-[#38BDF8]" />
            <span>Previous saved score on this lesson:</span>
          </span>
          <span className="text-[#7DD3FC] font-bold tabular-nums">
            {previousAttempt.score} / {previousAttempt.total} ({previousAttempt.accuracy}%)
          </span>
        </div>
      )}

      <div className="rounded-2xl bg-[#0D1415] border border-[rgba(150,190,185,0.16)] p-5 sm:p-7 space-y-6">
        {/* Progress Header */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-[#20C9B7] font-bold tabular-nums">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span className="text-[#515F5E]">·</span>
              <span className="px-2 py-0.5 rounded bg-[#142021] border border-white/[0.08] text-[#A3B1B0] capitalize">
                {currentQuestion.type.replace('-', ' ')}
              </span>
            </div>
            <span className="text-[#748483]">{currentQuestion.topicTag}</span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[#080D0E] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#36E0CC] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Prompt */}
        <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F7F7] leading-snug">
          {currentQuestion.prompt}
        </h3>

        {/* Answer Options */}
        {currentQuestion.type === 'sequence' ? (
          <div className="space-y-2.5">
            <p className="text-xs font-mono text-[#748483]">
              Reorder steps into exact top-to-bottom sequence using arrows:
            </p>
            {sequenceOrder.map((optIdx, posIdx) => {
              const expectedIdx = currentQuestion.correctAnswer[posIdx];
              const isPosCorrect = optIdx === expectedIdx;
              return (
                <div
                  key={optIdx}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-xs sm:text-sm ${
                    submitted
                      ? isPosCorrect
                        ? 'bg-[#34D399]/10 border-[#34D399]/50 text-[#F5F7F7]'
                        : 'bg-[#FB7185]/10 border-[#FB7185]/50 text-[#F5F7F7]'
                      : 'bg-[#080D0E] border-[rgba(150,190,185,0.16)] text-[#F5F7F7]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-lg bg-[#142021] border border-white/[0.1] flex items-center justify-center font-mono text-xs font-bold text-[#20C9B7] shrink-0">
                      {posIdx + 1}
                    </span>
                    <span className="font-medium">{currentQuestion.options[optIdx]}</span>
                  </div>

                  {!submitted && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={posIdx === 0}
                        onClick={() => handleMoveSequence(posIdx, -1)}
                        aria-label="Move step up"
                        className="p-1.5 rounded-lg bg-[#142021] border border-white/[0.1] text-[#A3B1B0] hover:text-[#36E0CC] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        disabled={posIdx === sequenceOrder.length - 1}
                        onClick={() => handleMoveSequence(posIdx, 1)}
                        aria-label="Move step down"
                        className="p-1.5 rounded-lg bg-[#142021] border border-white/[0.1] text-[#A3B1B0] hover:text-[#36E0CC] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown size={13} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2.5" role={currentQuestion.type === 'multiple-select' ? 'group' : 'radiogroup'}>
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOptions.includes(idx);
              const isRight = currentQuestion.correctAnswer.includes(idx);

              let cardStyle =
                'bg-[#080D0E] border-[rgba(150,190,185,0.16)] text-[#CBD8D7] hover:border-[rgba(32,201,183,0.4)]';

              if (submitted) {
                if (isRight) {
                  cardStyle = 'bg-[#34D399]/12 border-[#34D399]/60 text-[#F5F7F7]';
                } else if (isSelected && !isRight) {
                  cardStyle = 'bg-[#FB7185]/12 border-[#FB7185]/60 text-[#F5F7F7]';
                } else {
                  cardStyle = 'bg-[#080D0E]/60 border-white/[0.06] text-[#748483]';
                }
              } else if (isSelected) {
                cardStyle =
                  'bg-[#142021] border-[#36E0CC] text-[#F5F7F7] shadow-[0_0_0_1px_rgba(54,224,204,0.2)]';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleToggleOption(idx)}
                  aria-pressed={isSelected}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition-all ${
                    submitted ? 'cursor-default' : 'cursor-pointer'
                  } ${cardStyle}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center font-mono text-[11px] font-bold shrink-0 ${
                        isSelected
                          ? 'bg-[#20C9B7]/20 border-[#36E0CC] text-[#36E0CC]'
                          : 'bg-[#101819] border-white/[0.12] text-[#A3B1B0]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </div>

                  {submitted && isRight && <CheckCircle2 size={16} className="text-[#34D399] shrink-0" />}
                  {submitted && isSelected && !isRight && (
                    <XCircle size={16} className="text-[#FB7185] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Instant Explanation Banner */}
        {submitted && (
          <div
            className={`p-4 rounded-xl border space-y-1.5 ${
              isCorrectCurrent
                ? 'bg-[#34D399]/10 border-[rgba(52,211,153,0.35)]'
                : 'bg-[#FB7185]/10 border-[rgba(251,113,133,0.35)]'
            }`}
          >
            <div
              className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold ${
                isCorrectCurrent ? 'text-[#34D399]' : 'text-[#FB7185]'
              }`}
            >
              {isCorrectCurrent ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              <span>{isCorrectCurrent ? 'Correct Answer' : 'Incorrect Answer'}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#E5EEED] leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[rgba(150,190,185,0.12)]">
          <span className="text-[11px] font-mono text-[#748483]">
            {submitted
              ? currentIdx === questions.length - 1
                ? 'All questions answered'
                : 'Ready for next question'
              : currentQuestion.type === 'multiple-select'
              ? 'Select all matching options'
              : currentQuestion.type === 'sequence'
              ? 'Arrange exact order then check'
              : 'Select an option to check'}
          </span>

          {!submitted ? (
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleCheckAnswer}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-all"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-[#20C9B7] to-[#36E0CC] text-[#080D0E] font-display font-bold text-xs cursor-pointer"
            >
              <span>{currentIdx === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
