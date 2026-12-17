import { EXAM_QA_U01_U03 } from './data/examQa-u01-u03';
import { EXAM_QA_U04_U06 } from './data/examQa-u04-u06';
import type { ExamQuestionAnswer } from './types';

export const ALL_OS_EXAM_QA: ExamQuestionAnswer[] = [
  ...EXAM_QA_U01_U03,
  ...EXAM_QA_U04_U06,
];

export function getExamQaForLesson(lessonId: string): ExamQuestionAnswer[] {
  return ALL_OS_EXAM_QA.filter((item) => item.lessonId === lessonId);
}

export function getExamQaForUnit(unitId: string): ExamQuestionAnswer[] {
  return ALL_OS_EXAM_QA.filter((item) => item.unitId === unitId);
}
