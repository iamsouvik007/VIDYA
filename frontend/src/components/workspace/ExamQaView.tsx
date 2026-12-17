import React from 'react';
import type {
  OSLessonMeta,
  OSUnitMeta,
  PYQStudyStatus,
} from '../../content/operating-systems/types';
import { QuestionBank } from '../questions/QuestionBank';

interface ExamQaViewProps {
  lesson: OSLessonMeta;
  unit: OSUnitMeta;
  pyqStatuses: Record<string, PYQStudyStatus>;
  bookmarkedQuestionIds: string[];
  onChangeStatus: (questionId: string, status: PYQStudyStatus) => void;
  onToggleBookmark: (questionId: string) => void;
  onJumpToLesson?: (lessonId: string) => void;
}

export const ExamQaView: React.FC<ExamQaViewProps> = ({
  lesson,
  unit,
  pyqStatuses,
  bookmarkedQuestionIds,
  onChangeStatus,
  onToggleBookmark,
  onJumpToLesson,
}) => {
  return (
    <QuestionBank
      lesson={lesson}
      unit={unit}
      pyqStatuses={pyqStatuses}
      bookmarkedQuestionIds={bookmarkedQuestionIds}
      onChangeStatus={onChangeStatus}
      onToggleBookmark={onToggleBookmark}
      onJumpToLesson={onJumpToLesson}
    />
  );
};
