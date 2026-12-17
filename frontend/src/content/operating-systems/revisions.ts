import { ALL_OS_LESSONS } from './course';
import { ALL_OS_EXAM_QA } from './examQa';
import { ALL_OS_QUICK_CHECKS } from './quickChecks';
import {
  COMPARISONS_BY_LESSON,
  CORE_OS_GLOSSARY_TERMS,
  FORMULAS_AND_PITFALLS_BY_LESSON,
} from './data/revisions-data';
import type { FlashcardItem, GlossaryTerm, LessonRevisionBundle } from './types';

function buildBundles(): Record<string, LessonRevisionBundle> {
  const bundles: Record<string, LessonRevisionBundle> = {};

  for (const lesson of ALL_OS_LESSONS) {
    const lessonTerms = CORE_OS_GLOSSARY_TERMS.filter((g) => g.lessonId === lesson.id);
    const examItem = ALL_OS_EXAM_QA.find((q) => q.lessonId === lesson.id);
    const checks = Object.values(ALL_OS_QUICK_CHECKS).filter((qc) => {
      const m = /^chk-(u\d{2})-(l\d{2})/.exec(qc.id);
      return m ? `os-${m[1]}-${m[2]}` === lesson.id : false;
    });

    const flashcards: FlashcardItem[] = [
      ...lessonTerms.map((term, i) => ({
        id: `fc-${lesson.id}-t${i + 1}`,
        front: `Define: ${term.term}`,
        back: term.definition,
      })),
      ...checks.map((qc, i) => ({
        id: `fc-${lesson.id}-c${i + 1}`,
        front: qc.question,
        back: `${qc.answer} — ${qc.explanation}`,
      })),
    ];

    if (flashcards.length < 3 && examItem) {
      flashcards.push({
        id: `fc-${lesson.id}-ex`,
        front: examItem.question,
        back: `${examItem.answer.definition} Key: ${examItem.answer.keyPoints[0] ?? examItem.answer.conclusion}`,
      });
    }

    const quickSummary: string[] = [
      ...(examItem?.answer.explanation ?? []).slice(0, 3),
      ...(examItem?.answer.keyPoints ?? []).slice(0, 2),
    ];

    const activeRecall = [
      ...checks.map((qc, i) => ({
        id: `ar-${lesson.id}-${i + 1}`,
        question: qc.question,
        answer: `${qc.answer} (${qc.explanation})`,
      })),
      ...(examItem
        ? [
            {
              id: `ar-${lesson.id}-exam`,
              question: `5-Mark Self Test: ${examItem.question}`,
              answer: `${examItem.answer.definition} ${examItem.answer.conclusion}`,
            },
          ]
        : []),
    ];

    bundles[lesson.id] = {
      lessonId: lesson.id,
      quickSummary:
        quickSummary.length > 0
          ? quickSummary
          : lesson.coreConcepts.map((c) => `Master syllabus topic: ${c}`),
      formulasAndMistakes:
        FORMULAS_AND_PITFALLS_BY_LESSON[lesson.id] ?? [
          ...(examItem?.answer.keyPoints ?? []),
          `Verify MAKAUT syllabus objectives: ${lesson.syllabusTopics.join(', ')}`,
        ],
      flashcards,
      comparisons: COMPARISONS_BY_LESSON[lesson.id] ?? [],
      glossaryTerms:
        lessonTerms.length > 0
          ? lessonTerms
          : lesson.coreConcepts.slice(0, 2).map((concept) => ({
              term: concept,
              definition:
                examItem?.answer.definition ??
                `Core Operating Systems concept covered in ${lesson.title}.`,
              lessonId: lesson.id,
              unitId: lesson.unitId,
            })),
      activeRecall,
      diagramId: lesson.visualIds[0],
    };
  }

  return bundles;
}

export const ALL_OS_REVISION_BUNDLES: Record<string, LessonRevisionBundle> = buildBundles();

export const ALL_OS_GLOSSARY_TERMS: GlossaryTerm[] = CORE_OS_GLOSSARY_TERMS;

export function getRevisionForLesson(lessonId: string): LessonRevisionBundle {
  return (
    ALL_OS_REVISION_BUNDLES[lessonId] ?? Object.values(ALL_OS_REVISION_BUNDLES)[0]
  );
}
