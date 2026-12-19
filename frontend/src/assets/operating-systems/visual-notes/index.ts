import type { VisualNoteSheet } from './types';
import { UNIT_01_SHEETS } from './unit-01/sheets';
import { UNIT_02_SHEETS } from './unit-02/sheets';
import { UNIT_03_SHEETS } from './unit-03/sheets';
import { UNIT_04_SHEETS } from './unit-04/sheets';
import { UNIT_05_SHEETS } from './unit-05/sheets';
import { UNIT_06_SHEETS } from './unit-06/sheets';

export const ALL_OS_VISUAL_NOTE_SHEETS: VisualNoteSheet[] = [
  ...UNIT_01_SHEETS,
  ...UNIT_02_SHEETS,
  ...UNIT_03_SHEETS,
  ...UNIT_04_SHEETS,
  ...UNIT_05_SHEETS,
  ...UNIT_06_SHEETS,
];

const SHEETS_BY_LESSON: Record<string, VisualNoteSheet[]> = {};
for (const sheet of ALL_OS_VISUAL_NOTE_SHEETS) {
  if (!SHEETS_BY_LESSON[sheet.lessonId]) {
    SHEETS_BY_LESSON[sheet.lessonId] = [];
  }
  SHEETS_BY_LESSON[sheet.lessonId].push(sheet);
}

export function getVisualNotesForLesson(lessonId: string): VisualNoteSheet[] {
  return SHEETS_BY_LESSON[lessonId] ?? [];
}

export { type VisualNoteSheet } from './types';
