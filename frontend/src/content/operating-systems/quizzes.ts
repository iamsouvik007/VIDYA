import { ALL_OS_QUICK_CHECKS } from './quickChecks';
import { QUIZZES_U01_U02 } from './data/quizzes-u01-u02';
import { QUIZZES_U03_U04 } from './data/quizzes-u03-u04';
import { QUIZZES_U05_U06 } from './data/quizzes-u05-u06';
import type { QuizQuestion } from './types';

function quickChecksToSupplementalQuiz(existingIds: Set<string>): QuizQuestion[] {
  const converted: QuizQuestion[] = [];
  for (const qc of Object.values(ALL_OS_QUICK_CHECKS)) {
    // chk-u02-l09-1 -> lesson os-u02-l09
    const match = /^chk-(u\d{2})-(l\d{2})-(\d+)$/.exec(qc.id);
    if (!match) continue;
    const lessonId = `os-${match[1]}-${match[2]}`;
    const qId = `q-${match[1]}-${match[2]}-qc${match[3]}`;
    if (existingIds.has(qId)) continue;
    converted.push({
      id: qId,
      lessonId,
      type: qc.options.length === 2 ? 'true-false' : 'single-choice',
      difficulty: match[3] === '1' ? 'Easy' : 'Medium',
      topicTag: 'Concept Check',
      prompt: qc.question,
      options: qc.options,
      correctAnswer: [qc.correctIndex],
      explanation: qc.explanation,
    });
  }
  return converted;
}

const CORE_QUIZZES: QuizQuestion[] = [
  ...QUIZZES_U01_U02,
  ...QUIZZES_U03_U04,
  ...QUIZZES_U05_U06,
];

const CORE_ID_SET = new Set(CORE_QUIZZES.map((q) => q.id));

export const ALL_OS_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...CORE_QUIZZES,
  ...quickChecksToSupplementalQuiz(CORE_ID_SET),
];

export function getQuizQuestionsForLesson(lessonId: string): QuizQuestion[] {
  return ALL_OS_QUIZ_QUESTIONS.filter((q) => q.lessonId === lessonId);
}
