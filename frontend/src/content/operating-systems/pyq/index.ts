import { ALL_OS_LESSONS, OS_COURSE } from '../course';
import type { CanonicalPYQ } from '../types';
import { UNIT_01_PYQS } from './unit-01';
import { UNIT_02_PYQS } from './unit-02';
import { UNIT_03_PYQS } from './unit-03';
import { UNIT_04_PYQS } from './unit-04';
import { UNIT_05_PYQS } from './unit-05';
import { UNIT_06_PYQS } from './unit-06';

export const ALL_OS_PYQS: CanonicalPYQ[] = [
  ...UNIT_01_PYQS,
  ...UNIT_02_PYQS,
  ...UNIT_03_PYQS,
  ...UNIT_04_PYQS,
  ...UNIT_05_PYQS,
  ...UNIT_06_PYQS,
];

export function getPyqsForLesson(lessonId: string): CanonicalPYQ[] {
  return ALL_OS_PYQS.filter(
    (q) => q.lessonId === lessonId || q.crossLinkedLessonIds?.includes(lessonId)
  );
}

export function getPyqsForUnit(unitId: string): CanonicalPYQ[] {
  return ALL_OS_PYQS.filter((q) => q.unitId === unitId);
}

export interface PyqValidationReport {
  valid: boolean;
  errors: string[];
  stats: {
    totalCanonicalQuestions: number;
    totalSourceAppearances: number;
    repeatedQuestionsCount: number;
    requiresVerificationCount: number;
    byUnit: Record<string, number>;
    byType: Record<string, number>;
    byGroup: Record<string, number>;
  };
}

export function validateOsPyqBank(): PyqValidationReport {
  const errors: string[] = [];
  const validUnitIds = new Set(OS_COURSE.units.map((u) => u.id));
  const validLessonIds = new Set(ALL_OS_LESSONS.map((l) => l.id));
  const seenIds = new Set<string>();

  const byUnit: Record<string, number> = {};
  const byType: Record<string, number> = {};
  const byGroup: Record<string, number> = {};
  let totalSourceAppearances = 0;
  let repeatedQuestionsCount = 0;
  let requiresVerificationCount = 0;

  for (const q of ALL_OS_PYQS) {
    if (!q.id || seenIds.has(q.id)) {
      errors.push(`Duplicate or empty PYQ ID: ${q.id}`);
    }
    seenIds.add(q.id);

    if (!validUnitIds.has(q.unitId)) {
      errors.push(`${q.id}: invalid unitId ${q.unitId}`);
    }
    if (!validLessonIds.has(q.lessonId)) {
      errors.push(`${q.id}: invalid primary lessonId ${q.lessonId}`);
    }
    for (const cross of q.crossLinkedLessonIds ?? []) {
      if (!validLessonIds.has(cross)) {
        errors.push(`${q.id}: invalid crossLinkedLessonId ${cross}`);
      }
    }
    if (!q.topicId || !q.topicTitle) {
      errors.push(`${q.id}: missing topicId or topicTitle`);
    }
    if (q.isPYQ && q.examReferences.length === 0) {
      errors.push(`${q.id}: marked isPYQ but has 0 examReferences`);
    }
    if (!q.answer.definition || q.answer.explanation.length === 0) {
      errors.push(`${q.id}: answer missing definition or explanation`);
    }
    if (q.type === 'numerical' && !q.missingSourceData && !q.answer.numericalWorking) {
      errors.push(`${q.id}: numerical question missing numericalWorking or missingSourceData flag`);
    }
    if (q.group === 'A' && q.marks && q.marks > 2) {
      errors.push(`${q.id}: Group A question has inconsistent marks ${q.marks}`);
    }

    byUnit[q.unitId] = (byUnit[q.unitId] ?? 0) + 1;
    byType[q.type] = (byType[q.type] ?? 0) + 1;
    if (q.group) byGroup[q.group] = (byGroup[q.group] ?? 0) + 1;

    totalSourceAppearances += q.examReferences.length;
    if (q.isRepeated) repeatedQuestionsCount += 1;
    if (q.requiresVerification) requiresVerificationCount += 1;
  }

  return {
    valid: errors.length === 0,
    errors,
    stats: {
      totalCanonicalQuestions: ALL_OS_PYQS.length,
      totalSourceAppearances,
      repeatedQuestionsCount,
      requiresVerificationCount,
      byUnit,
      byType,
      byGroup,
    },
  };
}
